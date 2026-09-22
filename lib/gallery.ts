export interface Shot {
  id: string;
  name: string;
  /** Pixel size the frame represents (shown as a badge). */
  pw: number;
  ph: number;
  /** Position and width as % of the canvas area. */
  x: number;
  y: number;
  w: number;
  rot: number;
  image: string;
}

const img = (seed: string, w: number, h: number) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

// Placeholder screenshots scattered like frames on a Figma canvas. Swap the
// image URLs for real captures; positions are % of the canvas box.
export const SHOTS: Shot[] = [
  { id: "ledgercore-dashboard", name: "LedgerCore / Dashboard", pw: 1440, ph: 900, x: 2, y: 2, w: 38, rot: -1.5, image: img("shot-ledger", 1440, 900) },
  { id: "nepconn-booking", name: "NEPCONN / Booking", pw: 390, ph: 844, x: 44, y: 0, w: 13, rot: 2, image: img("shot-nepconn", 390, 844) },
  { id: "egards-updates", name: "Egards / Case updates", pw: 1440, ph: 900, x: 60, y: 6, w: 38, rot: 1, image: img("shot-egards", 1440, 900) },
  { id: "hscode-confidence", name: "HSCode / Confidence view", pw: 1600, ph: 1000, x: 8, y: 40, w: 34, rot: 1.5, image: img("shot-hscode", 1600, 1000) },
  { id: "freshway-checkout", name: "Freshway / Checkout", pw: 390, ph: 844, x: 46, y: 36, w: 12, rot: -2, image: img("shot-freshway", 390, 844) },
  { id: "aarawan-home", name: "AarawanTech / Home", pw: 1920, ph: 1080, x: 60, y: 46, w: 36, rot: -1, image: img("shot-aarawan", 1920, 1080) },
  { id: "saasbase-components", name: "SaaSBase / Components", pw: 1200, ph: 900, x: 0, y: 72, w: 30, rot: 2, image: img("shot-saasbase", 1200, 900) },
  { id: "tonalis-workbench", name: "Tonalis / Workbench", pw: 1440, ph: 900, x: 34, y: 74, w: 36, rot: -1.5, image: img("shot-tonalis", 1440, 900) },
];

/** Canvas box proportions (width : height) that fit the shots above. */
export const GALLERY_ASPECT = "1000 / 862";
