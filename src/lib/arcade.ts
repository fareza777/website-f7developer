export type WebGame = {
  slug: string;
  name: string;
  title: [string, string];
  genre: string;
  pitch: string;
  tip: string;
  controls: [string, string][];
  start: string;
  /** Override the default Three.js start screen for other boot flows. */
  ready?: string;
  directInput?: boolean;
} & ({ touch: string; desktop?: never } | { desktop: string; touch?: never });

export const webGames: WebGame[] = [
  {
    slug: "tornado-scale-3d",
    name: "Tornado Scale 3D",
    title: ["Tornado", "Scale 3D"],
    genre: "Destruction • Simulation",
    pitch:
      "Start as a tiny whirlwind. Sweep up cars, tear through city blocks and grow into a towering tornado.",
    tip: "Scoop up loose objects first. Chain pickups for a bigger combo, then dash into a crowded street when your vortex is strong enough.",
    controls: [
      ["Mouse or WASD", "Steer"],
      ["Shift or right click", "Vortex dash"],
      ["Space", "Overdrive"],
      ["Scroll", "Zoom"],
    ],
    touch:
      "Drag to steer, pinch to zoom and tap Dash or Overdrive for a burst of power.",
    start: "#btn-play",
  },
  {
    slug: "corebreaker-3d",
    name: "Corebreaker 3D",
    title: ["Core", "Breaker 3D"],
    genre: "Mining • Incremental",
    pitch:
      "Drill through crystal seams and ancient machines to trace a mysterious signal from 50,000 meters below.",
    tip: "Aim for the gold chevrons. Breaking one block can clear a whole vein. Open Helios to choose parts for your rig.",
    controls: [
      ["Hold", "Drill"],
      ["Drag", "Steer the drill"],
      ["H", "Open Helios"],
    ],
    touch:
      "Press and hold to drill. Drag toward a seam to steer and tap Helios to manage your rig.",
    start: "#play",
  },
  {
    slug: "harvest-pit-3d",
    name: "Harvest Pit 3D",
    title: ["Harvest", "Pit 3D"],
    genre: "Farming • Physics",
    pitch:
      "Shake an orchard full of fruit into a giant pit. Bounce your harvest through glowing hoops for bigger rewards.",
    tip: "Line up a bush with the hoop before you shake it. Spend the extra earnings on orchard upgrades and explore deeper biomes.",
    controls: [
      ["WASD", "Walk"],
      ["Mouse", "Aim"],
      ["Click", "Harvest"],
      ["L", "Lock or release cursor"],
      ["R or right click", "Ground slam"],
      ["Space", "Jump"],
    ],
    touch:
      "Use the on-screen movement controls, drag to aim and tap to shake fruit loose.",
    start: "#btn-play",
  },
  {
    slug: "chop-and-build",
    name: "Chop & Build the Sky Tower 3D",
    title: ["Chop & Build", "Sky Tower 3D"],
    genre: "Building • Incremental",
    pitch:
      "Chop trees on floating islands and turn the timber into a clock tower that reaches beyond the clouds.",
    tip: "Move close to a tree to start chopping. Keep the combo going between trees, then use Spin in a dense grove to gather logs faster.",
    controls: [
      ["WASD or click", "Move"],
      ["Drag", "Orbit camera"],
      ["Space", "Overdrive spin"],
      ["U", "Workshop"],
      ["V", "Tower view"],
    ],
    touch:
      "Use the joystick to move near trees, drag to rotate the view and tap Spin when it charges.",
    start: "#btn-play",
  },
  {
    slug: "sky-paws",
    name: "Sky Paws: Glider Obby",
    title: ["Sky Paws", "Glider Obby"],
    genre: "Platformer • Adventure",
    pitch:
      "Leap across floating islands, glide through rings and bring three lost friends home from each route.",
    tip: "Hold jump after you leave the ground to spread your wings. Aim for the center of the next platform and let go to land.",
    controls: [
      ["WASD or arrows", "Move"],
      ["Space", "Jump"],
      ["Hold Space", "Glide"],
    ],
    touch:
      "Steer with the left stick. Tap the arrow to jump and hold it in the air to glide.",
    start: "#game",
    directInput: true,
  },
  {
    slug: "astra",
    name: "ASTRA: Tactical Tower Defense",
    title: ["Astra", "Tower Defense"],
    genre: "Strategy • Tower defense",
    pitch:
      "Command a canyon outpost. Build a defense along the winding road and hold the line across five sectors.",
    tip: "Pick an amber mount near a bend so your first tower covers two stretches of road. Press Start Wave when your defenses are ready.",
    controls: [
      ["Click", "Build or upgrade"],
      ["Drag", "Orbit"],
      ["WASD", "Pan"],
      ["Scroll", "Zoom"],
      ["R", "Reset camera"],
    ],
    touch:
      "Tap a mount to build. Drag to pan, pinch to zoom and twist with two fingers to rotate the battlefield.",
    start: "[data-act=play]",
  },
];

export const playPath = (game: WebGame) => `/play/${game.slug}/`;
export const cover = (game: WebGame) => `/images/arcade/${game.slug}.webp`;
export const panorama = (game: WebGame) =>
  `/images/arcade/${game.slug}-wide.webp`;
