// Project data pulled from public repos at github.com/dodoloiu1
// Landing page screenshots live in assets/shots/<id>.png with inline SVG fallback.

const I18N = {
  en: {
    pageTitle: 'razvan.fun — Projects by Lungu Răzvan-Tudor',
    navProjects: 'Projects',
    navCraft: 'Mini-Craft',
    navAbout: 'About',
    langSwitch: 'RO',
    langAria: 'Switch to Romanian',
    themeToDark: 'Switch to dark mode',
    themeToLight: 'Switch to light mode',
    heroTitle: 'A place for everything I’ve built and shipped on GitHub.',
    heroSub: 'Hi, I’m <strong>Lungu Răzvan-Tudor</strong> (<code>@dodoloiu1</code>) — a student into code, photography, robotics, and fast little apps that actually solve problems.',
    surprise: 'Surprise me',
    searchPlaceholder: 'Search projects...',
    countOne: '1 project shown',
    countMany: (n) => `${n} projects shown`,
    emptyText: 'No projects match your search. Try another word or',
    resetFilters: 'show all projects',
    liveBadge: 'Live',
    craftSub: 'Combine two ingredients to discover a real project from the portfolio (inspired by Infinite Craft).',
    slotA: 'Pick #1',
    slotB: 'Pick #2',
    craftMiss: 'Not a match yet',
    craftProgress: (found, total) => `${found} / ${total} discovered`,
    craftClear: 'Clear selection',
    aboutTitle: 'About me',
    aboutDesc: 'I like turning small ideas into fast, playful tools: from porting <strong>Magic Lantern firmware to the Canon EOS 2000D</strong> and building Bucharest transit apps (<strong>InfoTB Light</strong>), to robotics sites (<strong>ILC ROBOTIX #25145</strong>), photography (<strong>@photosby_dodo</strong>), and preparing my move to study in <strong>Groningen</strong>.',
    aboutProfile: 'GitHub Profile',
    aboutRepos: 'All repositories',
    footerRight: 'Bucharest → Groningen · Hosted on GitHub Pages',
    openLive: 'Open Live',
    viewRepo: 'View on GitHub',
    prev: '← Previous',
    next: 'Next →',
    hint: 'Use ← → and Esc keys',
    closeAria: 'Close modal'
  },
  ro: {
    pageTitle: 'razvan.fun — Proiectele lui Lungu Răzvan-Tudor',
    navProjects: 'Proiecte',
    navCraft: 'Mini-Craft',
    navAbout: 'Despre',
    langSwitch: 'EN',
    langAria: 'Schimbă în engleză',
    themeToDark: 'Activează modul întunecat',
    themeToLight: 'Activează modul luminos',
    heroTitle: 'Un loc cu tot ce am construit și testat pe GitHub.',
    heroSub: 'Salut, sunt <strong>Lungu Răzvan-Tudor</strong> (<code>@dodoloiu1</code>) — elev pasionat de cod, fotografie, robotică și aplicații simple care chiar rezolvă lucruri.',
    surprise: 'Surprinde-mă',
    searchPlaceholder: 'Caută un proiect...',
    countOne: '1 proiect afișat',
    countMany: (n) => `${n} proiecte afișate`,
    emptyText: 'Niciun proiect găsit pentru căutarea asta. Încearcă alt cuvânt sau',
    resetFilters: 'arată toate proiectele',
    liveBadge: 'Live',
    craftSub: 'Combină două ingrediente și descoperă un proiect real din portofoliu (inspirat din Infinite Craft).',
    slotA: 'Alege #1',
    slotB: 'Alege #2',
    craftMiss: 'Nu se leagă încă',
    craftProgress: (found, total) => `${found} / ${total} descoperite`,
    craftClear: 'Resetează selecția',
    aboutTitle: 'Despre mine',
    aboutDesc: 'Îmi place să transform idei mici în unelte rapide și distractive: de la portarea firmware-ului <strong>Magic Lantern pe Canon EOS 2000D</strong> și aplicații pentru transportul din București (<strong>InfoTB Light</strong>), până la site-uri pentru robotică (<strong>ILC ROBOTIX #25145</strong>), fotografie (<strong>@photosby_dodo</strong>) și mutarea mea la studii în <strong>Groningen</strong>.',
    aboutProfile: 'Profil GitHub',
    aboutRepos: 'Toate repo-urile',
    footerRight: 'București → Groningen · Găzduit pe GitHub Pages',
    openLive: 'Deschide Live',
    viewRepo: 'Vezi codul pe GitHub',
    prev: '← Anterior',
    next: 'Următor →',
    hint: 'Poți folosi tastele ← → și Esc',
    closeAria: 'Închide fereastra'
  }
};

const CATEGORIES = [
  { id: 'all', label: { en: 'All', ro: 'Toate' } },
  { id: 'web', label: { en: 'Web Apps', ro: 'Web Apps' } },
  { id: 'groningen', label: { en: 'Groningen', ro: 'Groningen' } },
  { id: 'ai', label: { en: 'AI & Study', ro: 'AI & Studiu' } },
  { id: 'hardware', label: { en: 'Hardware & C', ro: 'Hardware & C' } },
  { id: 'fun', label: { en: 'Events & Fun', ro: 'Evenimente' } }
];

const PROJECTS = [
  {
    id: 'groningen-student-budget',
    title: 'Groningen Budget',
    short: {
      en: 'Student budget & housing comparator for Groningen.',
      ro: 'Calculator de buget și cazări pentru studenți în Olanda.'
    },
    desc: {
      en: 'Interactive monthly budget calculator (excluding tuition ÷ 12) and Booking.com-style housing comparator for RUG / CSE students in Groningen, with an API-key-free interactive map and bike distances.',
      ro: 'Calculator interactiv de buget lunar (fără taxa de studiu ÷ 12) și comparator de cazări stil Booking.com pentru studenții RUG / CSE din Groningen, cu hartă interactivă fără API key și distanțe cu bicicleta.'
    },
    category: 'groningen',
    categoryLabel: { en: 'Groningen', ro: 'Groningen' },
    language: 'HTML / JS',
    year: '2026',
    bg: '#d1fae5',
    shot: 'assets/shots/groningen-student-budget.png',
    repo: 'https://github.com/dodoloiu1/groningen-student-budget',
    demo: 'https://dodoloiu1.github.io/groningen-student-budget/',
    svg: `<svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="24" width="212" height="112" rx="14" fill="#fff" stroke="#111" stroke-width="4"/><rect x="42" y="90" width="26" height="30" rx="5" fill="#10b981" stroke="#111" stroke-width="3"/><rect x="78" y="68" width="26" height="52" rx="5" fill="#34d399" stroke="#111" stroke-width="3"/><rect x="114" y="52" width="26" height="68" rx="5" fill="#059669" stroke="#111" stroke-width="3"/><circle cx="188" cy="70" r="28" fill="#fef08a" stroke="#111" stroke-width="3.5"/><text x="188" y="80" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-size="30" font-weight="700" fill="#111">€</text></svg>`
  },
  {
    id: 'magic-lantern-2000d',
    title: 'Magic Lantern 2000D',
    short: {
      en: 'Custom firmware port for Canon EOS 2000D / Rebel T7.',
      ro: 'Portare firmware pe Canon EOS 2000D / Rebel T7.'
    },
    desc: {
      en: 'Working Magic Lantern port for the Canon EOS 2000D / Rebel T7 / Kiss X90 (K432, Firmware 1.2.1), verified on both real camera hardware and QEMU.',
      ro: 'Port funcțional de Magic Lantern pentru Canon EOS 2000D / Rebel T7 / Kiss X90 (K432, Firmware 1.2.1), verificat atât pe hardware real cât și în QEMU.'
    },
    category: 'hardware',
    categoryLabel: { en: 'Hardware & C', ro: 'Hardware & C' },
    language: 'C',
    year: '2026',
    bg: '#1f2937',
    shot: 'assets/shots/magic-lantern-2000d.png',
    repo: 'https://github.com/dodoloiu1/magic-lantern-2000d',
    demo: '',
    svg: `<svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="44" y="42" width="172" height="90" rx="16" fill="#374151" stroke="#fff" stroke-width="4"/><circle cx="130" cy="87" r="32" fill="#111827" stroke="#fff" stroke-width="4"/><circle cx="130" cy="87" r="18" fill="#1d4ed8" stroke="#93c5fd" stroke-width="3"/></svg>`
  },
  {
    id: 'infotb-light',
    title: 'InfoTB Light',
    short: {
      en: 'Ultra-fast Bucharest–Ilfov public transit app, no login.',
      ro: 'Transport public București–Ilfov ultra-rapid, fără login.'
    },
    desc: {
      en: 'Fast Web & Android app powered by the TPBI API for Bucharest–Ilfov buses, trams, and trolleybuses. Zero ads, zero accounts, zero paywalls.',
      ro: 'Aplicație Web & Android bazată pe TPBI API pentru autobuze, tramvaie și troleibuze din București–Ilfov. Fără reclame, fără cont și fără plăți.'
    },
    category: 'web',
    categoryLabel: { en: 'Web Apps', ro: 'Web Apps' },
    language: 'TypeScript',
    year: '2026',
    bg: '#dbeafe',
    shot: 'assets/shots/infotb-light.png',
    repo: 'https://github.com/dodoloiu1/infotb-light',
    demo: 'https://dodoloiu1.github.io/infotb-light/',
    svg: `<svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="66" y="24" width="128" height="100" rx="18" fill="#2563eb" stroke="#111" stroke-width="4"/><rect x="82" y="40" width="96" height="44" rx="8" fill="#eff6ff" stroke="#111" stroke-width="3.5"/><text x="130" y="69" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-size="22" font-weight="700" fill="#111">335</text></svg>`
  },
  {
    id: 'ilc-robotix',
    title: 'ILC ROBOTIX #25145',
    short: {
      en: 'Official platform for the FTC robotics team at Caragiale.',
      ro: 'Platforma oficială a echipei FTC de la Caragiale.'
    },
    desc: {
      en: 'Official website for FIRST Tech Challenge Team #25145 (ILC ROBOTIX) from Ion Luca Caragiale National College in Bucharest.',
      ro: 'Site-ul echipei FIRST Tech Challenge #25145 (ILC ROBOTIX) de la Colegiul Național „Ion Luca Caragiale” din București — programul Nație Prin Educație.'
    },
    category: 'hardware',
    categoryLabel: { en: 'Hardware & C', ro: 'Hardware & C' },
    language: 'TypeScript',
    year: '2026',
    bg: '#fde68a',
    shot: 'assets/shots/ilc-robotix.png',
    repo: 'https://github.com/dodoloiu1/ilc-robotix',
    demo: 'https://dodoloiu1.github.io/ilc-robotix/',
    svg: `<svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="78" y="42" width="104" height="72" rx="16" fill="#fff" stroke="#111" stroke-width="4"/><circle cx="108" cy="76" r="11" fill="#111"/><circle cx="152" cy="76" r="11" fill="#111"/><rect x="108" y="96" width="44" height="8" rx="4" fill="#2563eb"/></svg>`
  },
  {
    id: 'learnx',
    title: 'LearnX',
    short: {
      en: 'Turns lectures and videos into study guides with Gemini AI.',
      ro: 'Transformă cursuri și video-uri în notițe cu Gemini AI.'
    },
    desc: {
      en: 'Web app that converts transcripts, documents, and audio/video files into structured summaries, outlines, glossaries, and quiz questions using Google Gemini.',
      ro: 'Aplicație web care preia transcrieri, documente sau fișiere audio/video și generează cu Google Gemini rezumate, scheme, glosare și întrebări de verificare.'
    },
    category: 'ai',
    categoryLabel: { en: 'AI & Study', ro: 'AI & Studiu' },
    language: 'TypeScript',
    year: '2026',
    bg: '#e0e7ff',
    shot: 'assets/shots/learnx.png',
    repo: 'https://github.com/dodoloiu1/LearnX',
    demo: 'https://learn-x-fawn-six.vercel.app',
    svg: `<svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="52" y="28" width="110" height="106" rx="12" fill="#fff" stroke="#111" stroke-width="4"/><circle cx="176" cy="84" r="34" fill="#4f46e5" stroke="#111" stroke-width="4"/></svg>`
  },
  {
    id: 'groningen-trip',
    title: 'Groningen Trip',
    short: {
      en: 'Single-file trip planner: Bucharest → Groningen.',
      ro: 'Planificator de călătorie București → Groningen.'
    },
    desc: {
      en: 'Single-file travel planner with an interactive Leaflet map for the Bucharest to Groningen trip (28–30 Jan 2027).',
      ro: 'Trip planner single-file cu hartă Leaflet pentru ruta București → Groningen (28–30 ianuarie 2027), construit rapid și curat.'
    },
    category: 'groningen',
    categoryLabel: { en: 'Groningen', ro: 'Groningen' },
    language: 'HTML / Leaflet',
    year: '2026',
    bg: '#bae6fd',
    shot: 'assets/shots/groningen-trip.png',
    repo: 'https://github.com/dodoloiu1/groningen-trip',
    demo: 'https://dodoloiu1.github.io/groningen-trip/',
    svg: `<svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M36 116 C 85 28, 175 28, 224 94" stroke="#111" stroke-width="4" stroke-dasharray="8 8"/><circle cx="36" cy="116" r="10" fill="#ef4444" stroke="#111" stroke-width="3.5"/><circle cx="224" cy="94" r="10" fill="#16a34a" stroke="#111" stroke-width="3.5"/></svg>`
  },
  {
    id: 'paint-clone',
    title: 'Windows 11 Paint',
    short: {
      en: 'Paint recreation with pixel zoom & dark/light themes.',
      ro: 'Recreație Paint cu zoom pe pixeli și dark mode.'
    },
    desc: {
      en: 'Modern Windows 11 Paint recreation featuring Fluent UI, pixel-level zoom, shape resize handles, dark/light themes, and a native desktop edition.',
      ro: 'Recreare modernă Windows 11 Paint în browser și ediție desktop, cu Fluent UI, zoom pe pixeli, dark/light theme și forme redimensionabile.'
    },
    category: 'web',
    categoryLabel: { en: 'Web Apps', ro: 'Web Apps' },
    language: 'HTML / JS',
    year: '2026',
    bg: '#fce7f3',
    shot: 'assets/shots/paint-clone.png',
    repo: 'https://github.com/dodoloiu1/paint-clone',
    demo: 'https://dodoloiu1.github.io/paint-clone/',
    svg: `<svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="44" y="24" width="172" height="112" rx="14" fill="#fff" stroke="#111" stroke-width="4"/><path d="M68 106 C 95 50, 145 120, 188 54" stroke="#ec4899" stroke-width="8" stroke-linecap="round"/></svg>`
  },
  {
    id: 'word-clone',
    title: 'Word Clone',
    short: {
      en: 'Independent alternative to Microsoft Word.',
      ro: 'Editor text alternativ pentru Microsoft Word.'
    },
    desc: {
      en: 'Lightweight document editor built as an alternative to Microsoft Word, available both on the web (GitHub Pages) and as a Windows desktop branch.',
      ro: 'Alternativă independentă la Microsoft Word, disponibilă atât ca aplicație web (GitHub Pages) cât și ca versiune desktop pentru Windows.'
    },
    category: 'web',
    categoryLabel: { en: 'Web Apps', ro: 'Web Apps' },
    language: 'JavaScript',
    year: '2026',
    bg: '#dbeafe',
    shot: 'assets/shots/word-clone.png',
    repo: 'https://github.com/dodoloiu1/word-clone',
    demo: 'https://dodoloiu1.github.io/word-clone/',
    svg: `<svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="78" y="20" width="118" height="122" rx="10" fill="#fff" stroke="#111" stroke-width="4"/><rect x="48" y="48" width="60" height="60" rx="12" fill="#1d4ed8" stroke="#111" stroke-width="4"/><text x="78" y="88" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-size="32" font-weight="700" fill="#fff">W</text></svg>`
  },
  {
    id: 'calculator-majorat',
    title: 'Calculator Majorat',
    short: {
      en: 'Instant photo package estimator for @photosby_dodo.',
      ro: 'Calculator preț foto pentru @photosby_dodo.'
    },
    desc: {
      en: 'Quick pricing calculator for 18th birthday photography packages, built for my photography brand Photos by Dodo (@photosby_dodo).',
      ro: 'Calculator rapid de preț pentru pachetele foto la majorate, realizat pentru brandul personal de fotografie Photos by Dodo (@photosby_dodo).'
    },
    category: 'web',
    categoryLabel: { en: 'Web Apps', ro: 'Web Apps' },
    language: 'HTML / JS',
    year: '2026',
    bg: '#fef3c7',
    shot: 'assets/shots/calculator-majorat.png',
    repo: 'https://github.com/dodoloiu1/calculator-majorat',
    demo: 'https://dodoloiu1.github.io/calculator-majorat/',
    svg: `<svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="76" y="18" width="108" height="126" rx="16" fill="#fff" stroke="#111" stroke-width="4"/><rect x="92" y="34" width="76" height="28" rx="6" fill="#111"/></svg>`
  },
  {
    id: 'ojti-rankings',
    title: 'OJTI Rankings',
    short: {
      en: 'Fast rankings browser for the OJTI Olympiad.',
      ro: 'Clasamente pentru Olimpiada Județeană de TIC.'
    },
    desc: {
      en: 'Clean web app for browsing, sorting, and filtering standings and scores from the County ICT Olympiad (OJTI).',
      ro: 'Aplicație web pentru vizualizarea și filtrarea rapidă a clasamentelor și rezultatelor de la OJTI.'
    },
    category: 'ai',
    categoryLabel: { en: 'AI & Study', ro: 'AI & Studiu' },
    language: 'HTML / JS',
    year: '2026',
    bg: '#fef9c3',
    shot: 'assets/shots/ojti-rankings.png',
    repo: 'https://github.com/dodoloiu1/OJTI-Rankings',
    demo: 'https://ojti-rankings.vercel.app',
    svg: `<svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="52" y="88" width="48" height="46" rx="8" fill="#cbd5e1" stroke="#111" stroke-width="4"/><rect x="106" y="48" width="48" height="86" rx="8" fill="#facc15" stroke="#111" stroke-width="4"/><rect x="160" y="102" width="48" height="32" rx="8" fill="#fdba74" stroke="#111" stroke-width="4"/></svg>`
  },
  {
    id: 'event-studio-releases',
    title: 'Event Studio',
    short: {
      en: 'Windows builds & auto-update manifest for Event Studio.',
      ro: 'Release-uri Windows pentru platforma Event Studio.'
    },
    desc: {
      en: 'Dedicated repository distributing compiled Windows releases and the update manifest for the Event Studio desktop application.',
      ro: 'Repository dedicat pachetelor compilate pentru Windows și manifestului de actualizare automată pentru aplicația Event Studio.'
    },
    category: 'web',
    categoryLabel: { en: 'Web Apps', ro: 'Web Apps' },
    language: 'Windows App',
    year: '2026',
    bg: '#ede9fe',
    shot: 'assets/shots/event-studio-releases.png',
    repo: 'https://github.com/dodoloiu1/event-studio-releases',
    demo: '',
    svg: `<svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="46" y="30" width="168" height="100" rx="14" fill="#7c3aed" stroke="#111" stroke-width="4"/><rect x="64" y="50" width="132" height="58" rx="8" fill="#fff" stroke="#111" stroke-width="3.5"/></svg>`
  },
  {
    id: 'timetable-weaver',
    title: 'Timetable Weaver',
    short: {
      en: 'TypeScript interface for weaving school timetables.',
      ro: 'Versiunea TypeScript pentru țesut orare.'
    },
    desc: {
      en: 'Modern TypeScript app designed for organizing, weaving, and quickly viewing class schedules.',
      ro: 'Interfață modernă în TypeScript pentru organizarea și vizualizarea rapidă a orarului.'
    },
    category: 'ai',
    categoryLabel: { en: 'AI & Study', ro: 'AI & Studiu' },
    language: 'TypeScript',
    year: '2025',
    bg: '#f3e8ff',
    shot: 'assets/shots/timetable-weaver.png',
    repo: 'https://github.com/dodoloiu1/timetable-weaver',
    demo: '',
    svg: `<svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M52 54h156M52 82h156M52 110h156" stroke="#a855f7" stroke-width="10" stroke-linecap="round" opacity="0.5"/><path d="M84 30v102M130 30v102M176 30v102" stroke="#111" stroke-width="6" stroke-linecap="round"/></svg>`
  },
  {
    id: 'invitatie-majorat',
    title: '18th Birthday Invite',
    short: {
      en: 'Interactive web invitation for an 18th birthday party.',
      ro: 'Invitație web interactivă pentru 18 ani.'
    },
    desc: {
      en: 'Custom digital invitation built specifically for an 18th birthday celebration — playful, festive, and mobile-first.',
      ro: 'O invitație digitală creată special pentru petrecerea de majorat — simplă, festivă și pregătită pentru mobil.'
    },
    category: 'fun',
    categoryLabel: { en: 'Events & Fun', ro: 'Evenimente' },
    language: 'HTML',
    year: '2026',
    bg: '#fae8ff',
    shot: 'assets/shots/invitatie-majorat.png',
    repo: 'https://github.com/dodoloiu1/Invitatie-Dodo-Majorat',
    demo: 'https://majorat-dodo.vercel.app',
    svg: `<svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="64" y="42" width="132" height="86" rx="12" fill="#fff" stroke="#111" stroke-width="4"/><path d="M64 52l66 44 66-44" stroke="#111" stroke-width="4" stroke-linejoin="round"/></svg>`
  }
];

const CRAFT_INGREDIENTS = [
  { id: 'canon', label: { en: 'Canon 2000D', ro: 'Canon 2000D' } },
  { id: 'code', label: { en: 'Code', ro: 'Cod' } },
  { id: 'bus', label: { en: 'STB Bus', ro: 'Autobuz STB' } },
  { id: 'bike', label: { en: 'Bicycle', ro: 'Bicicletă' } },
  { id: 'ai', label: { en: 'Gemini AI', ro: 'Gemini AI' } },
  { id: 'video', label: { en: 'Lecture Video', ro: 'Curs Video' } },
  { id: 'euro', label: { en: 'Budget €', ro: 'Buget €' } },
  { id: 'plane', label: { en: 'Plane', ro: 'Avion' } }
];

// Keys are alphabetically sorted: "a+b"
const CRAFT_RECIPES = {
  'canon+code': { result: 'Magic Lantern 2000D', projectId: 'magic-lantern-2000d' },
  'bus+code': { result: 'InfoTB Light', projectId: 'infotb-light' },
  'bike+euro': { result: 'Groningen Budget', projectId: 'groningen-student-budget' },
  'ai+video': { result: 'LearnX', projectId: 'learnx' },
  'bike+plane': { result: 'Groningen Trip', projectId: 'groningen-trip' }
};
