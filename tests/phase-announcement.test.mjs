import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const source = await readFile(new URL("../App.tsx", import.meta.url), "utf8");

test("phase label is the only polite live region", () => {
  const liveRegions = [...source.matchAll(/<span\b[^>]*aria-live="polite"[^>]*>([\s\S]*?)<\/span>/g)];
  assert.equal(liveRegions.length, 1);
  assert.match(liveRegions[0][1], /TimerStatus\.PAUSED/);
  assert.match(liveRegions[0][1], /isWork \? 'FOCUS' : 'BREAK'/);
  assert.doesNotMatch(liveRegions[0][1], /formatTime\(timeLeft\)/);
});

test("countdown remains outside the live announcement", () => {
  const countdown = source.match(/<span className="text-5xl[\s\S]*?<\/span>/);
  assert.ok(countdown);
  assert.match(countdown[0], /formatTime\(timeLeft\)/);
  assert.doesNotMatch(countdown[0], /aria-live/);
});
