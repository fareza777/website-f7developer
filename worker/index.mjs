import { webGames } from "../src/lib/arcade.ts";
import { likes } from "./likes.mjs";

const games = new Set(webGames.map((game) => game.slug));
export default {
  fetch(request, env) {
    const path = new URL(request.url).pathname;
    if (path === "/api/likes" || path.startsWith("/api/likes/"))
      return likes(request, env, games);
    return env.ASSETS.fetch(request);
  },
};
