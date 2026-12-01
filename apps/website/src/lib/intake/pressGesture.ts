/**
 * Tap versus press-and-hold for the intake mic button.
 *
 * A press shorter than the hold threshold is a tap (start or end the
 * hands-free call). Holding past the threshold switches to push-to-talk: the
 * mic is live until release. Once a call is already in push-to-talk mode, a
 * press goes live immediately ("immediate"), so people don't wait 1.5 s every
 * time they want to speak.
 *
 * Kept free of React and DOM types so it can be unit tested with node --test.
 */

export const HOLD_THRESHOLD_MS = 1500;

/** Presses shorter than this in push-to-talk are treated as accidental. */
export const MIN_TALK_MS = 250;

export type PressKind = "tap" | "hold";

export function classifyPress(durationMs: number, thresholdMs: number = HOLD_THRESHOLD_MS): PressKind {
  return durationMs >= thresholdMs ? "hold" : "tap";
}

export interface PressCallbacks {
  /** Short press released before the threshold. */
  onTap: () => void;
  /** Held past the threshold, or pressed while already in push-to-talk. */
  onHoldStart: () => void;
  /** Released (or cancelled) after a hold started. `heldMs` counts from hold start. */
  onHoldEnd: (heldMs: number) => void;
  /** The press began; the UI can show "keep holding" feedback. */
  onPressStart?: () => void;
  /** The press finished in any way. */
  onPressEnd?: () => void;
}

export interface PressTimers {
  now: () => number;
  setTimeout: (fn: () => void, ms: number) => unknown;
  clearTimeout: (handle: unknown) => void;
}

const defaultTimers: PressTimers = {
  now: () => Date.now(),
  setTimeout: (fn, ms) => setTimeout(fn, ms),
  clearTimeout: (handle) => clearTimeout(handle as ReturnType<typeof setTimeout>),
};

export interface PressController {
  /** Pointer or Space went down. `immediate` skips the threshold (already in push-to-talk). */
  down: (immediate?: boolean) => void;
  /** Pointer or Space went up. */
  up: () => void;
  /** Pointer cancelled (scroll took over, window blurred). Never counts as a tap. */
  cancel: () => void;
  isPressed: () => boolean;
  isHolding: () => boolean;
}

export function createPressController(
  callbacks: PressCallbacks,
  options: { thresholdMs?: number; timers?: PressTimers } = {},
): PressController {
  const thresholdMs = options.thresholdMs ?? HOLD_THRESHOLD_MS;
  const timers = options.timers ?? defaultTimers;
  let pressed = false;
  let holding = false;
  let holdStartedAt = 0;
  let timer: unknown = null;

  const clearTimer = () => {
    if (timer !== null) timers.clearTimeout(timer);
    timer = null;
  };

  const startHold = () => {
    timer = null;
    if (!pressed || holding) return;
    holding = true;
    holdStartedAt = timers.now();
    callbacks.onHoldStart();
  };

  const finish = (asTap: boolean) => {
    if (!pressed) return;
    pressed = false;
    clearTimer();
    if (holding) {
      holding = false;
      callbacks.onHoldEnd(timers.now() - holdStartedAt);
    } else if (asTap) {
      callbacks.onTap();
    }
    callbacks.onPressEnd?.();
  };

  return {
    down(immediate = false) {
      if (pressed) return;
      pressed = true;
      callbacks.onPressStart?.();
      if (immediate) startHold();
      else timer = timers.setTimeout(startHold, thresholdMs);
    },
    up: () => finish(true),
    cancel: () => finish(false),
    isPressed: () => pressed,
    isHolding: () => holding,
  };
}
