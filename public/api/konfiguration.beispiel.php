<?php
/**
 * Vorlage für die Einstellungen des Formular-Endpunkts.
 *
 * So richten Sie den Versand ein:
 * 1. Diese Datei auf dem Server als „konfiguration.php“ kopieren (gleicher Ordner).
 * 2. Im Strato-Kundenbereich ein Postfach für den Versand anlegen
 *    (z. B. website@hausarztpraxis-fuhlsbuettel.de) und Adresse und Passwort
 *    unten eintragen.
 * 3. Prüfen, dass das Empfänger-Postfach (rezepte@…) existiert.
 * 4. Über die Website eine Testanfrage mit Anhang senden.
 *
 * Die Datei konfiguration.php enthält ein Passwort. Sie gehört NICHT in die
 * Versionsverwaltung und ist per .htaccess vor direktem Abruf geschützt.
 *
 * 'erlaubte_hosts' (optional): weitere Adressen, von denen das Formular
 * abgeschickt werden darf – nur der Hostname, ohne https:// und ohne Pfad,
 * z. B. ['test.hausarztpraxis-fuhlsbuettel.de'] für einen Testserver.
 * www.hausarztpraxis-fuhlsbuettel.de und hausarztpraxis-fuhlsbuettel.de sind
 * immer erlaubt. Auf dem Live-Server leer lassen.
 */
return [
    'empfaenger'    => 'rezepte@hausarztpraxis-fuhlsbuettel.de',
    'absender'      => 'website@hausarztpraxis-fuhlsbuettel.de',
    'absender_name' => 'Website Hausarztpraxis Fuhlsbüttel',
    'erlaubte_hosts' => [],
    'smtp' => [
        'host'     => 'smtp.strato.de',
        'port'     => 465,
        'benutzer' => 'website@hausarztpraxis-fuhlsbuettel.de',
        'passwort' => 'HIER-DAS-POSTFACH-PASSWORT-EINTRAGEN',
    ],
];
