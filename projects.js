/* Every project on the site. To add one, copy an entry and change it.
   cats: games, web, church, desktop, hardware
   shot: a 1280x800 image in assets/shots/, or leave it out to get generated cover art (art: emoji + colors)
   embed: true lets visitors try the live app inside the page */
window.PROJECTS = [
  {
    id: 'momentcut', name: 'Moment Cut', cats: ['web'], repo: 'momentcut', start: '2026-12-18', end: '2026-12-29', featured: true,
    tagline: 'A four-cut photo booth that runs in the browser.',
    desc: 'Take eight shots with a webcam or phone camera, pick your four favorites, then decorate the strip with themed frames, stickers and text. A QR code sends the finished strip and a video of the shoot straight to your phone.',
    points: ['Seasonal editions: Lunar New Year, Birthday, Graduation, Valentine\u2019s, Christmas', 'No install, works on laptop, phone and iPad', 'Original illustrated stickers and music'],
    tags: ['JavaScript', 'Canvas', 'PWA', 'Cloudflare Workers', 'Firebase Auth'],
    platform: 'Web \u00b7 Phone', updated: '2026-12-29',
    live: 'https://shrlak.github.io/momentcut/', source: 'https://github.com/shrlak/momentcut',
    shot: 'assets/shots/momentcut.jpg', accent: '#e2b13c', embed: true
  },
  {
    id: 'monopoly', name: '\uc57d\uc18d\uc758 \ub545', en: 'The Promised Land', cats: ['games', 'church'], repo: 'monopoly', start: '2026-12-05', end: '2026-12-06', featured: true,
    tagline: 'An online property-trading board game set in places from the Bible.',
    desc: 'Players travel from Haran to the New Jerusalem, buying land and building prayer houses and temples. One person makes a room, shares a five-letter code, and 2 to 8 people play together, each on their own phone.',
    points: ['Full classic rules: auctions, mortgages, trades, bankruptcy', 'Unlimited mode for games that run over several days', 'AI players, auto-play for away players, resume with a PIN'],
    tags: ['JavaScript', 'Supabase', 'Edge Functions', 'Realtime'],
    platform: 'Multiplayer', updated: '2026-12-06',
    live: 'https://shrlak.github.io/monopoly/', source: 'https://github.com/shrlak/monopoly',
    shot: 'assets/shots/monopoly.jpg', accent: '#2f7fe0', embed: true, cta: 'Play'
  },
  {
    id: 'retreat-game', name: '\ube5b\uc758 \uc6d0\uc815\ub300', en: 'Fellowship of Light', cats: ['games', 'church'], repo: 'retreat-game', start: '2026-11-26', end: '2026-12-06', featured: true,
    tagline: 'A hidden-role deduction game for church retreats.',
    desc: 'Five to ten players join a room on their phones and get a secret role. The light team tries to complete three of five missions while the tempters quietly sabotage them, with team proposals, votes and secret mission cards.',
    points: ['Eight roles plus optional expansion rules the host can toggle', 'Full Korean and English versions', 'Rejoin after a phone locks, host hand-off if the host drops'],
    tags: ['JavaScript', 'Supabase', 'Edge Functions', 'Realtime'],
    platform: 'Multiplayer', updated: '2026-12-06',
    live: 'https://shrlak.github.io/retreat-game/', source: 'https://github.com/shrlak/retreat-game',
    shot: 'assets/shots/retreat-game.jpg', accent: '#c99a3a', embed: true, cta: 'Play'
  },
  {
    id: 'lightcast', name: 'LightCast', cats: ['desktop', 'church'], repo: 'LightCast', start: '2026-10-19', end: '2026-12-28', featured: true,
    tagline: 'Worship presentation software for my church\u2019s college and young adults ministry.',
    desc: 'Edit slides like PowerPoint and present live like ProPresenter. It builds Sunday service and retreat decks from the church\u2019s 4:3 templates, and a phone remote lets anyone run the slides from their own phone.',
    points: ['One installer for Mac (Apple Silicon and Intel), one for Windows (x64 and ARM)', 'Auto-updates from GitHub Releases', 'Phone remote as a web app, no install needed'],
    tags: ['Electron', 'React', 'TypeScript', 'Vite', 'WebSockets'],
    platform: 'macOS \u00b7 Windows', updated: '2026-12-28',
    download: 'https://github.com/shrlak/LightCast/releases/latest', source: 'https://github.com/shrlak/LightCast',
    shot: 'assets/shots/lightcast.jpg', accent: '#1f9d6b'
  },
  {
    id: 'co2-response', name: 'CO2-Response', cats: ['hardware'], repo: 'CO2-Response', start: '2026-11-05', end: '2026-12-14', featured: true,
    tagline: 'A research capnography and airflow monitor for CO2 rebreathing tests.',
    desc: 'My CMU biomedical engineering capstone team\u2019s monitor. An Arduino streams CO2 and flow sensors 100 times a second, and the app turns that into bedside-style waveforms, EtCO2, breath rate, tidal volume and minute ventilation, with alarms and a PDF test report.',
    points: ['One Python codebase runs in a terminal, as a desktop app and in the browser', 'Ventilatory-response plot and guided rebreathing test', 'Built-in simulator to try it with no hardware'],
    tags: ['Python', 'Pyodide', 'Arduino', 'Web Serial', 'Sensors'],
    platform: 'Web \u00b7 Desktop \u00b7 Arduino', updated: '2026-12-14',
    live: 'https://shrlak.github.io/CO2-Response/', source: 'https://github.com/shrlak/CO2-Response',
    shot: 'assets/shots/co2-response.jpg', accent: '#7b5cff', note: 'Team capstone project \u00b7 research use only'
  },
  {
    id: 'ppt', name: 'KCCP PPT Generator', cats: ['web', 'church'], repo: 'ppt', start: '2026-07-10', end: '2026-10-26',
    tagline: 'Builds a full worship slide deck from a few short steps.',
    desc: 'The media team enters songs, scripture, the sermon, prayer topics and announcements, and the app assembles one PPTX in the church\u2019s design. There are separate flows for Sunday service, Wednesday service, praise night and retreats.',
    points: ['Step-by-step flow with Next and Back', 'Bilingual Korean and English song slides', 'Saved deck library'],
    tags: ['React', 'TypeScript', 'Vite', 'PPTX', 'Playwright'],
    platform: 'Web', updated: '2026-10-26',
    live: 'https://shrlak.github.io/ppt/', source: 'https://github.com/shrlak/ppt',
    shot: 'assets/shots/ppt.jpg', accent: '#1d4b3a', embed: true
  },
  {
    id: 'kccp', name: 'KCCP Attendance', cats: ['web', 'church'], repo: 'kccp-attendance', start: '2026-04-18', end: '2026-12-27',
    tagline: 'Church attendance for two departments in one app.',
    desc: 'Members check in from their phones or a kiosk tablet at church, and admins track attendance for the college and young adults department and the adult department. Each department\u2019s data lives in its own database schema.',
    points: ['Phone check-in and a church kiosk mode', 'Admin panel for each department', 'Korean and English, light and dark'],
    tags: ['React', 'TypeScript', 'Supabase', 'Tailwind', 'TanStack Query'],
    platform: 'Web \u00b7 Kiosk', updated: '2026-12-27',
    live: 'https://shrlak.github.io/kccp-attendance/', source: 'https://github.com/shrlak/kccp-attendance',
    shot: 'assets/shots/kccp.jpg', accent: '#3fbf7f'
  },
  {
    id: 'worship-synth', name: '\ucc2c\uc591 \uc2e0\ub514', en: 'Worship Synth', cats: ['web', 'church'], repo: 'gesture-piano', start: '2026-07-27', end: '2026-07-29',
    tagline: 'A worship keyboard synth you play with your computer keyboard.',
    desc: 'Built so someone who can\u2019t play piano can still lead worship. Easy mode maps every key to the song\u2019s key so there are no wrong notes, matching notes light up for the current chord, and accompaniment patterns follow the beat.',
    points: ['Six synth voices made entirely in the browser', 'Velocity from typing speed, Shift accents and touch pressure', 'No samples, no install, no login'],
    tags: ['React', 'TypeScript', 'Web Audio', 'Tailwind'],
    platform: 'Web', updated: '2026-07-29',
    source: 'https://github.com/shrlak/gesture-piano',
    art: { icon: '\ud83c\udfb9', from: '#2b1e5a', to: '#7a4dd8' }, accent: '#7a4dd8', synth: true
  },
  {
    id: 'tripplanner', name: 'Trip Command Center', cats: ['web'], repo: 'tripplanner', start: '2026-07-13', end: '2026-07-18',
    tagline: 'Plan a group trip like an operation, for free.',
    desc: 'Add every stop and it orders them into the shortest route, schedules arrival times across your days, and shows the forecast at each stop. Day plans, meals, stays and an expense split live in the same dashboard.',
    points: ['Route optimization by car, bike or on foot', 'Timeline playback that animates every group on the map', 'No accounts or API keys, everything saves in the browser'],
    tags: ['React', 'Leaflet', 'OSRM', 'Open-Meteo', 'Vitest'],
    platform: 'Web', updated: '2026-07-18',
    live: 'https://shrlak.github.io/tripplanner/', source: 'https://github.com/shrlak/tripplanner',
    shot: 'assets/shots/tripplanner.jpg', accent: '#4b8cf5', embed: true
  },
  {
    id: 'stampquest', name: 'StampQuest', cats: ['web', 'games'], repo: 'stampquest', start: '2026-07-13', end: '2026-07-14',
    tagline: 'Collect digital stamps from places you visit.',
    desc: 'Every place starts as an illustrated stamp behind a lock. Get within 500 m to collect it, then add your own photo to make the stamp yours and build a personal travel passport.',
    points: ['GPS check-in that the server double-checks', 'Collect remotely with a photo taken at the place', 'Hundreds of places in chapters like Landmarks and Cities'],
    tags: ['React', 'TypeScript', 'Leaflet', 'PWA', 'Cloudflare Workers'],
    platform: 'Web \u00b7 Phone', updated: '2026-07-14',
    live: 'https://shrlak.github.io/stampquest/', source: 'https://github.com/shrlak/stampquest',
    shot: 'assets/shots/stampquest.jpg', accent: '#e0703a', embed: true
  },
  {
    id: 'digitaldetox', name: 'Key', en: 'Digital detox', cats: ['web'], repo: 'digitaldetox', start: '2026-07-14', end: '2026-07-14',
    tagline: 'Tap a physical key to unlock distracting apps, on a timer.',
    desc: 'Put the apps and sites you want to cut down on in your Sin Bin. They stay paused until you tap your NFC key, which unlocks them for a set time.',
    points: ['Installable web app that works offline', 'Sin Bin list of gated apps and sites', 'Timed unlocks'],
    tags: ['JavaScript', 'PWA', 'Service Worker', 'Web NFC'],
    platform: 'Web \u00b7 Phone', updated: '2026-07-14',
    live: 'https://shrlak.github.io/digitaldetox/', source: 'https://github.com/shrlak/digitaldetox',
    shot: 'assets/shots/digitaldetox.jpg', accent: '#b8732c', embed: true
  },
  {
    id: 'diet-coke-map', name: 'Diet Coke Locator', cats: ['web'], repo: 'diet-coke-map', start: '2026-05-15', end: '2026-05-23',
    tagline: 'Find the nearest store that has the Diet Coke you want.',
    desc: 'Search Pittsburgh by address, zip code or your location, then filter stores by distance, store type and exact product, from 20 oz bottles to fountain drinks. Sign in to save favorite stores.',
    points: ['Map and list views with street, dark and satellite styles', 'Filters for over 20 Diet Coke products', 'Accounts and saved favorites'],
    tags: ['React', 'TypeScript', 'Tailwind', 'Zustand', 'Leaflet', 'Supabase'],
    platform: 'Web', updated: '2026-05-23',
    live: 'https://shrlak.github.io/diet-coke-map/', source: 'https://github.com/shrlak/diet-coke-map',
    shot: 'assets/shots/diet-coke-map.jpg', accent: '#e4202f', embed: true
  },
  {
    id: 'kickoff', name: 'Kickoff', en: 'Soccer club attendance', cats: ['web'], repo: 'kickoff-fee-server', start: '2026-12-05', end: '2026-12-05',
    tagline: 'Attendance and late fees for a weekend soccer club.',
    desc: 'Members check in with GPS when they reach the field, and the app works out each person\u2019s late fee on a tiered scale. Admins set match times and places, adjust lateness with a drag bar, and track who has paid.',
    points: ['GPS auto check-in inside a set radius of the field', 'Tiered per-minute late fees', 'Members only see their own records'],
    tags: ['JavaScript', 'Cloudflare Workers', 'D1', 'Geolocation'],
    platform: 'Web \u00b7 Phone', updated: '2026-12-05',
    source: 'https://github.com/shrlak/kickoff-fee-server',
    art: { icon: '\u26bd', from: '#0f5132', to: '#34b26b' }, accent: '#34b26b'
  },
  {
    id: 'ai-usage-widget', name: 'AI Usage Widget', cats: ['desktop'], repo: 'ai-usage-widget', start: '2026-10-26', end: '2026-10-26',
    tagline: 'A small always-on-top widget for Claude and Codex usage.',
    desc: 'Shows how much of your 5-hour and weekly limits are left and when they reset, the tokens you\u2019ve used today, and what each running session is doing right now. Drag it anywhere and it remembers the spot.',
    points: ['Floats above every window, even full-screen apps', 'Works with the terminal and the desktop apps', 'Starts at login'],
    tags: ['Electron', 'JavaScript', 'Node.js'],
    platform: 'macOS \u00b7 Windows', updated: '2026-10-26',
    download: 'https://github.com/shrlak/ai-usage-widget/releases/latest', source: 'https://github.com/shrlak/ai-usage-widget',
    art: { icon: '\ud83d\udcca', from: '#1b1f2b', to: '#d97757' }, accent: '#d97757'
  },
  {
    id: 'macro-local', name: 'Macro Local', cats: ['desktop'], repo: 'macro-local', start: '2026-10-27', end: '2026-10-27',
    tagline: 'Docs, tasks, chat, email, calendar and CRM in one local app.',
    desc: 'A self-hosted desktop workspace where everything links together with [[wiki links]] and one search. Your data stays in one folder on your Mac, with no cloud account and no third-party Python packages.',
    points: ['Docs, Tasks, Chat, Email, Calendar, Video Calls and CRM', 'CalDAV and Google sync', 'Updates itself from GitHub Releases'],
    tags: ['Python', 'SQLite', 'CalDAV', 'GitHub Actions'],
    platform: 'macOS', updated: '2026-10-27',
    download: 'https://github.com/shrlak/macro-local/releases', source: 'https://github.com/shrlak/macro-local',
    art: { icon: '\ud83d\uddc2\ufe0f', from: '#0e2a47', to: '#3a86ff' }, accent: '#3a86ff'
  },
  {
    id: 'localflow', name: 'LocalFlow', cats: ['desktop'], repo: 'rebuild', start: '2026-07-10', end: '2026-07-10',
    tagline: 'Push-to-talk dictation that never leaves your computer.',
    desc: 'Hold a hotkey, speak and let go, and cleaned-up text is pasted wherever your cursor is. Speech recognition runs on your machine with Whisper, so it works offline with no account.',
    points: ['Removes filler words, handles \u201cscratch that\u201d and \u201cnew line\u201d', 'Personal dictionary', 'Command-line mode for audio files'],
    tags: ['Python', 'Whisper', 'Speech recognition'],
    platform: 'Desktop', updated: '2026-07-10',
    source: 'https://github.com/shrlak/rebuild',
    art: { icon: '\ud83c\udf99\ufe0f', from: '#3b0d2e', to: '#e0457b' }, accent: '#e0457b'
  },
  {
    id: 'meeting', name: 'Meeting', cats: ['web'], repo: 'meeting', start: '2026-09-12', end: '2026-09-13',
    tagline: 'A self-hosted scheduling app wired into Google Calendar.',
    desc: 'Each person gets a public booking page. When a guest picks a time, the app creates the Google Calendar event with a Meet link, emails an invite to both people, and takes the slot off the page.',
    points: ['Weekly hours plus per-date exceptions', 'Google Meet links and .ics invites', 'Guests can cancel from their confirmation page'],
    tags: ['Next.js', 'TypeScript', 'Prisma', 'Google Calendar API'],
    platform: 'Web', updated: '2026-09-13',
    source: 'https://github.com/shrlak/meeting',
    art: { icon: '\ud83d\udcc5', from: '#13315c', to: '#5fa8d3' }, accent: '#5fa8d3'
  },
  {
    id: 'dashboard', name: 'Personal Dashboard', cats: ['web'], repo: 'dashboard', start: '2026-06-12', end: '2026-09-22',
    tagline: 'Inbox, calendar, exchange rate and news on one screen.',
    desc: 'One dark dashboard that merges mail from several Google accounts, every calendar including iCloud, the KRW and USD rate with a 30-day chart, and a Korean and English news briefing.',
    points: ['Multiple Google accounts with per-account tabs', 'Hand-drawn SVG charts, no chart library', 'Falls back to sample data when nothing is connected'],
    tags: ['React', 'Vite', 'Hono', 'Cloudflare Workers'],
    platform: 'Web', updated: '2026-09-22',
    source: 'https://github.com/shrlak/dashboard',
    art: { icon: '\ud83e\udded', from: '#111827', to: '#10b981' }, accent: '#10b981'
  },
  {
    id: 'ai-command-center', name: 'AI Command Center', cats: ['desktop'], repo: 'ai-command-center', start: '2026-12-24', end: '2026-12-29',
    tagline: 'One Mac app for your Claude, ChatGPT, Gemini and Grok chats.',
    desc: 'Every chat in one place with whose turn it is, how much of each plan is left, your projects, and group chats where the AIs work on something together. It talks to each AI through its own command-line tool, signed in with your plan, so nothing is billed per use.',
    points: ['Plan limits for every AI at a glance', 'Group chats between the AIs', 'Updates itself from GitHub Releases'],
    tags: ['Electron', 'JavaScript', 'Node.js', 'GitHub Actions'],
    platform: 'macOS', updated: '2026-12-29',
    download: 'https://github.com/shrlak/ai-command-center/releases/latest', source: 'https://github.com/shrlak/ai-command-center',
    art: { icon: '\ud83d\udef0\ufe0f', from: '#0b1020', to: '#6366f1' }, accent: '#6366f1'
  },
  {
    id: 'kccp-app', name: 'KCCP', en: 'Church app, all in one', cats: ['web', 'church'], repo: 'kccp', start: '2026-08-09', end: '2026-09-21',
    tagline: 'Attendance and worship slides together in one church app.',
    desc: 'The next step for my church tools. It merges KCCP Attendance and the PPT Generator into one app with both git histories, and how you sign in decides what opens: attendance with a password, slides only with a Google account.',
    points: ['One sign-in screen that routes you to your area', 'Access rules checked on the server for every route', 'Automatic backups and CI on GitHub Actions'],
    tags: ['React', 'TypeScript', 'Supabase', 'GitHub Actions'],
    platform: 'Web', updated: '2026-09-21',
    source: 'https://github.com/shrlak/kccp',
    art: { icon: '\u26ea', from: '#1e3a5f', to: '#4f8bd6' }, accent: '#4f8bd6'
  },
  {
    id: 'health', name: 'Health Dashboard', cats: ['web'], repo: 'health', start: '2026-09-14', end: '2026-09-20',
    tagline: 'A personal dashboard for Whoop and Apple Health data.',
    desc: 'One web app for laptop and phone with a daily readiness score, sleep, heart and movement tabs, and trends against your own 30-day baseline. Whoop syncs on its own, and a small Mac widget shows the day\u2019s summary on the desktop.',
    points: ['Readiness and category scores that show their inputs', 'Imports years of Apple Health history from an export', 'SwiftUI widget for the Mac desktop'],
    tags: ['React', 'TypeScript', 'Supabase', 'SwiftUI'],
    platform: 'Web \u00b7 macOS widget', updated: '2026-09-20',
    source: 'https://github.com/shrlak/health',
    art: { icon: '\u2764\ufe0f', from: '#3b0d1a', to: '#ef4f6b' }, accent: '#ef4f6b', note: 'Personal app \u00b7 sign-in required'
  },
  {
    id: 'curation', name: 'Curation', cats: ['web'], repo: 'curation', start: '2026-07-10', end: '2026-07-14',
    tagline: 'A personal curation site for discovering and comparing products.',
    desc: 'An animated shopping space I made as a gift, with collection pages, a quick view for each product, a saved list that syncs across devices, and products you can add from any store link.',
    points: ['Collection pages with quick view', 'Saved list synced with Firestore', 'Light and dark themes, works on iPhone'],
    tags: ['React', 'Framer Motion', 'Firebase', 'Vite'],
    platform: 'Web \u00b7 Phone', updated: '2026-07-14',
    source: 'https://github.com/shrlak/curation',
    art: { icon: '\ud83d\udecd\ufe0f', from: '#05060b', to: '#8b5cf6' }, accent: '#8b5cf6', note: 'Made as a gift'
  },
  {
    id: 'portfolio', name: 'Engineering Portfolio', cats: ['web'], repo: 'portfolio', start: '2026-04-25', end: '2026-09-21',
    tagline: 'My mechanical and biomedical engineering portfolio.',
    desc: 'Research and design work from Carnegie Mellon, with project write-ups, animated diagrams and simulation videos.',
    points: ['Simulation videos for each project', 'Animated diagrams', 'Built and deployed from GitHub Actions'],
    tags: ['React', 'TypeScript', 'Tailwind', 'Vite'],
    platform: 'Web', updated: '2026-09-21',
    live: 'https://shrlak.github.io/portfolio/', source: 'https://github.com/shrlak/portfolio',
    art: { icon: '\u2699\ufe0f', from: '#1f2933', to: '#9aa5b1' }, accent: '#6b7c93', embed: true
  },
  {
    id: 'this-site', name: 'shrlak.github.io', en: 'This site', cats: ['web'], repo: 'shrlak.github.io', start: '2026-12-27', end: '2026-12-29',
    tagline: 'The portfolio you are looking at right now.',
    desc: 'Plain HTML, CSS and JavaScript with no build step. The cards, the live viewer, search and the timeline are all drawn from one projects file, and the timeline checks GitHub for the latest pushes.',
    points: ['Try most apps without leaving the page', 'Command palette with \u2318K or Ctrl+K', 'Light and dark themes'],
    tags: ['JavaScript', 'HTML', 'CSS', 'GitHub Pages'],
    platform: 'Web', updated: '2026-12-29',
    source: 'https://github.com/shrlak/shrlak.github.io',
    art: { icon: '\u2728', from: '#191714', to: '#ff5a36' }, accent: '#ff5a36'
  },
  {
    id: 'planner', name: 'Planner', cats: ['web'], repo: 'planner', start: '2026-12-26', end: '2026-12-26',
    tagline: 'A brand-new project, started on Dec 26, 2026.',
    desc: 'The repository is set up and the first code is still on the way.',
    points: [],
    tags: [],
    platform: 'Coming soon', updated: '2026-12-26',
    source: 'https://github.com/shrlak/planner',
    art: { icon: '\ud83d\uddd3\ufe0f', from: '#2d2a26', to: '#c9b79c' }, accent: '#c9b79c'
  },
  {
    id: 'cctv', name: 'CCTV Viewer', en: 'From 2021', cats: ['web'], repo: 'cctv', start: '2021-07-03', end: '2021-07-03',
    tagline: 'An early experiment that plays public traffic camera streams.',
    desc: 'A single page from 2021, built from a public template, that loads live traffic camera video in the browser with video.js.',
    points: [],
    tags: ['HTML', 'video.js', 'HLS'],
    platform: 'Web', updated: '2021-07-03',
    source: 'https://github.com/shrlak/cctv',
    art: { icon: '\ud83d\udcf9', from: '#0f172a', to: '#64748b' }, accent: '#64748b', note: 'Early experiment from a template'
  },
  {
    id: 'aster', name: 'Aster', en: 'Voice assistant', cats: ['desktop'], private: true, start: '2026-06-26', end: '2026-06-27',
    tagline: 'A voice-first personal AI assistant that runs on my own computer.',
    desc: 'One shared agent core with text, push-to-talk voice and a quiet background check-in all feeding into it. It can use tools, remembers facts across restarts, asks before any action that matters, and has a kill switch, an audit log and a running cost meter.',
    points: ['Talk to it with push-to-talk voice or type', 'Asks for approval before gated actions', 'Local web UI with notices and a kill switch'],
    tags: ['Python', 'Claude API', 'Deepgram', 'ElevenLabs'],
    platform: 'Desktop \u00b7 local web', updated: '2026-06-27',
    shot: 'assets/shots/aster.jpg', accent: '#d98e5a', note: 'Private code \u00b7 snapshot uses a sample conversation'
  },
  {
    id: 'chatbot', name: 'Chatbot', cats: ['web'], private: true, start: '2026-04-06', end: '2026-04-06',
    tagline: 'An AI chat app that works with several model providers.',
    desc: 'My starting point for a web chatbot, set up from Vercel\u2019s open-source Next.js template. It streams replies, saves chat history and files, signs users in, and can switch between models from different providers.',
    points: ['Streaming chat with saved history', 'Switch between AI models', 'Sign-in and file uploads'],
    tags: ['Next.js', 'TypeScript', 'AI SDK', 'Tailwind'],
    platform: 'Web', updated: '2026-04-06',
    shot: 'assets/shots/chatbot.jpg', accent: '#a3a3a3', note: 'Private code \u00b7 based on Vercel\u2019s open-source template'
  },
  {
    id: 'money', name: 'money', en: '\uac00\uacc4\ubd80 \u00b7 Budget tracker', cats: ['web'], private: true, start: '2026-07-27', end: '2026-08-03',
    tagline: 'A personal budget dashboard that pulls in bank and card transactions on its own.',
    desc: 'Transactions sync automatically through Plaid into a Cloudflare database, and the same worker serves the dashboard: monthly income, spending and balance, a daily flow chart, spending by category, and a searchable transaction list. It opens with a password, Face ID or a fingerprint.',
    points: ['Automatic bank and card sync, plus CSV and manual entry', 'Categories sorted by merchant name', 'Dollar and won views'],
    tags: ['React', 'Vite', 'Cloudflare Workers', 'D1', 'Plaid'],
    platform: 'Web \u00b7 Phone', updated: '2026-08-03',
    shot: 'assets/shots/money.jpg', accent: '#4ecdb6', note: 'Private code \u00b7 snapshot uses sample numbers'
  }

];
