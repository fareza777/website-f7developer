# Publishing an F7 browser game

The home spotlight, web shelf, search, related titles, sitemap and player pages all use `src/lib/arcade.ts`. The first entry is the default spotlight. Keep Android games and apps in `src/lib/data.ts`.

1. Create a standalone production build with relative paths. With Vite, set `base: "./"`. Use the distribution for independent websites. Check the Network panel for third-party SDK calls and turn off simulated ads. Include notices for bundled libraries.
2. Copy the distribution into `public/arcade/<slug>/` with `index.html` at its root. Only ship reviewed first-party code here. It runs on the studio origin and can access browser storage. Exclude source maps, credentials, repository metadata, deployment files and archives. Choose unique save keys for each game and keep them stable between releases.
3. Add the landscape cover to `public/images/arcade/<slug>.webp` at 16:9 and a separate text-free panorama to `public/images/arcade/<slug>-wide.webp` at roughly 2.75:1. Put the subject to the right and leave room for the headline on the left.
4. Add a WebGame record with its actual title, short two-line heading, controls and start selector. Use `touch` for touchscreen instructions or `desktop` to explain the device requirements. Desktop games wait for confirmation before downloading on touch devices. The default player waits for a Three.js canvas and a visible start button. Set `ready` to a visible selector for a different engine or intro sequence. Use `directInput` to record the first interaction for games that open directly to a canvas or dashboard.
5. Build with `NEXT_PUBLIC_SITE_URL=https://f7developer.com`. Run the checks in the README, including the browser tests with WebGL 2 enabled. Check a fresh profile and a returning profile. Cloudflare Workers Builds publishes the output of main.

## Launch collection

| Player path | Standalone distribution |
| --- | --- |
| /play/tornado-scale-3d/ | Tornado Scale 3D, revision eb16e01. Local save mode, stationary start button and ad-free boosts. |
| /play/corebreaker-3d/ | Corebreaker 3D, The Last Signal. HTML5 distribution with host-based platform detection. |
| /play/harvest-pit-3d/ | Harvest Pit 3D, universal distribution. Keep the portrait player adjustments in embed.css and the + badges in index.html for free standalone boosts. |
| /play/chop-and-build/ | Chop & Build the Sky Tower 3D. Local save mode and ad-free boosts. |
| /play/sky-paws/ | Sky Paws: Glider Obby. Standalone `game/` export with local fonts and no portal SDK. |
| /play/astra/ | ASTRA: Tactical Tower Defense. Serve the Vite bundle, fonts, textures and soundtrack under `/arcade/astra/`. |
| /play/cinderline/ | Cinderline: The Last Signal. Keep the Rive runtime and both WASM builds from `web-dist/`. Split the published .riv file at the midpoint into valley-1.bin and valley-2.bin to fit Cloudflare's individual asset limit. Set expectedBytes in player.js to the original size and preserve the Contain layout for touch screens. |
| /play/aegis-frontier/ | Aegis Frontier: Idle Space Command. Browser dist only. The desktop shell and Steam libraries stay out of the site. |
| /play/flashpoint/ | Flashpoint: The Last Watch. Desktop WebGL build with paths under `/arcade/flashpoint/`. Keep all voice files and encode the 92-second opening in H.264 at 1280×536 with faststart, 1550 kb/s maximum video rate and AAC stereo audio. Only request pointer lock when `(any-pointer: fine)` matches so touch users can return to the catalog. |

The artwork uses the studio's promotional illustrations, game assets and in-game captures. The Barlow typeface license is in `public/fonts/barlow-license.txt`.

## Checking a mobile release

Keep each game's `embed.css` and load it after the game styles when replacing a distribution. These overrides adapt the controls to the iframe, which is smaller than the phone screen. The player reserves the safe area outside that frame.

Register the main touch control IDs in `tests/e2e/touch.spec.ts` when adding a game. After building the site, run `npm run test:e2e -- tests/e2e/touch.spec.ts --project=mobile`. Check the screenshots in `artifacts/mobile-*.jpg` for text covering gameplay. Test on a phone as well, including rotating during play and returning from fullscreen.
