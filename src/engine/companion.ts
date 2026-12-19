/**
 * The companion: a small launcher button with a radial menu of attack icons,
 * and a transparent layer where the character takes the hit. Shared verbatim
 * by the browser extension and the mobile demo.
 *
 * Behaviour:
 *  - Clicking the launcher fans the six attack icons out around it. Clicking
 *    it again, clicking anywhere else on the page, or Escape folds them back.
 *  - Picking an attack folds the menu at once (no transition) and shows the
 *    character over the page on a transparent, click-through layer. The page
 *    stays fully usable meanwhile. Another attack: open the menu again, or
 *    press 1-6 while focus is still on the launcher.
 *  - When the last attack has played out, the character lingers briefly,
 *    fades and is removed. Nothing needs closing.
 *  - Escape removes everything at once.
 *  - The keyboard shortcut (Ctrl+' by default, see shortcut.ts) does the same
 *    without moving focus out of the page: it fans the menu out, and a 1-6
 *    key pressed within 1.2 s picks the attack instead of being
 *    typed. With no key, a random attack plays; any other key cancels.
 *
 * Lifecycle guarantees:
 *  - While idle only the launcher and the folded menu exist. The only page
 *    listener is the shortcut's keydown, which ignores every other key; with
 *    the shortcut turned off there is none.
 *  - The character layer is built on the first attack and fully disposed
 *    (timers, animations, DOM) when it goes away.
 *  - It never reads page content and makes no network requests.
 */
import { createBadge, createWeapon } from "./art.ts";
import { ATTACKS, attackByKey, type AttackDef, type AttackId } from "./attacks.ts";
import { h } from "./dom.ts";
import {
  ARM_MS,
  DEFAULT_SHORTCUT,
  MODIFIER_KEYS,
  isMacPlatform,
  matchesShortcut,
  shortcutAria,
  shortcutLabel,
  type ShortcutSetting,
} from "./shortcut.ts";
import { createStage, type Stage } from "./stage.ts";
import { CSS } from "./styles.ts";

export const HOST_ID = "bumbo-companion";

/**
 * How long the character stays after its last attack, before fading. Linger
 * plus fade stays under the stage's 1.5 s "sorry" face, so he leaves apologising.
 */
export const LINGER_MS = 1200;
const FADE_MS = 240;

/**
 * Where the attack icons sit around the launcher, in ATTACKS order: angles in
 * degrees in screen coordinates (0 = right, 90 = down). The launcher is in the
 * bottom-right corner, so the fan opens upwards and to the left. Six 44 px
 * icons 27 degrees apart need a radius of at least 44 / (2 sin 13.5°) ≈ 94 px
 * to keep clear of each other; 100 px leaves a small gap. The dock sits
 * 112 px above the bottom inset, so the lowest icon (135°) stays on screen.
 */
const ANGLES = [270, 243, 216, 189, 162, 135] as const;
const RADIUS_PX = 100;

const CAPTION = "No AIs were harmed. Bumbo is a cartoon stunt double; its lines are canned jokes, not real AI output.";

export interface Companion {
  readonly host: HTMLElement;
  readonly isMenuOpen: boolean;
  /** Whether the character is on screen. */
  readonly isShowing: boolean;
  openMenu(): void;
  closeMenu(): void;
  attack(id: AttackId): void;
  /** Remove the character and fold the menu immediately. */
  dismiss(): void;
  /** Change the keyboard shortcut; null turns it off. */
  setShortcut(s: ShortcutSetting): void;
  destroy(): void;
}

export interface CompanionOptions {
  /** Initial keyboard shortcut; null for none. Default: DEFAULT_SHORTCUT. */
  readonly shortcut?: ShortcutSetting;
}

export function mountCompanion(doc: Document, opts: CompanionOptions = {}): Companion {
  const view = doc.defaultView;
  if (!view) throw new Error("mountCompanion needs a document with a window");
  const win: Window & typeof globalThis = view;
  doc.getElementById(HOST_ID)?.remove();

  const host = doc.createElement("div");
  host.id = HOST_ID;
  // The host is a zero-size anchor; its fixed-position children do the layout.
  host.style.setProperty("all", "initial", "important");
  host.style.setProperty("position", "fixed", "important");
  host.style.setProperty("width", "0", "important");
  host.style.setProperty("height", "0", "important");
  host.style.setProperty("z-index", "2147483647", "important");

  const shadow = host.attachShadow({ mode: "open" });
  try {
    const sheet = new win.CSSStyleSheet();
    sheet.replaceSync(CSS);
    shadow.adoptedStyleSheets = [sheet];
  } catch {
    shadow.appendChild(h(doc, "style", undefined, CSS));
  }

  const reducedQuery = win.matchMedia("(prefers-reduced-motion: reduce)");

  const launcher = h(
    doc,
    "button",
    {
      class: "launcher",
      type: "button",
      "aria-label": "Bumbo: beat a cartoon bot",
      "aria-haspopup": "menu",
      "aria-expanded": "false",
      "aria-controls": "bumbo-attacks",
    },
    createBadge(doc),
  );
  const menu = h(doc, "div", { class: "menu", id: "bumbo-attacks", role: "menu", "aria-label": "Attacks" });
  const items: HTMLButtonElement[] = [];
  ATTACKS.forEach((attack, i) => {
    const angle = ANGLES[i] ?? 270;
    const rad = (angle * Math.PI) / 180;
    const item = h(
      doc,
      "button",
      {
        // The label of a near-vertical item goes above it; the others' go to
        // the left, where the fan leaves room.
        class: angle > 255 && angle < 285 ? "item tip-up" : "item",
        type: "button",
        role: "menuitem",
        tabindex: "-1",
        "data-attack": attack.id,
        "aria-label": attack.name,
        "aria-keyshortcuts": attack.key,
      },
      createWeapon(doc, attack.weapon),
      h(doc, "span", { class: "tip", "aria-hidden": "true" }, `${attack.label} · ${attack.key}`),
    );
    item.style.setProperty("--x", `${(Math.cos(rad) * RADIUS_PX).toFixed(1)}px`);
    item.style.setProperty("--y", `${(Math.sin(rad) * RADIUS_PX).toFixed(1)}px`);
    item.style.setProperty("--i", String(i));
    item.addEventListener("click", () => strike(attack));
    items.push(item);
    menu.appendChild(item);
  });
  // The keyboard shortcut, printed under the launcher so it can be found.
  // Decorative for assistive tech: the launcher carries aria-keyshortcuts.
  const keyHint = h(doc, "span", { class: "key-hint", "aria-hidden": "true" });
  const dock = h(doc, "div", { class: "dock", "data-open": "false" }, launcher, keyHint, menu);
  const live = h(doc, "div", { class: "sr", "aria-live": "polite" });
  const root = h(doc, "div", { class: "root" }, dock, live);
  shadow.appendChild(root);

  let menuOpen = false;
  let show: { layer: HTMLElement; stage: Stage } | null = null;
  let hideTimer: number | undefined;
  let fade: Animation | null = null;
  let listening = false;
  let armed = false;
  let armTimer: number | undefined;

  function arm(): void {
    armed = true;
    dock.setAttribute("data-armed", "true");
    win.clearTimeout(armTimer);
    armTimer = win.setTimeout(() => {
      // No choice made in time: surprise attack.
      const pick = ATTACKS[Math.floor(Math.random() * ATTACKS.length)];
      disarm();
      if (pick) strike(pick);
    }, ARM_MS);
  }

  function disarm(): void {
    win.clearTimeout(armTimer);
    armTimer = undefined;
    if (!armed) return;
    armed = false;
    dock.removeAttribute("data-armed");
  }

  /** `snap` folds without the closing transition. */
  function setMenu(open: boolean, snap = false): void {
    if (open === menuOpen) return;
    menuOpen = open;
    if (snap) dock.setAttribute("data-snap", "");
    else dock.removeAttribute("data-snap");
    dock.setAttribute("data-open", String(open));
    launcher.setAttribute("aria-expanded", String(open));
    if (!open) disarm();
    // Folded items are hidden; do not leave keyboard focus on one.
    if (!open && items.includes(shadow.activeElement as HTMLButtonElement)) launcher.focus({ preventScroll: true });
    sync();
  }

  function focusItem(i: number): void {
    const n = items.length;
    items[((i % n) + n) % n]?.focus({ preventScroll: true });
  }

  function strike(attack: AttackDef): void {
    setMenu(false, true);
    win.clearTimeout(hideTimer);
    hideTimer = undefined;
    if (fade) {
      fade.cancel();
      fade = null;
    }
    if (!show) {
      const combo = h(doc, "span", { class: "combo", hidden: true });
      const stage = createStage(doc, {
        prefersReducedMotion: () => reducedQuery.matches,
        onImpact({ attack: a, quip, combo: n }) {
          live.textContent = `${a.name}. Bumbo says: ${quip}`;
          combo.hidden = n < 2;
          combo.textContent = `×${n} combo`;
        },
        onIdle: scheduleHide,
      });
      const layer = h(
        doc,
        "div",
        { class: "layer", "aria-hidden": "true" },
        h(doc, "div", { class: "scene" }, stage.el, combo, h(doc, "p", { class: "caption" }, CAPTION)),
      );
      // Attach before attacking so the first frame is already on screen.
      root.insertBefore(layer, dock);
      show = { layer, stage };
    }
    show.stage.attack(attack.id);
    sync();
  }

  function scheduleHide(): void {
    win.clearTimeout(hideTimer);
    hideTimer = win.setTimeout(() => {
      hideTimer = undefined;
      if (!show) return;
      if (reducedQuery.matches) {
        teardown();
        return;
      }
      const anim = show.layer.animate([{ opacity: 1 }, { opacity: 0 }], { duration: FADE_MS, easing: "ease-in", fill: "forwards" });
      fade = anim;
      anim.addEventListener("finish", () => {
        if (fade !== anim) return;
        fade = null;
        teardown();
      });
    }, LINGER_MS);
  }

  /** Removes the character, if shown, and folds the menu. */
  function teardown(): void {
    win.clearTimeout(hideTimer);
    hideTimer = undefined;
    if (fade) {
      fade.cancel();
      fade = null;
    }
    const s = show;
    show = null;
    if (s) {
      s.stage.dispose();
      s.layer.remove();
    }
    setMenu(false);
    sync();
  }

  // Page-level listeners exist only while the menu is open or the character
  // is on screen.
  const onWindowKeyDown = (e: KeyboardEvent): void => {
    if (e.key !== "Escape") return;
    e.preventDefault();
    e.stopImmediatePropagation();
    teardown();
  };
  const onPointerDown = (e: PointerEvent): void => {
    // A press elsewhere folds the menu and is passed on to the page untouched.
    if (!e.composedPath().includes(host)) setMenu(false);
  };
  function sync(): void {
    const active = menuOpen || show !== null;
    if (active === listening) return;
    listening = active;
    if (active) {
      win.addEventListener("keydown", onWindowKeyDown, true);
      win.addEventListener("pointerdown", onPointerDown, true);
    } else {
      win.removeEventListener("keydown", onWindowKeyDown, true);
      win.removeEventListener("pointerdown", onPointerDown, true);
    }
  }

  // The shortcut works from anywhere on the page, so this one listener stays
  // installed. It acts on the shortcut itself and, while armed, on the next
  // non-modifier key; everything else passes through untouched.
  let shortcut: ShortcutSetting = null;
  const mac = isMacPlatform(win.navigator);
  const onShortcutKey = (e: KeyboardEvent): void => {
    if (shortcut && matchesShortcut(shortcut, e)) {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (!e.repeat) {
        setMenu(true);
        arm();
      }
      return;
    }
    if (!armed || MODIFIER_KEYS.has(e.key)) return;
    disarm();
    const attack = e.ctrlKey || e.metaKey || e.altKey ? undefined : attackByKey(e.key);
    if (!attack) return; // any other key ends the wait and reaches the page as usual
    e.preventDefault();
    e.stopImmediatePropagation();
    strike(attack);
  };
  function setShortcut(next: ShortcutSetting): void {
    if (shortcut === null && next !== null) win.addEventListener("keydown", onShortcutKey, true);
    if (shortcut !== null && next === null) {
      win.removeEventListener("keydown", onShortcutKey, true);
      disarm();
    }
    shortcut = next;
    if (next) {
      launcher.setAttribute("aria-keyshortcuts", shortcutAria(next));
      launcher.title = `Bumbo (${shortcutLabel(next, mac)}, then 1-6)`;
      keyHint.textContent = shortcutLabel(next, mac);
      keyHint.hidden = false;
    } else {
      launcher.removeAttribute("aria-keyshortcuts");
      launcher.title = "Bumbo";
      keyHint.textContent = "";
      keyHint.hidden = true;
    }
  }
  setShortcut(opts.shortcut === undefined ? DEFAULT_SHORTCUT : opts.shortcut);

  launcher.addEventListener("click", (e) => {
    if (menuOpen) {
      setMenu(false);
      return;
    }
    setMenu(true);
    if (e.detail === 0) focusItem(0); // opened from the keyboard
  });

  // Keys pressed while focus is inside the companion.
  root.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const index = items.indexOf(e.target as HTMLButtonElement);
    const attack = attackByKey(e.key);
    let handled = true;
    if (attack) {
      if (!e.repeat) strike(attack);
    } else if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      setMenu(true);
      focusItem(index + 1);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      setMenu(true);
      focusItem(index < 0 ? items.length - 1 : index - 1);
    } else if (menuOpen && e.key === "Home") {
      focusItem(0);
    } else if (menuOpen && e.key === "End") {
      focusItem(items.length - 1);
    } else {
      handled = false;
    }
    if (handled) e.preventDefault();
    // Keys typed into the companion are not page shortcuts.
    e.stopPropagation();
  });

  // Focus leaving the companion folds the menu, as a click elsewhere does.
  root.addEventListener("focusout", (e) => {
    const next = e.relatedTarget as Node | null;
    if (next && shadow.contains(next)) return;
    setMenu(false);
  });

  (doc.body ?? doc.documentElement).appendChild(host);

  return {
    host,
    get isMenuOpen() {
      return menuOpen;
    },
    get isShowing() {
      return show !== null;
    },
    openMenu: () => setMenu(true),
    closeMenu: () => setMenu(false),
    attack(id) {
      const def = ATTACKS.find((a) => a.id === id);
      if (def) strike(def);
    },
    dismiss: teardown,
    setShortcut,
    destroy() {
      teardown();
      setShortcut(null);
      host.remove();
    },
  };
}
