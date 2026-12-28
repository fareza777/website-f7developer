export type WebGame = {
  slug: string;
  artworkVersion?: string;
  name: string;
  title: [string, string];
  genre: string;
  pitch: string;
  tip: string;
  controls: [string, string][];
  start: string;
  /** Active HUD for games with multiple ways to leave the menu and play. */
  playing?: string;
  /** Override the default Three.js start screen for other boot flows. */
  ready?: string;
  /** In-game progress element with a percentage width or a --p fraction. */
  loadingBar?: string;
  pointerHint?: string;
  directInput?: boolean;
} & ({ touch: string; desktop?: never } | { desktop: string; touch?: never });

export const webGames: WebGame[] = [
  {
    slug: "crushyard",
    name: "CRUSHYARD: Scrap & Recycle Inc.",
    title: ["Crushyard", "Scrap & Recycle"],
    genre: "Simulation • Management",
    pitch:
      "Swing an old sedan into a 500-ton press and turn it into five ingots. Build up your yard until the magnet can lift a 40-ton bulldozer.",
    tip: "Choose Start Crushing to pick up the sedan. Follow the yellow button to move it into the press. Choose Crush Now, then lock the pressure in the green zone for a 15% bonus.",
    controls: [
      ["Enter / click", "Follow the yellow action button"],
      ["WASD / arrows", "Move the crane"],
      ["Shift", "Slow the crane for fine adjustments"],
      ["Q / E", "Raise or lower the magnet"],
      ["Space", "Grab or release a vehicle"],
      ["F", "Start the press, then lock the pressure"],
      ["Tab", "Switch tools or open upgrades"],
      ["U / C / V / G", "Upgrades, contracts, vehicles or plant"],
      ["Esc", "Go back or open settings"],
    ],
    touch:
      "Tap Start Crushing. Follow the yellow button for a guided lift or steer with the left stick. Tap the arrows to change height and the magnet to release. Tap the press again when the needle reaches green.",
    start: "#hud.boot #action",
    ready: "#hud.boot #action",
    playing: "#hud:not(.boot)[data-inspect]",
  },
  {
    slug: "mawtide",
    artworkVersion: "2.1.0",
    name: "Mawtide: Fish Evolution",
    title: ["Mawtide", "Fish Evolution"],
    genre: "Survival • Adventure",
    pitch:
      "Start as a tiny fish in a sea full of hungry jaws. Circle a shoal to make a whirlpool, then mix shark and eel DNA to hunt with lightning.",
    tip: "Hold the left mouse button or drag on the left side of the screen to swim. Loop around a school of shrimp and cross your own trail to pull them into a whirlpool.",
    controls: [
      ["Hold left click", "Swim and bite"],
      ["Aim up / down", "Rise or dive"],
      ["WASD / arrows", "Swim and steer"],
      ["Right drag", "Look around"],
      ["Space / Shift", "Bite / dash"],
      ["Q", "Send a sonar pulse"],
      ["E / R", "Use your main or hybrid power"],
      ["F / C", "Open Reef Lens / change camera"],
      ["Esc / P", "Pause or resume"],
    ],
    touch:
      "Drag on the left to swim. Swipe up or down on the right to change depth. Tap the jaws to bite, the arrows to dash or the sonar button to find your next meal.",
    start: ".home .start .primary",
    ready: ".home .start .primary",
    playing: "#hud [data-go=pause]",
  },
  {
    slug: "coldchain",
    name: "ColdChain: Arctic Logistics Depot",
    title: ["ColdChain", "Arctic Logistics Depot"],
    genre: "Simulation • Logistics",
    pitch:
      "Slide your forks under a pallet of vaccines. Can you get it into the −20°C freezer and back out to the van before it warms up?",
    tip: "Drive straight to the blue pallet at A1. When the prompt turns green, press Space or tap Align. Reverse into the aisle and follow the blue marker to freezer 01.",
    controls: [
      ["W / S", "Drive forward or reverse"],
      ["A / D", "Steer the rear wheels"],
      ["Shift", "Brake"],
      ["Q / E", "Lower or raise the forks"],
      ["Space", "Align and transfer a pallet"],
      ["F", "Open and defrost the nearest bay"],
      ["Hold C / drag", "Look behind / orbit the camera"],
      ["U / M", "Upgrades / sound"],
      ["Esc / P", "Pause or resume"],
    ],
    touch:
      "Turn the wheel on the left and hold a pedal to drive. Slide the fork control to the yellow mark and tap Align when the prompt turns green. Hold the rear-view button to check the aisle as you reverse.",
    start: "#start",
    // A saved, completed shift opens its report with the start button hidden.
    ready: "body.loaded[data-phase] #world",
    playing: "body[data-phase=play]:not(.covered) #play",
  },
  {
    slug: "craneport",
    name: "Craneport: Container Terminal",
    title: ["Craneport", "Container Terminal"],
    genre: "Simulation • Logistics",
    pitch:
      "Swing a 32-ton container over the water and set it down on a moving deck. Can you balance the ship before departure?",
    tip: "Start over the red container. Lower the spreader until the corners turn green, latch the box, then use Auto-align to lift it clear of the trucks and travel to the ship.",
    controls: [
      ["A / D", "Move the crane along the quay"],
      ["W / S", "Move the trolley toward the ship or yard"],
      ["Q / E", "Raise or lower the spreader"],
      ["Space", "Latch or release the container"],
      ["F", "Start or cancel automatic positioning"],
      ["C", "Cycle through six cameras"],
      ["Wheel / drag", "Zoom / turn the camera in Free orbit"],
      ["Esc / P", "Pause the shift"],
    ],
    touch:
      "Tap Operate Crane. Drag the left joystick to move and slide the hoist on the right to lower or lift. Tap Latch or Release when the corners turn green. Use Auto-align to reach the next target.",
    start: "#operate",
    ready: "html[data-crane-ready] #operate",
    playing: "body.working #hud",
  },
  {
    slug: "packflow",
    name: "PackFlow: Express Warehouse",
    title: ["PackFlow", "Express Warehouse"],
    genre: "Simulation • Logistics",
    pitch:
      "Fold the box, pull the tape and scan the label. Can you get eight parcels onto the right vans before your first shift ends?",
    tip: "Your first order goes to Express Air. Take the blue box from A-01, pack it in a small carton and swipe across the seam. The cyan chute is on the right.",
    controls: [
      ["WASD / drag", "Walk or drive / look around"],
      ["Space / click", "Follow the current task or operate a vehicle"],
      ["1–3", "Choose a carton, chute or truck bay"],
      ["I / drag", "Inspect and rotate an item"],
      ["M / B", "Open the operations hub / change the layout"],
      ["E / V", "Open supplies or exit a vehicle / visit the crane yard"],
      ["C / Q / R", "Switch camera / retract or extend the boom"],
      ["Esc", "Pause or resume"],
    ],
    touch:
      "Tap Start Shift, then Go to rack. Tap the task to pick up the item and carry it back. Drag it into the carton, tap to fold the flaps and swipe along the tape guide. Open the map to switch vehicles.",
    start: "[data-do=start]",
    ready: "#hud [data-do=start]",
    playing: "body.playing.running",
  },
  {
    slug: "grime-and-gleam-3d",
    name: "Grime & Gleam 3D: Relic Restoration",
    title: ["Grime & Gleam 3D", "Relic Restoration"],
    genre: "Simulation • Restoration",
    pitch:
      "Blast away caked mud, strip peeling paint, shatter 3D barnacles and restore 25 handcrafted antiques for your own 3D Museum Showroom.",
    tip: "Press F or tap the fan badge to switch between 40° Wide, 25° Standard and 0° Pinpoint jets. Use Active Foam or Stripper Gel on tough rust and paint, then tap Radar when a spot hides in a crevice.",
    controls: [
      ["Left drag", "Spray active restoration tool"],
      ["Right drag / A–D", "Rotate the hydraulic turntable"],
      ["1–6", "Switch Water, Foam, Stripper, Turbo, Laser & Polish"],
      ["F", "Cycle nozzle fan angle (25° / 40° Wide / 0° Pinpoint)"],
      ["Q / R", "Trigger Dirt Radar / toggle auto-rotate"],
      ["V / Scroll", "Change camera elevation or zoom"],
      ["M / Esc", "Mute foley audio / open settings"],
    ],
    touch:
      "Tap Start Workshop to begin. Drag with one finger to spray the relic, or drag with two fingers to rotate the turntable. Tap 25° to switch fan angles, tap any of the 6 tools at the bottom, and tap Radar to highlight remaining specks.",
    start: "#btn-play",
    ready: "#title-screen:not(.hidden) #btn-play",
    playing: "#hud:not(.hidden)",
  },
  {
    slug: "baggage-x",
    name: "Baggage X: Airport Cargo Hub",
    title: ["Baggage X", "Airport Cargo Hub"],
    genre: "Simulation • Time management",
    pitch:
      "Is that a camera or a leaking battery? Read the X-ray, sort bags for four flights at once and get every cart to its plane on time.",
    tip: "Open the gate that matches the next bag’s letter. Close it as soon as the bag turns so the next flight’s luggage can pass.",
    controls: [
      ["1–4 / click", "Open or close a gate"],
      ["Space / right click", "Reject the scanned bag or undo the decision"],
      ["E", "Dispatch a full cart"],
      ["R", "Use the airport’s special control"],
      ["Q / U", "Toggle zoom or open upgrades"],
      ["A / C", "View airports or career missions"],
      ["M", "Toggle sound"],
    ],
    touch:
      "Tap Open Gates to start. Tap a gate card to open or close it. Tap Reject to pull a dangerous bag off the belt, or Keep It to undo. When a cart is full, tap Dispatch.",
    start: ".start",
    ready: "#hud.idle .start",
    playing: "#hud:not(.idle) .console",
  },
  {
    slug: "abyssal-reel",
    name: "Abyssal Reel: Submarine Salvage",
    title: ["Abyssal Reel", "Submarine Salvage"],
    genre: "Exploration • Salvage",
    pitch:
      "Pilot a yellow submarine through sunken ruins. Reel in 105 relics, unlock five vaults and take your next hull down to 5,000 meters.",
    tip: "Hold the magnet to lift your first chest. It sells automatically. Buy a stronger winch, then look for the Galleon Key and Brass Compass to open the vault at 132 m.",
    controls: [
      ["WASD / arrows", "Steer, dive and ascend"],
      ["Space / click", "Launch the magnet and recover a relic"],
      ["E", "Ping sonar"],
      ["R", "Winch up to the mothership"],
      ["Tab", "Open the dock at the surface"],
      ["I", "Open the museum and track a find"],
      ["Esc / M", "Pause or resume / toggle sound"],
    ],
    touch:
      "Steer with the left stick. Tap Sonar to expose hidden signals. Hold Magnet for the first chest. On a tension reel, hold to move the band right and release to move it left. Tap Winch up to return with your cargo.",
    start: "#play",
    playing: "#hud:not([hidden])",
  },
  {
    slug: "tidefall",
    name: "Tidefall: Mech Shooter",
    title: ["Tidefall", "Mech Shooter"],
    genre: "Sci-fi • FPS",
    pitch:
      "A ferry with 43 passengers is missing from the records. Outrun a siege walker on foot, then pilot a 48-ton mech to bring them home.",
    tip: "Start at Blackwater Pier for the campaign. To go straight into mech combat, choose Iron Tempest and watch for the red circles that mark incoming shells.",
    controls: [
      ["W / S, Enter", "Choose a mission and deploy"],
      ["WASD / mouse", "Move / look"],
      ["Left / right click", "Fire / aim"],
      ["Q / X", "Toggle target lock / face forward"],
      ["E", "Interact or board Manta"],
      ["R", "Reload or retry after defeat"],
      ["Shift", "Sprint on foot or boost in Manta"],
      ["Space", "Skip the intro or fire missiles"],
      ["Hold C", "Look back or check the ferry"],
      ["Tab / M", "Pause and open settings / mute"],
    ],
    desktop:
      "Use a keyboard and mouse in a desktop browser with WebGL 2. Press Tab during a mission to pause and release the mouse.",
    pointerHint: "Press Tab to pause and release the cursor",
    start: "#missions .mission:first-child",
    ready: "body:has(#boot[hidden]) #front .mission:first-child",
    loadingBar: "#load",
    playing: "#intro:not([hidden]), #hud:not([hidden])",
  },
  {
    slug: "solar-raft",
    name: "Solar Raft: Salt Horizon",
    title: ["Solar Raft", "Salt Horizon"],
    genre: "Survival • Raft building",
    pitch:
      "Cast your hook for copper, build a floating workshop and steer past reefs. Can you reach the next lighthouse before your water runs out?",
    tip: "Hook a blue barrel for fresh water. Fit a bumper to the leading edge before you steer close to a reef for its copper crate.",
    controls: [
      ["WASD", "Walk on the raft"],
      ["Hold left click", "Aim and release to cast"],
      ["Q / E", "Steer left or right"],
      ["B", "Open or close build mode"],
      ["R / 1–6", "Switch tabs / choose a recipe"],
      ["Click", "Build on a highlighted cell"],
      ["Esc", "Close build mode or pause"],
    ],
    touch:
      "Move with the left stick and hold the arrows to steer. Drag over salvage and lift when the ring turns gold. Tap Build, choose a recipe and tap a highlighted cell. Open the contract below the distance counter to claim lighthouse supplies.",
    start: "#start",
    ready: "#title:not([hidden]) #start",
    playing: "#hud:not([hidden])",
  },
  {
    slug: "dreadbell",
    name: "Dreadbell: Knight Action RPG",
    title: ["Dreadbell", "Knight Action RPG"],
    genre: "Dark fantasy • Action RPG",
    pitch:
      "Six bells have fallen silent. Cross a drowned kingdom, parry its guardians and reclaim the first bell from a broken crown.",
    tip: "Wait for the blade to fall, then tap guard. A parry leaves the guardian open for one heavy strike. Save enough stamina to roll through the next shockwave.",
    controls: [
      ["WASD / mouse", "Move / look"],
      ["Shift / C", "Sprint / walk"],
      ["Left click / J", "Quick strike"],
      ["F / K", "Heavy strike"],
      ["Right click / L", "Hold to guard, tap to parry"],
      ["Space", "Roll"],
      ["Q / middle click", "Lock on / release target"],
      ["R / E", "Heal / interact"],
      ["M / Tab", "Local map / world atlas"],
      ["G / 1–3", "Skills / use an unlocked art"],
      ["Esc / P", "Pause"],
    ],
    touch:
      "Drag the left stick to move and push to the rim to sprint. Swipe the scene to aim. Tap the sword to strike or hold the shield to guard. Tap the flask to heal. Use the map to travel and pause to upgrade skills.",
    pointerHint: "Press P to pause and release the cursor",
    start: "#menu.title #options button:first-child",
    ready: "#menu.title #options button",
    playing: "#hud:not([hidden])",
  },
  {
    slug: "sunspire-idle-rpg",
    name: "Sunspire Idle RPG",
    title: ["Sunspire", "Idle RPG"],
    genre: "Idle • RPG",
    pitch:
      "Master 13 interconnected skills, forge Sun-Steel gear and challenge seven towering bosses across the Sunspire Frontier—with real-time telemetry and offline progress.",
    tip: "Start by mining Copper and Tin to smelt Bronze Ingots, cook Spiced Sardines for healing, and watch each Boss Special charge bar (0/3 to 2/3) before their heavy strike lands.",
    controls: [
      ["Click / Tap", "Switch skills, gather, craft & fight"],
      ["Enter", "Eat equipped food in Combat or Trading"],
      ["Space", "Pause / resume active Combat"],
      ["Esc", "Close open modal or guide"],
    ],
    touch:
      "Tap any skill on the left rail to start mining, fishing, crafting or boss combat. Tap Eat during battle to heal, and switch Light or Dark theme from the top bar.",
    start: "#root",
    ready: ".game-shell",
    directInput: true,
  },
  {
    slug: "blacktide",
    name: "BLACKTIDE: Space Horror",
    title: ["Blacktide", "Space Horror"],
    genre: "Sci-fi • Survival horror",
    pitch:
      "Your sister is calling from two places at once. Board the Vesper, track down her signal and get the survivors off the ship before it loses pressure.",
    tip: "The lights down your spine show your health. Use Repulse to push a creature back while you reload. Expect sudden sounds and flashing lights.",
    controls: [
      ["WASD / mouse", "Move / look"],
      ["Shift / V", "Sprint / evade"],
      ["Right / left click", "Aim / fire"],
      ["R / Space", "Reload / repulse"],
      ["E / Q", "Interact / trace route"],
      ["F / C", "Flashlight / switch shoulder"],
      ["H / B", "Use medgel / overdrive"],
      ["Tab / J", "Map / journal"],
      ["I", "Equipment and crafting"],
      ["P / Esc", "Pause"],
    ],
    touch:
      "Drag the left stick to move and push to the top edge to sprint. Swipe to look, tap Aim and hold Fire to shoot. Tap Pulse to push creatures back. Route shows the way. Tap a prompt to interact or pause to open your map, journal and equipment.",
    pointerHint: "Press P to pause and release the cursor",
    start: "#overlay.title #choices button:first-child",
    ready: "body:has(#loading[hidden]) #overlay.title #choices button",
    loadingBar: "#loading .track i",
    playing: "#game:not([hidden])",
  },
  {
    slug: "stormbound-rescue",
    name: "Stormbound Rescue",
    title: ["Stormbound", "Rescue"],
    genre: "Rescue • Boat simulation",
    pitch:
      "Take the helm in a storm. Follow red flares, tow stranded rafts and bring everyone back to the lighthouse.",
    tip: "Steer toward the red SOS marker. Your winch catches a raft automatically within 21 meters. Use sonar to extend its reach, then follow the green marker home.",
    controls: [
      ["W / S", "Throttle / reverse"],
      ["A / D", "Steer"],
      ["Space", "Boost"],
      ["Q / E", "Sonar / next target"],
      ["Drag / scroll", "Look / zoom"],
      ["R", "Reset camera"],
      ["C", "Missions & shipyard"],
      ["L / M", "Lightning / sound"],
      ["P / Esc", "Pause"],
    ],
    touch:
      "Push the left stick up to sail and tilt it to steer. Hold the lightning bolt to boost, tap PING for sonar and tap the crosshair to switch targets. Drag to look around or pinch to zoom.",
    start: "#ocean",
    ready: "body.at-helm #ocean",
    playing: "#helm.sailing:not([hidden])",
    loadingBar: "#progress",
  },
  {
    slug: "vesperrift",
    name: "Vesperrift: Demon Hunter FPS",
    title: ["Vesperrift", "Demon Hunter"],
    genre: "Dark fantasy • FPS",
    pitch:
      "Hunt the guardians of three cursed realms. Take your embers home between waves or risk them all for a blessing.",
    tip: "The golden shrine appears on waves three and five. Stay inside for two seconds to earn a flask and 18 extra embers.",
    controls: [
      ["WASD / mouse", "Move / look"],
      ["Left / right click", "Cast / focus"],
      ["Q, 1–4 or wheel", "Switch relic"],
      ["R", "Recharge"],
      ["Shift / Space", "Dash / jump"],
      ["E / F", "Nova / heal"],
      ["P or Esc", "Pause"],
    ],
    touch:
      "Move with the left stick. Swipe to look or drag Cast to aim while casting. Tap Swap to change relics and the charge counter to recharge.",
    pointerHint: "Press P to pause and release the cursor",
    start: "[data-do=start]",
    ready: ".home [data-do=start]",
    playing: "body.play #hud:not([hidden])",
  },
  {
    slug: "core-sweep",
    name: "Core Sweep: Hazmat Containment",
    title: ["Core", "Sweep"],
    genre: "Cleanup • Simulation",
    pitch:
      "Suit up with BOLT and wash away glowing spills. Restore ten sectors to bring Project HELIOS back online.",
    tip: "Start with the green spill in front of you. When the floor looks clean, scan for the last few drops.",
    controls: [
      ["WASD or arrows", "Move"],
      ["Hold left click", "Wash"],
      ["E or right click", "Interact"],
      ["Space", "Scan"],
      ["Q", "Switch tool"],
      ["P", "Pause"],
    ],
    touch:
      "Move with the left stick and hold Wash to aim automatically. Tap Use near a marked object or Scan to find residue.",
    start: "[data-do=play]",
    playing: ".hud #location",
  },
  {
    slug: "volt-core",
    name: "Volt Core",
    title: ["Volt", "Core"],
    genre: "Action • Roguelite",
    pitch:
      "Dodge through neon crossfire and build a suit that gets stronger with each floor. Cash out at the lift or risk one more descent.",
    tip: "Roll through a plasma round to trigger a Volt Counter. Collect the glowing orbs to unlock your next upgrade.",
    controls: [
      ["WASD or arrows", "Move"],
      ["Mouse", "Aim"],
      ["Left click", "Fire"],
      ["Space or Shift", "Roll"],
      ["Q / E / F", "Arc / Flare / Overdrive"],
      ["X", "Extract at the lift"],
      ["P", "Pause"],
    ],
    touch:
      "Steer with your left thumb and drag on the right to aim and fire. Tap Roll to dodge and OD to activate Overdrive.",
    start: "#title.on [data-act=start]",
    playing: ".hud.on",
    loadingBar: "#loading.on .bar i",
  },
  {
    slug: "mutant-meltdown",
    name: "Mutant Meltdown",
    title: ["Mutant", "Meltdown"],
    genre: "Survival • Action",
    pitch:
      "Slime comes back to life if you leave it behind. Absorb it, mutate and take on the Titans across eight biomes.",
    tip: "Collect green slime before it turns into another mutant. When the DNA meter fills up, transform to recover health.",
    controls: [
      ["WASD or arrows", "Move"],
      ["Mouse", "Look around"],
      ["Hold left click", "Fire"],
      ["Hold E", "Absorb slime"],
      ["F", "Mutate"],
      ["Space / Shift", "Jump / Dash"],
      ["P", "Pause and release cursor"],
    ],
    touch:
      "Drag on the left to move and on the right to aim. Hold VAC to absorb slime and tap DNA to transform.",
    start: "#play",
    playing: "#hud:not([hidden])",
    pointerHint: "Press P to pause and release the cursor",
  },
  {
    slug: "flareguard",
    name: "Flareguard: Tower Defense",
    title: ["Flareguard", "Tower Defense"],
    genre: "Strategy • Tower defense",
    pitch:
      "Keep the beacon burning across eight painted battlefields. Place towers along the road and pick a relic every three waves.",
    tip: "Build near a bend to cover more of the road. Sound the horn when you’re ready for the first wave.",
    controls: [
      ["Click", "Select a build site"],
      ["1–4", "Choose tower"],
      ["U", "Upgrade"],
      ["Space", "Call next wave"],
      ["F", "Toggle double speed"],
      ["P", "Pause"],
    ],
    touch:
      "Tap a build site to choose a tower, then tap the horn to start a wave. Drag to pan and pinch to zoom.",
    start: ".title.on .pbtn.wide.primary",
    playing: ".hud.on",
    loadingBar: ".loading.on .barrel",
  },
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
const artwork = (game: WebGame, suffix: string) =>
  `/images/arcade/${game.slug}${suffix}.webp` +
  (game.artworkVersion ? `?v=${game.artworkVersion}` : "");
export const cover = (game: WebGame) => artwork(game, "");
export const panorama = (game: WebGame) => artwork(game, "-wide");
