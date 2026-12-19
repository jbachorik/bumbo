import type { Page } from "playwright";

export const ATTACK_IDS = ["punch", "kick", "slap", "uppercut", "reindeer", "mistletoe"] as const;

/** Script-driven (Web Animations API) animations inside the companion, i.e. attack motion, not CSS loops or transitions. */
export function attackAnimationCount(page: Page): Promise<number> {
  return page.evaluate(() => {
    const root = document.getElementById("bumbo-companion")?.shadowRoot;
    if (!root) return 0;
    return root.getAnimations().filter((a) => !(a instanceof CSSAnimation) && !(a instanceof CSSTransition)).length;
  });
}

export interface Census {
  hosts: number;
  layers: number;
  stages: number;
  menuOpen: boolean;
  animations: number;
}

/** What exists inside the companion right now. */
export function companionCensus(page: Page): Promise<Census> {
  return page.evaluate(() => {
    const hosts = document.querySelectorAll("#bumbo-companion");
    const root = hosts[0]?.shadowRoot;
    return {
      hosts: hosts.length,
      layers: root?.querySelectorAll(".layer").length ?? -1,
      stages: root?.querySelectorAll(".stage").length ?? -1,
      menuOpen: root?.querySelector(".dock")?.getAttribute("data-open") === "true",
      // Hover/open transitions are not leaks; attack motion and CSS loops are.
      animations: root ? root.getAnimations().filter((a) => !(a instanceof CSSTransition)).length : -1,
    };
  });
}

/** The state with nothing on screen but the launcher. */
export const IDLE: Census = { hosts: 1, layers: 0, stages: 0, menuOpen: false, animations: 0 };

export async function openMenu(page: Page): Promise<void> {
  await page.locator(".launcher").click();
  await waitSettled(page, true);
}

/** Waits until the menu is in the given state and its transitions have finished. */
export function waitSettled(page: Page, open: boolean): Promise<unknown> {
  return page.waitForFunction((open) => {
    const root = document.getElementById("bumbo-companion")?.shadowRoot;
    if (!root || root.querySelector(".dock")?.getAttribute("data-open") !== String(open)) return false;
    const els = [...root.querySelectorAll(".item, .launcher")];
    // Reading computed style first makes the browser start any pending transition.
    for (const el of els) void getComputedStyle(el).transform;
    return els.every((el) => el.getAnimations().length === 0);
  }, open);
}

export async function waitIdle(page: Page): Promise<void> {
  await page.locator('.stage[data-phase="idle"]').waitFor({ timeout: 8000 });
}

/** Waits for the character to leave by itself. */
export async function waitGone(page: Page): Promise<void> {
  await page.locator(".layer").waitFor({ state: "detached", timeout: 10000 });
}

/** Records every expression change of every character, including ones created later. */
export async function recordFaces(page: Page): Promise<void> {
  await page.evaluate(() => {
    const root = document.getElementById("bumbo-companion")!.shadowRoot!;
    const w = window as unknown as { faces: string[] };
    w.faces = [];
    new MutationObserver((records) => {
      for (const r of records) w.faces.push((r.target as Element).getAttribute("data-face")!);
    }).observe(root, { subtree: true, attributes: true, attributeFilter: ["data-face"] });
  });
}

export async function takeFaces(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const w = window as unknown as { faces: string[] };
    const out = w.faces.filter((f, i, all) => f !== all[i - 1]);
    w.faces = [];
    return out;
  });
}

export function activeLabel(page: Page): Promise<string | null> {
  return page.evaluate(() => document.getElementById("bumbo-companion")!.shadowRoot!.activeElement?.getAttribute("aria-label") ?? null);
}
