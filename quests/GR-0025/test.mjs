import test from "node:test";
import assert from "node:assert/strict";
import { createApp } from "./server.mjs";

async function app(t) {
  const server = createApp();
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  t.after(() => { server.closeAllConnections(); server.close(); });
  const base = `http://127.0.0.1:${server.address().port}`;
  return (path, method = "GET", body) => fetch(base + path, { method, body, signal: AbortSignal.timeout(5000) });
}
const json = (x) => JSON.stringify(x);

test("creates and lists notes", async (t) => {
  const call = await app(t);
  let r = await call("/notes");
  assert.equal(r.status, 200);
  assert.match(r.headers.get("content-type"), /application\/json/);
  assert.deepEqual(await r.json(), []);
  r = await call("/notes", "POST", json({ text: "one" }));
  assert.equal(r.status, 201);
  assert.deepEqual(await r.json(), { id: 1, text: "one" });
  await call("/notes", "POST", json({ text: "two" }));
  assert.deepEqual(await (await call("/notes")).json(), [{ id: 1, text: "one" }, { id: 2, text: "two" }]);
});

test("survives bad input", async (t) => {
  const call = await app(t);
  for (const bad of ["{oops", "", "null", "[]", json({}), json({ text: "" }), json({ text: 5 })])
    assert.equal((await call("/notes", "POST", bad)).status, 400, bad);
  assert.equal((await call("/notes")).status, 200);
});

test("refuses a large body", async (t) => {
  const call = await app(t);
  assert.equal((await call("/notes", "POST", json({ text: "x".repeat(20000) }))).status, 413);
  assert.deepEqual(await (await call("/notes")).json(), []);
});

test("wrong method and wrong path", async (t) => {
  const call = await app(t);
  assert.equal((await call("/notes", "DELETE")).status, 405);
  const r = await call("/nope");
  assert.equal(r.status, 404);
  await r.json();
});
