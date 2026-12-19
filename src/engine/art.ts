/**
 * Original vector artwork, drawn in code for this project (MIT, see
 * ASSETS.md). No third-party or brand artwork is used.
 *
 * The character, "Bumbo", is a floating speech-bubble robot with a display
 * face, an antenna and a bow tie. It is deliberately not modelled on any AI
 * provider's logo or mascot.
 */
import { s } from "./dom.ts";

export type Face = "smug" | "scared" | "hit" | "dizzy" | "sorry";
export const FACES: readonly Face[] = ["smug", "scared", "hit", "dizzy", "sorry"];

const INK = "#161b2e";
const BODY = "#8be3c9";
const BODY_SHADE = "#5fc7aa";
const SCREEN = "#14263b";
const GLOW = "#eafff8";
const CORAL = "#ff6b6b";
const BLUSH = "#ff8fa3";
const DROP = "#9ad8ff";

const line = { fill: "none", stroke: GLOW, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" };

function spiral(cx: number, cy: number, turns: number, maxR: number): string {
  const pts: string[] = [];
  const steps = 40;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = t * turns * Math.PI * 2;
    const r = t * maxR;
    pts.push(`${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`);
  }
  return "M" + pts.join(" L");
}

function star(cx: number, cy: number, r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 === 0 ? r : r * 0.45;
    pts.push(`${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`);
  }
  return pts.join(" ");
}

function sweat(doc: Document, x: number, y: number): SVGElement {
  return s(doc, "path", {
    d: `M${x} ${y} q9 14 0 20 q-9 -6 0 -20 Z`,
    fill: DROP,
    stroke: INK,
    "stroke-width": 3,
    "stroke-linejoin": "round",
  });
}

function face(doc: Document, name: Face, ...children: SVGElement[]): SVGElement {
  return s(doc, "g", { class: `face face-${name}` }, ...children);
}

export function createCharacter(doc: Document): SVGElement {
  const worriedBrows = [
    s(doc, "path", { ...line, d: "M60 80 L86 71" }),
    s(doc, "path", { ...line, d: "M140 80 L114 71" }),
  ];
  const brows = () => worriedBrows.map((b) => b.cloneNode(true) as SVGElement);

  return s(
    doc,
    "svg",
    { class: "char", viewBox: "0 0 200 200", "data-face": "smug", "aria-hidden": "true", focusable: "false" },
    // antenna
    s(doc, "path", { d: "M100 42 V20", stroke: INK, "stroke-width": 7, "stroke-linecap": "round" }),
    s(doc, "circle", { cx: 100, cy: 14, r: 9, fill: CORAL, stroke: INK, "stroke-width": 5 }),
    // ear bolts
    s(doc, "rect", { x: 10, y: 84, width: 20, height: 32, rx: 8, fill: BODY_SHADE, stroke: INK, "stroke-width": 5 }),
    s(doc, "rect", { x: 170, y: 84, width: 20, height: 32, rx: 8, fill: BODY_SHADE, stroke: INK, "stroke-width": 5 }),
    // speech-bubble body with tail
    s(doc, "path", {
      d: "M64 40 H136 A40 40 0 0 1 176 80 V120 A40 40 0 0 1 136 160 H96 L52 192 L62 160 A40 40 0 0 1 24 120 V80 A40 40 0 0 1 64 40 Z",
      fill: BODY,
      stroke: INK,
      "stroke-width": 6,
      "stroke-linejoin": "round",
    }),
    s(doc, "path", {
      d: "M40 122 A40 40 0 0 0 66 152 H134 A40 40 0 0 0 166 124",
      fill: "none",
      stroke: BODY_SHADE,
      "stroke-width": 7,
      "stroke-linecap": "round",
    }),
    // display
    s(doc, "rect", { x: 42, y: 56, width: 116, height: 86, rx: 28, fill: SCREEN, stroke: INK, "stroke-width": 5 }),
    // bow tie
    s(doc, "path", {
      d: "M124 160 L104 148 V172 Z M124 160 L144 148 V172 Z",
      fill: CORAL,
      stroke: INK,
      "stroke-width": 4,
      "stroke-linejoin": "round",
    }),
    s(doc, "circle", { cx: 124, cy: 160, r: 5.5, fill: CORAL, stroke: INK, "stroke-width": 4 }),

    face(
      doc,
      "smug",
      s(doc, "path", { d: "M62 92 A12 12 0 0 0 86 92 Z", fill: GLOW }),
      s(doc, "path", { d: "M114 92 A12 12 0 0 0 138 92 Z", fill: GLOW }),
      s(doc, "path", { ...line, d: "M60 84 H88" }),
      s(doc, "path", { ...line, d: "M112 76 L140 82" }),
      s(doc, "path", { ...line, d: "M84 120 Q106 134 124 114" }),
    ),
    face(
      doc,
      "scared",
      ...brows(),
      s(doc, "circle", { ...line, cx: 74, cy: 96, r: 11 }),
      s(doc, "circle", { ...line, cx: 126, cy: 96, r: 11 }),
      s(doc, "circle", { cx: 74, cy: 96, r: 3.5, fill: GLOW }),
      s(doc, "circle", { cx: 126, cy: 96, r: 3.5, fill: GLOW }),
      s(doc, "ellipse", { ...line, cx: 100, cy: 126, rx: 7, ry: 8, "stroke-width": 5 }),
      sweat(doc, 166, 44),
    ),
    face(
      doc,
      "hit",
      s(doc, "path", { ...line, d: "M62 84 L84 94 L62 104" }),
      s(doc, "path", { ...line, d: "M138 84 L116 94 L138 104" }),
      s(doc, "path", { d: "M82 118 Q100 108 118 118 Q112 136 100 136 Q88 136 82 118 Z", fill: GLOW }),
      s(doc, "polygon", { points: star(160, 40, 13), fill: "#ffd84d", stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }),
      s(doc, "polygon", { points: star(34, 52, 9), fill: "#ffd84d", stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }),
    ),
    face(
      doc,
      "dizzy",
      s(doc, "path", { ...line, "stroke-width": 4.5, d: spiral(74, 94, 2.25, 13) }),
      s(doc, "path", { ...line, "stroke-width": 4.5, d: spiral(126, 94, 2.25, 13) }),
      s(doc, "path", { ...line, "stroke-width": 5, d: "M78 124 q5.5 -9 11 0 t11 0 t11 0 t11 0" }),
      s(doc, "path", { d: "M100 127 h14 v8 a7 7 0 0 1 -14 0 Z", fill: BLUSH, stroke: INK, "stroke-width": 3 }),
      s(
        doc,
        "g",
        { class: "orbit" },
        s(doc, "polygon", { class: "tw tw1", points: star(52, 26, 10), fill: "#ffd84d", stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }),
        s(doc, "polygon", { class: "tw tw2", points: star(100, -4, 8), fill: "#ffd84d", stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }),
        s(doc, "polygon", { class: "tw tw3", points: star(150, 26, 10), fill: "#ffd84d", stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }),
      ),
    ),
    face(
      doc,
      "sorry",
      ...brows(),
      s(doc, "circle", { cx: 74, cy: 98, r: 12, fill: GLOW }),
      s(doc, "circle", { cx: 126, cy: 98, r: 12, fill: GLOW }),
      s(doc, "circle", { cx: 75, cy: 95, r: 6, fill: SCREEN }),
      s(doc, "circle", { cx: 127, cy: 95, r: 6, fill: SCREEN }),
      s(doc, "circle", { cx: 77, cy: 93, r: 2, fill: GLOW }),
      s(doc, "circle", { cx: 129, cy: 93, r: 2, fill: GLOW }),
      s(doc, "path", { ...line, "stroke-width": 5, d: "M90 128 Q100 120 110 128" }),
      s(doc, "circle", { cx: 54, cy: 118, r: 6, fill: BLUSH, opacity: 0.85 }),
      s(doc, "circle", { cx: 146, cy: 118, r: 6, fill: BLUSH, opacity: 0.85 }),
      sweat(doc, 166, 44),
    ),
  );
}

export type WeaponArt = "glove-red" | "glove-blue" | "foot" | "hand" | "reindeer" | "mistletoe";

function glove(doc: Document, fill: string, shade: string): SVGElement[] {
  // Points left; the cuff is on the right.
  return [
    s(doc, "rect", { x: 84, y: 36, width: 30, height: 50, rx: 8, fill: "#fff7e6", stroke: INK, "stroke-width": 5 }),
    s(doc, "path", { d: "M94 46 V76 M104 46 V76", stroke: "#d9cfba", "stroke-width": 3, "stroke-linecap": "round" }),
    s(doc, "path", {
      d: "M12 62 C12 34 34 20 58 22 C80 23 92 38 92 60 C92 84 80 100 56 101 C32 102 12 88 12 62 Z",
      fill,
      stroke: INK,
      "stroke-width": 6,
      "stroke-linejoin": "round",
    }),
    s(doc, "path", {
      d: "M44 34 C36 12 68 8 72 30 C73 40 64 46 54 44",
      fill,
      stroke: INK,
      "stroke-width": 6,
      "stroke-linejoin": "round",
      "stroke-linecap": "round",
    }),
    s(doc, "path", { d: "M26 76 C34 90 52 94 68 88", fill: "none", stroke: shade, "stroke-width": 6, "stroke-linecap": "round" }),
    s(doc, "path", { d: "M24 48 C28 40 34 36 40 34", fill: "none", stroke: "#ffffff", "stroke-width": 5, "stroke-linecap": "round", opacity: 0.7 }),
  ];
}

function foot(doc: Document): SVGElement[] {
  // Kicks to the right; the trouser leg enters from the left.
  return [
    s(doc, "path", { d: "M-6 40 L52 44 V82 L-6 90 Z", fill: "#fdfdf5", stroke: INK, "stroke-width": 6, "stroke-linejoin": "round" }),
    s(doc, "path", { d: "M10 50 L40 52 M8 76 L40 72", stroke: "#d6d6c8", "stroke-width": 3, "stroke-linecap": "round" }),
    s(doc, "rect", { x: 46, y: 40, width: 14, height: 46, rx: 5, fill: INK }),
    s(doc, "path", {
      d: "M58 38 H78 C100 38 114 50 114 66 V84 H58 Z",
      fill: "#2b3350",
      stroke: INK,
      "stroke-width": 6,
      "stroke-linejoin": "round",
    }),
    s(doc, "path", { d: "M56 84 H116 V94 H56 Z", fill: "#fff7e6", stroke: INK, "stroke-width": 5, "stroke-linejoin": "round" }),
    s(doc, "path", { d: "M72 48 C88 48 100 54 104 62", fill: "none", stroke: "#56618c", "stroke-width": 5, "stroke-linecap": "round" }),
  ];
}

function hand(doc: Document): SVGElement[] {
  // Open cartoon palm, fingers up, wrist at the bottom right.
  const skin = "#ffd9a0";
  const finger = (x: number, y: number, hgt: number) =>
    s(doc, "rect", { x, y, width: 16, height: hgt, rx: 8, fill: skin, stroke: INK, "stroke-width": 5 });
  return [
    s(doc, "rect", { x: 50, y: 88, width: 32, height: 34, rx: 6, fill: "#fff7e6", stroke: INK, "stroke-width": 5 }),
    finger(28, 20, 50),
    finger(46, 10, 56),
    finger(64, 12, 56),
    finger(82, 24, 48),
    s(doc, "path", {
      d: "M26 58 H100 V84 C100 98 88 104 64 104 C40 104 26 96 26 84 Z",
      fill: skin,
      stroke: INK,
      "stroke-width": 5,
      "stroke-linejoin": "round",
    }),
    s(doc, "path", {
      d: "M28 78 C12 70 6 56 14 50 C22 46 30 58 36 66",
      fill: skin,
      stroke: INK,
      "stroke-width": 5,
      "stroke-linejoin": "round",
      "stroke-linecap": "round",
    }),
    s(doc, "path", { d: "M44 84 C56 92 74 92 86 84", fill: "none", stroke: "#e0b070", "stroke-width": 4, "stroke-linecap": "round" }),
  ];
}

function reindeer(doc: Document): SVGElement[] {
  // A generic cartoon reindeer in a Santa hat, facing left, bucking: the hind leg kicks out
  // to the right, so the hoof (right edge) is the contact point. Original art;
  // it is not modelled on any named character.
  const fur = "#a8693a";
  const belly = "#e9c79a";
  const antler = "#e2b977";
  const leg = (x: number) => [
    s(doc, "path", { d: `M${x} 76 V102`, stroke: INK, "stroke-width": 11, "stroke-linecap": "round" }),
    s(doc, "path", { d: `M${x} 76 V100`, stroke: fur, "stroke-width": 6, "stroke-linecap": "round" }),
    s(doc, "rect", { x: x - 6, y: 100, width: 12, height: 8, rx: 2, fill: INK }),
  ];
  const antlers = "M20 27 L13 9 M15 15 L6 12 M14 12 L13 4 M27 27 L32 8 M31 14 L40 10 M32 9 L36 2";
  return [
    // antlers: an ink outline under a lighter stroke
    s(doc, "path", { d: antlers, fill: "none", stroke: INK, "stroke-width": 9, "stroke-linecap": "round", "stroke-linejoin": "round" }),
    s(doc, "path", { d: antlers, fill: "none", stroke: antler, "stroke-width": 4.5, "stroke-linecap": "round", "stroke-linejoin": "round" }),
    ...leg(40),
    ...leg(52),
    // hind leg, kicking out straight to the right
    s(doc, "path", { d: "M74 70 L108 62", stroke: INK, "stroke-width": 14, "stroke-linecap": "round" }),
    s(doc, "path", { d: "M74 70 L106 62.5", stroke: fur, "stroke-width": 8.5, "stroke-linecap": "round" }),
    s(doc, "path", { d: "M106 52 L118 50 L119 72 L108 72 Z", fill: INK, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }),
    // body and neck
    s(doc, "path", {
      d: "M30 58 C30 46 44 44 60 46 C78 47 88 52 88 64 C88 76 76 80 58 80 C42 80 30 74 30 58 Z",
      fill: fur,
      stroke: INK,
      "stroke-width": 5,
      "stroke-linejoin": "round",
    }),
    s(doc, "path", { d: "M40 74 C50 79 66 79 78 75", fill: "none", stroke: belly, "stroke-width": 5, "stroke-linecap": "round" }),
    s(doc, "path", { d: "M84 52 C92 46 98 50 92 58 Z", fill: "#fffaf0", stroke: INK, "stroke-width": 4, "stroke-linejoin": "round" }),
    s(doc, "path", { d: "M32 56 L22 34 L36 32 L44 50 Z", fill: fur, stroke: INK, "stroke-width": 5, "stroke-linejoin": "round" }),
    // head, ear, eye and nose
    s(doc, "path", { d: "M33 28 C38 22 46 24 44 30 C42 33 37 33 33 31 Z", fill: fur, stroke: INK, "stroke-width": 4, "stroke-linejoin": "round" }),
    s(doc, "path", {
      d: "M34 34 C34 24 26 22 18 26 C10 29 4 34 6 40 C8 45 16 45 24 43 C30 42 34 40 34 34 Z",
      fill: fur,
      stroke: INK,
      "stroke-width": 5,
      "stroke-linejoin": "round",
    }),
    s(doc, "path", { d: "M8 40 C12 43 18 43 22 41", fill: "none", stroke: belly, "stroke-width": 3.5, "stroke-linecap": "round" }),
    // shiny red nose
    s(doc, "circle", { cx: 7, cy: 36, r: 5.5, fill: "#ef2b2b", stroke: INK, "stroke-width": 2.5 }),
    s(doc, "circle", { cx: 5.4, cy: 34.2, r: 1.6, fill: "#ffffff", opacity: 0.85 }),
    s(doc, "path", { d: "M17 35 q3 -3.5 6 0", fill: "none", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }),
    // Santa hat: red, drooping tip with a white pompom, white fur brim
    s(doc, "path", {
      d: "M14 24 C16 11 28 3 40 5 C46 6 50 11 50 17 C46 14 42 13 39 15 C38 19 37 22 36 24 Z",
      fill: "#e23b3b",
      stroke: INK,
      "stroke-width": 4,
      "stroke-linejoin": "round",
    }),
    s(doc, "path", { d: "M22 15 C26 10 31 8 36 8", fill: "none", stroke: "#ff8a8a", "stroke-width": 3, "stroke-linecap": "round" }),
    s(doc, "rect", { x: 11, y: 21, width: 28, height: 7, rx: 3.5, transform: "rotate(-6 25 24)", fill: "#ffffff", stroke: INK, "stroke-width": 3.5 }),
    s(doc, "circle", { cx: 50, cy: 19, r: 5.5, fill: "#ffffff", stroke: INK, "stroke-width": 3.5 }),
    // red scarf with a gold jingle bell
    s(doc, "path", { d: "M26 40 L42 36 L45 44 L29 48 Z", fill: CORAL, stroke: INK, "stroke-width": 4, "stroke-linejoin": "round" }),
    s(doc, "path", { d: "M40 42 L50 56 L43 58 L36 46 Z", fill: CORAL, stroke: INK, "stroke-width": 4, "stroke-linejoin": "round" }),
    s(doc, "circle", { cx: 33, cy: 51, r: 5.5, fill: "#ffd84d", stroke: INK, "stroke-width": 3 }),
    s(doc, "path", { d: "M30 52 H36", stroke: INK, "stroke-width": 2, "stroke-linecap": "round" }),
  ];
}

function mistletoe(doc: Document): SVGElement[] {
  // A bunch of mistletoe hanging from a red ribbon bow; the berry cluster at
  // the bottom is the contact point. Original art.
  const leafGreen = "#4caf50";
  const vein = "#2e7d32";
  const leaf = (cx: number, cy: number, r: number) => [
    s(doc, "ellipse", { cx, cy, rx: 7, ry: 18, transform: `rotate(${r} ${cx} ${cy})`, fill: leafGreen, stroke: INK, "stroke-width": 4 }),
    s(doc, "path", { d: `M${cx} ${cy - 12} V${cy + 12}`, transform: `rotate(${r} ${cx} ${cy})`, stroke: vein, "stroke-width": 2.5, "stroke-linecap": "round" }),
  ];
  const berry = (cx: number, cy: number) => [
    s(doc, "circle", { cx, cy, r: 6, fill: "#fffdf5", stroke: INK, "stroke-width": 3.5 }),
    s(doc, "circle", { cx: cx - 1.8, cy: cy - 1.8, r: 1.6, fill: "#ffffff" }),
  ];
  return [
    // stems
    s(doc, "path", { d: "M60 26 C58 44 50 56 42 66 M60 26 C62 44 70 56 78 66 M60 26 V74", fill: "none", stroke: INK, "stroke-width": 7, "stroke-linecap": "round" }),
    s(doc, "path", { d: "M60 26 C58 44 50 56 42 66 M60 26 C62 44 70 56 78 66 M60 26 V74", fill: "none", stroke: "#8bc34a", "stroke-width": 3, "stroke-linecap": "round" }),
    ...leaf(36, 58, 52),
    ...leaf(84, 58, -52),
    ...leaf(42, 78, 24),
    ...leaf(78, 78, -24),
    ...leaf(50, 44, 70),
    ...leaf(70, 44, -70),
    ...berry(53, 84),
    ...berry(67, 84),
    ...berry(60, 94),
    ...berry(60, 76),
    // ribbon bow
    s(doc, "path", { d: "M60 22 L40 10 L42 32 Z M60 22 L80 10 L78 32 Z", fill: CORAL, stroke: INK, "stroke-width": 4, "stroke-linejoin": "round" }),
    s(doc, "path", { d: "M57 26 L50 42 L56 40 Z M63 26 L70 42 L64 40 Z", fill: CORAL, stroke: INK, "stroke-width": 3.5, "stroke-linejoin": "round" }),
    s(doc, "circle", { cx: 60, cy: 22, r: 6, fill: CORAL, stroke: INK, "stroke-width": 4 }),
  ];
}

export function createWeapon(doc: Document, art: WeaponArt): SVGElement {
  const parts =
    art === "glove-red"
      ? glove(doc, "#ef4444", "#b91c1c")
      : art === "glove-blue"
        ? glove(doc, "#3b82f6", "#1d4ed8")
        : art === "foot"
          ? foot(doc)
          : art === "reindeer"
            ? reindeer(doc)
            : art === "mistletoe"
              ? mistletoe(doc)
              : hand(doc);
  const inner = s(doc, "g", art === "glove-blue" ? { transform: "rotate(90 60 60)" } : undefined, ...parts);
  return s(doc, "svg", { class: "weapon-art", viewBox: "0 0 120 120", "aria-hidden": "true", focusable: "false" }, inner);
}

/** Spiky comic burst that sits behind the impact word. */
export function createBurst(doc: Document): SVGElement {
  const pts: string[] = [];
  const spikes = 14;
  for (let i = 0; i < spikes * 2; i++) {
    const a = (i * Math.PI) / spikes;
    const r = i % 2 === 0 ? 58 : 36 + (i % 4 === 1 ? 6 : 0);
    pts.push(`${(60 + Math.cos(a) * r).toFixed(1)},${(60 + Math.sin(a) * r).toFixed(1)}`);
  }
  return s(
    doc,
    "svg",
    { class: "burst-art", viewBox: "0 0 120 120", "aria-hidden": "true", focusable: "false" },
    s(doc, "polygon", { points: pts.join(" "), fill: "#ffd84d", stroke: INK, "stroke-width": 4, "stroke-linejoin": "round" }),
  );
}

/** Small face used on the launcher button and as the extension icon. */
export function createBadge(doc: Document): SVGElement {
  return s(
    doc,
    "svg",
    { class: "badge-art", viewBox: "0 0 200 200", "aria-hidden": "true", focusable: "false" },
    s(doc, "path", { d: "M100 42 V20", stroke: INK, "stroke-width": 9, "stroke-linecap": "round" }),
    s(doc, "circle", { cx: 100, cy: 14, r: 11, fill: CORAL, stroke: INK, "stroke-width": 6 }),
    s(doc, "path", {
      d: "M64 40 H136 A40 40 0 0 1 176 80 V120 A40 40 0 0 1 136 160 H96 L52 192 L62 160 A40 40 0 0 1 24 120 V80 A40 40 0 0 1 64 40 Z",
      fill: BODY,
      stroke: INK,
      "stroke-width": 9,
      "stroke-linejoin": "round",
    }),
    s(doc, "rect", { x: 42, y: 56, width: 116, height: 86, rx: 28, fill: SCREEN }),
    s(doc, "path", { ...line, "stroke-width": 9, d: "M62 84 L84 94 L62 104" }),
    s(doc, "path", { ...line, "stroke-width": 9, d: "M138 84 L116 94 L138 104" }),
    s(doc, "path", { ...line, "stroke-width": 8, d: "M84 124 Q100 114 116 124" }),
  );
}
