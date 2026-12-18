/**
 * Decides what happens when attacks are requested while another is playing.
 *
 * Policy ("land every hit, then cancel into the next"):
 *
 *  - Idle: the attack starts immediately.
 *  - During ANTICIPATION (before the current attack's impact): the request is
 *    buffered. The buffer holds one attack; a newer request replaces it. The
 *    buffered attack starts `followThroughMs` after the impact, so the hit
 *    that was already winding up always lands and is visible.
 *  - During RECOIL / RECOVERY (after impact): the current attack is
 *    interrupted and the new one starts immediately.
 *
 * Consequences: input is never dropped silently except by a newer input,
 * at most one attack is pending, and mashing a button yields a steady chain
 * of impacts instead of a pile-up or a queue that keeps playing after the
 * user stopped.
 *
 * The class is DOM-free and takes its timer functions as arguments, so it is
 * unit-testable with a fake clock.
 */
export interface SequencedAttack {
  readonly id: string;
  /** Milliseconds from start to the impact frame. */
  readonly impactAt: number;
  /** Total length in milliseconds. */
  readonly duration: number;
}

export interface SequencerCallbacks<A extends SequencedAttack> {
  /** An attack begins. Any previous attack has already been cancelled. */
  onStart(attack: A): void;
  /** The attack connects. */
  onImpact(attack: A): void;
  /** The attack played to its natural end and nothing replaced it. */
  onEnd(attack: A): void;
  /** The attack was cut short (by a newer attack or by dispose). */
  onCancel(attack: A): void;
}

export interface TimerApi {
  setTimeout(fn: () => void, ms: number): unknown;
  clearTimeout(handle: unknown): void;
}

export const FOLLOW_THROUGH_MS = 90;

export class AttackSequencer<A extends SequencedAttack> {
  private current: { attack: A; impacted: boolean } | null = null;
  private buffered: A | null = null;
  private timers = new Set<unknown>();
  private disposed = false;
  private readonly cb: SequencerCallbacks<A>;
  private readonly timer: TimerApi;
  private readonly followThroughMs: number;

  constructor(cb: SequencerCallbacks<A>, timer: TimerApi, followThroughMs: number = FOLLOW_THROUGH_MS) {
    this.cb = cb;
    this.timer = timer;
    this.followThroughMs = followThroughMs;
  }

  get phase(): "idle" | "anticipation" | "recovery" {
    if (!this.current) return "idle";
    return this.current.impacted ? "recovery" : "anticipation";
  }

  get pending(): A | null {
    return this.buffered;
  }

  request(attack: A): "started" | "buffered" | "interrupted" | "ignored" {
    if (this.disposed) return "ignored";
    if (!this.current) {
      this.start(attack);
      return "started";
    }
    if (!this.current.impacted) {
      this.buffered = attack;
      return "buffered";
    }
    this.cancelCurrent();
    this.start(attack);
    return "interrupted";
  }

  /** Cancel everything. The instance cannot be reused afterwards. */
  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.buffered = null;
    this.cancelCurrent();
  }

  private start(attack: A): void {
    const run = { attack, impacted: false };
    this.current = run;
    this.cb.onStart(attack);
    this.after(attack.impactAt, () => {
      run.impacted = true;
      this.cb.onImpact(attack);
      if (this.buffered) {
        this.after(this.followThroughMs, () => {
          const next = this.buffered;
          this.buffered = null;
          if (!next) return;
          this.cancelCurrent();
          this.start(next);
        });
      }
    });
    this.after(attack.duration, () => {
      this.clearTimers();
      this.current = null;
      this.cb.onEnd(attack);
    });
  }

  private cancelCurrent(): void {
    this.clearTimers();
    const run = this.current;
    this.current = null;
    if (run) this.cb.onCancel(run.attack);
  }

  private after(ms: number, fn: () => void): void {
    const handle = this.timer.setTimeout(() => {
      this.timers.delete(handle);
      fn();
    }, ms);
    this.timers.add(handle);
  }

  private clearTimers(): void {
    for (const h of this.timers) this.timer.clearTimeout(h);
    this.timers.clear();
  }
}

/** Counts consecutive impacts that land within `windowMs` of each other. */
export class ComboCounter {
  private count = 0;
  private last = -Infinity;
  private readonly windowMs: number;

  constructor(windowMs: number = 1600) {
    this.windowMs = windowMs;
  }

  hit(now: number): number {
    this.count = now - this.last <= this.windowMs ? this.count + 1 : 1;
    this.last = now;
    return this.count;
  }

  reset(): void {
    this.count = 0;
    this.last = -Infinity;
  }
}
