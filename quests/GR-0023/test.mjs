import test from "node:test";
import assert from "node:assert/strict";
import { debounce, filterItems } from "./search.mjs";

test("runs once with the last arguments", (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const calls = [];
  const f = debounce((x) => calls.push(x), 300);
  f("a"); t.mock.timers.tick(200); f("ab"); t.mock.timers.tick(299);
  assert.deepEqual(calls, []);
  t.mock.timers.tick(1);
  assert.deepEqual(calls, ["ab"]);
  f("abc"); t.mock.timers.tick(300);
  assert.deepEqual(calls, ["ab", "abc"]);
});

test("keeps this", (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const box = { value: 0, set: debounce(function (v) { this.value = v; }, 10) };
  box.set(5); t.mock.timers.tick(10);
  assert.equal(box.value, 5);
});

test("cancel stops a waiting call", (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  let n = 0;
  const f = debounce(() => n++, 50);
  f(); f.cancel(); t.mock.timers.tick(100);
  assert.equal(n, 0);
});

test("two debounced functions do not share a timer", (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const out = [];
  const a = debounce(() => out.push("a"), 10), b = debounce(() => out.push("b"), 10);
  a(); b(); t.mock.timers.tick(10);
  assert.deepEqual(out.sort(), ["a", "b"]);
});

test("filters without changing the list", () => {
  const items = Object.freeze(["Rust", "TypeScript", "JavaScript"]);
  assert.deepEqual(filterItems(items, " script "), ["TypeScript", "JavaScript"]);
  assert.deepEqual(filterItems(items, "  "), [...items]);
  assert.deepEqual(filterItems(items, "zig"), []);
  assert.deepEqual(filterItems(["C++", "C"], "c+"), ["C++"]);
});
