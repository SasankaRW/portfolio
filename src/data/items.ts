/* Everything the site publishes, in one typed list. Copy follows the live site and the resume. */
import { projects, tools } from './projects';

export type Kind = 'Tool' | 'Building' | 'Research' | 'Website' | 'App' | 'Hardware' | 'Design';
export type Section = 'tools' | 'building' | 'research' | 'projects' | 'designs';
export type Playable = 'rover' | 'score' | 'pc' | 'rfid';

export interface Item {
  slug: string;
  name: string;
  kind: Kind;
  status: string;
  platform: string;
  summary: string;
  features: string[];
  tech: string[];
  image?: string;
  gallery?: string[];
  imagePos?: string;
  icon?: string;
  version?: string;
  action?: { label: string; href?: string; icon: string };
  source?: string;
  faqs?: { q: string; a: string }[];
  log?: string[];
  year?: string;
  playable?: Playable;
  category?: 'Flyers' | 'Labels' | 'UI';
}

export const GH = 'https://github.com/SasankaRW';
export const SITE = 'https://thesasgrid.com';

/* Screenshots, galleries and questions come from the existing project data, so there is one source for them. */
const legacy = [...projects, ...tools];
const media = (slug: string) => {
  const p = legacy.find(x => x.slug === slug);
  if (!p) return {};
  return {
    image: p.image,
    gallery: p.gallery,
    faqs: p.faqs?.map(f => ({ q: f.question, a: f.answer })),
  };
};

const base: Item[] = [
  { slug: 'qr-generator', name: 'QR generator', kind: 'Tool', status: 'Try it here', platform: 'Any browser', icon: 'qr_code_2',
    summary: 'Makes QR codes in your browser. Nothing you type is sent anywhere.',
    features: ['Updates as you type', 'Add your own logo and colours', 'Download a sharp PNG', 'Runs only on your device'], tech: ['React', 'Canvas'],
    action: { label: 'Open the tool', href: '/tools/qr-generator', icon: 'qr_code_2' } },
  { slug: 'auto-typer', name: 'Auto typer', kind: 'Tool', status: 'Download', platform: 'Windows', version: 'v0.1.0',
    summary: 'Cleans up copied text, then types it for you in places that block pasting.',
    features: ['Strips messy formatting', 'Adjustable typing speed', 'Floating window that stays on top', 'A big stop button'], tech: ['Python', 'PyAutoGUI', 'Tkinter'],
    action: { label: 'Download', href: `${GH}/typer/releases`, icon: 'download' }, source: `${GH}/typer` },
  { slug: 'whatsapp-bot', name: 'WhatsApp sender', kind: 'Tool', status: 'Coming soon', platform: 'Windows', version: 'v0.1.0',
    summary: 'Schedules WhatsApp messages and sends them for you, through a normal browser window.',
    features: ['Simple window, no setup screens', 'Queue messages for a date and time', 'Closes the browser between sends', 'Remembers your login'], tech: ['Python', 'Selenium', 'Tkinter'],
    action: { label: 'Coming soon', icon: 'schedule' } },
  { slug: 'argus', name: 'Argus and Helios', kind: 'Building', status: 'In progress', platform: 'Windows, Linux, Android', icon: 'hub', version: 'v0.10.1',
    summary: 'A home AI helper that runs jobs on models on my own machines, and asks Claude only when a job needs it. Helios is its live dashboard.',
    features: ['Every feature is a plugin', 'Job queue with retries, checkpoints and approvals', 'A live map of what is running', 'An Android companion app'],
    tech: ['Python', 'Ollama', 'React', 'TypeScript', 'Kotlin'], source: `${GH}/argus`,
    action: { label: 'Source code', href: `${GH}/argus`, icon: 'code' },
    log: ['Security findings now come with a plain explanation and a suggested fix', 'Ari waits when you pause mid-sentence', 'A heat guard shuts the PC down if it overheats while idle'] },
  { slug: 'hush', name: 'Hush', kind: 'Building', status: 'In progress', platform: 'Android', icon: 'notifications_paused',
    summary: 'Sorts phone notifications into promotions, news and social, and bundles the noisy ones. It runs fully on the phone.',
    features: ['Sorts with a small on-device text model', 'No internet permission, so nothing leaves the phone', 'Never touches calls, messages or alarms'], tech: ['Kotlin', 'MediaPipe'] },
  { slug: 'lifehub', name: 'Life Hub', kind: 'Building', status: 'In daily use', platform: 'Web, Android', icon: 'dashboard',
    summary: 'My lists, money, work and notes in one app. It keeps working when the server is off.',
    features: ['Changes wait on the phone and sync later', 'Pulls in Cashly and Tracker', 'Web and Android from one code base'], tech: ['React', 'FastAPI', 'PostgreSQL', 'Docker'] },
  { slug: 'tracker', name: 'Tracker', kind: 'Building', status: 'In daily use', platform: 'Web', icon: 'task_alt',
    summary: 'A small self-hosted issue tracker for freelance work, with time tracking.',
    features: ['Keyboard first: Ctrl K to search and jump', 'Timer per project', 'Installs on a phone like an app'], tech: ['React', 'FastAPI', 'PostgreSQL', 'Docker'] },
  { slug: 'cashly', name: 'Cashly', kind: 'Building', status: 'In daily use', platform: 'Android, iPhone, web', icon: 'account_balance_wallet',
    summary: 'A money tracker that logs spending from bank text messages.',
    features: ['Saves on the phone first, then syncs', 'iPhone capture through Shortcuts', 'Web version on Vercel'], tech: ['TypeScript', 'Firebase', 'Vercel'],
    source: `${GH}/finance-tracking`, action: { label: 'Source code', href: `${GH}/finance-tracking`, icon: 'code' } },
  { slug: 'workout-tracker', name: 'Workout Tracker', kind: 'Building', status: 'In daily use', platform: 'Android', icon: 'fitness_center',
    summary: 'A gym app that works offline: guided workouts with timers, several plans and music controls.',
    features: ['Guided sessions with rest timers', 'Import and export plans', 'Optional sync with Supabase'], tech: ['JavaScript', 'Capacitor', 'Supabase'] },
  { slug: 'java-practice', name: 'Java practice', kind: 'Building', status: 'Learning', platform: 'Java 11+', icon: 'coffee',
    summary: 'Small apps in plain Java, with no libraries, to learn how things work underneath.',
    features: ['Download manager: chunked downloads, pause, resume and retry', 'A stock market demo with its own order system'], tech: ['Java', 'Threads', 'HTTP'] },
  { slug: 'adversarial-attacks', name: 'Adversarial attacks on machine learning', kind: 'Research', status: 'Read', platform: 'PDF', icon: 'description', year: '2024',
    summary: 'A literature review of how machine learning models get attacked, and how well the defences work.',
    features: ['Common attack methods', 'How well each defence works', 'Gaps in current protection'], tech: ['Literature review', 'AI security'],
    action: { label: 'Read the paper', href: '/research/Analysis_of_Adversarial_Attacks.pdf', icon: 'description' } },
  { slug: 'deeplens', name: 'DeepLens', kind: 'Research', status: 'In progress', platform: 'Research', icon: 'center_focus_strong',
    summary: 'Deepfake detection that checks a video’s face and voice together. My research at the University of Moratuwa.',
    features: ['Looks at face and voice together', 'Modular, so parts can be swapped', 'Sole author'], tech: ['Deep learning', 'Video', 'Audio'] },
  { slug: 'omniware-web', name: 'OmniwareWeb', kind: 'Website', status: 'Live', platform: 'Web', icon: 'memory', playable: 'pc',
    summary: 'A store for custom PCs and parts in Sri Lanka, with a PC builder and an admin side.',
    features: ['Shop, cart and checkout', 'Custom PC build requests', 'Admin for products, orders and analytics'], tech: ['Next.js', 'Express', 'MongoDB'],
    action: { label: 'Visit site', href: 'https://omniware.lk', icon: 'open_in_new' } },
  { slug: 'island-safaris', name: 'Island Safaris', kind: 'Website', status: 'Live', platform: 'Web',
    summary: 'Safari and experience bookings in Sri Lanka, with PayPal and promo codes.',
    features: ['Packages with dynamic pricing', 'PayPal and advance payments', 'Reviews with moderation'], tech: ['Next.js', 'Supabase', 'PayPal'],
    action: { label: 'Visit site', href: 'https://www.islandsafarisl.com/', icon: 'open_in_new' } },
  { slug: 'ceylon-spice-hub', name: 'Ceylon Spice Hub', kind: 'Website', status: 'Live', platform: 'Web',
    summary: 'An online store for Sri Lankan spices. I also designed its brand and labels.',
    features: ['Stripe checkout', 'Recipes and content manager', 'Admin dashboard'], tech: ['React', 'Node.js', 'Stripe'],
    action: { label: 'Visit site', href: 'https://ceylonspicehub.lk/', icon: 'open_in_new' } },
  { slug: 'basketball-scoreboard', name: 'Basketball ScoreBoard', kind: 'App', status: 'Live', platform: 'Any browser', playable: 'score',
    summary: 'A live scoreboard for tournaments, with a remote control and an overlay for streams.',
    features: ['Scores sync instantly', 'Timer to a tenth of a second', 'Overlay for OBS', 'Installs like an app'], tech: ['Firebase', 'JavaScript'],
    action: { label: 'Open it', href: 'https://basketball-score-board-tau.vercel.app/', icon: 'open_in_new' } },
  { slug: 'velvet-bloom', name: 'Velvet Bloom', kind: 'Website', status: 'Source code', platform: 'Web',
    summary: 'A clothing store with a Spring Boot back end, a shop and an admin dashboard.',
    features: ['Spring Boot API', 'Admin for products and orders', 'Runs in Docker'], tech: ['Spring Boot', 'React', 'MongoDB', 'Docker'],
    action: { label: 'Source code', href: `${GH}/velvet-bloom`, icon: 'code' }, source: `${GH}/velvet-bloom` },
  { slug: 'medinvent-connect', name: 'MedInvent Connect', kind: 'App', status: 'Case study', platform: 'Mobile, web',
    summary: 'A healthcare platform for clinics, appointments and prescriptions. I led the team at LoonsLab.',
    features: ['Clinics and appointments', 'Secure sign-in', 'Flutter app with a Node.js back end'], tech: ['Flutter', 'React', 'Node.js'] },
  { slug: 'sentinel-resq', name: 'SentinelResQ', kind: 'Hardware', status: 'Case study', platform: 'Rover', imagePos: '50%', playable: 'rover',
    summary: 'A search and rescue rover with live video and sensor navigation.',
    features: ['Drives itself', 'Streams video', 'Reads its sensors to steer'], tech: ['Arduino', 'C++'] },
  { slug: 'rfid-tracker', name: 'RFID Live Tracking', kind: 'Hardware', status: 'Case study', platform: 'Web, 3D', icon: 'sensors', playable: 'rfid',
    summary: 'Shows where every tagged item is in 3D, and where it has been.',
    features: ['Live tag movement', 'Location history', '3D view'], tech: ['Three.js', 'WebGL', 'RFID'] },
  { slug: 'taskgo', name: 'TaskGo', kind: 'App', status: 'Case study', platform: 'Web',
    summary: 'Connects people with local hardware and home service workers.',
    features: ['Service marketplace', 'Matches users and workers'], tech: ['React', 'Node.js', 'MongoDB'] },
  { slug: 'speech-text', name: 'Speech ↔ Text', kind: 'App', status: 'Case study', platform: 'Windows', icon: 'graphic_eq',
    summary: 'A desktop app that turns speech into text and text into speech.',
    features: ['Live speech to text', 'Text to speech'], tech: ['Python'] },
];

const designs: Item[] = ([
  ['event-flyer', 'Event flyer', 'Flyers', '/images/flyers/24feb6.png'],
  ['dunky-event', 'Dunky event', 'Flyers', '/images/flyers/dunky rn.png'],
  ['retro-vs-modern', 'Retro vs modern', 'Flyers', '/images/flyers/old vs presnt-Recovered.png'],
  ['curry-powder-label', 'Curry powder label', 'Labels', '/images/labels/CURRY POWDER50g.png'],
  ['mustard-powder-label', 'Mustard powder label', 'Labels', '/images/labels/MUSTARD POWDERbottle.png'],
  ['product-catalogue-page', 'Product catalogue page', 'Labels', '/images/labels/PAGE .2.jpeg'],
  ['fruitopia-label', 'Fruitopia label', 'Labels', '/images/labels/fruitopia.jpeg'],
  ['sauce-collection', 'Sauce collection', 'Labels', '/images/labels/sauces.jpg'],
  ['fit-fitness-app', 'Fit Fitness app', 'UI', '/images/ui/fit-fitness-app.png'],
  ['cylon-trail', 'Cylon Trail', 'UI', '/images/ui/cylontrail.png'],
] as const).map(([slug, name, category, image]) => ({
  slug, name, kind: 'Design' as const, status: category, platform: category, category, image,
  summary: category === 'UI' ? 'App screens, designed in Figma.' : category === 'Labels' ? 'Product label and packaging design.' : 'Event flyer design.',
  features: [], tech: category === 'UI' ? ['Figma'] : ['Photoshop', 'Illustrator'],
}));

export const items: Item[] = [...base.map(i => ({ ...media(i.slug), ...i })), ...designs];

export const bySlug = (slug: string) => items.find(i => i.slug === slug);
export const ofKind = (kind: Kind) => items.filter(i => i.kind === kind);
export const workItems = () => items.filter(i => i.kind === 'Website' || i.kind === 'App' || i.kind === 'Hardware');

export function sectionOf(item: Item): Section {
  switch (item.kind) {
    case 'Tool': return 'tools';
    case 'Building': return 'building';
    case 'Research': return 'research';
    case 'Design': return 'designs';
    default: return 'projects';
  }
}

export function hrefOf(item: Item): string {
  const s = sectionOf(item);
  return s === 'research' || s === 'designs' ? `/${s}#${item.slug}` : `/${s}/${item.slug}`;
}
