import { DatabaseSync } from "node:sqlite";
import { readdirSync, readFileSync } from "node:fs";

// Use the production queries and schema in previews and browser tests. Never
// contact production D1 from a development server or a test run.
export function localLikes() {
  const sql = new DatabaseSync(":memory:");
  const migrations = new URL("../worker/migrations/", import.meta.url);
  for (const file of readdirSync(migrations)
    .filter((f) => f.endsWith(".sql"))
    .sort())
    sql.exec(readFileSync(new URL(file, migrations), "utf8"));
  return {
    LIKES: {
      prepare(query) {
        return {
          bind(...args) {
            return {
              all: () => ({ results: sql.prepare(query).all(...args) }),
            };
          },
        };
      },
      batch(commands) {
        sql.exec("BEGIN");
        try {
          const result = commands.map((command) => command.all());
          sql.exec("COMMIT");
          return result;
        } catch (error) {
          sql.exec("ROLLBACK");
          throw error;
        }
      },
    },
    LIKE_WRITES: { limit: () => ({ success: true }) },
    close: () => sql.close(),
  };
}
