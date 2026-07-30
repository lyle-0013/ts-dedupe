import { dedupe } from "./dedupe.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
test("order", () => {
  assert.deepEqual(dedupe([3, 1, 3, 2, 1]), [3, 1, 2]);
  assert.deepEqual(dedupe(["Ab", "aB", "cd"], (s) => s.toLowerCase()), ["Ab", "cd"]);
});
