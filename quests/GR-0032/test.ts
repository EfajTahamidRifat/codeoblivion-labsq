import test from "node:test";
import assert from "node:assert/strict";
import { parseUser } from "./parse.ts";

const good = { name: "Rifat", age: 22, email: "r@example.com", address: { city: "Rangpur" } };

test("accepts good data and drops extras", () => {
  assert.deepEqual(parseUser({ ...good, admin: true, address: { city: "Rangpur", zip: 1 } }), { ok: true, value: good });
});

test("email is optional", () => {
  const { email, ...rest } = good;
  const r = parseUser(rest);
  assert.equal(r.ok, true);
  assert.ok(r.ok && !r.value.email);
});

test("names the wrong field", () => {
  const cases: [unknown, string][] = [
    [null, "input"], ["text", "input"], [[], "input"], [undefined, "input"],
    [{ ...good, name: "" }, "name"], [{ ...good, name: 5 }, "name"], [{}, "name"],
    [{ ...good, age: "22" }, "age"], [{ ...good, age: 2.5 }, "age"], [{ ...good, age: -1 }, "age"], [{ ...good, age: 151 }, "age"], [{ ...good, age: NaN }, "age"],
    [{ ...good, email: "nope" }, "email"], [{ ...good, email: null }, "email"],
    [{ ...good, address: null }, "address"], [{ ...good, address: "Rangpur" }, "address"], [{ ...good, address: {} }, "address.city"],
    [{ ...good, age: "x", address: null }, "age"],
  ];
  for (const [input, field] of cases) assert.deepEqual(parseUser(input), { ok: false, field }, JSON.stringify(input));
});
