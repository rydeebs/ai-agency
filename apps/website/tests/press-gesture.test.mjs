import assert from "node:assert/strict";
import { test } from "node:test";
import {
  HOLD_THRESHOLD_MS,
  classifyPress,
  createPressController,
} from "../src/lib/intake/pressGesture.ts";

function fakeTimers() {
  let now = 0;
  let nextId = 1;
  const pending = new Map();
  return {
    timers: {
      now: () => now,
      setTimeout: (fn, ms) => {
        const id = nextId++;
        pending.set(id, { fn, at: now + ms });
        return id;
      },
      clearTimeout: (id) => pending.delete(id),
    },
    advance(ms) {
      const end = now + ms;
      for (;;) {
        const due = [...pending].filter(([, t]) => t.at <= end).sort((a, b) => a[1].at - b[1].at)[0];
        if (!due) break;
        pending.delete(due[0]);
        now = due[1].at;
        due[1].fn();
      }
      now = end;
    },
  };
}

function setup() {
  const clock = fakeTimers();
  const events = [];
  const press = createPressController(
    {
      onTap: () => events.push("tap"),
      onHoldStart: () => events.push("hold-start"),
      onHoldEnd: (ms) => events.push(`hold-end:${ms}`),
      onPressStart: () => events.push("press-start"),
      onPressEnd: () => events.push("press-end"),
    },
    { timers: clock.timers },
  );
  return { clock, events, press };
}

test("threshold is 1.5 seconds", () => {
  assert.equal(HOLD_THRESHOLD_MS, 1500);
  assert.equal(classifyPress(1499), "tap");
  assert.equal(classifyPress(1500), "hold");
  assert.equal(classifyPress(80), "tap");
});

test("a short press is a tap", () => {
  const { clock, events, press } = setup();
  press.down();
  clock.advance(400);
  press.up();
  clock.advance(5000);
  assert.deepEqual(events, ["press-start", "tap", "press-end"]);
});

test("holding past the threshold starts push-to-talk, release ends the turn", () => {
  const { clock, events, press } = setup();
  press.down();
  clock.advance(1499);
  assert.equal(press.isHolding(), false);
  clock.advance(1);
  assert.equal(press.isHolding(), true);
  clock.advance(2000);
  press.up();
  assert.deepEqual(events, ["press-start", "hold-start", "hold-end:2000", "press-end"]);
});

test("immediate presses go live at once (already in push-to-talk)", () => {
  const { clock, events, press } = setup();
  press.down(true);
  clock.advance(300);
  press.up();
  assert.deepEqual(events, ["press-start", "hold-start", "hold-end:300", "press-end"]);
});

test("cancel before the threshold is neither a tap nor a hold", () => {
  const { clock, events, press } = setup();
  press.down();
  clock.advance(600);
  press.cancel();
  clock.advance(5000);
  assert.deepEqual(events, ["press-start", "press-end"]);
});

test("cancel during a hold still ends the turn", () => {
  const { clock, events, press } = setup();
  press.down();
  clock.advance(1800);
  press.cancel();
  assert.deepEqual(events, ["press-start", "hold-start", "hold-end:300", "press-end"]);
});

test("repeated down events (key repeat) are ignored, and up without down is a no-op", () => {
  const { clock, events, press } = setup();
  press.up();
  press.down();
  press.down();
  press.down();
  clock.advance(100);
  press.up();
  press.up();
  assert.deepEqual(events, ["press-start", "tap", "press-end"]);
});
