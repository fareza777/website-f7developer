/* global Response, crypto, TextEncoder */
const snapshot = `SELECT c.game, c.total,
  EXISTS (SELECT 1 FROM game_likes WHERE game = c.game AND voter = ?) AS liked,
  (SELECT created FROM game_likes WHERE game = c.game ORDER BY created DESC LIMIT 1) AS latest
  FROM game_counts c WHERE c.total > 0`;

const json = (data, status = 200) =>
  Response.json(data, {
    status,
    headers: {
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
      "Cross-Origin-Resource-Policy": "same-origin",
    },
  });

async function digest(id) {
  const bytes = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(id),
  );
  return Array.from(new Uint8Array(bytes), (n) =>
    n.toString(16).padStart(2, "0"),
  ).join("");
}

export async function likes(request, env, games) {
  const { origin, pathname } = new URL(request.url);
  const { method, headers } = request;
  const read = pathname === "/api/likes";
  const game = pathname.slice("/api/likes/".length);
  if (!read && !games.has(game)) return json({ error: "unknown_game" }, 404);
  if (read ? method !== "GET" : !["PUT", "DELETE"].includes(method))
    return json({ error: "invalid_method" }, 405);
  if (
    (!read && headers.get("Origin") !== origin) ||
    headers.get("Sec-Fetch-Site") === "cross-site"
  )
    return json({ error: "invalid_origin" }, 403);

  const id = headers.get("X-F7-Voter") || "";
  if (
    (id || !read) &&
    !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(
      id,
    )
  )
    return json({ error: "invalid_voter" }, 400);
  try {
    const db = env.LIKES;
    const voter = id ? await digest(id) : "";
    const query = db.prepare(snapshot).bind(voter);
    let rows;
    if (read) {
      rows = (await query.all()).results;
    } else {
      const { success } = await env.LIKE_WRITES.limit({
        key: headers.get("CF-Connecting-IP") || "local",
      });
      if (!success) return json({ error: "slow_down" }, 429);
      // The unique key and triggers make repeated writes idempotent. D1 batches
      // the write and its fresh snapshot in a single transaction.
      const mutation =
        method === "PUT"
          ? "INSERT INTO game_likes(game,voter) VALUES(?,?) ON CONFLICT(game,voter) DO NOTHING"
          : "DELETE FROM game_likes WHERE game=? AND voter=?";
      const [, after] = await db.batch([
        db.prepare(mutation).bind(game, voter),
        query,
      ]);
      rows = after.results;
    }
    const stats = Object.fromEntries(
      rows
        .filter((row) => games.has(row.game))
        .map((row) => [
          row.game,
          {
            total: row.total,
            liked: !!row.liked,
            latest: row.latest * 1000,
          },
        ]),
    );
    return json({ stats });
  } catch {
    return json({ error: "unavailable" }, 503);
  }
}
