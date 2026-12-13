export type Kind = "work" | "play";

export interface Shot {
  src: string;
  alt: string;
  /** Pixel size of the file, so the carousel can lay out before it loads. */
  w: number;
  h: number;
  /** "phone" gets a thin bezel; "screen" is shown as is. */
  frame: "screen" | "phone";
}

export interface Project {
  id: string;
  kind: Kind;
  name: string;
  kicker: string;
  /** Card background and accent. Each project gets its own pair. */
  bg: string;
  accent: string;
  /** What the card shows. Phone covers sit in a phone frame. */
  cover: Shot;
  description: string;
  role?: string;
  platforms?: string;
  stack?: string;
  link?: { label: "Play" | "Visit site"; url: string };
  /** Every screenshot in the project's modal, in order. The cover comes first. */
  shots: Shot[];
}

const src = (name: string) => `${import.meta.env.BASE_URL}img/${name}.webp`;

/** A phone screenshot, captured at 390 x 844 points, 2x. */
const phone = (name: string, alt: string): Shot => ({ src: src(name), alt, w: 780, h: 1688, frame: "phone" });
const screen = (name: string, alt: string, w: number, h: number): Shot => ({ src: src(name), alt, w, h, frame: "screen" });
const desktop = (name: string, alt: string) => screen(name, alt, 1440, 900);
/** Intellijoint HIP and KNEE frames from Figma, 1520 x 980. */
const or = (name: string, alt: string) => screen(name, alt, 1520, 980);

const pages = (repo: string) => `https://updownupdown.github.io/${repo}/`;

type Entry = Omit<Project, "cover" | "shots"> & { shots: Shot[] };
/** The first shot is the card's cover. */
const project = (p: Entry): Project => ({ ...p, cover: p.shots[0] });

export const projects: Project[] = [
  project({
    id: "ijx",
    kind: "work",
    name: "IJX Navigation",
    kicker: "Intellijoint Surgical · Website",
    bg: "#0f1e38",
    accent: "#7fb6ff",
    description:
      "The website for IJX, Intellijoint’s OR-ready mini optical tracking technology, offered off the shelf or custom-designed for partners. I designed it and built it.",
    role: "Design and front-end development",
    platforms: "Web",
    link: { label: "Visit site", url: "https://ijxnavigation.com/" },
    shots: [screen("ijx-home", "IJX website home page: Surgical precision, seamlessly integrated", 1600, 992)],
  }),
  project({
    id: "solitarius",
    kind: "play",
    name: "Solitarius",
    kicker: "Phone app · Watch · Web",
    bg: "#151a2d",
    accent: "#ffcf87",
    description:
      "A library of 100+ single-player card games, from Klondike and FreeCell to originals you won’t find anywhere else. Every game has its rules and tips, a map walks you through new ones, and a Wear OS sister app re-lays the games out for a round screen and the rotating crown.",
    role: "Concept, design and build",
    platforms: "iOS, Android, web, Wear OS",
    stack: "Expo, React Native, TypeScript, Reanimated · Kotlin and Compose on the watch",
    link: { label: "Play", url: "https://solitarius.app" },
    shots: [
      phone("solitarius", "Solitarius home screen on a phone"),
      desktop("solitarius-desktop", "Solitarius on desktop"),
    ],
  }),
  project({
    id: "view",
    kind: "work",
    name: "Intellijoint VIEW",
    kicker: "Intellijoint Surgical · Pre-op planning",
    bg: "#0c2b26",
    accent: "#5fe0b4",
    description:
      "Planning software for hip and knee replacement. Surgeons upload X-rays, landmark the anatomy, template implants and plan their cuts, then send the plan to the operating room.",
    role: "UX lead: requirements, design system, front-end contributions",
    platforms: "Web, macOS",
    stack: "Figma, Storybook, React",
    shots: [
      screen("view-knee-cuts", "Knee cuts: alignment targets and resection depths over X-rays", 1260, 994),
      screen("view-login", "VIEW sign-in", 1360, 860),
      screen("view-case-list", "Case list with status filters", 1260, 986),
      screen("view-hip-image-assign", "Hip: assigning X-rays to standing and sitting views", 1360, 860),
      screen("view-hip-workflow", "Hip workflow with assigned X-rays", 1360, 860),
      screen("view-knee-landmarking", "Knee landmarking with a guide illustration", 1260, 860),
      screen("view-knee-template", "Knee implant templating over AP and lateral X-rays", 1260, 994),
      screen("view-or-display", "OR Display: the knee plan as the surgeon sees it in the operating room", 1160, 703),
    ],
  }),
  project({
    id: "firmament",
    kind: "play",
    name: "Firmament",
    kicker: "Phone app · Web",
    bg: "#0b1024",
    accent: "#9db4ff",
    description:
      "A planetarium and solar system you can play with: the real sky for any place and time, a nightly guide to what’s worth looking at, and an atlas of objects and ideas. Positions come from published astronomical theories and star catalogues, each checked by tests against published values.",
    role: "Concept, design and build",
    platforms: "Web (installable)",
    stack: "TypeScript, hand-written WebGL2, no runtime dependencies",
    link: { label: "Play", url: pages("firmament") },
    shots: [
      phone("firmament-1", "Firmament: the night sky over Toronto with constellations"),
      phone("firmament-2", "Tonight: the Geminids, dark-sky hours and the Moon"),
      phone("firmament-3", "Atlas: the solar system in order from the Sun"),
    ],
  }),
  project({
    id: "atomos",
    kind: "play",
    name: "Atomos",
    kicker: "Phone app · Watch · Web",
    bg: "#08090c",
    accent: "#34e0f0",
    description:
      "A puzzle game about building atoms and completing the periodic table. Fuse light nuclei into real isotopes and fill electron shells in nature’s order. Finished atoms open as live 3D probability clouds sampled from the real wave functions.",
    role: "Concept, design and build",
    platforms: "Web (installable), Wear OS",
    stack: "TypeScript, Vite, Three.js, Vitest · Kotlin and Compose on the watch",
    link: { label: "Play", url: "https://buildatomos.app" },
    shots: [
      phone("atomos", "Atomos: hydrogen drawn as a probability cloud"),
      desktop("atomos-desktop", "Atomos on desktop"),
    ],
  }),
  project({
    id: "hip-knee",
    kind: "work",
    name: "Intellijoint HIP and KNEE",
    kicker: "Intellijoint Surgical · In the operating room",
    bg: "#26163a",
    accent: "#e08cff",
    description:
      "Navigation used during hip and knee replacement. A camera tracks the anatomy, and the app walks the surgeon through registration, measurement and cuts, one step at a time, readable from across the room.",
    role: "UX lead: requirements, design, front-end contributions",
    platforms: "macOS, iPad",
    stack: "Figma, React",
    shots: [
      or("knee-femur-cut", "KNEE femur cut screen with flexion and varus angles and a live camera view"),
      screen("hip-plan-entry-macbook", "HIP: entering the surgical plan", 1600, 962),
      or("hip-begin-workflow", "HIP: begin workflow on the lateral platform"),
      or("hip-aim-camera", "HIP: aim camera"),
      or("hip-select-side", "HIP: select hip side"),
      or("hip-register-sagittal", "HIP: register the sagittal plane"),
      or("hip-verify-registration", "HIP: verify registration"),
      screen("hip-llos-results", "HIP: leg length and offset results", 1446, 1104),
      or("knee-whitesides-line", "KNEE: femur registration, Whiteside’s line"),
      or("knee-femur-painting", "KNEE: painting the lateral distal condyle"),
      screen("knee-cut-ipad", "KNEE: cut screen on iPad", 1446, 1104),
      screen("hip-plan-ipad-keyboard", "HIP: plan entry on iPad", 1546, 1204),
    ],
  }),
  project({
    id: "tabula",
    kind: "play",
    name: "Tabula",
    kicker: "Phone app · Web",
    bg: "#1f1a2e",
    accent: "#ffd166",
    description:
      "Logic puzzles and traditional board games. A puzzle ships only if a solver proves it has exactly one solution and a human-style solver can finish it, and the hardest technique it needed sets the grade. Daily puzzles, and dozens of board games from around the world against the computer.",
    role: "Concept, design and build",
    platforms: "Web (installable)",
    stack: "React, TypeScript, Vite, Vitest",
    link: { label: "Play", url: pages("tabula") },
    shots: [
      phone("tabula-1", "Tabula home: puzzle of the day and puzzles to try"),
      phone("tabula-2", "A Triangles puzzle in progress"),
      phone("tabula-3", "Board games from around the world"),
    ],
  }),
  project({
    id: "tiercel",
    kind: "play",
    name: "Tiercel",
    kicker: "Phone game · Web",
    bg: "#1b2a1c",
    accent: "#c9e59a",
    description:
      "A calm low-poly flight game. You’re a hawk riding thermals over a procedurally generated Earth shaped by real coastlines, biomes and rivers. Music and birdsong are synthesised live.",
    role: "Concept, design and build",
    platforms: "Web (installable)",
    stack: "Plain JavaScript, hand-written WebGL2, Web Audio, no dependencies",
    link: { label: "Play", url: pages("aloft") },
    shots: [
      phone("tiercel", "Tiercel: a hawk perched over low-poly grassland"),
      desktop("tiercel-desktop", "Tiercel on desktop"),
    ],
  }),
  project({
    id: "atlas",
    kind: "play",
    name: "Atlas",
    kicker: "Phone app · Web",
    bg: "#14262f",
    accent: "#ffa94d",
    description:
      "A geography app built around a globe that fills in as you learn. Map games cover countries, capitals, flags, rivers, mountain ranges and more, with daily puzzles and a craft mode that turns terrain into a 3D block you can turn with a finger. Works offline.",
    role: "Concept, design and build",
    platforms: "Web (installable)",
    stack: "React, TypeScript, d3-geo, three.js, spaced repetition (FSRS)",
    link: { label: "Play", url: pages("atlas") },
    shots: [
      phone("atlas-1", "Atlas: a globe coloured by what you’ve learned"),
      phone("atlas-2", "Find It: choosing what to play"),
      phone("atlas-3", "Daily map puzzles"),
    ],
  }),
  project({
    id: "bun-voyage",
    kind: "play",
    name: "Bun Voyage",
    kicker: "Phone game",
    bg: "#2a3340",
    accent: "#ff9a7e",
    description:
      "A cozy burger-grilling and stacking game served from a food truck on a road trip through mountains, beach and desert. Everything you see and hear is generated in code, with its own UI kit, Dusk.",
    role: "Concept, design and build",
    platforms: "Phone web (installable)",
    stack: "TypeScript, Vite, three.js, scripted bot playtests",
    link: { label: "Play", url: pages("burgers") },
    shots: [
      phone("bun-voyage", "Bun Voyage welcome screen"),
      desktop("bun-voyage-ui-kit", "Dusk component library"),
      desktop("bun-voyage-looks", "Food truck paint studies"),
    ],
  }),
  project({
    id: "origami",
    kind: "play",
    name: "Origami",
    kicker: "Web",
    bg: "#2b211b",
    accent: "#ffb38a",
    description:
      "A searchable library of origami models with step-by-step folding in 3D. Rotate, zoom and pan each step, or jump back to the best angle. Every model is a short file that describes its folds, and a build step turns it into the 3D steps and thumbnails.",
    role: "Concept, design and build",
    platforms: "Web (installable)",
    stack: "Astro, three.js, TypeScript, Vitest",
    link: { label: "Play", url: pages("origami") },
    shots: [
      phone("origami-1", "Origami library: 63 foldable models"),
      phone("origami-2", "Angelfish, step 1 of 5, folded in 3D"),
    ],
  }),
  project({
    id: "flow",
    kind: "play",
    name: "Flow",
    kicker: "Phone app · Web",
    bg: "#1c1a1f",
    accent: "#ff8a5c",
    description:
      "Follow-along workouts built on the spot: yoga, strength, pilates, core, stretching and breathwork. Pick a time and a focus, then follow the animated 3D figure and the voice. No accounts and no health data.",
    role: "Concept, design and build",
    platforms: "Web (installable)",
    stack: "React, TypeScript, three.js",
    link: { label: "Play", url: pages("workout") },
    shots: [
      phone("workout-1", "Flow: quick sessions by length and focus"),
      phone("workout-2", "A 30-minute yoga flow, move by move"),
      phone("workout-3", "Coherent breathing with the 3D figure"),
    ],
  }),
  project({
    id: "etymon",
    kind: "play",
    name: "Etymon",
    kicker: "Phone app · Web",
    bg: "#16213a",
    accent: "#ff9fb2",
    description:
      "A way to explore English through where its words come from. 28,000 words and 1,700 root families, compiled from Wiktionary, with family trees back to Proto-Indo-European, IPA pronunciation with audio, word games and spaced-repetition practice.",
    role: "Concept, design and build",
    platforms: "Web (installable)",
    stack: "React, TypeScript, Python data pipeline, FSRS",
    link: { label: "Play", url: pages("etymon") },
    shots: [
      phone("etymon-1", "Etymon home: word of the day, nostalgia"),
      phone("etymon-2", "The Proto-Indo-European root *né and its descendants"),
      phone("etymon-3", "IPA chart of English vowels and consonants"),
    ],
  }),
  project({
    id: "chronicle",
    kind: "play",
    name: "Chronicle",
    kicker: "Phone game · Web",
    bg: "#262043",
    accent: "#b9a6ff",
    description:
      "A history card game. Put inventions, people, events and places in order, pin them on a map or guess the year, then read their stories. A daily six, five more games, and an illustrated timeline to explore.",
    role: "Concept, design and build",
    platforms: "Web (installable)",
    stack: "TypeScript, Vite, FSRS",
    link: { label: "Play", url: pages("chronicle") },
    shots: [
      phone("chronicle-1", "Chronicle home: today’s Daily six and the games"),
      phone("chronicle-2", "Daily six: drag cards into order"),
      phone("chronicle-3", "Explore: the timeline from before 10,000 BC"),
    ],
  }),
  project({
    id: "morseplay",
    kind: "play",
    name: "MorsePlay",
    kicker: "Phone app · Web",
    bg: "#17292c",
    accent: "#8fe3cf",
    description:
      "Learn Morse code by sending, receiving and playing. Lessons unlock a character at a time, On Air holds a conversation with a station, and ten games build speed. Key with a straight key or iambic paddles, by touch, mouse or keyboard.",
    role: "Concept, design and build",
    platforms: "Phone and desktop web (installable)",
    stack: "React, TypeScript, Vite, Web Audio",
    link: { label: "Play", url: pages("morse") },
    shots: [
      phone("morse-1", "MorsePlay home screen"),
      phone("morse-2", "On Air: a conversation with a station"),
      phone("morse-3", "Ten games that build speed"),
    ],
  }),
  project({
    id: "braille",
    kind: "play",
    name: "Learn Braille",
    kicker: "Phone app · Web",
    bg: "#132034",
    accent: "#8fb8ff",
    description:
      "Learn to read braille, from the Grade 1 alphabet to all 180 Grade 2 contractions and signs in the wild. Read, write on a Perkins-style pad, or sweep a finger along a line, and the phone vibrates on each dot.",
    role: "Concept, design and build",
    platforms: "Web",
    stack: "Plain HTML, CSS and JavaScript, no dependencies",
    link: { label: "Play", url: pages("braille") },
    shots: [
      phone("braille-1", "Learn Braille home: learn, practise and play"),
      phone("braille-2", "The alphabet, ten shapes at a time"),
    ],
  }),
  project({
    id: "daily",
    kind: "play",
    name: "Daily",
    kicker: "Phone app · Web",
    bg: "#2a2622",
    accent: "#f2d7a6",
    description:
      "A calm daily news brief: the main stories with a note on why each matters, one deep dive into a story’s history, and a short lesson from the news in psychology, words, technology and ideas. A new issue every morning, with a year of searchable archive.",
    role: "Concept, design and build",
    platforms: "Web (installable)",
    stack: "Plain JavaScript, static build",
    link: { label: "Play", url: pages("daily") },
    shots: [
      phone("daily-1", "Today’s brief"),
      phone("daily-2", "World and Canada stories"),
    ],
  }),
  project({
    id: "recipes",
    kind: "play",
    name: "MyRecipes",
    kicker: "Phone app · Web",
    bg: "#203027",
    accent: "#a6e3a1",
    description:
      "A personal recipe box that works offline. Import from a link, scale and convert quantities, cook with timers, sync through your own Google Drive, and share a recipe as a link that holds the whole recipe, with no server.",
    role: "Concept, design and build",
    platforms: "Web (installable)",
    stack: "React, TypeScript, IndexedDB, Cloudflare Worker",
    link: { label: "Play", url: pages("recipes") },
    shots: [
      phone("recipes-1", "MyRecipes home: cook next, favourites, recently added"),
      phone("recipes-2", "A recipe with scaling and cook mode"),
    ],
  }),
  project({
    id: "chords",
    kind: "play",
    name: "Piano Chords",
    kicker: "Web",
    bg: "#2c2016",
    accent: "#ffb36b",
    description:
      "An interactive way to learn music theory: a playable keyboard, the staff, the circle of fifths, keys and chords, all linked. Works with a MIDI keyboard.",
    role: "Concept, design and build",
    platforms: "Web",
    stack: "React, Tone.js, Tonal, Web MIDI",
    link: { label: "Play", url: pages("chords") },
    shots: [desktop("chords", "Piano Chords: keyboard and circle of fifths")],
  }),
];

export const experiments = [
  { name: "Clockworks", url: "https://updownupdown.github.io/clockworks/", thumb: src("old-clockworks") },
  { name: "World Quiz", url: "https://updownupdown.github.io/world-quiz/", thumb: src("old-world-quiz") },
  { name: "World Flags Quiz", url: "https://updownupdown.github.io/flags", thumb: src("old-flags") },
  { name: "Learn Kana", url: "https://updownupdown.github.io/learn-japanese/", thumb: src("old-learn-kana") },
];
