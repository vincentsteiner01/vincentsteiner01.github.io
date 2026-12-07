/**
 * Ginkgoblatt als Geometrie – wird zur Build-Zeit berechnet.
 *
 * Dasselbe Blatt trägt die ganze Seite: als zweifarbige Tafel (GinkgoTafel),
 * als Linienzeichnung in den Foto-Platzhaltern (Baustein Foto) und als
 * kleine Marke an den drei Säulen. Der Blattgrund liegt bei 0/0, das Blatt
 * wächst nach oben (negative y-Werte), der Stiel nach unten.
 */

type Punkt = [number, number];

const rad = (grad: number) => (grad * Math.PI) / 180;
const n1 = (wert: number) => String(Math.round(wert * 10) / 10);
const weich = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Glatte Kurve durch alle Punkte (Catmull-Rom als kubische Bézier-Segmente). */
function kurve(pkt: Punkt[]) {
  let d = `M${n1(pkt[0][0])} ${n1(pkt[0][1])}`;
  for (let i = 0; i < pkt.length - 1; i++) {
    const p0 = pkt[i - 1] ?? pkt[i];
    const p1 = pkt[i];
    const p2 = pkt[i + 1];
    const p3 = pkt[i + 2] ?? p2;
    d += `C${n1(p1[0] + (p2[0] - p0[0]) / 6)} ${n1(p1[1] + (p2[1] - p0[1]) / 6)} ${n1(p2[0] - (p3[0] - p1[0]) / 6)} ${n1(p2[1] - (p3[1] - p1[1]) / 6)} ${n1(p2[0])} ${n1(p2[1])}`;
  }
  return d;
}

export interface GinkgoOptionen {
  /** Radius des Fächers */
  R?: number;
  /** halber Öffnungswinkel in Grad */
  spread?: number;
  /** Tiefe der Kerbe (Anteil von R) */
  notch?: number;
  /** Breite der Kerbe in Grad */
  notchW?: number;
  /** Welligkeit des Blattrands, 0 = glatt */
  wave?: number;
  /** Anzahl der Blattadern (gerade Zahl), 0 = keine */
  veinCount?: number;
  /** Länge des Stiels (Anteil von R) */
  stem?: number;
}

export interface GinkgoBlatt {
  /** gesamter Umriss */
  umriss: string;
  /** linke Blatthälfte (geschlossen) */
  haelfteA: string;
  /** rechte Blatthälfte (geschlossen) */
  haelfteB: string;
  adernA: string;
  adernB: string;
  adern: string;
  stiel: string;
}

export function ginkgo({
  R = 200,
  spread = 75,
  notch = 0.36,
  notchW = 2.6,
  wave = 1,
  veinCount = 48,
  stem = 0.6,
}: GinkgoOptionen = {}): GinkgoBlatt {
  const faecher = (t: number) => 0.66 + 0.34 * weich(0, 0.52, t);
  const rand = (phi: number) => {
    const a = Math.abs(phi);
    let v = 1 + wave * (0.026 * Math.sin(rad(phi * 4.7 + 28)) + 0.013 * Math.sin(rad(phi * 10.9 + 100)));
    v *= 0.965 + 0.035 * Math.cos(rad((a - spread * 0.45) * 2.2));
    v *= 1 + 0.085 * Math.pow(a / spread, 1.6);
    const kante = spread - a;
    if (kante < 13) v *= 1 - 0.11 * Math.pow(1 - kante / 13, 2);
    v -= notch * Math.exp(-Math.pow(phi / notchW, 2));
    return R * v;
  };
  const P = (phi: number, r: number): Punkt => [r * Math.sin(rad(phi)), -r * Math.cos(rad(phi))];
  const seite = (s: number) => {
    const pkt: Punkt[] = [];
    const rEnde = rand(s * spread);
    for (let i = 0; i <= 9; i++) {
      const t = i / 9;
      pkt.push(P(s * spread * faecher(t), t * rEnde));
    }
    return pkt;
  };
  const saum = (a: number, b: number) => {
    const pkt: Punkt[] = [];
    let phi = a;
    while (phi < b - 0.4) {
      pkt.push(P(phi, rand(phi)));
      phi += Math.abs(phi) < 9.5 ? 1 : 2.5;
    }
    pkt.push(P(b, rand(b)));
    return pkt;
  };
  const links = seite(-1);
  const rechts = seite(1).reverse();
  const sL = saum(-spread, 0);
  const sR = saum(0, spread);
  const umriss = kurve([...links, ...sL.slice(1), ...sR.slice(1), ...rechts.slice(1)]) + 'Z';
  const haelfteA = kurve([...links, ...sL.slice(1)]) + 'Z';
  const haelfteB = kurve([...sR, ...rechts.slice(1)]) + 'Z';

  let adernA = '';
  let adernB = '';
  const halb = veinCount / 2;
  for (let i = 0; i < veinCount; i++) {
    const phi = -spread * 0.955 + (2 * spread * 0.955 * (i + 0.5)) / veinCount;
    const j = i < halb ? halb - 1 - i : i - halb;
    const stufe = j % 4 === 1 ? 0 : j % 4 === 3 ? 1 : 2;
    const t0 = [0.07, 0.38, 0.64][stufe];
    const schritte = [7, 4, 1][stufe];
    const rEnde = rand(phi) * 0.982;
    const pkt: Punkt[] = [];
    for (let k = 0; k <= schritte; k++) {
      const t = t0 + ((1 - t0) * k) / schritte;
      pkt.push(P(phi * faecher(t), t * rEnde));
    }
    const d =
      schritte === 1
        ? `M${n1(pkt[0][0])} ${n1(pkt[0][1])}L${n1(pkt[1][0])} ${n1(pkt[1][1])}`
        : kurve(pkt);
    if (i < halb) adernA += d;
    else adernB += d;
  }
  const s = R * stem;
  const stiel = `M0 0C${n1(R * 0.005)} ${n1(s * 0.36)} ${n1(-R * 0.03)} ${n1(s * 0.7)} ${n1(-R * 0.09)} ${n1(s)}`;
  return { umriss, haelfteA, haelfteB, adernA, adernB, adern: adernA + adernB, stiel };
}

/** Das große Blatt mit 48 Adern (Tafel und Linienzeichnung). */
export const blatt = ginkgo();
/** viewBox des großen Blatts */
export const BLATT_BOX = { x: -210, y: -216, w: 420, h: 352 } as const;
export const blattViewBox = `${BLATT_BOX.x} ${BLATT_BOX.y} ${BLATT_BOX.w} ${BLATT_BOX.h}`;

/** Ruhigere Linienzeichnung mit weniger Adern – für kleine Platzhalter und Dekor. */
export const blattRuhig = ginkgo({ veinCount: 28, wave: 0.8 });

/** Vereinfachtes Blatt ohne Adern – für kleine Marken (ab ca. 20 px). */
export const blattMarke = ginkgo({ notch: 0.42, notchW: 4.6, wave: 0.6, veinCount: 0, stem: 0.5 });
export const markeViewBox = '-205 -214 410 330';
