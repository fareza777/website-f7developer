import { webGames, type WebGame } from "./arcade";
import { products, type Product } from "./data";

export type Update = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  paragraphs: string[];
} & (
  | {
      category: "Web releases";
      game: WebGame;
      tips: string[];
      preview?: boolean;
    }
  | {
      category: "Game updates" | "App updates";
      product: Product;
      changes: string[];
    }
);

function subject<T extends { slug: string }>(catalog: T[], slug: string): T {
  const entry = catalog.find((item) => item.slug === slug);
  if (!entry) throw new Error(`Missing product for update: ${slug}`);
  return entry;
}

export function updateName(update: Update) {
  return "game" in update
    ? update.game.name.split(":")[0]
    : update.product.name;
}

export const updates: Update[] = [
  {
    slug: "crushyard-launch",
    title: "Make your first sale in Crushyard",
    category: "Web releases",
    date: "2026-12-28",
    game: subject(webGames, "crushyard"),
    preview: true,
    summary:
      "That rusty red sedan is worth more than it looks. Land it squarely in the press, time the squeeze and watch the first five ingots roll out.",
    paragraphs: [
      "Choose Start Crushing to lift the sedan. Once the magnet clears the ground, choose Move to Crusher. The crane carries the car over the press and drops it between the steel jaws.",
      "Choose Crush Now and watch the pressure gauge. Hit Lock Pressure as the needle enters the green band for a 15% bonus. Follow the cube along the belt to the furnace. When the five ingots reach the truck, open your balance to see what the load earned.",
    ],
    tips: [
      "Before lifting the next wreck, salvage its radiator, wheels or catalytic converter. Each part adds 20% of the vehicle’s base value.",
      "For a 10% precision bonus, steady the swinging load and release it manually within 39 cm of the center.",
      "Upgrade the magnet and press to handle heavier vehicles. At the final plant, you can ship 15 ingots by rail or wait for a full warehouse of 60 to earn a bigger bonus.",
    ],
  },
  {
    slug: "mawtide-launch",
    title: "Catch a whole shoal in Mawtide",
    category: "Web releases",
    date: "2026-12-28",
    game: subject(webGames, "mawtide"),
    summary:
      "One shrimp makes a snack. A whole school can fuel your first evolution. Learn how to close a whirlpool and plan your next form.",
    paragraphs: [
      "Choose Play and look for shrimp near the reef. Hold the left mouse button to swim and bite. Point just above the middle of the screen to rise or below it to dive. On a phone, drag with your left thumb to swim and swipe with your right to aim.",
      "When you spot a school, swim past one edge and turn in a wide circle. Keep the shrimp inside the loop. Cross your own trail before it fades and the whirlpool will pull your catch together. Swim through the middle for a mouthful.",
    ],
    tips: [
      "Send a sonar pulse with Q or tap the sonar button when you lose sight of prey.",
      "Open the Codex and pin a form to track its DNA. Try combining shark and eel DNA to unlock Thunderjaw and chain lightning between targets.",
      "Save a dash for the guardian. Slip past its attack, then turn back to bite when the shield drops.",
    ],
  },
  {
    slug: "coldchain-launch",
    title: "Keep your first pallet frozen in ColdChain",
    category: "Web releases",
    date: "2026-12-27",
    game: subject(webGames, "coldchain"),
    summary:
      "One blue pallet, two trips through the freezer door. Take the wheel of an electric forklift and deliver your first vaccine shipment without spoilage.",
    paragraphs: [
      "Choose Start Shift and drive straight toward the blue pallet at A1. Your forks start at the right height. When the prompt turns green, press Space or tap Align to pick up the load. Back away from the trailer before turning. The rear wheels steer, so the tail swings out.",
      "Follow the marker through the mist into freezer 01. Place the pallet on the lowest shelf at −20°C. There’s just one order on this shift, so you can pick it straight back up for dispatch. Check behind you, reverse into the aisle and bring the pallet to the van at B2.",
    ],
    tips: [
      "Hold C or the rear-view button to see where the back wheels will take you.",
      "Press F or tap the defrost button near a bay to open the shutter and cool the room faster.",
      "On your second shift, the green produce goes on the middle shelf. Raise the forks with E or drag the slider to the yellow mark.",
    ],
  },
  {
    slug: "craneport-launch",
    title: "Load your first ship in Craneport",
    category: "Web releases",
    date: "2026-12-26",
    game: subject(webGames, "craneport"),
    summary:
      "Three containers need a spot on Pacific Star. A fourth is coming ashore. Move all 100 tons before the ship leaves Terminal 4.",
    paragraphs: [
      "Choose Operate Crane. The spreader starts above a red container in lane 02. Hold E or drag the hoist slider down until the corners turn green. Press Space or tap Latch, then choose Auto-align to carry the box over the trucks to the center bay.",
      "Lower the container gently and release it. Place one blue machinery container at each end of the ship. Each weighs 32 tons, so the two loads balance. Follow the gold corners back to the teal import and bring it ashore to the waiting flatbed.",
    ],
    tips: [
      "The white ring on the map tracks the hook. Switch to Overhead to judge the gap between rows.",
      "Finish on time with the bow and stern within 12 tons of each other for a 30% bonus.",
      "Your first 100 tons unlock level 5. Buy refrigerated racks in Upgrades to take cold chain contracts.",
    ],
  },
  {
    slug: "packflow-launch",
    title: "Send your first Express Air parcel in PackFlow",
    category: "Web releases",
    date: "2026-12-24",
    game: subject(webGames, "packflow"),
    summary:
      "A blue electronics box is waiting on rack A-01. Get it to the right van, then take a pallet jack out to Bay A.",
    paragraphs: [
      "Choose Start Shift and follow the orange marker to A-01. Tap the task button at the rack to pick up the electronics box. Carry it back to the bench and select S. When the view moves over the table, drag the box between the open flaps and let go.",
      "Your first order already has its protective sleeve. Fold the short flaps, close the long ones and pull the tape across the whole seam. Stamp the label and scan its barcode. Send the parcel to the belt and choose Express Air. The first delivery earns $65.",
    ],
    tips: [
      "Choose Inspect to turn a damaged item around and replace it before packing.",
      "Open the map and select Pallet jack. Collect a pallet at Bay A and carry it to Restock to add four units to each rack.",
      "For a bigger job, pick Box truck. Reverse into C1, load the center bay first and drive to C2. The parcel timer pauses while you drive.",
    ],
  },
  {
    slug: "grime-and-gleam-3d-launch",
    title:
      "Restore 25 antiques and curate your Museum Showroom in Grime & Gleam 3D",
    category: "Web releases",
    date: "2026-12-24",
    game: subject(webGames, "grime-and-gleam-3d"),
    summary:
      "Step into an atmospheric restoration workshop with 25 multi-part 3D relics, 6 specialized tools, shattering 3D barnacle crust, and a live 3D Before/After comparison slider.",
    paragraphs: [
      "Click anywhere on the title screen to drop straight onto the hydraulic turntable with your first Harbor Brass Lantern. Hold and drag to strip away thick mud and reveal gleaming brass underneath, then rotate 360 degrees with right-drag, A/D, or two fingers on mobile to clear the back.",
      "As you progress across five tiers—from Courtyard Workshop and Maritime Salvage to Industrial Garage and Grand Architectural Relics—unlock Stripper Gel for peeling paint and engine grease, Turbo Rotary and Thermal Rust Laser for shattering physical 3D crust chunks, custom Gold Leaf and Emerald finishes, and your interactive 3D Museum Showroom.",
    ],
    tips: [
      "Press F or tap the 25° badge to toggle 40° Wide for fast mud clearing and 0° Pinpoint for shattering 3D barnacles and conserving water in Eco-Water mode.",
      "Tap Before/After at the end of a contract to drag a live 3D split curtain across your freshly restored antique.",
      "Visit Relics to replay completed antiques in Rush Time Trial (Bronze/Silver/Gold medals), Eco-Water Precision (2.2x payout), or Zen Endless Vault orders.",
    ],
  },
  {
    slug: "baggage-x-launch",
    title: "Sort your first two flights in Baggage X",
    category: "Web releases",
    date: "2026-12-23",
    game: subject(webGames, "baggage-x"),
    summary:
      "Two planes are waiting at Hub 08. Learn when to switch gates, how to spot a leaking battery and when to send a full cart.",
    paragraphs: [
      "Choose Open Gates and watch the first suitcase pass through the scanner. Match its letter to gate A or B. Tap the matching card or press 1 or 2 to open the gate. Once the bag turns, close the gate if the next tag has a different letter.",
      "When the scanner flags a leaking battery, tap Reject or press Space before the bag reaches the orange arm. If you flag a safe bag by mistake, choose Keep It while it’s still within reach. From wave four onward, the scanner stops highlighting hazards. Look for the small leak beside the battery terminals.",
    ],
    tips: [
      "A bag that passes a closed gate comes around again. Let it loop if you miss the turn.",
      "Tap Dispatch or press E as soon as a cart fills up. An early departure earns a bonus.",
      "Complete the three goals in each wave to earn stars. Open the airport list to see how many more you need to move on from Hub 08.",
    ],
  },
  {
    slug: "abyssal-reel-launch",
    title: "Open the Sunken Galleon in Abyssal Reel",
    category: "Web releases",
    date: "2026-12-20",
    game: subject(webGames, "abyssal-reel"),
    summary:
      "A vault sits just above your first depth limit. Find a brass compass and a key to open it with the starter submarine.",
    paragraphs: [
      "Hold the magnet over the chest below your submarine. The mothership sells it for 95 credits, exactly enough for the first Magnet Winch upgrade. Pick Dive to return to the shallows.",
      "Head right for the Galleon Key at 55 m, then left for the Brass Compass at 68 m. Open the museum and select Track relic if you miss one. With both finds logged, descend on the left to the Sunken Galleon at 132 m. Fire the magnet and follow the diamond through three lifts.",
    ],
    tips: [
      "Hold to move the band right and release to slide it left. Keep the diamond inside the band as each link engages.",
      "If the hold is full, winch up and sell. The museum remembers both finds even after you sell them.",
      "Use sonar near the 150 m limit to look for hidden relics. New finds count toward collection bonuses and every recovery earns materials for your next hull.",
    ],
  },
  {
    slug: "tidefall-launch",
    title: "Outrun Goliath on Blackwater Pier in Tidefall",
    category: "Web releases",
    date: "2026-12-20",
    game: subject(webGames, "tidefall"),
    summary:
      "The harbor says the evacuation is over. Ferry Six is still calling for help, and a siege walker stands between you and the hangar.",
    paragraphs: [
      "Choose Blackwater Pier to begin the six-mission campaign. You land with a carbine and four Warden mechs on patrol. Press Q to lock on and duck behind cargo to recover between bursts. Follow the blue marker up to Harbor Control and press E to check the passenger list.",
      "When Goliath breaks through, hold Shift and W to sprint across the service bridge. The span can carry eight tons. Keep moving until your boots hit solid ground, then follow the runway lights to Bay 09. Press E to climb into Manta and take the fight to the east span.",
    ],
    tips: [
      "Tap X to face forward if you lose the route. Hold C for a look behind you during the chase.",
      "In Manta, use Shift to boost sideways when a laser locks on. Press Space to launch missiles while your cannons reload.",
      "For a separate battle, select Iron Tempest from the main menu. Survive nine waves and turn three coastal guns against the battleship Monarch.",
    ],
  },
  {
    slug: "solar-raft-launch",
    title: "Reach your first lighthouse in Solar Raft",
    category: "Web releases",
    date: "2026-12-20",
    game: subject(webGames, "solar-raft"),
    summary:
      "A copper crate is drifting next to a reef. A blue barrel is within easy reach. Check your water before you decide where to cast.",
    paragraphs: [
      "Start with four wooden decks and a salvage hook. Aim at a floating crate and hold until the ring turns gold. Release to reel it in. Three catches finish your first contract and give you enough extra timber to start expanding.",
      "The first lighthouse is 165 meters away. Watch for the squall warning and decide whether to steer clear or collect rain. At the crossing, open Claim upgrade to choose a longer line, a supply cache or a larger water reserve.",
    ],
    tips: [
      "A bumper protects its own deck and the four cells that share an edge with it. Replace it after a strike.",
      "Put a catch net on an outside deck where cargo drifts past. A winch helps you reach the copper crates beside the rocks.",
      "Finish two contracts to earn the Rigger rank. Open the voyage log to change your sail color. Choose Save & return to title from the pause menu to continue in the same browser.",
    ],
  },
  {
    slug: "blacktide-launch",
    title: "How to survive Hydroponics in BLACKTIDE",
    category: "Web releases",
    date: "2026-12-20",
    game: subject(webGames, "blacktide"),
    summary:
      "Two signals aboard the Vesper carry your sister’s voice. Follow the first into Hydroponics, where a single dose of serum could save a stranger.",
    paragraphs: [
      "BLACKTIDE is now playable with a touchscreen or a keyboard and mouse. Choose New game to board the Vesper as Ayu, a rescue engineer. Tap Route or press Q to find the lift to Hydroponics. Drain the west irrigation line, then head east to the gene bank.",
      "At the gene bank, look at the gaps between peaks on each trace. Two samples repeat at perfect intervals. Pick the one with a changing rhythm. Before you start the north inoculator, reload and check the lights on Ayu’s spine. You’ll need to stay close to the console for twelve seconds.",
    ],
    tips: [
      "On a phone, turn sideways for a wider view. Drag the left stick to move, swipe to look and slide your thumb on Fire to track a moving target.",
      "When a creature gets too close, tap Pulse or press Space. Use the time it takes to recover to reload.",
      "Open Mission journal from the pause menu or press J. Track One last dose to find the patient in west quarantine. Your choice at the cold store is saved in this browser.",
    ],
  },
  {
    slug: "dreadbell-launch",
    title: "How to survive your first duel in Dreadbell",
    category: "Web releases",
    date: "2026-12-20",
    game: subject(webGames, "dreadbell"),
    summary:
      "The first of six missing bells lies in King Orsain’s broken crown. Learn when to parry, when to roll and where to look for a shortcut to his castle.",
    paragraphs: [
      "Choose New game and follow the gold route across the causeway. Lock on with Q or tap Lock on your phone. Watch the blade as it rises. Right-click or tap Guard just before it lands, then press F or tap Heavy while the guardian is exposed.",
      "When the ground lights up, roll through the shockwave. A close dodge restores stamina and gives your next strike more power. Once the road opens, press M to look for a side path. The dungeon hides a shortcut for knights who light both fires and defeat its warden.",
    ],
    tips: [
      "A third quick strike costs stamina. Stop after two if you need room to dodge.",
      "Heavy strikes fill the gold bar under an enemy’s health. When their stance breaks, make the next hit count.",
      "Choose a blessing after a story duel to save your checkpoint. Return in the same browser profile to continue.",
    ],
  },
  {
    slug: "sunspire-idle-rpg-launch",
    title: "Thirteen skills, seven bosses, and a frontier forge",
    category: "Web releases",
    date: "2026-12-19",
    game: subject(webGames, "sunspire-idle-rpg"),
    summary:
      "Sunspire Idle RPG is live in your browser. Mine rare veins, smith Damascus and Sun-Steel gear, trade in the bazaar, and challenge seven bosses up to Level 99.",
    paragraphs: [
      "Start at Sunspire Harbor with 120 GP and a bronze blade. Every skill feeds into the next: quarry ore in the cavern, smelt ingots at the foundry, cook reef catches for combat rations, and chart coastal routes in Cartography for permanent bonuses.",
      "Seven escalating combat zones lead from Sandstone Pass to the Level 99 Sunspire Grand Sanctum. Every zone ends with a dedicated Boss that unleashes a heavy Special Attack every third strike—invest your gold wisely into Vault slots, Masterwork Tools, and Auto-Eat tiers to claim their Legendary Relics.",
    ],
    tips: [
      "Check the bottom telemetry bar for live XP/hr, GP/hr, and time-to-level across every skill.",
      "Watch the boss charge counter (0/3 to 2/3) and keep high-tier cooked food ready before challenging Zone Bosses.",
      "Your progress autosaves locally and calculates up to 12 hours of offline progress when you return.",
    ],
  },
  {
    slug: "stormbound-rescue-launch",
    title: "Your first rescue on the Storm Coast",
    category: "Web releases",
    date: "2026-12-16",
    game: subject(webGames, "stormbound-rescue"),
    summary:
      "Two rafts are drifting off the Storm Coast. Take the helm in Stormbound Rescue and bring them home through the waves.",
    paragraphs: [
      "Look for the first plume of red smoke just ahead of your bow. Line up with the SOS marker and close to within 21 meters. The winch hooks the raft automatically. Once it’s in tow, turn in a wide arc toward the second flare to keep the line from snapping.",
      "After the second pickup, follow the green marker to the harbor. An amber crate on the way can repair your hull and earn you a third star. Back in port, visit the Shipyard to prepare for the next of 18 rescues across six regions.",
    ],
    tips: [
      "Hold W or push the left stick forward to get moving. Use A and D or tilt the stick to steer.",
      "Press Q or tap PING when a raft is just out of reach. Sonar briefly extends your winch range and restores some boost.",
      "Follow the wave warning to turn your bow into the swell. Hold Space or the lightning bolt to climb the crest.",
    ],
  },
  {
    slug: "vesperrift-launch",
    title: "When to leave the Cloister",
    category: "Web releases",
    date: "2026-12-16",
    game: subject(webGames, "vesperrift"),
    summary:
      "Vesperrift is live on desktop and mobile. Each wave ends with a choice. Bank your embers now or stay for the next blessing.",
    paragraphs: [
      "On your first visit to the Cloister, try leaving after wave three. Look for the gold shrine while the wave is still underway. Stand inside for two seconds to collect a flask and 18 extra embers, then finish the wave and extract.",
      "Spend the embers you brought home in the Sanctum. When you return, see how far those upgrades take you. The Hollow Prior waits on wave six. You can also open Maps and head straight to Thornwood or Wreckfall.",
    ],
    tips: [
      "On a phone, steer with your left thumb and drag the Cast button with your right. Tap Focus for a closer view.",
      "On desktop, press P to pause and release the mouse. Switch back to fullscreen before you resume.",
      "Need a break? Choose Save & Leave at a blessing screen. Use the same browser and device to continue.",
    ],
  },
  {
    slug: "core-sweep-launch",
    title: "Your first shift at Project HELIOS",
    category: "Web releases",
    date: "2026-12-15",
    game: subject(webGames, "core-sweep"),
    summary:
      "Core Sweep is live in your browser. Start with one green spill and bring ten sectors back online with BOLT.",
    paragraphs: [
      "Your first job in the Cooling Hall is right at your feet. Point the washer at the glowing green patch and watch the floor reappear, strip by strip. That clean edge makes a good starting point for the next pass.",
      "The last few drops are the tricky part. If your progress stalls, stop washing and run a scan. A spot you missed can be easier to see from the other side of the room.",
    ],
    tips: [
      "Hold the left mouse button to wash. On a phone, hold Wash for automatic aim.",
      "Press Space or tap Scan to find residue when the floor looks clean.",
      "Check Contracts for a daily cleanup job after your first shift.",
    ],
  },
  {
    slug: "volt-core-launch",
    title: "Cash out or go one floor deeper?",
    category: "Web releases",
    date: "2026-12-15",
    game: subject(webGames, "volt-core"),
    summary:
      "The lift is online. Take your Core Shards home or risk a bigger payout on the way down to B9.",
    paragraphs: [
      "In Volt Core, reaching the lift gives you a moment to breathe. Check your health, look at the shard multiplier and decide whether your suit can handle another floor. A safe extraction lets you spend your earnings in the Armory.",
      "If you keep going, try rolling through a plasma round. Time it right and a Volt Counter slows the action for a moment. Use that opening to collect the glowing orbs and get closer to your next upgrade.",
    ],
    tips: [
      "Start with Core Descent to learn the nine sectors.",
      "Press Space or Shift to roll. On a phone, tap Roll as the plasma reaches you.",
      "Try Overdrive Blitz for a change of pace after your first extraction.",
    ],
  },
  {
    slug: "mutant-meltdown-launch",
    title: "Nine seconds before the slime fights back",
    category: "Web releases",
    date: "2026-12-15",
    game: subject(webGames, "mutant-meltdown"),
    summary:
      "Every green puddle is a choice. Turn it into DNA or give a fallen mutant a chance to come back.",
    paragraphs: [
      "In Mutant Meltdown, a patch of green slime can turn back into a mutant after nine seconds. Circle back while the way is clear and vacuum it up. You’ll charge your DNA meter and have one less threat behind you.",
      "A full meter lets you mutate and recover health. The campaign spans forty waves across eight biomes, with a Titan waiting every fifth wave. Keep an eye on your DNA as the fourth wave ends.",
    ],
    tips: [
      "Hold E or the VAC button to absorb nearby slime.",
      "Press F or tap DNA to transform when the meter is full.",
      "Visit the Pet Hatchery between runs to see which companion suits you.",
    ],
  },
  {
    slug: "flareguard-launch",
    title: "Why your first tower belongs on a bend",
    category: "Web releases",
    date: "2026-12-15",
    game: subject(webGames, "flareguard"),
    summary:
      "Keep the beacon lit across eight maps in Flareguard. A well-placed tower can cover both sides of a turn.",
    paragraphs: [
      "Before you sound the horn, trace the road to the beacon. Look for a build site on the inside of a bend. A tower there can reach enemies as they approach and again as they head away.",
      "Every three waves you get to pick an Ember Relic. Watch where the line starts to slip before choosing one. If enemies keep getting past the same corner, that’s a good place to spend your next upgrade.",
    ],
    tips: [
      "Select a site and build your first tower before calling the wave.",
      "Keep the first wave at normal speed so you can spot gaps in coverage.",
      "Try the three trials on each map or take on the Daily Siege.",
    ],
  },
  {
    slug: "shardfall-arena-story-update",
    title: "A stronger Arena. A sharper campaign.",
    category: "Game updates",
    date: "2026-10-07",
    product: subject(products, "shardfall"),
    summary:
      "The latest Shardfall update brings improvements to Arena and story battles.",
    paragraphs: [
      "Shardfall's October 7 update focuses on two parts of the adventure: Arena and the story campaign.",
      "Whether you are drafting a temporary deck or progressing through Aethyr, the latest release brings improvements to those encounters. Update through Google Play to play the current version.",
    ],
    changes: ["Arena improvements", "Story battle improvements"],
  },
  {
    slug: "aeonfall-combat-rewards-update",
    title: "Your next run, with clearer combat.",
    category: "Game updates",
    date: "2026-10-07",
    product: subject(products, "aeonfall"),
    summary:
      "More accurate damage previews and better reward recovery arrive in Aeonfall.",
    paragraphs: [
      "The latest Aeonfall update helps make tactical decisions clearer and resumed runs more reliable.",
      "Damage previews now better account for Ward, enemy scaling, special attacks, and Footnote. Reward offers and collected rewards persist when you resume a run, and Archive now grants its additional card choice correctly.",
    ],
    changes: [
      "Improved combat damage previews",
      "Reward state preserved when resuming runs",
      "Corrected Archive's extra card choice",
    ],
  },
  {
    slug: "shadow-depths-progression-update",
    title: "Deeper runs. More reliable progress.",
    category: "Game updates",
    date: "2026-10-06",
    product: subject(products, "shadow-depths"),
    summary:
      "Progress saving, combat feedback, and performance improvements for Shadow Depths.",
    paragraphs: [
      "The October 6 release of Shadow Depths improves how a run saves progress and responds during play.",
      "Level-up saving now preserves consumed XP items, kill rewards, and vault keys together. This release also includes improvements to frame pacing, camera motion, the HUD, loot, revives, status effects, Continue recovery, and ad flow.",
    ],
    changes: [
      "More reliable level-up and reward saving",
      "Android Back correctly closes character selection",
      "Frame pacing, camera, HUD, and combat improvements",
    ],
  },
  {
    slug: "ai-work-studio-workflow-update",
    title: "From messy inputs to finished work.",
    category: "App updates",
    date: "2026-09-23",
    product: subject(products, "ai-work-studio"),
    summary:
      "A unified AI Work Studio workflow for documents, photos, notes, and everyday outputs.",
    paragraphs: [
      "AI Work Studio's September 23 release brings a workflow for turning photos, notes, PDFs, spreadsheets, and URLs into practical work.",
      "Create reports, meeting minutes, PDF packs, slides, diagrams, and exports in one workspace. OCR, templates, history, and faster file analysis support everyday tasks.",
    ],
    changes: [
      "Unified inputs for files, photos, notes, and URLs",
      "Reports, slides, diagrams, and export workflows",
      "OCR, templates, history, and faster file analysis",
    ],
  },
];
