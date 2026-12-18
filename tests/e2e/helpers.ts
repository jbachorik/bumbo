import type { Page } from "playwright";

export const ATTACK_IDS = ["punch", "kick", "slap", "uppercut"] as const;

/** Script-driven (Web Animations API) animations inside the companion, i.e. attack motion, not idle CSS loops. */
export function attackAnimationCount(page: Page): Promise<number> {
  return page.evaluate(() => {
    const root = document.getElementById("bumbo-companion")?.shadowRoot;
    if (!root) return 0;
    return root.getAnimations().filter((a) => !(a instanceof CSSAnimation) && !(a instanceof CSSTransition)).length;
  });
}

/** What exists inside the companion's shadow root right now. */
export function companionCensus(page: Page): Promise<{ hosts: number; rootChildren: number; overlays: number; animations: number }> {
  return page.evaluate(() => {
    const hosts = document.querySelectorAll("#bumbo-companion");
    const root = hosts[0]?.shadowRoot;
    return {
      hosts: hosts.length,
      rootChildren: root?.querySelector(".root")?.childElementCount ?? -1,
      overlays: root?.querySelectorAll(".overlay").length ?? -1,
      // Attack animations and CSS loops; the launcher's own hover/focus transition is not a leak.
      animations: root?.getAnimations().filter((x) => !(x instanceof CSSTransition)).length ?? -1,
    };
  });
}

export async function waitIdle(page: Page): Promise<void> {
  await page.locator('.stage[data-phase="idle"]').waitFor({ timeout: 8000 });
}
