# Publishing an F7 browser game

The home spotlight, web shelf, search, related titles, sitemap and player pages all use `src/lib/arcade.ts`. The first entry is the default spotlight. Keep Android games and apps in `src/lib/data.ts`.

1. Create a standalone production build with relative paths. With Vite, set `base: "./"`. Use the distribution for independent websites. Check the Network panel for third-party SDK calls and turn off simulated ads. Include notices for bundled libraries.
2. Copy the distribution into `public/arcade/<slug>/` with `index.html` at its root. Only ship reviewed first-party code here. It runs on the studio origin and can access browser storage. Exclude source maps, credentials, repository metadata, deployment files and archives. Choose unique save keys for each game and keep them stable between releases.
3. Add the landscape cover to `public/images/arcade/<slug>.webp` at 16:9 and a separate text-free panorama to `public/images/arcade/<slug>-wide.webp` at roughly 2.75:1. Put the subject to the right and leave room for the headline on the left.
4. Add a WebGame record with its actual title, short two-line heading, controls and start selector. Use `touch` for touchscreen instructions or `desktop` to explain the device requirements. Desktop games wait for confirmation before downloading on touch devices. The default player waits for a Three.js canvas and a visible start button. Set `ready` to a visible selector for a different engine or intro sequence. Use `directInput` to record the first interaction for games that open directly to a canvas or dashboard.
5. Build with `NEXT_PUBLIC_SITE_URL=https://f7developer.com`. Run the checks in the README, including the browser tests with WebGL 2 enabled. Check a fresh profile and a returning profile. Cloudflare Workers Builds publishes the output of main.

## Launch collection

For games with alternative start buttons, set `playing` to a selector that only matches the active HUD. This keeps the recent list accurate after changing settings or choosing a level. To report a boot failure immediately, set `data-boot-error` on the game's root HTML element.

| Player path | Standalone distribution |
| --- | --- |
| /play/mawtide/ | Mawtide: Fish Evolution 2.1.0. Smooth, unmarked fish and rear-view artwork. Ocean ambience and one nonmusical foley reel. Run `node scripts/mawtide/import.mjs "<game checkout>"` with the standalone `release/Web/` distribution and `release/Press/` artwork. WebGL 2, keyboard, mouse and touch. Local `mawtide:v1` and `mawtide:spare` saves. No portal SDK or ads. |
| /play/coldchain/ | ColdChain: Arctic Logistics Depot 1.0. Run `node scripts/coldchain/build.mjs "<game checkout>"` after installing dependencies in both repositories. The game checkout includes `docs/media/coldchain-cover.jpg` and `docs/media/coldchain-wide.png`. WebGPU with WebGL 2 fallback, keyboard, mouse and touch, local `coldchain.facility04.v1` saves. No portal SDKs or ads. |
| /play/craneport/ | Craneport: Container Terminal 1.5.0. Run `node scripts/craneport/build.mjs "<game checkout>"` with the game dependencies installed, the landscape cover in `Craneport-Media/01-CrazyGames/` and the panorama in `studio/masters/f7-wide.png`. WebGPU with WebGL 2 fallback, keyboard, mouse and touch, local `craneport4_v1` saves and free boosts. No portal SDK or ads. |
| /play/packflow/ | PackFlow: Express Warehouse. Run `node scripts/packflow/build.mjs "<game checkout>"` with the game dependencies installed. The F7 build uses WebGPU with a WebGL 2 fallback, keyboard, mouse, touch and local `packflow_v1` saves. Portal SDKs and ads are excluded. The cover comes from the landscape store art and the banner uses the text-free F7 panorama. |
| /play/grime-and-gleam-3d/ | Grime & Gleam 3D: Relic Restoration v2.0. Run `npm run build` in the game project, then `node scripts/grime-and-gleam-3d/import.mjs "<game checkout>"` from the website. Strips the portal SDK, serves ad-free instant boosts, WebGL 2, keyboard, mouse and touch, 25 procedural 3D relics, 6 tools + fan angles, 3D Museum Showroom, and local `grime_and_gleam_3d_v1` saves. |
| /play/baggage-x/ | Baggage X: Airport Cargo Hub. Run `npm run build` in the game project, then `node scripts/baggage-x/import.mjs "<game checkout>"` from the website. The import uses the standalone dist, the landscape cover and the text-free F7 banner. WebGPU or WebGL 2, keyboard, mouse and touch, local `baggage-x.v1` saves and free boosts without a portal SDK. |
| /play/abyssal-reel/ | Abyssal Reel: Submarine Salvage 2.0. Run `node scripts/abyssal-reel/build.mjs "<game checkout>"` with game dependencies and marketing assets installed. WebGL 2, keyboard, mouse and touch, local `abyssal-reel-v1` progress, no portal SDK or ads. |
| /play/tidefall/ | Tidefall: Mech Shooter, revision 3d1e9cc. Install the game dependencies and extract its `releases/Tidefall-Mech-Shooter-HTML5.zip` to a separate folder. Run `node scripts/tidefall/build.mjs "<game checkout>" "<extracted folder>"` to reuse the compressed assets with the F7 player. WebGL 2, desktop keyboard and mouse, local `tidefall.*` saves, English voices and effects, no portal SDK. F7 handles fullscreen. |
| /play/solar-raft/ | Solar Raft: Salt Horizon 2.0, revision da29ed9. Run `node scripts/solar-raft/build.mjs "D:\Solar Raft Survival"` with game dependencies installed. An optional second argument imports new panoramic artwork. F7 uses WebGPU or WebGL 2, keyboard and touch, local `solar-raft.v1` saves and no portal SDK. |
| /play/dreadbell/ | Dreadbell: Knight Action RPG, game revision fb58a38. Run `node scripts/dreadbell/build.mjs "<game checkout>" "<Dreadbell-CrazyGames kit>"` with game dependencies installed. The kit defaults to `release/Dreadbell-CrazyGames` in the checkout. The web build compacts textures and GLBs, supports touch and keyboard, and keeps local `dreadbell.progress.1` saves. It requires WebGL 2 and has no portal SDK. |
| /play/blacktide/ | BLACKTIDE: Space Horror. Run `npm run build:f7` in the game project with Python, NumPy and FFmpeg installed. Copy the contents of `f7/` to `public/arcade/blacktide/`. The lightweight edition supports touch, keyboard and mouse. It uses WebGPU or WebGL 2, captions, local audio synthesis and local `blacktide.v1` saves. Keep model and texture paths compatible for the one-day cache lifetime. No MP3s, videos, SDKs or runtime servers are required. |
| /play/stormbound-rescue/ | Stormbound Rescue 2.0, 7991424. With the game's dependencies installed, run `node scripts/stormbound-rescue/build.mjs "C:\Storm Passage"` from this website. The browser build includes two texture tiers, local licenses and the original `stormbound.rescue.v1` save. The first sailing input starts the mission. |
| /play/vesperrift/ | Vesperrift 1.2, ad68d17. Run `node scripts/vesperrift/build.mjs "D:\Witchfire Clone"` with the game's dependencies installed. The F7 build adds touch controls, skips the portal SDK, uses the player's fullscreen control and keeps the original `vesperrift.v1` browser save. |
| /play/core-sweep/ | Core Sweep, 1a88fbe. Local storage only. Omit the dynamic CrazyGames script and ads from the platform adapter. |
| /play/volt-core/ | Volt Core, cde69ac plus local web changes. Use the generic build with browser storage and free rewards. Exclude native billing, ad integrations, platform configs and environment files. |
| /play/mutant-meltdown/ | Mutant Meltdown, b92887a. Project Zero build with embedded font and library notices. Clear input immediately on touch blur and allow 250 ms for the fullscreen transition to return focus before pausing. Keep visibility-based pause immediate. |
| /play/flareguard/ | Flareguard, f8c65e4. Omit the portal script. Keep both texture tiers, optimize WebP sheets without changing their dimensions and cap the longest side of full maps at 2770 px. Include the original MIT and font notices. |
| /play/tornado-scale-3d/ | Tornado Scale 3D, revision eb16e01. Local save mode, stationary start button and ad-free boosts. |
| /play/corebreaker-3d/ | Corebreaker 3D, The Last Signal. HTML5 distribution with host-based platform detection. |
| /play/harvest-pit-3d/ | Harvest Pit 3D, universal distribution. Keep the portrait player adjustments in embed.css and the + badges in index.html for free standalone boosts. |
| /play/chop-and-build/ | Chop & Build the Sky Tower 3D. Local save mode and ad-free boosts. |
| /play/sky-paws/ | Sky Paws: Glider Obby. Standalone `game/` export with local fonts and no portal SDK. |
| /play/astra/ | ASTRA: Tactical Tower Defense. Serve the Vite bundle, fonts, textures and soundtrack under `/arcade/astra/`. |

The artwork uses the studio's promotional illustrations, game assets and in-game captures. The Barlow typeface license is in `public/fonts/barlow-license.txt`.

Cloudflare caches the artwork and the Volt Core and Flareguard assets for a day. Change the asset URLs for incompatible updates. The files in Core Sweep’s `assets/` folder use Vite content hashes and must keep versioned filenames.

## Checking a mobile release

Keep each game's `embed.css` and load it after the game styles when replacing a distribution. These overrides adapt the controls to the iframe, which is smaller than the phone screen. The player reserves the safe area outside that frame.

Register the main touch control IDs in `tests/e2e/touch.spec.ts` when adding a game. After building the site, run `npm run test:e2e -- tests/e2e/touch.spec.ts --project=mobile`. Check the screenshots in `artifacts/mobile-*.jpg` for text covering gameplay. Test on a phone as well, including rotating during play and returning from fullscreen.
