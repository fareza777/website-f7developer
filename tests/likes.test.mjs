/* global Request */
import assert from "node:assert/strict";
import test from "node:test";
import { likes } from "../worker/likes.mjs";
import { localLikes } from "../scripts/local-likes.mjs";

const games = new Set(["one", "two"]);
const base = "https://f7developer.com";
const a = "6610babe-cafe-42c2-8827-3a4de8987021";
const b = "460bf87e-9382-4e97-87fd-45cab984b205";
const call = (env, method, id = "", path = "", origin = base) =>
  likes(
    new Request(base + "/api/likes" + path, {
      method,
      headers: { Origin: origin, "X-F7-Voter": id },
    }),
    env,
    games,
  );

test("real likes stay unique per browser and game, and can only be removed by their owner", async (t) => {
  const env = localLikes();
  t.after(env.close);
  for (const id of [a, a, b])
    assert.equal((await call(env, "PUT", id, "/one")).status, 200);
  await call(env, "PUT", a, "/two");
  const other = await call(env, "GET", b);
  assert.match(other.headers.get("cache-control"), /no-store/);
  const { stats } = await other.json();
  assert.equal(stats.one.total, 2);
  assert.ok(stats.one.latest > 0);
  assert.equal(stats.one.liked, true);
  assert.equal(stats.two.liked, false);
  for (const id of [a, a]) await call(env, "DELETE", id, "/one");
  const anon = await (await call(env, "GET")).json();
  assert.equal(anon.stats.one.total, 1);
  assert.equal(anon.stats.two.total, 1);
  assert.equal(anon.stats.one.liked, false);
  const last = await (await call(env, "DELETE", b, "/one")).json();
  assert.equal(last.stats.one, undefined);
});

test("reject unknown games, invalid origins and excessive writes before touching counts", async (t) => {
  const env = localLikes();
  t.after(env.close);
  assert.equal((await call(env, "PUT", a, "/absent")).status, 404);
  assert.equal((await call(env, "PUT", "bad", "/one")).status, 400);
  assert.equal(
    (await call(env, "PUT", a, "/one", "https://example.com")).status,
    403,
  );
  assert.equal((await call(env, "POST", a, "/one")).status, 405);
  env.LIKE_WRITES.limit = () => ({ success: false });
  assert.equal((await call(env, "PUT", a, "/one")).status, 429);
  assert.deepEqual(await (await call(env, "GET")).json(), { stats: {} });
});
