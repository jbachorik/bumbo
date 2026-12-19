/**
 * Attack definitions: labels, timing and keyframes. Pure data, no DOM.
 *
 * Every attack follows cartoon timing in four beats:
 *   anticipation (0 .. impactAt)  wind-up, the character flinches
 *   impact       (impactAt)       squash, burst, shake
 *   recoil       (after impact)   the exaggerated reaction
 *   recovery     (.. duration)    wobble back to rest
 *
 * Lengths are in `em` of the stage (the stage scales with the viewport) unless
 * a CSS length string such as "80vw" is given, which is how the kick and the
 * uppercut throw the character past the edge of the overlay.
 */
import type { Face, WeaponArt } from "./art.ts";
import type { SequencedAttack } from "./sequencer.ts";

export type AttackId = "punch" | "kick" | "slap" | "uppercut" | "reindeer" | "mistletoe";

export interface Pose {
  /** Milliseconds from the start of the attack. */
  readonly at: number;
  readonly x?: number | string;
  readonly y?: number | string;
  /** Rotation in degrees. */
  readonly r?: number;
  readonly sx?: number;
  readonly sy?: number;
  readonly o?: number;
  /** Easing from this pose to the next one. */
  readonly ease?: string;
}

export interface AttackDef extends SequencedAttack {
  readonly id: AttackId;
  /** Short visible button label. */
  readonly label: string;
  /** Full accessible name. */
  readonly name: string;
  /** Keyboard shortcut while the overlay is open. */
  readonly key: string;
  /** Comic word shown in the impact burst. */
  readonly word: string;
  readonly weapon: WeaponArt;
  readonly weaponPoses: readonly Pose[];
  readonly actorPoses: readonly Pose[];
  /** Face changes, as [ms, face]. The engine applies "sorry" at the end. */
  readonly faces: readonly (readonly [number, Face])[];
  /** Where the burst appears, in em from the stage centre. */
  readonly burst: { readonly x: number; readonly y: number };
  /** Stage shake amplitude in em. */
  readonly shake: number;
  /** Weapon pose used for the reduced-motion variant (static, at contact). */
  readonly contact: Pose;
}

const OUT = "cubic-bezier(.16,.84,.3,1)";
const IN = "cubic-bezier(.6,0,.9,.4)";
const SNAP = "cubic-bezier(.7,0,1,.6)";

export const ATTACKS: readonly AttackDef[] = [
  {
    id: "punch",
    label: "Punch",
    name: "Boxing-glove punch",
    key: "1",
    word: "POW!",
    weapon: "glove-red",
    impactAt: 260,
    duration: 980,
    burst: { x: 3, y: -7 },
    shake: 0.7,
    contact: { at: 0, x: 9 },
    weaponPoses: [
      { at: 0, x: 34, o: 0, ease: OUT },
      { at: 100, x: 21, o: 1, ease: "ease-in-out" },
      { at: 205, x: 27, y: -0.6, sx: 0.9, sy: 1.1, ease: SNAP },
      { at: 260, x: 8.5, sx: 1.22, sy: 0.84, ease: OUT },
      { at: 350, x: 10.5, ease: "ease-in" },
      { at: 620, x: 22, o: 1, ease: "ease-in" },
      { at: 780, x: 34, o: 0 },
      { at: 980, x: 34, o: 0 },
    ],
    actorPoses: [
      { at: 0, ease: "ease-out" },
      { at: 205, x: -0.9, r: -4, sx: 0.97, sy: 1.03, ease: SNAP },
      { at: 260, x: -1.2, r: -3, sx: 0.76, sy: 1.18, ease: OUT },
      { at: 400, x: -12, y: -1.2, r: -24, sx: 1.06, sy: 0.96, ease: "ease-in-out" },
      { at: 590, x: 3.2, r: 10, ease: "ease-in-out" },
      { at: 730, x: -1.6, r: -5, ease: "ease-in-out" },
      { at: 860, x: 0.6, r: 2, ease: "ease-in-out" },
      { at: 980 },
    ],
    faces: [
      [0, "scared"],
      [260, "hit"],
      [600, "dizzy"],
    ],
  },
  {
    id: "kick",
    label: "Kick",
    name: "Kung-fu kick",
    key: "2",
    word: "HI-YA!",
    weapon: "foot",
    impactAt: 300,
    duration: 1650,
    burst: { x: -4, y: -6 },
    shake: 0.9,
    contact: { at: 0, x: -9.5, y: 1.5 },
    weaponPoses: [
      { at: 0, x: -36, y: 4, r: -20, o: 0, ease: OUT },
      { at: 110, x: -24, y: 5, r: -24, o: 1, ease: "ease-in-out" },
      { at: 235, x: -28, y: 6, r: -34, ease: SNAP },
      { at: 300, x: -9, y: 1.5, r: 4, sx: 1.18, sy: 0.9, ease: OUT },
      { at: 420, x: -6, y: 1, r: 8, ease: "ease-in" },
      { at: 700, x: -22, y: 4, r: -10, o: 1, ease: "ease-in" },
      { at: 860, x: -36, y: 4, r: -20, o: 0 },
      { at: 1650, x: -36, y: 4, r: -20, o: 0 },
    ],
    // Tumbles out past the right edge, wraps around, and rolls back in from
    // the left. Two poses share t=650 to make the wrap an instant jump. The
    // final rotation is a whole number of turns, so there is no snap at the end.
    actorPoses: [
      { at: 0, ease: "ease-out" },
      { at: 235, x: 0.8, r: 4, sx: 0.97, sy: 1.03, ease: SNAP },
      { at: 300, x: 1.4, r: 6, sx: 0.78, sy: 1.16, ease: "cubic-bezier(.2,.6,.5,1)" },
      { at: 650, x: "85vw", y: -7, r: 560 },
      { at: 650, x: "-85vw", y: -5, r: 560, ease: "cubic-bezier(.1,.5,.4,1)" },
      { at: 1300, x: 2.2, r: 1092, ease: "ease-in-out" },
      { at: 1450, x: -1.2, r: 1074, ease: "ease-in-out" },
      { at: 1650, r: 1080 },
    ],
    faces: [
      [0, "scared"],
      [300, "hit"],
      [650, "dizzy"],
    ],
  },
  {
    id: "slap",
    label: "Slap",
    name: "Slap",
    key: "3",
    word: "SLAP!",
    weapon: "hand",
    impactAt: 170,
    duration: 860,
    burst: { x: 4, y: -7 },
    shake: 0.4,
    contact: { at: 0, x: 7, y: -1, r: -20 },
    weaponPoses: [
      { at: 0, x: 22, y: -9, r: 40, o: 0, ease: OUT },
      { at: 60, x: 16, y: -7, r: 44, o: 1, ease: "ease-in-out" },
      { at: 125, x: 19, y: -8, r: 60, ease: SNAP },
      { at: 170, x: 6, y: -1, r: -18, sx: 1.12, ease: "linear" },
      { at: 270, x: -11, y: 2, r: -62, o: 1, ease: "ease-out" },
      { at: 430, x: -19, y: 5, r: -80, o: 0 },
      { at: 860, x: -19, y: 5, r: -80, o: 0 },
    ],
    // The horizontal scale flips sign to read as the head spinning like a coin.
    actorPoses: [
      { at: 0, ease: "ease-out" },
      { at: 125, x: -0.5, r: -3, ease: SNAP },
      { at: 170, x: -1, r: -8, sx: 0.86, sy: 1.08, ease: "linear" },
      { at: 285, x: -5, y: -0.6, r: -20, sx: -1, ease: "linear" },
      { at: 400, x: -3.5, r: -10, sx: 1, ease: "linear" },
      { at: 500, x: -1.5, r: 6, sx: -1, ease: "ease-out" },
      { at: 620, x: 1.2, r: 9, sx: 1, ease: "ease-in-out" },
      { at: 750, x: -0.6, r: -4, ease: "ease-in-out" },
      { at: 860 },
    ],
    faces: [
      [0, "scared"],
      [170, "hit"],
      [520, "dizzy"],
    ],
  },
  {
    id: "uppercut",
    label: "Uppercut",
    name: "Uppercut",
    key: "4",
    word: "KA-BOOM!",
    weapon: "glove-blue",
    impactAt: 320,
    duration: 1850,
    burst: { x: -7, y: 5 },
    shake: 1.1,
    contact: { at: 0, x: 0.5, y: 10 },
    weaponPoses: [
      { at: 0, x: 2, y: 32, o: 0, ease: OUT },
      { at: 110, x: 2, y: 21, o: 1, ease: "ease-in-out" },
      { at: 255, x: 2.4, y: 25, sx: 1.12, sy: 0.84, ease: SNAP },
      { at: 320, x: 1, y: 9.5, sx: 0.88, sy: 1.22, ease: OUT },
      { at: 450, y: 1.5, ease: "ease-in-out" },
      { at: 700, y: 7, o: 1, ease: "ease-in" },
      { at: 900, x: 2, y: 32, o: 0 },
      { at: 1850, x: 2, y: 32, o: 0 },
    ],
    // Launched clean off the top of the overlay, hangs out of sight, then
    // drops back and splats.
    actorPoses: [
      { at: 0, ease: "ease-out" },
      { at: 255, y: 0.7, sx: 1.06, sy: 0.94, ease: SNAP },
      { at: 320, y: -0.4, sx: 1.24, sy: 0.72, ease: "cubic-bezier(.1,.7,.4,1)" },
      { at: 640, x: 3, y: "-120vh", r: -38, sx: 0.88, sy: 1.18 },
      { at: 1120, x: -2, y: "-120vh", r: 24, sx: 0.94, sy: 1.1, ease: IN },
      { at: 1440, y: 0.4, sx: 0.92, sy: 1.12, ease: "ease-out" },
      { at: 1510, y: 1.6, sx: 1.32, sy: 0.66, ease: "ease-out" },
      { at: 1640, y: -2.6, sx: 0.94, sy: 1.08, ease: "ease-in" },
      { at: 1760, y: 0.3, sx: 1.06, sy: 0.94, ease: "ease-out" },
      { at: 1850 },
    ],
    faces: [
      [0, "scared"],
      [320, "hit"],
      [1120, "scared"],
      [1510, "dizzy"],
    ],
  },
  {
    id: "reindeer",
    label: "Reindeer",
    name: "Reindeer kick",
    key: "5",
    word: "JINGLE!",
    weapon: "reindeer",
    impactAt: 330,
    duration: 1700,
    burst: { x: -4, y: -5 },
    shake: 1,
    contact: { at: 0, x: -10, y: 1 },
    // Trots in, lowers its head, bucks with the hind leg and trots off.
    weaponPoses: [
      { at: 0, x: -36, y: 1, o: 0, ease: OUT },
      { at: 120, x: -25, y: 1, r: 2, o: 1, ease: "ease-in-out" },
      { at: 260, x: -27, y: 1.5, r: -12, sx: 0.94, ease: SNAP },
      { at: 330, x: -9.5, y: 1, r: -4, sx: 1.12, sy: 0.92, ease: OUT },
      { at: 460, x: -7.5, y: 0.6, r: 0, ease: "ease-in" },
      { at: 760, x: -22, y: 1, r: 4, o: 1, ease: "ease-in" },
      { at: 920, x: -36, y: 1, o: 0 },
      { at: 1700, x: -36, y: 1, o: 0 },
    ],
    // Sent flying up and away, shrinking towards the sky as if heading for the
    // North Pole, then drops back from the top and splats. Two poses share
    // t=760 to make the jump from "far away" to "straight above" instant;
    // both are off screen.
    actorPoses: [
      { at: 0, ease: "ease-out" },
      { at: 260, x: 0.8, r: 4, sx: 0.97, sy: 1.03, ease: SNAP },
      { at: 330, x: 1.4, r: 8, sx: 0.78, sy: 1.16, ease: "cubic-bezier(.2,.6,.5,1)" },
      { at: 760, x: "45vw", y: "-75vh", r: 420, sx: 0.2, sy: 0.2 },
      { at: 760, x: 1, y: "-120vh", r: -20, ease: IN },
      { at: 1180, y: 0.4, sx: 0.92, sy: 1.12, ease: "ease-out" },
      { at: 1250, y: 1.6, sx: 1.32, sy: 0.66, ease: "ease-out" },
      { at: 1380, y: -2.6, sx: 0.94, sy: 1.08, ease: "ease-in" },
      { at: 1500, y: 0.3, sx: 1.06, sy: 0.94, ease: "ease-out" },
      { at: 1700 },
    ],
    faces: [
      [0, "scared"],
      [330, "hit"],
      [760, "scared"],
      [1250, "dizzy"],
    ],
  },
  {
    id: "mistletoe",
    label: "Mistletoe",
    name: "Mistletoe smash",
    key: "6",
    word: "SMOOCH!",
    weapon: "mistletoe",
    impactAt: 330,
    duration: 1400,
    burst: { x: 5, y: -8 },
    shake: 1,
    contact: { at: 0, y: -9.4 },
    // Dangles in from above, swings back and slams down on the head, then
    // follows the head down while the robot is pressed flat, and lifts away.
    // The berries (bottom of the art) sit 4.3 em below the weapon's centre;
    // the y values put them on top of the squashed head.
    weaponPoses: [
      { at: 0, x: -2, y: -30, r: -30, o: 0, ease: OUT },
      { at: 120, x: -1, y: -20, r: -18, o: 1, ease: "ease-in-out" },
      { at: 260, x: -2, y: -24, r: 16, sx: 0.95, ease: SNAP },
      { at: 330, y: -5, sx: 1.15, sy: 0.85, ease: OUT },
      { at: 450, y: -0.6, r: -4, ease: "ease-in-out" },
      { at: 620, y: -1, r: 4, ease: "ease-in" },
      { at: 760, y: -14, r: 10, o: 1, ease: "ease-in" },
      { at: 900, y: -30, r: 20, o: 0 },
      { at: 1400, y: -30, r: 20, o: 0 },
    ],
    // Squashed into a pancake (the y shift keeps the bottom on the ground),
    // held flat, then springs back up like an accordion.
    actorPoses: [
      { at: 0, ease: "ease-out" },
      { at: 260, y: -0.6, sx: 0.96, sy: 1.05, ease: SNAP },
      { at: 330, y: 3, sx: 1.3, sy: 0.66, ease: OUT },
      { at: 450, y: 5.8, sx: 1.55, sy: 0.36, ease: "ease-in-out" },
      { at: 760, y: 5.6, sx: 1.5, sy: 0.38, ease: "ease-out" },
      { at: 900, y: -3, sx: 0.82, sy: 1.22, ease: "ease-in-out" },
      { at: 1040, y: 0.8, sx: 1.1, sy: 0.9, ease: "ease-in-out" },
      { at: 1200, y: -0.4, sx: 0.97, sy: 1.04, ease: "ease-in-out" },
      { at: 1400 },
    ],
    faces: [
      [0, "scared"],
      [330, "hit"],
      [900, "dizzy"],
    ],
  },
];

export function attackById(id: string): AttackDef | undefined {
  return ATTACKS.find((a) => a.id === id);
}

export function attackByKey(key: string): AttackDef | undefined {
  return ATTACKS.find((a) => a.key === key);
}

/** Timing used when the user prefers reduced motion. */
export const REDUCED_TIMING = { impactAt: 140, duration: 720 } as const;

function len(v: number | string | undefined): string {
  if (v === undefined) return "0em";
  return typeof v === "number" ? `${v}em` : v;
}

export function poseTransform(p: Pose): string {
  return `translate(${len(p.x)}, ${len(p.y)}) rotate(${p.r ?? 0}deg) scale(${p.sx ?? 1}, ${p.sy ?? 1})`;
}

/** Convert poses to Web Animations keyframes. */
export function toKeyframes(poses: readonly Pose[], duration: number, withOpacity: boolean): Keyframe[] {
  return poses.map((p) => {
    const kf: Keyframe = { offset: Math.min(1, p.at / duration), transform: poseTransform(p) };
    if (withOpacity) kf.opacity = p.o ?? 1;
    if (p.ease) kf.easing = p.ease;
    return kf;
  });
}
