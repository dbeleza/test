import test from "node:test";
import assert from "node:assert/strict";
import { parseRefs } from "../src/refs";

test("parseRefs reads a tag", () => {
  const [ref] = parseRefs("refs/tags/v1.0.0 " + "a".repeat(40) + " 2026-01-12 10:00:00 +0000");
  assert.equal(ref.name, "refs/tags/v1.0.0");
});
