<?php
declare(strict_types=1);

/**
 * Formular-Endpunkt der Internistischen Hausarztpraxis Fuhlsbüttel
 * ----------------------------------------------------------------
 * Nimmt Anfragen aus dem Service-Formular entgegen (Rezept, Überweisung,
 * Befund/Arztbericht senden, sonstiges Anliegen) und leitet sie samt
 * Datei-Anhängen als E-Mail an das Praxis-Postfach weiter.
 *
 * - Läuft auf normalem PHP-Webspace (z. B. Strato, PHP 8.2 oder neuer), ohne Datenbank.
 * - Speichert nichts dauerhaft auf dem Server: Hochgeladene Dateien liegen
 *   nur während der Anfrage im temporären PHP-Verzeichnis und werden von PHP
 *   danach automatisch gelöscht.
 * - Versand: bevorzugt angemeldet über den Mailserver des Hosters (SMTP mit
 *   TLS). Nur so werden die Mails für die Domain signiert (DKIM) und bei der
 *   strengen DMARC-Einstellung der Domain (p=reject) zuverlässig zugestellt.
 *   Die Zugangsdaten stehen in konfiguration.php (Vorlage:
 *   konfiguration.beispiel.php). Fehlt die Datei, wird PHP mail() versucht.
 * - Antwortet mit JSON (Aufruf per fetch) oder leitet ohne JavaScript auf die
 *   Danke-/Fehlerseite weiter.
 *
 * Vor dem Livegang: konfiguration.php auf dem Server anlegen, Testanfrage mit
 * Anhang senden und Zustellung im Postfach prüfen.
 */

// ---------------------------------------------------------------- Konfiguration
const ERLAUBTE_HOSTS   = ['www.hausarztpraxis-fuhlsbuettel.de', 'hausarztpraxis-fuhlsbuettel.de'];
const SEITE_DANKE      = '/service/danke/';
const SEITE_FEHLER     = '/service/fehler/';

const MAX_DATEIEN      = 5;
const MAX_DATEI_BYTES  = 8 * 1024 * 1024;   // 8 MB je Datei
const MAX_GESAMT_BYTES = 20 * 1024 * 1024;  // 20 MB je Anfrage
const ERLAUBTE_TYPEN   = [
    'application/pdf' => 'pdf',
    'image/jpeg'      => 'jpg',
    'image/png'       => 'png',
];
const MAX_ANFRAGEN_PRO_STUNDE = 6;          // je Absender-IP (nur als Hash gezählt)

const ANLIEGEN = [
    'rezept'       => 'Rezept',
    'ueberweisung' => 'Überweisung',
    'befund'       => 'Befund / Arztbericht senden',
    'sonstiges'    => 'Sonstiges Anliegen',
];

/** Einstellungen laden: Standardwerte, überschrieben durch konfiguration.php (falls vorhanden). */
$einstellungen = [
    'empfaenger'    => 'rezepte@hausarztpraxis-fuhlsbuettel.de',
    'absender'      => 'website@hausarztpraxis-fuhlsbuettel.de',
    'absender_name' => 'Website Hausarztpraxis Fuhlsbüttel',
    'smtp'          => null, // ['host' => 'smtp.strato.de', 'port' => 465, 'benutzer' => '…', 'passwort' => '…']
];
$konfigurationsdatei = __DIR__ . '/konfiguration.php';
if (is_file($konfigurationsdatei)) {
    $eigene = require $konfigurationsdatei;
    if (is_array($eigene)) {
        $einstellungen = array_merge($einstellungen, $eigene);
    }
}
define('EMPFAENGER', (string) $einstellungen['empfaenger']);
define('ABSENDER', (string) $einstellungen['absender']);
define('ABSENDER_NAME', (string) $einstellungen['absender_name']);

// Zusätzliche Hosts (z. B. ein Testserver) aus konfiguration.php: 'erlaubte_hosts' => ['…']
$erlaubteHosts = ERLAUBTE_HOSTS;
if (isset($einstellungen['erlaubte_hosts']) && is_array($einstellungen['erlaubte_hosts'])) {
    foreach ($einstellungen['erlaubte_hosts'] as $zusatzHost) {
        if (is_string($zusatzHost) && trim($zusatzHost) !== '') {
            $erlaubteHosts[] = strtolower(trim($zusatzHost));
        }
    }
}

// ---------------------------------------------------------------- Hilfsfunktionen
function will_json(): bool
{
    $accept = $_SERVER['HTTP_ACCEPT'] ?? '';
    return stripos($accept, 'application/json') !== false;
}

/** Beendet die Anfrage mit einer Antwort für fetch() oder einer Weiterleitung. */
function antworte(bool $ok, int $status, array $fehler = []): never
{
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    if (will_json()) {
        http_response_code($status);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => $ok, 'fehler' => $fehler], JSON_UNESCAPED_UNICODE);
    } else {
        header('Location: ' . ($ok ? SEITE_DANKE : SEITE_FEHLER), true, 303);
    }
    exit;
}

/** Einzeiliges Textfeld: Steuerzeichen und Zeilenumbrüche entfernen, kürzen. */
function feld(string $name, int $max = 200): string
{
    $wert = $_POST[$name] ?? '';
    if (!is_string($wert)) {
        return '';
    }
    $wert = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $wert) ?? '';
    return mb_substr(trim($wert), 0, $max);
}

/** Mehrzeiliges Textfeld: Zeilenumbrüche bleiben erhalten. */
function textfeld(string $name, int $max = 3000): string
{
    $wert = $_POST[$name] ?? '';
    if (!is_string($wert)) {
        return '';
    }
    $wert = str_replace(["\r\n", "\r"], "\n", $wert);
    $wert = preg_replace('/[\x00-\x09\x0B-\x1F\x7F]+/u', ' ', $wert) ?? '';
    return mb_substr(trim($wert), 0, $max);
}

function kopfzeile_kodieren(string $text): string
{
    if (function_exists('mb_encode_mimeheader')) {
        return mb_encode_mimeheader($text, 'UTF-8', 'B', "\r\n");
    }
    return '=?UTF-8?B?' . base64_encode($text) . '?=';
}

function nur_ascii(string $text): string
{
    $text = strtr($text, ['ä' => 'ae', 'ö' => 'oe', 'ü' => 'ue', 'Ä' => 'Ae', 'Ö' => 'Oe', 'Ü' => 'Ue', 'ß' => 'ss']);
    $text = preg_replace('/[^A-Za-z0-9]+/', '-', $text) ?? '';
    return trim($text, '-');
}

/** Schreibt alle Bytes auf die Verbindung (fwrite kann bei großen Datenmengen nur einen Teil senden). */
function schreibe_alles($verbindung, string $daten): bool
{
    $laenge = strlen($daten);
    for ($gesendet = 0; $gesendet < $laenge;) {
        $n = fwrite($verbindung, substr($daten, $gesendet, 65536));
        if ($n === false || $n === 0) {
            return false;
        }
        $gesendet += $n;
    }
    return true;
}

/**
 * Versand über den Mailserver des Hosters (SMTP mit direkter TLS-Verbindung, Port 465).
 * Der Inhalt wird stückweise auf die Verbindung geschrieben, damit auch große
 * Anhänge nicht komplett im Arbeitsspeicher liegen müssen.
 *
 * Hinweis: Kopfzeilen, Trennzeilen und Base64-Daten beginnen nie mit einem Punkt,
 * deshalb ist keine Punkt-Verdopplung (SMTP-„Dot-Stuffing“) nötig.
 */
function smtp_senden(array $smtp, string $von, string $an, string $kopfzeilen, callable $inhaltSchreiben): bool
{
    $kontext = stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true]]);
    $verbindung = @stream_socket_client(
        'ssl://' . $smtp['host'] . ':' . (int) ($smtp['port'] ?? 465),
        $fehlernummer,
        $fehlertext,
        15,
        STREAM_CLIENT_CONNECT,
        $kontext
    );
    if (!$verbindung) {
        return false;
    }
    stream_set_timeout($verbindung, 30);

    $lies = static function () use ($verbindung): int {
        $antwort = '';
        while (($zeile = fgets($verbindung, 1024)) !== false) {
            $antwort = $zeile;
            if (strlen($zeile) < 4 || $zeile[3] === ' ') {
                break; // letzte Zeile einer (mehrzeiligen) Antwort
            }
        }
        return (int) substr($antwort, 0, 3);
    };
    $befehl = static function (string $text, array $erwartet) use ($verbindung, $lies): bool {
        return schreibe_alles($verbindung, $text . "\r\n") && in_array($lies(), $erwartet, true);
    };

    $ok = $lies() === 220
        && $befehl('EHLO ' . ($_SERVER['SERVER_NAME'] ?? 'localhost'), [250])
        && $befehl('AUTH LOGIN', [334])
        && $befehl(base64_encode((string) $smtp['benutzer']), [334])
        && $befehl(base64_encode((string) $smtp['passwort']), [235])
        && $befehl('MAIL FROM:<' . $von . '>', [250])
        && $befehl('RCPT TO:<' . $an . '>', [250, 251])
        && $befehl('DATA', [354]);

    if ($ok) {
        $ok = schreibe_alles($verbindung, $kopfzeilen . "\r\n\r\n")
            && $inhaltSchreiben(static fn (string $teil): bool => schreibe_alles($verbindung, $teil))
            && schreibe_alles($verbindung, "\r\n.\r\n")
            && $lies() === 250;
    }
    @fwrite($verbindung, "QUIT\r\n");
    fclose($verbindung);
    return $ok;
}

/** Einfache Bremse gegen Massen-Einsendungen. Gezählt wird nur ein Tages-Hash der IP. */
function limit_ueberschritten(): bool
{
    $ip = $_SERVER['REMOTE_ADDR'] ?? '';
    if ($ip === '') {
        return false;
    }
    $ordner = rtrim(sys_get_temp_dir(), '/') . '/praxis-formular';
    if (!is_dir($ordner) && !@mkdir($ordner, 0700, true)) {
        return false; // kein Schreibrecht: Bremse entfällt, Formular funktioniert weiter
    }
    $jetzt = time();
    foreach (glob($ordner . '/*.txt') ?: [] as $alt) {
        if ($jetzt - (int) @filemtime($alt) > 7200) {
            @unlink($alt);
        }
    }
    $datei = $ordner . '/' . hash('sha256', $ip . '|' . date('Y-m-d') . '|' . __FILE__) . '.txt';
    $zeiten = is_file($datei) ? array_filter(array_map('intval', explode("\n", (string) @file_get_contents($datei)))) : [];
    $zeiten = array_values(array_filter($zeiten, static fn (int $t): bool => $jetzt - $t < 3600));
    if (count($zeiten) >= MAX_ANFRAGEN_PRO_STUNDE) {
        return true;
    }
    $zeiten[] = $jetzt;
    @file_put_contents($datei, implode("\n", $zeiten), LOCK_EX);
    return false;
}

// ---------------------------------------------------------------- Eingangsprüfung
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    antworte(false, 405, ['allgemein' => 'Diese Adresse nimmt nur Formular-Einsendungen entgegen.']);
}

// Nur Einsendungen von der eigenen Website annehmen.
$herkunft = $_SERVER['HTTP_ORIGIN'] ?? ($_SERVER['HTTP_REFERER'] ?? '');
if ($herkunft !== '') {
    $host = strtolower((string) parse_url($herkunft, PHP_URL_HOST));
    if (!in_array($host, $erlaubteHosts, true)) {
        antworte(false, 403, ['allgemein' => 'Die Anfrage kam nicht von unserer Website.']);
    }
}

// Zu große Uploads verwirft PHP komplett – dann sind $_POST und $_FILES leer.
if (empty($_POST) && empty($_FILES) && (int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 0) {
    antworte(false, 413, ['dateien' => 'Die Dateien sind zusammen zu groß. Bitte senden Sie höchstens 20 MB auf einmal.']);
}

// Spam-Falle: ein für Menschen unsichtbares Feld, das leer bleiben muss.
// Bewusst KEINE vorgetäuschte Erfolgsmeldung: Sollte ein Browser das Feld doch
// einmal automatisch füllen, erfährt die Patientin oder der Patient, dass die
// Anfrage nicht angekommen ist, und kann anrufen.
if (feld('rueckkanal') !== '') {
    antworte(false, 400, ['allgemein' => 'Ihre Anfrage konnte nicht gesendet werden. Bitte rufen Sie uns an oder schreiben Sie an ' . EMPFAENGER . '.']);
}

if (limit_ueberschritten()) {
    antworte(false, 429, ['allgemein' => 'Es sind gerade zu viele Anfragen eingegangen. Bitte versuchen Sie es später erneut oder rufen Sie uns an.']);
}

// ---------------------------------------------------------------- Felder prüfen
$fehler = [];

$anliegen = feld('anliegen', 20);
if (!array_key_exists($anliegen, ANLIEGEN)) {
    $fehler['anliegen'] = 'Bitte wählen Sie Ihr Anliegen aus.';
}

$vorname  = feld('vorname', 80);
$nachname = feld('nachname', 80);
if ($vorname === '') {
    $fehler['vorname'] = 'Bitte geben Sie Ihren Vornamen an.';
}
if ($nachname === '') {
    $fehler['nachname'] = 'Bitte geben Sie Ihren Nachnamen an.';
}

$geburtsdatum = feld('geburtsdatum', 10);
$geburt = DateTimeImmutable::createFromFormat('!Y-m-d', $geburtsdatum)
    ?: DateTimeImmutable::createFromFormat('!d.m.Y', $geburtsdatum);
if (!$geburt || $geburt > new DateTimeImmutable('today') || (int) $geburt->format('Y') < 1900) {
    $fehler['geburtsdatum'] = 'Bitte geben Sie Ihr Geburtsdatum an (TT.MM.JJJJ).';
}

$telefon = feld('telefon', 40);
$email   = feld('email', 120);
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $fehler['email'] = 'Bitte prüfen Sie Ihre E-Mail-Adresse.';
}
if ($telefon === '' && $email === '') {
    $fehler['telefon'] = 'Bitte geben Sie eine Telefonnummer oder E-Mail-Adresse für Rückfragen an.';
}

$versicherung = feld('versicherung', 20);
$versicherung = in_array($versicherung, ['gesetzlich', 'privat'], true) ? $versicherung : '';

$medikamente  = textfeld('medikamente', 1500);
$fachrichtung = textfeld('fachrichtung', 500);
$nachricht    = textfeld('nachricht', 3000);

if ($anliegen === 'rezept' && $medikamente === '') {
    $fehler['medikamente'] = 'Bitte nennen Sie das Medikament mit Wirkstärke und Packungsgröße.';
}
if ($anliegen === 'ueberweisung' && $fachrichtung === '') {
    $fehler['fachrichtung'] = 'Bitte nennen Sie Fachrichtung und Anlass der Überweisung.';
}
if ($anliegen === 'sonstiges' && $nachricht === '') {
    $fehler['nachricht'] = 'Bitte beschreiben Sie kurz Ihr Anliegen.';
}

if (feld('datenschutz', 5) === '') {
    $fehler['datenschutz'] = 'Bitte bestätigen Sie, dass Sie die Hinweise zum Datenschutz gelesen haben.';
}

// ---------------------------------------------------------------- Dateien prüfen
$anhaenge = [];
$gesamt   = 0;
$upload   = $_FILES['dateien'] ?? null;

if (is_array($upload) && is_array($upload['name'] ?? null)) {
    $finfo = function_exists('finfo_open') ? finfo_open(FILEINFO_MIME_TYPE) : false;
    foreach ($upload['name'] as $i => $originalname) {
        $code = $upload['error'][$i] ?? UPLOAD_ERR_NO_FILE;
        if ($code === UPLOAD_ERR_NO_FILE) {
            continue;
        }
        if ($code === UPLOAD_ERR_INI_SIZE || $code === UPLOAD_ERR_FORM_SIZE) {
            $fehler['dateien'] = 'Eine Datei ist zu groß. Erlaubt sind höchstens 8 MB je Datei.';
            break;
        }
        $tmp = $upload['tmp_name'][$i] ?? '';
        if ($code !== UPLOAD_ERR_OK || !is_string($tmp) || !is_uploaded_file($tmp)) {
            $fehler['dateien'] = 'Eine Datei konnte nicht übertragen werden. Bitte versuchen Sie es erneut.';
            break;
        }
        if (count($anhaenge) >= MAX_DATEIEN) {
            $fehler['dateien'] = 'Bitte senden Sie höchstens ' . MAX_DATEIEN . ' Dateien auf einmal.';
            break;
        }
        $groesse = (int) filesize($tmp);
        if ($groesse <= 0 || $groesse > MAX_DATEI_BYTES) {
            $fehler['dateien'] = 'Eine Datei ist zu groß. Erlaubt sind höchstens 8 MB je Datei.';
            break;
        }
        $gesamt += $groesse;
        if ($gesamt > MAX_GESAMT_BYTES) {
            $fehler['dateien'] = 'Die Dateien sind zusammen zu groß. Bitte senden Sie höchstens 20 MB auf einmal.';
            break;
        }
        $typ = $finfo ? (string) finfo_file($finfo, $tmp) : (string) (mime_content_type($tmp) ?: '');
        if (!array_key_exists($typ, ERLAUBTE_TYPEN)) {
            $fehler['dateien'] = 'Bitte senden Sie nur PDF-Dateien oder Fotos (JPG, PNG).';
            break;
        }
        $anhaenge[] = ['pfad' => $tmp, 'typ' => $typ, 'endung' => ERLAUBTE_TYPEN[$typ]];
    }
}

if ($anliegen === 'befund' && !$anhaenge && !isset($fehler['dateien'])) {
    $fehler['dateien'] = 'Bitte wählen Sie mindestens eine Datei aus.';
}

if ($fehler) {
    antworte(false, 422, $fehler);
}

// Anhänge einheitlich benennen, damit sie in der Praxis schnell der richtigen
// Patientenakte zugeordnet werden können: Nachname_Vorname_Geburtsdatum_Nr.pdf
$namensteil = mb_substr(nur_ascii($nachname) . '_' . nur_ascii($vorname), 0, 60) . '_' . $geburt->format('Y-m-d');
foreach ($anhaenge as $nr => $anhang) {
    $anhaenge[$nr]['name'] = $namensteil . '_' . ($nr + 1) . '.' . $anhang['endung'];
}

// ---------------------------------------------------------------- E-Mail aufbauen
$zeilen = [
    'Neue Anfrage über das Formular der Website',
    '',
    'Anliegen:      ' . ANLIEGEN[$anliegen],
    'Name:          ' . $nachname . ', ' . $vorname,
    'Geburtsdatum:  ' . $geburt->format('d.m.Y'),
    'Telefon:       ' . ($telefon !== '' ? $telefon : '–'),
    'E-Mail:        ' . ($email !== '' ? $email : '–'),
    'Versicherung:  ' . ($versicherung !== '' ? $versicherung : '–'),
];
if ($medikamente !== '') {
    $zeilen[] = '';
    $zeilen[] = 'Medikament(e):';
    $zeilen[] = $medikamente;
}
if ($fachrichtung !== '') {
    $zeilen[] = '';
    $zeilen[] = 'Überweisung (Fachrichtung, Anlass):';
    $zeilen[] = $fachrichtung;
}
if ($nachricht !== '') {
    $zeilen[] = '';
    $zeilen[] = 'Nachricht:';
    $zeilen[] = $nachricht;
}
$zeilen[] = '';
$zeilen[] = 'Anhänge: ' . ($anhaenge ? count($anhaenge) . ' (' . implode(', ', array_column($anhaenge, 'name')) . ')' : 'keine');
$zeilen[] = '';
$zeilen[] = 'Datenschutz-Hinweise bestätigt am ' . date('d.m.Y') . ' um ' . date('H:i') . ' Uhr.';
$zeilen[] = 'Diese Nachricht wurde automatisch von der Website erzeugt.';

$text    = implode("\r\n", str_replace("\n", "\r\n", $zeilen));
$grenze  = 'praxis-' . bin2hex(random_bytes(12));
$betreff = kopfzeile_kodieren('[Website] ' . ANLIEGEN[$anliegen] . ' – ' . $nachname . ', ' . $vorname);

$kopf = [
    'From: ' . kopfzeile_kodieren(ABSENDER_NAME) . ' <' . ABSENDER . '>',
    'MIME-Version: 1.0',
    'Content-Type: multipart/mixed; boundary="' . $grenze . '"',
    'X-Mailer: Praxis-Formular',
];
if ($email !== '') {
    $kopf[] = 'Reply-To: ' . $email;
}

/**
 * Schreibt den Nachrichteninhalt (Text + Anhänge) stückweise über $schreibe.
 * Anhänge werden in Blöcken gelesen, deren Länge ein Vielfaches von 57 Bytes
 * ist – so entstehen durchgehend vollständige Base64-Zeilen mit 76 Zeichen.
 */
$inhaltSchreiben = static function (callable $schreibe) use ($grenze, $text, $anhaenge): bool {
    $ok = $schreibe(
        '--' . $grenze . "\r\n"
        . "Content-Type: text/plain; charset=UTF-8\r\n"
        . "Content-Transfer-Encoding: base64\r\n\r\n"
        . chunk_split(base64_encode($text)) . "\r\n"
    );
    foreach ($anhaenge as $anhang) {
        $datei = $ok ? @fopen($anhang['pfad'], 'rb') : false;
        if (!$datei) {
            return false;
        }
        $ok = $schreibe(
            '--' . $grenze . "\r\n"
            . 'Content-Type: ' . $anhang['typ'] . '; name="' . $anhang['name'] . "\"\r\n"
            . "Content-Transfer-Encoding: base64\r\n"
            . 'Content-Disposition: attachment; filename="' . $anhang['name'] . "\"\r\n\r\n"
        );
        while ($ok && !feof($datei)) {
            $block = fread($datei, 57 * 1024);
            if ($block === false) {
                $ok = false;
            } elseif ($block !== '') {
                $ok = $schreibe(chunk_split(base64_encode($block)));
            }
        }
        fclose($datei);
        $ok = $ok && $schreibe("\r\n");
    }
    return $ok && $schreibe('--' . $grenze . "--\r\n");
};

// ---------------------------------------------------------------- Versand
$smtp = $einstellungen['smtp'];
if (is_array($smtp) && !empty($smtp['host']) && !empty($smtp['benutzer']) && !empty($smtp['passwort'])) {
    $absenderdomain = substr((string) strrchr(ABSENDER, '@'), 1);
    $kopfzeilen = implode("\r\n", array_merge([
        'Date: ' . date(DATE_RFC2822),
        'Message-ID: <' . bin2hex(random_bytes(16)) . '@' . $absenderdomain . '>',
        'To: <' . EMPFAENGER . '>',
        'Subject: ' . $betreff,
    ], $kopf));
    $gesendet = smtp_senden($smtp, ABSENDER, EMPFAENGER, $kopfzeilen, $inhaltSchreiben);
} else {
    // Ersatzweg ohne konfiguration.php: PHP mail(). Hier liegt die Nachricht komplett im Speicher.
    $inhalt = '';
    $gesendet = $inhaltSchreiben(static function (string $teil) use (&$inhalt): bool {
        $inhalt .= $teil;
        return true;
    }) && @mail(EMPFAENGER, $betreff, $inhalt, implode("\r\n", $kopf), '-f ' . ABSENDER);
}

if (!$gesendet) {
    antworte(false, 502, ['allgemein' => 'Ihre Anfrage konnte gerade nicht übermittelt werden. Bitte rufen Sie uns an oder schreiben Sie an ' . EMPFAENGER . '.']);
}

antworte(true, 200);
