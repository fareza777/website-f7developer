export type Product = {
  slug: string;
  name: string;
  subtitle: string;
  category: "Games" | "Apps";
  genre: string;
  packageId: string;
  description: string;
  story: string;
  features: string[];
  updated: string;
  screenshots: number;
  screenshotWidth?: number;
  screenshotHeight?: number;
};

export const developerUrl =
  "https://play.google.com/store/apps/dev?id=7590575640597683388";
export const supportEmail = "fajar.mreza@f7developer.com";

export const founderSocialLinks = [
  { name: "X", href: "https://x.com/FReza1984" },
  { name: "Threads", href: "https://www.threads.com/@fajar_mreza" },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/fajar-m-reza-b4b741321/",
  },
] as const;

export const products: Product[] = [
  {
    slug: "shardfall",
    name: "Shardfall",
    subtitle: "The Sundering TCG",
    category: "Games",
    genre: "Card",
    packageId: "com.shardfall.shardfall",
    description:
      "Collect 407 cards, master the Vow, and duel across five Dominions in Set 2!",
    story:
      "Set 2, The Five Vows, adds 215 new cards and 20 new story chapters with voiced dialogue. Build your deck, keep your Vows, and duel for control of the shattered realm.",
    features: [
      "407 collectible cards across five Dominions",
      "25 story chapters and 140 campaign battles",
      "Deck builder, Skirmish duels, Arena drafts, and Daily Challenges",
      "Real-time online PvP and unlockable cosmetic battle rooms",
    ],
    updated: "2026-10-30",
    screenshots: 3,
  },
  {
    slug: "swordbound",
    name: "Swordbound",
    subtitle: "Idle Swordsman RPG",
    category: "Games",
    genre: "Role Playing",
    packageId: "com.f7developer.swordbound",
    description:
      "Idle sword RPG: auto-battle guardians, forge gear, collect cards.",
    story:
      "A hand-drawn idle RPG about one sword, one road, and the guardians waiting at the end of it. Your hero fights on their own, while gear, stance, cards, and timing remain yours to shape.",
    features: [
      "Automatic battles with optional manual timing",
      "Twelve weapon families, armor, relics, and sockets",
      "Monster cards, variants, and a bestiary to complete",
      "Eight worlds, guardian duels, and offline play",
    ],
    updated: "2026-12-14",
    screenshots: 3,
  },
  {
    slug: "voxel-expanse",
    name: "Voxel Expanse",
    subtitle: "Space Survival",
    category: "Games",
    genre: "Adventure",
    packageId: "com.f7developer.planetcraft",
    description:
      "Voxel survival: mine, craft, automate colonies, terraform six worlds.",
    story:
      "Crash on a hostile alien world, mine the ground beneath your feet, and turn a crater into a colony that keeps producing while you explore. Then fuel the starship and carry your progress to the next planet.",
    features: [
      "Fully destructible voxel terrain and base building",
      "75 crafting recipes for tools, machines, vehicles, and parts",
      "Automated colony production, including offline progress",
      "Six planets with hazards, vehicles, companions, and terraforming",
    ],
    updated: "2026-12-12",
    screenshots: 3,
    screenshotWidth: 720,
    screenshotHeight: 405,
  },
  {
    slug: "emberfall",
    name: "Emberfall",
    subtitle: "Idle Game RPG",
    category: "Games",
    genre: "Role Playing",
    packageId: "com.emberfall.idle",
    description:
      "Mine, forge, and conquer in a deep offline idle RPG. Return stronger.",
    story:
      "The Sun-Ember shattered, and one spark chose you. Pick an activity, close the app, and return to a stronger hero with resources, levels, loot, and a new plan.",
    features: [
      "Deep offline idle progression",
      "Connected mining, smithing, gear, and combat skills",
      "Loot, bosses, and preparation-driven progression",
      "Active play when you want it, idle progress when you are away",
    ],
    updated: "2026-12-09",
    screenshots: 3,
  },
  {
    slug: "runeveil-odyssey",
    name: "Runeveil Odyssey",
    subtitle: "Idle RPG",
    category: "Games",
    genre: "Role Playing",
    packageId: "com.runeveil.odyssey",
    description: "Build a party, automate your adventure, and return stronger.",
    story:
      "Build a party, choose your next fight, and let a pixel-art fantasy world keep moving while you are away. Every zone hides new monsters, rare drops, and a boss holding a stolen fragment.",
    features: [
      "Party-building idle adventure",
      "Automated progress while you are away",
      "Pixel-art zones, monsters, rare drops, and bosses",
      "Meaningful progression designed for short sessions",
    ],
    updated: "2026-12-08",
    screenshots: 3,
  },
  {
    slug: "dawnbound",
    name: "Dawnbound",
    subtitle: "Roguelike RPG",
    category: "Games",
    genre: "Role Playing",
    packageId: "com.fajar.dawnbound",
    description:
      "Master one-thumb combat, shape your build, and bring the dawn back.",
    story:
      "For a hundred nights, the sun has not risen over Aurelle. Take up the Last Lantern, descend into the Depths, recover the five Embers, and bring the dawn home.",
    features: [
      "Fast portrait combat made for one-thumb play",
      "Roguelike runs through branching paths in the Depths",
      "Build-shaping choices, spirit Boons, and boss fights",
      "Persistent progression around the village of Emberhollow",
    ],
    updated: "2026-12-01",
    screenshots: 3,
  },
  {
    slug: "ashen-hour",
    name: "Ashen Hour",
    subtitle: "Action RPG",
    category: "Games",
    genre: "Role Playing",
    packageId: "com.ashenhourdev.ashenhour",
    description:
      "Soulslike combat, dark fantasy, and a chained sun. Become the knight Vael needs.",
    story:
      "When the sun is chained, the last knight rises. Master deliberate third-person combat in the dark fantasy realm of Vael and face the horrors waiting beneath a sun that cannot complete its journey.",
    features: [
      "Deliberate soulslike third-person combat",
      "Stamina, dodging, guarding, and readable enemy moves",
      "Knight progression and equipment choices",
      "A dark fantasy world beneath the chained sun",
    ],
    updated: "2026-12-01",
    screenshots: 3,
  },
  {
    slug: "shadow-depths",
    name: "Shadow Depths",
    subtitle: "Roguelike RPG",
    category: "Games",
    genre: "Role Playing",
    packageId: "com.shadowdepths.game",
    description:
      "100 floors down, your torch is dying. A turn-based dark-fantasy roguelike.",
    story:
      "One hundred floors down, your torch is dying. Every step is a move, every move is a choice, and the dark keeps what it takes in this turn-based dark-fantasy roguelike.",
    features: [
      "100 floors of turn-based dungeon exploration",
      "Backstabs, flanking, environmental slams, and positioning",
      "Ten realms, ten curses, and sealed boss doors",
      "Eight Vigils, signature spells, loot tempering, and Blitz mode",
    ],
    updated: "2026-12-01",
    screenshots: 3,
  },
  {
    slug: "potion-rogue",
    name: "Potion Rogue",
    subtitle: "Sort Puzzle RPG",
    category: "Games",
    genre: "Puzzle",
    packageId: "com.farezagames.potionrogue",
    description:
      "Sort potions to fire them in battle. Chain combos, break bosses, brew a run.",
    story:
      "Every flask you complete fires immediately in turn-based battle, so each pour can become an attack, a heal, or a shield. Sort carefully, chain alchemy, and brew a run strong enough to break the guardians.",
    features: [
      "Potion sorting combined with turn-based RPG combat",
      "Four elixirs and 11 alchemy formulas",
      "Five brewers, five ultimates, and five guardian bosses",
      "A new route every run with lasting progression",
    ],
    updated: "2026-11-30",
    screenshots: 3,
  },
  {
    slug: "cozy-acres",
    name: "Cozy Acres",
    subtitle: "Farming RPG",
    category: "Games",
    genre: "Simulation",
    packageId: "com.fajar.cozyacres",
    description:
      "Cozy offline farm game: grow crops, fish, mine, marry, and befriend a village.",
    story:
      "Take the morning train to Willowbrook and turn a forgotten farm into a home. Grow crops, fish, mine, befriend the village, and restore a quiet valley at your own pace.",
    features: [
      "One-thumb farming with crops, tools, and upgrades",
      "Village friendships, romance, festivals, and story moments",
      "Fishing, mining, gathering, and exploration",
      "A complete cozy offline farming RPG",
    ],
    updated: "2026-11-29",
    screenshots: 3,
  },
  {
    slug: "dreadmarch",
    name: "Dreadmarch",
    subtitle: "RPG",
    category: "Games",
    genre: "Role Playing",
    packageId: "com.dreadmarch.blackmeridian",
    description: "A dark fantasy roguelike where every turn reshapes the road.",
    story:
      "The sun is dead, and the road remembers your name. Build a wayfarer from a scarred past, choose a discipline, and cross a dark-fantasy continent shaped by hard choices.",
    features: [
      "Turn-based dark-fantasy roguelike exploration",
      "Wayfarer backgrounds, disciplines, and companions",
      "Readable enemy intent and tactical encounters",
      "A living world map, dangerous towns, and branching choices",
    ],
    updated: "2026-11-24",
    screenshots: 3,
  },
  {
    slug: "blackline",
    name: "Blackline",
    subtitle: "Crime Simulation",
    category: "Games",
    genre: "Simulation",
    packageId: "com.blackline.crimelife",
    description:
      "Build a crime empire through choices, crews, businesses and heists.",
    story:
      "Build a name in five illustrated districts, then turn small jobs into a crew, businesses, and a citywide operation. Every choice leaves a mark in this offline crime-life RPG.",
    features: [
      "Offline crime-life RPG progression",
      "Theft, burglary, smuggling, protection, and high-stakes heists",
      "Crew, business, and citywide operation building",
      "Five illustrated districts shaped by loyalty and risk",
    ],
    updated: "2026-11-22",
    screenshots: 3,
  },
  {
    slug: "cinder-dominion",
    name: "Cinder Dominion",
    subtitle: "Idle RPG",
    category: "Games",
    genre: "Role Playing",
    packageId: "com.ashencovenant.prototype",
    description: "Fight, forge, and grow through a dark fantasy idle RPG.",
    story:
      "Choose a masked champion, set a hunt, and let the dominion move while you plan the next breakthrough. Every hunt feeds a larger loop of materials, cooking, forging, and deeper routes.",
    features: [
      "Dark fantasy incremental RPG progression",
      "Purposeful hunts that feed crafting and exploration",
      "Materials, cooking, gear forging, and rare enemy drops",
      "Idle when you want, active when it matters",
    ],
    updated: "2026-11-21",
    screenshots: 3,
  },
  {
    slug: "undersun",
    name: "Undersun",
    subtitle: "Roguelike Pixel",
    category: "Games",
    genre: "Action",
    packageId: "com.fareza777.undersun",
    description:
      "Descend ten pixel-art floors, break the Choristers and raise the sun.",
    story:
      "The sun was buried, so descend ten floors of a sunless world, cut through what crawls in the dark, and drag the light back to the surface.",
    features: [
      "Portrait, one-handed pixel-art action roguelike",
      "Ten hand-built biomes with distinct dangers",
      "Five heroes and 104 items for different builds",
      "Forty creatures and ten Chorister bosses",
    ],
    updated: "2026-11-12",
    screenshots: 3,
  },
  {
    slug: "riverlight",
    name: "Riverlight",
    subtitle: "Fishing RPG",
    category: "Games",
    genre: "Simulation",
    packageId: "com.cozyfishing.riverlight",
    description:
      "Cast, explore, and uncover five legendary fish in a cozy fishing RPG.",
    story:
      "One old journal points toward five living legends. Take the rowboat out from your riverside cabin, learn the rhythm of every bite, and finish the journey your grandpa left behind.",
    features: [
      "Cozy story-led fishing adventure",
      "Sunrise-to-starlight fishing from your rowboat",
      "Five legendary fish and a journal to follow",
      "Four waters to explore and a riverside haven to build",
    ],
    updated: "2026-11-12",
    screenshots: 3,
  },
  {
    slug: "ashen-vow",
    name: "Ashen Vow",
    subtitle: "RPG",
    category: "Games",
    genre: "Role Playing",
    packageId: "com.ashenvow.rpg",
    description:
      "A dark fantasy RPG of dangerous descents, branching choices, and ancient vows",
    story:
      "Beneath the sanctuary of Vesper’s Rest, a bell that has been silent for thirty years rings once and speaks your name. Build a masked keeper and descend into a labyrinth where every room hides a risk, a clue, or a choice.",
    features: [
      "Dark fantasy text-driven dungeon crawling",
      "Eight regions across eight story acts",
      "Procedural rooms with risks, clues, and lasting choices",
      "Battle-log encounters and ancient vows to uncover",
    ],
    updated: "2026-11-05",
    screenshots: 3,
  },
  {
    slug: "tidewake",
    name: "Tidewake",
    subtitle: "Survival RPG",
    category: "Games",
    genre: "Adventure",
    packageId: "com.fajar.tidewake",
    description:
      "Survive the islands. Craft, build, fight, and find your way home.",
    story:
      "The tide brought you here, and survival is up to you. Gather resources, craft tools, build a camp, and keep hunger, thirst, warmth, and stamina under control as the weather turns.",
    features: [
      "Offline pixel-art survival adventure",
      "Hunger, thirst, warmth, stamina, and changing weather",
      "Sailing across forests, mountains, swamps, deserts, and storm plateaus",
      "Crafting, camp building, combat, and a route home",
    ],
    updated: "2026-11-04",
    screenshots: 3,
  },
  {
    slug: "eldervale",
    name: "Eldervale",
    subtitle: "Action RPG",
    category: "Games",
    genre: "Role Playing",
    packageId: "com.eldervale.hollowsun",
    description:
      "A premium portrait action RPG where every dawn steals a memory.",
    story:
      "Every dawn steals a memory. Follow a masked wanderer through a kingdom lit by a false sun, find Lyra, uncover who feeds the Hollow Sun, and decide what the world is allowed to remember.",
    features: [
      "Portrait action RPG built for focused mobile play",
      "27 handcrafted regions and six living towns",
      "Responsive combat designed for touch",
      "A memory-driven dark fantasy story",
    ],
    updated: "2026-11-04",
    screenshots: 3,
  },
  {
    slug: "oathfire",
    name: "Oathfire",
    subtitle: "RPG: Chapter 1",
    category: "Games",
    genre: "Role Playing",
    packageId: "com.fajar.oathfire",
    description:
      "Defend your last hearth in a dark isometric RPG of choices, crafting, combat.",
    story:
      "The last fire is burning, and the dead are coming. Step into Rennfall, a valley held together by dwindling embers, hard bargains, and people who refuse to abandon one another.",
    features: [
      "Dark, choice-driven 2D isometric RPG",
      "Hand-crafted fantasy exploration with rumors and a journal",
      "Tactical touch combat and crafting",
      "The opening chapter of the Oathfire story",
    ],
    updated: "2026-10-09",
    screenshots: 3,
  },
  {
    slug: "aeonfall",
    name: "Aeonfall",
    subtitle: "Roguelike RPG",
    category: "Games",
    genre: "Role Playing",
    packageId: "com.aeonfall.game",
    description:
      "Build your deck. Defy the Author. Shape your ending in a dark fantasy roguelike.",
    story:
      "The world is a story, and its Author keeps starting over. Build a deck of Frames, find powerful relics, and climb three Acts of branching paths to decide how it ends.",
    features: [
      "Dark fantasy deck-building roguelike",
      "Tactical card battles across three branching Acts",
      "Six Vessels, elemental reactions, and powerful relics",
      "Multiple endings and persistent Aeon Shard progression",
    ],
    updated: "2026-10-07",
    screenshots: 3,
  },
  {
    slug: "ai-work-studio",
    name: "AI Work Studio",
    subtitle: "Get Work Done",
    category: "Apps",
    genre: "Productivity",
    packageId: "app.promptlab.twa",
    description:
      "Free, no account, small ad banner. Turn photos, notes, and PDFs into work.",
    story:
      "Turn scattered work into finished deliverables in minutes. Drop in a photo, note, PDF, spreadsheet, or URL and get a clean result you can review, share, and send.",
    features: [
      "Photo, note, PDF, spreadsheet, and URL inputs",
      "Reports, meeting minutes, slides, diagrams, and export-ready results",
      "Reusable templates, OCR, history, and a focused workspace",
      "Free to use with no account required",
    ],
    updated: "2026-10-20",
    screenshots: 2,
  },
  {
    slug: "vocatim",
    name: "NarraNote",
    subtitle: "Voice To Text",
    category: "Apps",
    genre: "Productivity",
    packageId: "com.vocatim.app",
    description:
      "Turn audio into text online or offline, with AI summaries and flexible exports",
    story:
      "Turn recordings, meetings, lectures, interviews, and voice notes into text on Android. Choose offline transcription on your phone or connect your own provider for online transcription.",
    features: [
      "Offline and online transcription options",
      "Recordings, meetings, lectures, interviews, and voice notes",
      "AI summaries and practical note outputs",
      "Flexible exports with privacy and personal control",
    ],
    updated: "2026-12-04",
    screenshots: 2,
  },
  {
    slug: "carta",
    name: "CARTA",
    subtitle: "Map Art Studio",
    category: "Apps",
    genre: "Art & Design",
    packageId: "studio.carta.mapart",
    description:
      "Design city map posters, custom wallpapers and route art from places you love",
    story:
      "Turn a meaningful place into something you can keep. Design personal city maps, custom wallpapers, printable posters, and route art on your Android device.",
    features: [
      "18 built-in map styles",
      "Custom colors, text, frames, and layout details",
      "Route art and local detail exploration",
      "Exportable posters, wallpapers, and printable artwork",
    ],
    updated: "2026-11-28",
    screenshots: 2,
  },
  {
    slug: "cutaway",
    name: "Cutaway",
    subtitle: "How Things Work 3D",
    category: "Apps",
    genre: "Education",
    packageId: "com.cutaway.explorer",
    description:
      "Explore 3D models, look inside objects, learn how they work and take quizzes.",
    story:
      "Discover how things work by looking inside them. Rotate interactive 3D models, separate their components, reveal hidden layers, and learn what each part does.",
    features: [
      "28 interactive 3D objects",
      "Machines, everyday objects, aerospace systems, and anatomy",
      "Exploded views, hidden layers, and component explanations",
      "Quizzes and flexible learning paths",
    ],
    updated: "2026-12-11",
    screenshots: 2,
  },
  {
    slug: "anatomy-studio",
    name: "Anatomy Studio",
    subtitle: "3D Engineering",
    category: "Apps",
    genre: "Education",
    packageId: "studio.anatomy.app",
    description:
      "See how machines work in 3D: cutaway, exploded view and live engineering sims.",
    story:
      "Open an interactive 3D atlas of mechanical engineering. Orbit a machine, take it apart, and study everything from a jet engine and gearbox to robot arms, turbines, and a Mars rover.",
    features: [
      "Interactive 3D mechanical engineering atlas",
      "29 engineering studies with detailed parts",
      "Cutaway, exploded views, and live engineering simulations",
      "Technical plate export and offline use",
    ],
    updated: "2026-11-29",
    screenshots: 2,
  },
  {
    slug: "orbella",
    name: "Orbella",
    subtitle: "English Vocabulary",
    category: "Apps",
    genre: "Education",
    packageId: "com.orbella.app",
    description:
      "Learn English words fast: 7,298 illustrated words, audio & spaced review.",
    story:
      "A visual English vocabulary builder designed to make new words stick. Every word comes with an illustration, real pronunciation, a plain-English definition, and examples.",
    features: [
      "7,298 illustrated English words",
      "British and American pronunciation, definitions, and examples",
      "Smart spaced review for long-term memory",
      "Practice modes, personal progress, and quiet everyday learning",
    ],
    updated: "2026-11-22",
    screenshots: 2,
  },
  {
    slug: "ziphatch",
    name: "ZipHatch",
    subtitle: "ZIP & RAR Extractor",
    category: "Apps",
    genre: "Tools",
    packageId: "com.hatchstudio.archive",
    description:
      "Unpack ZIP in place, free space. Open RAR, 7z, TAR. Private & offline.",
    story:
      "A private, offline-first archive app built around one idea: unpack a ZIP without keeping a second copy of it. Open, inspect, create, pause, and recover archives with less storage friction.",
    features: [
      "In-place ZIP extraction that reclaims storage space",
      "Open ZIP, RAR, 7z, TAR, and create ZIP archives",
      "Pause, resume, recovery, preview, and space cleaner tools",
      "Private offline-first design",
    ],
    updated: "2026-11-21",
    screenshots: 2,
  },
  {
    slug: "cleanly",
    name: "Cleanly",
    subtitle: "Cleaning Checklist",
    category: "Apps",
    genre: "Productivity",
    packageId: "id.arunika.arunika_growth",
    description:
      "Simple cleaning checklists and timers for the time you actually have.",
    story:
      "Cleaning the whole home can feel like a lot. Cleanly turns the next few minutes into a clear, doable plan with checklists that fit the time you actually have.",
    features: [
      "Timed cleaning sessions for each room",
      "Checklists that adapt to the time you choose",
      "Quick home resets and small-win routines",
      "Your cleaning data stays on your device",
    ],
    updated: "2026-10-07",
    screenshots: 2,
  },
  {
    slug: "wifi-heatmap",
    name: "WiFi Heatmap 3D",
    subtitle: "Signal Map",
    category: "Apps",
    genre: "Tools",
    packageId: "com.f7developer.wifiheatmap3d",
    description:
      "Map Wi-Fi in 3D, find weak spots, analyze channels and test your network.",
    story:
      "Turn a walk through your space into a visual Wi-Fi coverage survey. Measure signal strength, explore a 3D room plan or 2D heatmap, and find the corners where your connection needs attention.",
    features: [
      "Room-by-room Wi-Fi signal measurement",
      "3D room plans and 2D heatmap views",
      "Weak-spot discovery and connection details",
      "Network tests, saved scans, and optional ad removal",
    ],
    updated: "2026-09-30",
    screenshots: 2,
  },
  {
    slug: "english-fun",
    name: "English Fun",
    subtitle: "Learn English",
    category: "Apps",
    genre: "Education",
    packageId: "com.englishfun.english_fun",
    description:
      "Learn English for kids through fun games, phonics, vocabulary & speaking.",
    story:
      "A kid-friendly English learning app for Grades 1–6 that builds vocabulary, phonics, spelling, listening, pronunciation, and speaking confidence through short, colorful activities.",
    features: [
      "English activities designed for children in Grades 1–6",
      "Vocabulary, phonics, spelling, listening, and speaking practice",
      "Picture flashcards, quizzes, and word challenges",
      "Short colorful activities that make learning feel like play",
    ],
    updated: "2026-10-06",
    screenshots: 2,
    screenshotWidth: 720,
    screenshotHeight: 1561,
  },
  {
    slug: "prima-rawajati",
    name: "PRIMA Rawajati",
    subtitle: "Residents Service Information",
    category: "Apps",
    genre: "Lifestyle",
    packageId: "id.rawajati.prima",
    description: "Rawajati Residents Service Information",
    story:
      "Access service information for residents of Rawajati Village, including letter requirements, area maps, citizen information, Ask AI, and Citizen Voice in one Android app.",
    features: [
      "Resident service information for Rawajati Village",
      "Letter requirements, area maps, and citizen information",
      "Ask AI and Citizen Voice features",
      "Official information sources listed inside the app",
    ],
    updated: "2026-11-20",
    screenshots: 2,
  },
];

export const games = products.filter((p) => p.category === "Games");
export const apps = products.filter((p) => p.category === "Apps");
export const productPath = (p: Product) =>
  `/${p.category === "Games" ? "games" : "products"}/${p.slug}/`;
export const playUrl = (p: Product) =>
  `https://play.google.com/store/apps/details?id=${p.packageId}`;
export const iconPath = (p: Product) => `/images/products/${p.slug}.webp`;

export const webProjects = [
  {
    slug: "game-asset-radar",
    name: "Game Asset Radar",
    genre: "For game makers",
    url: "https://gameassetradar.top/",
    description:
      "Discover free game assets, limited-time finds, and worthwhile deals with clear license information.",
    label: "Your next world starts here.",
    icon: "cube",
  },
  {
    slug: "ai-radar",
    name: "AI Radar",
    genre: "For curious minds",
    url: "https://ai-radar-lilac.vercel.app/",
    description:
      "Follow AI lab updates, model releases, developer tools, and pricing from official sources in one place.",
    label: "Stay ahead of the signal.",
    icon: "radar",
  },
];

export type Update = {
  slug: string;
  title: string;
  category: "Game updates" | "App updates";
  date: string;
  productSlug: string;
  summary: string;
  paragraphs: string[];
  changes: string[];
};
export const updates: Update[] = [
  {
    slug: "shardfall-arena-story-update",
    title: "A stronger Arena. A sharper campaign.",
    category: "Game updates",
    date: "2026-10-07",
    productSlug: "shardfall",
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
    productSlug: "aeonfall",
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
    productSlug: "shadow-depths",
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
    productSlug: "ai-work-studio",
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

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
}
