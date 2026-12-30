import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";

export function checkProductionSource(env) {
  if (
    env.WORKERS_CI !== "1" ||
    env.WORKERS_CI_BRANCH !== "main" ||
    !/^[a-f0-9]{40}$/i.test(env.WORKERS_CI_COMMIT_SHA ?? "")
  ) {
    throw new Error(
      "F7 production deploy blocked. Sync with origin/main, merge your changes into main and let Cloudflare Workers Builds publish them. Use npm run preview for local checks.",
    );
  }
}

// Link crawling alone misses pages that disappear together with their links.
export function checkPublishedRoutes(root) {
  const home = readFileSync(join(root, "index.html"), "utf8");
  const archive = readFileSync(join(root, "updates/index.html"), "utf8");
  const sitemap = readFileSync(join(root, "sitemap.xml"), "utf8");
  const launches = [
    "core-sweep",
    "volt-core",
    "mutant-meltdown",
    "flareguard",
    "vesperrift",
    "stormbound-rescue",
    "sunspire-idle-rpg",
    "dreadbell",
    "blacktide",
    "solar-raft",
    "tidefall",
    "abyssal-reel",
    "baggage-x",
    "grime-and-gleam-3d",
    "packflow",
    "craneport",
    "coldchain",
    "mawtide",
    "crushyard",
  ];
  const games = [
    ...launches,
    "tornado-scale-3d",
    "corebreaker-3d",
    "harvest-pit-3d",
    "chop-and-build",
    "sky-paws",
    "astra",
  ];
  const requirePage = (route) => {
    const file = statSync(join(root, route, "index.html"), {
      throwIfNoEntry: false,
    });
    if (!file?.isFile() || !file.size)
      throw new Error(`Missing published F7 page: ${route}`);
  };
  const requireRoute = (route, listing) => {
    const url = `https://f7developer.com${route}`;
    if (
      !sitemap.includes(`<loc>${url}</loc>`) ||
      (listing && !listing.includes(`href="${route}"`))
    ) {
      throw new Error(`Missing published F7 route or link: ${route}`);
    }
    requirePage(route);
  };

  if (!home.includes('id="latest-updates"')) {
    throw new Error("Latest Updates is missing from the F7 homepage");
  }
  for (const slug of games) {
    requireRoute(`/play/${slug}/`, home);
    requirePage(`/arcade/${slug}/`);
  }
  for (const slug of launches)
    requireRoute(`/updates/${slug}-launch/`, archive);
  for (const slug of [
    "tidynooks",
    "squishy-drops",
    "fix-harbor",
    "woolvista",
    "idle-blacksmith",
    "galegrid",
    "chromafx",
    "bastion-core",
    "mecha-forge",
    "skygate",
    "iron-keep",
    "wild-waters",
    "roast-and-pour",
    "abyssal-rig",
    "fitform-3d",
    "clearroll",
    "vistral",
  ])
    requireRoute(`/privacy/${slug}/`);
}
