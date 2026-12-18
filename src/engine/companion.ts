/**
 * The companion: a small launcher button plus the full-viewport overlay that
 * hosts the stage and the attack controls. Shared verbatim by the browser
 * extension and the mobile demo.
 *
 * Lifecycle guarantees:
 *  - Nothing but the launcher exists while closed.
 *  - open() builds the overlay; close() disposes the stage (timers and
 *    animations), removes the overlay subtree and every listener it added,
 *    and returns focus to where it was.
 *  - destroy() additionally removes the launcher and the host element.
 *  - It never reads page content, and makes no network requests.
 */
import { createBadge, createWeapon } from "./art.ts";
import { ATTACKS, attackByKey, type AttackDef } from "./attacks.ts";
import { h } from "./dom.ts";
import { createStage, type Stage } from "./stage.ts";
import { CSS } from "./styles.ts";

export const HOST_ID = "bumbo-companion";

export interface Companion {
  readonly host: HTMLElement;
  readonly isOpen: boolean;
  open(): void;
  close(): void;
  destroy(): void;
}

export interface CompanionOptions {
  /** Product name shown in the overlay title. */
  readonly title?: string;
}

export function mountCompanion(doc: Document, options: CompanionOptions = {}): Companion {
  const view = doc.defaultView;
  if (!view) throw new Error("mountCompanion needs a document with a window");
  const win: Window & typeof globalThis = view;
  const existing = doc.getElementById(HOST_ID);
  if (existing) existing.remove();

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

  const root = h(doc, "div", { class: "root" });
  const launcher = h(
    doc,
    "button",
    { class: "launcher", type: "button", "aria-label": "Open Bumbo, the cartoon punching bot", title: "Bumbo: beat a bot" },
    createBadge(doc),
  );
  root.appendChild(launcher);
  shadow.appendChild(root);

  const reducedQuery = win.matchMedia("(prefers-reduced-motion: reduce)");
  let session: { overlay: HTMLElement; stage: Stage; teardown: () => void; returnFocus: Element | null } | null = null;

  function open(): void {
    if (session) return;
    const returnFocus = doc.activeElement;

    const live = h(doc, "div", { class: "sr", "aria-live": "polite" });
    const combo = h(doc, "span", { class: "combo", hidden: true });
    const stage = createStage(doc, {
      prefersReducedMotion: () => reducedQuery.matches,
      onImpact({ attack, quip, combo: n }) {
        live.textContent = `${attack.name}. Bumbo says: ${quip}`;
        combo.hidden = n < 2;
        combo.textContent = `×${n} combo`;
      },
    });

    const buttons = new Map<string, HTMLButtonElement>();
    const fire = (attack: AttackDef): void => stage.attack(attack.id);
    const controls = h(doc, "div", { class: "controls", role: "group", "aria-label": "Attacks" });
    for (const attack of ATTACKS) {
      const btn = h(
        doc,
        "button",
        { class: "attack", type: "button", "data-attack": attack.id, "aria-label": attack.name, "aria-keyshortcuts": attack.key },
        h(doc, "span", { class: "icon" }, createWeapon(doc, attack.weapon)),
        h(doc, "span", { class: "label" }, attack.label),
        h(doc, "kbd", { "aria-hidden": "true" }, attack.key),
      );
      btn.addEventListener("click", () => fire(attack));
      buttons.set(attack.id, btn);
      controls.appendChild(btn);
    }

    const closeBtn = h(doc, "button", { class: "close", type: "button", "aria-label": "Close Bumbo (Escape)", title: "Close (Esc)" }, "×");
    closeBtn.addEventListener("click", close);

    // Tapping the character itself throws a random attack.
    stage.el.querySelector(".char")?.addEventListener("click", () => {
      const pick = ATTACKS[Math.floor(Math.random() * ATTACKS.length)];
      if (pick) fire(pick);
    });

    const overlay = h(
      doc,
      "div",
      { class: "overlay", role: "dialog", "aria-modal": "true", "aria-label": "Bumbo: beat a cartoon bot" },
      h(doc, "div", { class: "topbar" }, h(doc, "h2", { class: "title" }, options.title ?? "Bumbo"), combo, h(doc, "span", { class: "spacer" }), closeBtn),
      h(doc, "div", { class: "arena" }, stage.el),
      h(
        doc,
        "div",
        { class: "bottom" },
        controls,
        h(
          doc,
          "p",
          { class: "note" },
          "Bumbo is a made-up cartoon. Its lines are canned jokes, not output from any real AI. Independent parody, not affiliated with any AI provider.",
        ),
      ),
      live,
    );

    const focusables = (): HTMLElement[] => [closeBtn, ...buttons.values()];

    const onKeyDown = (e: KeyboardEvent): void => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopImmediatePropagation();
        close();
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "Tab") {
        // Keep focus inside the dialog while it is open.
        const items = focusables();
        const current = shadow.activeElement as HTMLElement | null;
        const i = current ? items.indexOf(current) : -1;
        const next = items[(i + (e.shiftKey ? -1 : 1) + items.length) % items.length];
        e.preventDefault();
        e.stopImmediatePropagation();
        next?.focus();
        return;
      }
      const attack = attackByKey(e.key);
      if (attack) {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (e.repeat) return;
        const btn = buttons.get(attack.id);
        btn?.classList.add("pressed");
        win.setTimeout(() => btn?.classList.remove("pressed"), 110);
        fire(attack);
        return;
      }
      // Other keys must not reach the page behind the modal overlay (many
      // chat pages focus their input on any keypress), unless the event
      // comes from our own buttons (Enter / Space activation).
      if (!e.composedPath().includes(host)) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    };
    // Capture on window so the page's own shortcuts do not fire first.
    win.addEventListener("keydown", onKeyDown, true);

    launcher.hidden = true;
    root.appendChild(overlay);
    session = {
      overlay,
      stage,
      returnFocus,
      teardown: () => win.removeEventListener("keydown", onKeyDown, true),
    };
    buttons.get(ATTACKS[0]?.id ?? "")?.focus({ preventScroll: true });
  }

  function close(): void {
    const s = session;
    if (!s) return;
    session = null;
    s.teardown();
    s.stage.dispose();
    s.overlay.remove();
    launcher.hidden = false;
    const target = s.returnFocus;
    if (target instanceof win.HTMLElement && target.isConnected && target !== doc.body && target !== host) {
      target.focus({ preventScroll: true });
    } else {
      launcher.focus({ preventScroll: true });
    }
  }

  launcher.addEventListener("click", open);
  (doc.body ?? doc.documentElement).appendChild(host);

  return {
    host,
    get isOpen() {
      return session !== null;
    },
    open,
    close,
    destroy() {
      close();
      launcher.removeEventListener("click", open);
      host.remove();
    },
  };
}
