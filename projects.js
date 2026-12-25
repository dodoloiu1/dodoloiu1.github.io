// Datele proiectelor sunt extrase direct din repository-urile publice ale contului github.com/dodoloiu1

const CATEGORIES = [
  { id: 'all', label: 'Toate' },
  { id: 'web', label: 'Web Apps' },
  { id: 'groningen', label: 'Groningen' },
  { id: 'ai', label: 'AI & Studiu' },
  { id: 'hardware', label: 'Hardware & C' },
  { id: 'fun', label: 'Jocuri & Fun' }
];

const PROJECTS = [
  {
    id: 'groningen-student-budget',
    title: 'Groningen Budget',
    short: 'Calculator de buget și cazări pentru studenți în Olanda.',
    desc: 'Calculator interactiv de buget lunar (fără taxa de studiu ÷ 12) și comparator de cazări stil Booking.com pentru studenții RUG / CSE din Groningen, cu hartă interactivă fără API key și distanțe cu bicicleta.',
    category: 'groningen',
    categoryLabel: 'Groningen',
    language: 'HTML / JS',
    year: '2026',
    bg: '#d1fae5',
    repo: 'https://github.com/dodoloiu1/groningen-student-budget',
    demo: '',
    svg: `<svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="24" y="24" width="212" height="112" rx="14" fill="#ffffff" stroke="#111" stroke-width="4"/>
      <rect x="42" y="90" width="26" height="30" rx="5" fill="#10b981" stroke="#111" stroke-width="3"/>
      <rect x="78" y="68" width="26" height="52" rx="5" fill="#34d399" stroke="#111" stroke-width="3"/>
      <rect x="114" y="52" width="26" height="68" rx="5" fill="#059669" stroke="#111" stroke-width="3"/>
      <circle cx="188" cy="70" r="28" fill="#fef08a" stroke="#111" stroke-width="3.5"/>
      <text x="188" y="80" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-size="30" font-weight="700" fill="#111">€</text>
      <path d="M164 114h48" stroke="#111" stroke-width="4" stroke-linecap="round"/>
      <path d="M40 46h76" stroke="#111" stroke-width="4" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'magic-lantern-2000d',
    title: 'Magic Lantern 2000D',
    short: 'Portare firmware pe Canon EOS 2000D / Rebel T7.',
    desc: 'Port funcțional de Magic Lantern pentru Canon EOS 2000D / Rebel T7 / Kiss X90 (K432, Firmware 1.2.1), verificat atât pe hardware real cât și în QEMU.',
    category: 'hardware',
    categoryLabel: 'Hardware & C',
    language: 'C',
    year: '2026',
    bg: '#1f2937',
    repo: 'https://github.com/dodoloiu1/magic-lantern-2000d',
    demo: '',
    svg: `<svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="44" y="42" width="172" height="90" rx="16" fill="#374151" stroke="#fff" stroke-width="4"/>
      <path d="M88 42l12-18h60l12 18" fill="#374151" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="130" cy="87" r="32" fill="#111827" stroke="#fff" stroke-width="4"/>
      <circle cx="130" cy="87" r="20" fill="#1d4ed8" stroke="#93c5fd" stroke-width="3"/>
      <circle cx="122" cy="79" r="6" fill="#fff" opacity="0.85"/>
      <circle cx="192" cy="60" r="7" fill="#ef4444" stroke="#fff" stroke-width="2.5"/>
      <rect x="58" y="54" width="22" height="10" rx="3" fill="#facc15"/>
    </svg>`
  },
  {
    id: 'infotb-light',
    title: 'InfoTB Light',
    short: 'Transport public București–Ilfov ultra-rapid, fără login.',
    desc: 'Aplicație Web & Android bazată pe TPBI API pentru autobuze, tramvaie și troleibuze din București–Ilfov. Fără reclame, fără cont și fără plăți.',
    category: 'web',
    categoryLabel: 'Web Apps',
    language: 'TypeScript',
    year: '2026',
    bg: '#dbeafe',
    repo: 'https://github.com/dodoloiu1/infotb-light',
    demo: 'https://dodoloiu1.github.io/infotb-light/',
    svg: `<svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="66" y="24" width="128" height="100" rx="18" fill="#2563eb" stroke="#111" stroke-width="4"/>
      <rect x="82" y="40" width="96" height="44" rx="8" fill="#eff6ff" stroke="#111" stroke-width="3.5"/>
      <circle cx="92" cy="103" r="9" fill="#fef08a" stroke="#111" stroke-width="3"/>
      <circle cx="168" cy="103" r="9" fill="#fef08a" stroke="#111" stroke-width="3"/>
      <rect x="84" y="124" width="20" height="12" rx="4" fill="#111"/>
      <rect x="156" y="124" width="20" height="12" rx="4" fill="#111"/>
      <text x="130" y="69" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-size="22" font-weight="700" fill="#111">335</text>
      <circle cx="40" cy="136" r="6" fill="#ef4444" stroke="#111" stroke-width="2.5"/>
      <path d="M46 136h18" stroke="#111" stroke-width="3" stroke-dasharray="4 4"/>
    </svg>`
  },
  {
    id: 'ilc-robotix',
    title: 'ILC ROBOTIX #25145',
    short: 'Platforma oficială a echipei FTC de la Caragiale.',
    desc: 'Site-ul echipei FIRST Tech Challenge #25145 (ILC ROBOTIX) de la Colegiul Național „Ion Luca Caragiale” din București — programul Nație Prin Educație.',
    category: 'hardware',
    categoryLabel: 'Hardware & C',
    language: 'TypeScript',
    year: '2026',
    bg: '#fde68a',
    repo: 'https://github.com/dodoloiu1/ilc-robotix',
    demo: '',
    svg: `<svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="130" y1="22" x2="130" y2="42" stroke="#111" stroke-width="4"/>
      <circle cx="130" cy="20" r="8" fill="#ef4444" stroke="#111" stroke-width="3.5"/>
      <rect x="78" y="42" width="104" height="72" rx="16" fill="#ffffff" stroke="#111" stroke-width="4"/>
      <circle cx="108" cy="76" r="11" fill="#111"/>
      <circle cx="152" cy="76" r="11" fill="#111"/>
      <circle cx="111" cy="73" r="3.5" fill="#fff"/>
      <circle cx="155" cy="73" r="3.5" fill="#fff"/>
      <rect x="108" y="96" width="44" height="8" rx="4" fill="#2563eb"/>
      <rect x="64" y="64" width="14" height="28" rx="6" fill="#111"/>
      <rect x="182" y="64" width="14" height="28" rx="6" fill="#111"/>
      <circle cx="96" cy="128" r="12" fill="#111"/>
      <circle cx="164" cy="128" r="12" fill="#111"/>
      <circle cx="96" cy="128" r="4" fill="#fde68a"/>
      <circle cx="164" cy="128" r="4" fill="#fde68a"/>
    </svg>`
  },
  {
    id: 'learnx',
    title: 'LearnX',
    short: 'Transformă cursuri și video-uri în notițe cu Gemini AI.',
    desc: 'Aplicație web care preia transcrieri, documente sau fișiere audio/video și generează cu Google Gemini rezumate, scheme, glosare și întrebări de verificare.',
    category: 'ai',
    categoryLabel: 'AI & Studiu',
    language: 'TypeScript',
    year: '2026',
    bg: '#e0e7ff',
    repo: 'https://github.com/dodoloiu1/LearnX',
    demo: 'https://learn-x-fawn-six.vercel.app',
    svg: `<svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="52" y="28" width="110" height="106" rx="12" fill="#fff" stroke="#111" stroke-width="4"/>
      <path d="M72 54h68M72 74h52M72 94h62M72 112h38" stroke="#6366f1" stroke-width="5" stroke-linecap="round"/>
      <circle cx="176" cy="84" r="34" fill="#4f46e5" stroke="#111" stroke-width="4"/>
      <path d="M176 62l5 14 14 5-14 5-5 14-5-14-14-5 14-5 5-14z" fill="#fef08a" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/>
    </svg>`
  },
  {
    id: 'groningen-trip',
    title: 'Groningen Trip',
    short: 'Planificator de călătorie București → Groningen.',
    desc: 'Trip planner single-file cu hartă Leaflet pentru ruta București → Groningen (28–30 ianuarie 2027), construit rapid și curat.',
    category: 'groningen',
    categoryLabel: 'Groningen',
    language: 'HTML / Leaflet',
    year: '2026',
    bg: '#bae6fd',
    repo: 'https://github.com/dodoloiu1/groningen-trip',
    demo: 'https://dodoloiu1.github.io/groningen-trip/',
    svg: `<svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M36 116 C 85 28, 175 28, 224 94" stroke="#111" stroke-width="4" stroke-dasharray="8 8" stroke-linecap="round"/>
      <circle cx="36" cy="116" r="10" fill="#ef4444" stroke="#111" stroke-width="3.5"/>
      <circle cx="224" cy="94" r="10" fill="#16a34a" stroke="#111" stroke-width="3.5"/>
      <g transform="translate(116,42) rotate(12)">
        <path d="M0 16l34-10-8 14 8 10-34-6 6-4-6-4z" fill="#fff" stroke="#111" stroke-width="3" stroke-linejoin="round"/>
      </g>
      <text x="48" y="140" font-family="Space Grotesk,sans-serif" font-size="14" font-weight="700" fill="#111">OTP</text>
      <text x="202" y="128" font-family="Space Grotesk,sans-serif" font-size="14" font-weight="700" fill="#111">GRQ</text>
    </svg>`
  },
  {
    id: 'paint-clone',
    title: 'Windows 11 Paint',
    short: 'Recreație Paint cu zoom pe pixeli și dark mode.',
    desc: 'Recreare modernă Windows 11 Paint în browser și ediție desktop, cu Fluent UI, zoom pe pixeli, dark/light theme și forme redimensionabile.',
    category: 'web',
    categoryLabel: 'Web Apps',
    language: 'HTML / JS',
    year: '2026',
    bg: '#fce7f3',
    repo: 'https://github.com/dodoloiu1/paint-clone',
    demo: '',
    svg: `<svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="44" y="24" width="172" height="112" rx="14" fill="#fff" stroke="#111" stroke-width="4"/>
      <path d="M68 106 C 95 50, 145 120, 188 54" stroke="#ec4899" stroke-width="8" stroke-linecap="round"/>
      <circle cx="80" cy="48" r="9" fill="#ef4444" stroke="#111" stroke-width="2.5"/>
      <circle cx="106" cy="48" r="9" fill="#facc15" stroke="#111" stroke-width="2.5"/>
      <circle cx="132" cy="48" r="9" fill="#22c55e" stroke="#111" stroke-width="2.5"/>
      <circle cx="158" cy="48" r="9" fill="#3b82f6" stroke="#111" stroke-width="2.5"/>
    </svg>`
  },
  {
    id: 'word-clone',
    title: 'Word Clone',
    short: 'Editor text alternativ pentru Microsoft Word.',
    desc: 'Alternativă independentă la Microsoft Word, disponibilă atât ca aplicație web (GitHub Pages) cât și ca versiune desktop pentru Windows.',
    category: 'web',
    categoryLabel: 'Web Apps',
    language: 'JavaScript',
    year: '2026',
    bg: '#dbeafe',
    repo: 'https://github.com/dodoloiu1/word-clone',
    demo: '',
    svg: `<svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="78" y="20" width="118" height="122" rx="10" fill="#fff" stroke="#111" stroke-width="4"/>
      <path d="M104 48h68M104 68h68M104 88h50M104 108h60" stroke="#9ca3af" stroke-width="5" stroke-linecap="round"/>
      <rect x="48" y="48" width="60" height="60" rx="12" fill="#1d4ed8" stroke="#111" stroke-width="4"/>
      <text x="78" y="88" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-size="32" font-weight="700" fill="#fff">W</text>
    </svg>`
  },
  {
    id: 'calculator-majorat',
    title: 'Calculator Majorat',
    short: 'Calculator preț foto pentru @photosby_dodo.',
    desc: 'Calculator rapid de preț pentru pachetele foto la majorate, realizat pentru brandul personal de fotografie Photos by Dodo (@photosby_dodo).',
    category: 'web',
    categoryLabel: 'Web Apps',
    language: 'HTML / JS',
    year: '2026',
    bg: '#fef3c7',
    repo: 'https://github.com/dodoloiu1/calculator-majorat',
    demo: 'https://dodoloiu1.github.io/calculator-majorat/',
    svg: `<svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="76" y="18" width="108" height="126" rx="16" fill="#fff" stroke="#111" stroke-width="4"/>
      <rect x="92" y="34" width="76" height="28" rx="6" fill="#111"/>
      <text x="160" y="54" text-anchor="end" font-family="Space Grotesk,sans-serif" font-size="16" font-weight="700" fill="#fde047">1800</text>
      <circle cx="104" cy="84" r="10" fill="#f59e0b" stroke="#111" stroke-width="2.5"/>
      <circle cx="130" cy="84" r="10" fill="#e5e7eb" stroke="#111" stroke-width="2.5"/>
      <circle cx="156" cy="84" r="10" fill="#e5e7eb" stroke="#111" stroke-width="2.5"/>
      <circle cx="104" cy="114" r="10" fill="#e5e7eb" stroke="#111" stroke-width="2.5"/>
      <rect x="122" y="104" width="44" height="20" rx="10" fill="#111"/>
    </svg>`
  },
  {
    id: 'slots-machine',
    title: 'Lucky Slots',
    short: 'Păcănele retro arcade cu bani virtuali.',
    desc: 'Joc interactiv tip slot machine cu vibe retro arcade, animații CSS și simulare de balanță pornind de la 100$ virtuali.',
    category: 'fun',
    categoryLabel: 'Jocuri & Fun',
    language: 'CSS / JS',
    year: '2025',
    bg: '#fee2e2',
    repo: 'https://github.com/dodoloiu1/Slots-Machine',
    demo: 'https://slots-machine-liard.vercel.app',
    svg: `<svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="44" y="34" width="172" height="92" rx="16" fill="#ef4444" stroke="#111" stroke-width="4"/>
      <rect x="58" y="50" width="44" height="60" rx="8" fill="#fff" stroke="#111" stroke-width="3.5"/>
      <rect x="108" y="50" width="44" height="60" rx="8" fill="#fff" stroke="#111" stroke-width="3.5"/>
      <rect x="158" y="50" width="44" height="60" rx="8" fill="#fff" stroke="#111" stroke-width="3.5"/>
      <text x="80" y="92" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-size="34" font-weight="700" fill="#111">7</text>
      <text x="130" y="92" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-size="34" font-weight="700" fill="#ef4444">7</text>
      <text x="180" y="92" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-size="34" font-weight="700" fill="#111">7</text>
      <line x1="216" y1="74" x2="234" y2="50" stroke="#111" stroke-width="5" stroke-linecap="round"/>
      <circle cx="236" cy="48" r="9" fill="#facc15" stroke="#111" stroke-width="3"/>
    </svg>`
  },
  {
    id: 'ojti-rankings',
    title: 'OJTI Rankings',
    short: 'Clasamente pentru Olimpiada Județeană de TIC.',
    desc: 'Aplicație web pentru vizualizarea și filtrarea rapidă a clasamentelor și rezultatelor de la OJTI.',
    category: 'ai',
    categoryLabel: 'AI & Studiu',
    language: 'HTML / JS',
    year: '2026',
    bg: '#fef9c3',
    repo: 'https://github.com/dodoloiu1/OJTI-Rankings',
    demo: 'https://ojti-rankings.vercel.app',
    svg: `<svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="52" y="88" width="48" height="46" rx="8" fill="#cbd5e1" stroke="#111" stroke-width="4"/>
      <rect x="106" y="48" width="48" height="86" rx="8" fill="#facc15" stroke="#111" stroke-width="4"/>
      <rect x="160" y="102" width="48" height="32" rx="8" fill="#fdba74" stroke="#111" stroke-width="4"/>
      <text x="76" y="117" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-size="22" font-weight="700" fill="#111">2</text>
      <text x="130" y="82" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-size="28" font-weight="700" fill="#111">1</text>
      <text x="184" y="124" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-size="18" font-weight="700" fill="#111">3</text>
      <path d="M130 20l4 8 9 1-7 6 2 9-8-4-8 4 2-9-7-6 9-1 4-8z" fill="#f59e0b" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/>
    </svg>`
  },
  {
    id: 'event-studio-releases',
    title: 'Event Studio',
    short: 'Release-uri Windows pentru platforma Event Studio.',
    desc: 'Repository dedicat pachetelor compilate pentru Windows și manifestului de actualizare automată pentru aplicația Event Studio.',
    category: 'web',
    categoryLabel: 'Web Apps',
    language: 'Windows App',
    year: '2026',
    bg: '#ede9fe',
    repo: 'https://github.com/dodoloiu1/event-studio-releases',
    demo: '',
    svg: `<svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="46" y="30" width="168" height="100" rx="14" fill="#7c3aed" stroke="#111" stroke-width="4"/>
      <rect x="64" y="50" width="132" height="58" rx="8" fill="#fff" stroke="#111" stroke-width="3.5"/>
      <path d="M118 64l28 15-28 15V64z" fill="#7c3aed" stroke="#111" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="64" cy="40" r="4" fill="#fef08a"/>
      <circle cx="78" cy="40" r="4" fill="#fde047"/>
    </svg>`
  },
  {
    id: 'orar-inf0-educatie',
    title: 'Orar InfoEducație',
    short: 'Generator automat de orar școlar în Python.',
    desc: 'Generator de orar pentru liceu folosind un algoritm greedy care alocă profesori, materii și săli fără suprapuneri sau conflicte.',
    category: 'ai',
    categoryLabel: 'AI & Studiu',
    language: 'Python',
    year: '2025',
    bg: '#e0f2fe',
    repo: 'https://github.com/dodoloiu1/Orar_inf0_educatie',
    demo: '',
    svg: `<svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="46" y="26" width="168" height="110" rx="14" fill="#fff" stroke="#111" stroke-width="4"/>
      <rect x="46" y="26" width="168" height="28" rx="10" fill="#0284c7" stroke="#111" stroke-width="4"/>
      <rect x="66" y="68" width="38" height="22" rx="5" fill="#fde047" stroke="#111" stroke-width="2.5"/>
      <rect x="112" y="68" width="38" height="22" rx="5" fill="#a7f3d0" stroke="#111" stroke-width="2.5"/>
      <rect x="158" y="68" width="38" height="22" rx="5" fill="#fbcfe8" stroke="#111" stroke-width="2.5"/>
      <rect x="66" y="100" width="38" height="22" rx="5" fill="#bfdbfe" stroke="#111" stroke-width="2.5"/>
      <rect x="112" y="100" width="84" height="22" rx="5" fill="#e5e7eb" stroke="#111" stroke-width="2.5"/>
    </svg>`
  },
  {
    id: 'timetable-weaver',
    title: 'Timetable Weaver',
    short: 'Versiunea TypeScript pentru țesut orare.',
    desc: 'Interfață modernă în TypeScript pentru organizarea și vizualizarea rapidă a orarului.',
    category: 'ai',
    categoryLabel: 'AI & Studiu',
    language: 'TypeScript',
    year: '2025',
    bg: '#f3e8ff',
    repo: 'https://github.com/dodoloiu1/timetable-weaver',
    demo: '',
    svg: `<svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M52 54h156M52 82h156M52 110h156" stroke="#a855f7" stroke-width="10" stroke-linecap="round" opacity="0.5"/>
      <path d="M84 30v102M130 30v102M176 30v102" stroke="#111" stroke-width="6" stroke-linecap="round"/>
      <circle cx="84" cy="54" r="9" fill="#fef08a" stroke="#111" stroke-width="3"/>
      <circle cx="130" cy="82" r="9" fill="#a7f3d0" stroke="#111" stroke-width="3"/>
      <circle cx="176" cy="110" r="9" fill="#fbcfe8" stroke="#111" stroke-width="3"/>
    </svg>`
  },
  {
    id: 'nss-caragiale',
    title: 'NSS Caragiale',
    short: 'Site web dedicat echipei NSS Caragiale.',
    desc: 'Platformă web construită cu React, TypeScript și Vite pentru proiectele și comunitatea NSS de la C.N. „Ion Luca Caragiale”.',
    category: 'web',
    categoryLabel: 'Web Apps',
    language: 'TypeScript',
    year: '2025',
    bg: '#dcfce7',
    repo: 'https://github.com/dodoloiu1/nss-caragiale',
    demo: 'https://nss-caragiale-site.vercel.app',
    svg: `<svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="130" cy="80" r="52" fill="#16a34a" stroke="#111" stroke-width="4"/>
      <path d="M130 42l10 26h28l-22 17 8 27-24-16-24 16 8-27-22-17h28l10-26z" fill="#fff" stroke="#111" stroke-width="3.5" stroke-linejoin="round"/>
    </svg>`
  },
  {
    id: 'nss-simulation',
    title: 'NSS Simulation',
    short: 'Simulare spațială scrisă în Python.',
    desc: 'Proiect Python de simulare realizat pentru competiția National Space Society.',
    category: 'hardware',
    categoryLabel: 'Hardware & C',
    language: 'Python',
    year: '2024',
    bg: '#0f172a',
    repo: 'https://github.com/dodoloiu1/NSS-SIMULATION',
    demo: '',
    svg: `<svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="62" cy="40" r="3" fill="#fff"/>
      <circle cx="198" cy="36" r="2.5" fill="#fff"/>
      <circle cx="212" cy="112" r="3" fill="#fef08a"/>
      <circle cx="48" cy="118" r="2" fill="#fff"/>
      <ellipse cx="130" cy="82" rx="76" ry="26" stroke="#38bdf8" stroke-width="3" stroke-dasharray="6 6"/>
      <circle cx="130" cy="82" r="26" fill="#2563eb" stroke="#fff" stroke-width="3.5"/>
      <circle cx="204" cy="76" r="10" fill="#fde047" stroke="#fff" stroke-width="2.5"/>
    </svg>`
  },
  {
    id: 'novacraft-it',
    title: 'NovaCraft IT',
    short: 'Site static IT construit de 4 subagenți AI.',
    desc: 'Experiment de colaborare multi-agent: un site one-page pentru servicii IT construit simultan de patru subagenți pe patru modele diferite.',
    category: 'ai',
    categoryLabel: 'AI & Studiu',
    language: 'HTML / CSS',
    year: '2026',
    bg: '#ffedd5',
    repo: 'https://github.com/dodoloiu1/novacraft-it',
    demo: 'https://dodoloiu1.github.io/novacraft-it/',
    svg: `<svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="64" y="34" width="58" height="40" rx="10" fill="#fb923c" stroke="#111" stroke-width="3.5"/>
      <rect x="138" y="34" width="58" height="40" rx="10" fill="#38bdf8" stroke="#111" stroke-width="3.5"/>
      <rect x="64" y="88" width="58" height="40" rx="10" fill="#a3e635" stroke="#111" stroke-width="3.5"/>
      <rect x="138" y="88" width="58" height="40" rx="10" fill="#c084fc" stroke="#111" stroke-width="3.5"/>
      <text x="93" y="61" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-size="18" font-weight="700" fill="#111">A1</text>
      <text x="167" y="61" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-size="18" font-weight="700" fill="#111">A2</text>
      <text x="93" y="115" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-size="18" font-weight="700" fill="#111">A3</text>
      <text x="167" y="115" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-size="18" font-weight="700" fill="#111">A4</text>
    </svg>`
  },
  {
    id: 'pizzeria',
    title: 'Pizzeria Experiments',
    short: 'Comparație de landing page-uri pentru o pizzerie.',
    desc: 'Două experimente rapide de design front-end pentru o pizzerie (pizzeria & pizzeria-deepseek) ca să testez vibe-uri și stiluri CSS diferite.',
    category: 'fun',
    categoryLabel: 'Jocuri & Fun',
    language: 'HTML / CSS',
    year: '2026',
    bg: '#ffedd5',
    repo: 'https://github.com/dodoloiu1/pizzeria',
    demo: '',
    svg: `<svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M130 22 L198 128 Q130 144 62 128 Z" fill="#facc15" stroke="#111" stroke-width="4" stroke-linejoin="round"/>
      <path d="M62 128 Q130 144 198 128 L190 114 Q130 128 70 114 Z" fill="#d97706" stroke="#111" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="130" cy="68" r="10" fill="#ef4444" stroke="#111" stroke-width="3"/>
      <circle cx="106" cy="100" r="10" fill="#ef4444" stroke="#111" stroke-width="3"/>
      <circle cx="152" cy="96" r="10" fill="#ef4444" stroke="#111" stroke-width="3"/>
      <circle cx="128" cy="108" r="5" fill="#16a34a"/>
    </svg>`
  },
  {
    id: 'invitatie-majorat',
    title: 'Invitație Majorat',
    short: 'Invitație web interactivă pentru 18 ani.',
    desc: 'O invitație digitală creată special pentru petrecerea de majorat — simplă, festivă și pregătită pentru mobil.',
    category: 'fun',
    categoryLabel: 'Jocuri & Fun',
    language: 'HTML',
    year: '2026',
    bg: '#fae8ff',
    repo: 'https://github.com/dodoloiu1/Invitatie-Dodo-Majorat',
    demo: 'https://majorat-dodo.vercel.app',
    svg: `<svg viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="64" y="42" width="132" height="86" rx="12" fill="#fff" stroke="#111" stroke-width="4"/>
      <path d="M64 52l66 44 66-44" stroke="#111" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="130" cy="84" r="16" fill="#e879f9" stroke="#111" stroke-width="3.5"/>
      <text x="130" y="90" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-size="14" font-weight="700" fill="#111">18</text>
    </svg>`
  }
];

const CRAFT_INGREDIENTS = [
  { id: 'canon', label: 'Canon 2000D' },
  { id: 'code', label: 'Cod' },
  { id: 'bus', label: 'Autobuz STB' },
  { id: 'bike', label: 'Bicicletă' },
  { id: 'ai', label: 'Gemini AI' },
  { id: 'video', label: 'Curs Video' },
  { id: 'euro', label: 'Buget €' },
  { id: 'plane', label: 'Avion' },
  { id: 'pizza', label: 'Pizza' },
  { id: 'luck', label: 'Noroc 777' }
];

// Cheile sunt sortate alfabetic: "a+b"
const CRAFT_RECIPES = {
  'canon+code': { result: 'Magic Lantern 2000D', projectId: 'magic-lantern-2000d' },
  'bus+code': { result: 'InfoTB Light', projectId: 'infotb-light' },
  'bike+euro': { result: 'Groningen Budget', projectId: 'groningen-student-budget' },
  'ai+video': { result: 'LearnX', projectId: 'learnx' },
  'bike+plane': { result: 'Groningen Trip', projectId: 'groningen-trip' },
  'code+pizza': { result: 'Pizzeria Experiments', projectId: 'pizzeria' },
  'code+luck': { result: 'Lucky Slots', projectId: 'slots-machine' }
};
