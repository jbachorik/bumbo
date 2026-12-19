/**
 * The reusable character + animation engine.
 *
 * `createStage` builds the character, the weapons, the impact burst and the
 * speech bubble inside one element, and plays attacks on it with the Web
 * Animations API. It knows nothing about browser extensions, the launcher or
 * the dialog chrome; the overlay (and anything else) embeds it.
 */
import { createBurst, createCharacter, createWeapon, type Face } from "./art.ts";
import { ATTACKS, REDUCED_TIMING, poseTransform, toKeyframes, type AttackDef, type AttackId } from "./attacks.ts";
import { h } from "./dom.ts";
import { QuipPicker } from "./reactions.ts";
import { AttackSequencer, ComboCounter } from "./sequencer.ts";

export interface StageOptions {
  /** Checked at the start of every attack. */
  readonly prefersReducedMotion: () => boolean;
  /** Called at each impact; used by the overlay for the live region and combo badge. */
  readonly onImpact?: (info: { attack: AttackDef; quip: string; combo: number }) => void;
  /** Called when the last attack has played out and nothing else is queued. */
  readonly onIdle?: () => void;
  readonly random?: () => number;
}

export interface Stage {
  readonly el: HTMLElement;
  attack(id: AttackId): void;
  /** Stops timers and animations. The element can then be removed. */
  dispose(): void;
}

const SORRY_MS = 1500;
const QUIP_MS = 2600;

export function createStage(doc: Document, opts: StageOptions): Stage {
  const win = doc.defaultView;
  if (!win) throw new Error("createStage needs a document with a window");

  const character = createCharacter(doc);
  const actor = h(doc, "div", { class: "actor" }, h(doc, "div", { class: "bob" }, character));
  const shadow = h(doc, "div", { class: "ground-shadow" });
  const weapons = new Map<AttackId, HTMLElement>();
  for (const a of ATTACKS) {
    weapons.set(a.id, h(doc, "div", { class: "weapon", "data-weapon": a.id }, createWeapon(doc, a.weapon)));
  }
  const burstWord = h(doc, "span", { class: "burst-word" });
  const burst = h(doc, "div", { class: "burst" }, createBurst(doc), burstWord);
  const quipText = h(doc, "span", { class: "quip-text" });
  const quip = h(doc, "div", { class: "quip", hidden: true }, quipText);
  // The rig holds everything that moves along the attack's direction. Each
  // attack mirrors it at random, so hits come from either side. The burst and
  // the speech bubble stay outside it, so their text is never mirrored.
  const rig = h(doc, "div", { class: "rig" }, actor, ...weapons.values());
  const shaker = h(doc, "div", { class: "shaker" }, shadow, rig, burst);
  const el = h(doc, "div", { class: "stage", "data-phase": "idle" }, shaker, quip);

  const random = opts.random ?? Math.random;
  const picker = new QuipPicker(undefined, opts.random);
  /** 1: the attack's own direction; -1: mirrored left to right. */
  let side = 1;
  const combo = new ComboCounter();
  const running = new Set<Animation>();
  const faceTimers = new Set<number>();
  let idleTimer: number | undefined;
  let quipTimer: number | undefined;
  let reduced = false;

  const setFace = (f: Face) => character.setAttribute("data-face", f);

  const play = (target: Element, frames: Keyframe[], options: KeyframeAnimationOptions): void => {
    const anim = target.animate(frames, options);
    running.add(anim);
    const done = () => running.delete(anim);
    anim.addEventListener("finish", done);
    anim.addEventListener("cancel", done);
  };

  const stopMotion = (): void => {
    for (const a of [...running]) a.cancel();
    running.clear();
    for (const t of faceTimers) win.clearTimeout(t);
    faceTimers.clear();
  };

  const sequencer = new AttackSequencer<AttackDef>(
    {
      onStart(attack) {
        win.clearTimeout(idleTimer);
        el.setAttribute("data-phase", "anticipation");
        el.setAttribute("data-attack", attack.id);
        // Any previous attack's motion was cancelled, so the actor is at rest
        // (centred and upright) and flipping the rig shows no jump.
        side = random() < 0.5 ? -1 : 1;
        rig.style.transform = side < 0 ? "scaleX(-1)" : "";
        el.setAttribute("data-mirrored", String(side < 0));
        const weapon = weapons.get(attack.id);
        if (!weapon) return;
        if (reduced) {
          setFace("scared");
          play(
            weapon,
            [
              { opacity: 0, transform: poseTransform(attack.contact) },
              { opacity: 1, transform: poseTransform(attack.contact), offset: 0.2 },
              { opacity: 1, transform: poseTransform(attack.contact), offset: 0.7 },
              { opacity: 0, transform: poseTransform(attack.contact) },
            ],
            { duration: attack.duration },
          );
          return;
        }
        for (const [ms, face] of attack.faces) {
          if (ms <= 0) setFace(face);
          else if (ms !== attack.impactAt) {
            const t = win.setTimeout(() => {
              faceTimers.delete(t);
              setFace(face);
            }, ms);
            faceTimers.add(t);
          }
        }
        play(weapon, toKeyframes(attack.weaponPoses, attack.duration, true), { duration: attack.duration });
        play(actor, toKeyframes(attack.actorPoses, attack.duration, false), { duration: attack.duration });
      },
      onImpact(attack) {
        el.setAttribute("data-phase", "recovery");
        setFace("hit");
        const line = picker.next();
        const count = combo.hit(win.performance.now());
        burstWord.textContent = attack.word;
        const at = `translate(${attack.burst.x * side}em, ${attack.burst.y}em)`;
        play(
          burst,
          reduced
            ? [
                { opacity: 0, transform: `${at} scale(1)` },
                { opacity: 1, transform: `${at} scale(1)`, offset: 0.15 },
                { opacity: 1, transform: `${at} scale(1)`, offset: 0.7 },
                { opacity: 0, transform: `${at} scale(1)` },
              ]
            : [
                { opacity: 1, transform: `${at} scale(.3) rotate(-14deg)`, easing: "cubic-bezier(.2,1.6,.4,1)" },
                { opacity: 1, transform: `${at} scale(1.15) rotate(6deg)`, offset: 0.3 },
                { opacity: 1, transform: `${at} scale(1) rotate(-3deg)`, offset: 0.7 },
                { opacity: 0, transform: `${at} scale(1.25) rotate(0deg)` },
              ],
          { duration: reduced ? 520 : 460 },
        );
        if (!reduced && attack.shake > 0) {
          const k = attack.shake;
          play(
            shaker,
            [
              { transform: "translate(0,0)" },
              { transform: `translate(${-k}em, ${k * 0.6}em)` },
              { transform: `translate(${k * 0.8}em, ${-k * 0.5}em)` },
              { transform: `translate(${-k * 0.5}em, ${-k * 0.3}em)` },
              { transform: `translate(${k * 0.3}em, ${k * 0.2}em)` },
              { transform: "translate(0,0)" },
            ],
            { duration: 280, easing: "linear" },
          );
        }
        quipText.textContent = line;
        quip.hidden = false;
        win.clearTimeout(quipTimer);
        quipTimer = win.setTimeout(() => {
          quip.hidden = true;
        }, attack.duration - attack.impactAt + QUIP_MS);
        opts.onImpact?.({ attack, quip: line, combo: count });
      },
      onEnd() {
        el.setAttribute("data-phase", "idle");
        el.removeAttribute("data-attack");
        setFace("sorry");
        idleTimer = win.setTimeout(() => setFace("smug"), SORRY_MS);
        opts.onIdle?.();
      },
      onCancel() {
        stopMotion();
      },
    },
    {
      setTimeout: (fn, ms) => win.setTimeout(fn, ms),
      clearTimeout: (handle) => win.clearTimeout(handle as number),
    },
  );

  return {
    el,
    attack(id) {
      const def = ATTACKS.find((a) => a.id === id);
      if (!def) return;
      // The motion preference is sampled when nothing is playing so one
      // attack never mixes the two styles.
      if (sequencer.phase === "idle") reduced = opts.prefersReducedMotion();
      sequencer.request(reduced ? { ...def, ...REDUCED_TIMING } : def);
    },
    dispose() {
      sequencer.dispose();
      stopMotion();
      win.clearTimeout(idleTimer);
      win.clearTimeout(quipTimer);
    },
  };
}
