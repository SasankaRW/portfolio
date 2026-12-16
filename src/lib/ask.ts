/* "Ask me anything": plain keyword rules, no AI and no server. Wording stays within the site and resume. */
import { LINKEDIN, RESUME } from '@/data/links';

export interface Answer { text: string; actions: { label: string; href: string; external?: boolean }[] }

const FALLBACK: Answer = { text: 'I’m not sure about that one. Try asking about Java, hardware, my tools, or how to reach me.', actions: [] };

const RULES: [string[], Answer][] = [
  [[' java ', 'spring'], { text: 'Yes. I work on Java-based systems at DirectFN, and I built the Velvet Bloom store on Spring Boot. I’m also building Java practice apps with no libraries.', actions: [{ label: 'Velvet Bloom', href: '/projects/velvet-bloom' }, { label: 'Java practice', href: '/building/java-practice' }] }],
  [['python'], { text: 'Yes. Argus, Auto typer, WhatsApp sender and my research all use Python.', actions: [{ label: 'Argus', href: '/building/argus' }, { label: 'Auto typer', href: '/tools/auto-typer' }] }],
  [['react', 'next', 'frontend', 'website', 'web '], { text: 'Lots. Island Safaris, OmniwareWeb and Ceylon Spice Hub are live sites, and I wrote React at Metacoders.', actions: [{ label: 'See projects', href: '/projects' }, { label: 'Island Safaris', href: '/projects/island-safaris' }] }],
  [['hardware', 'rover', 'rfid', 'arduino', 'robot', 'scanner', 'zebra'], { text: 'At Zebra I connected apps to barcode scanners and RFID readers. I also built the SentinelResQ rover and an RFID tracker in 3D. You can drive the rover here.', actions: [{ label: 'Drive the rover', href: '/projects/sentinel-resq' }, { label: 'RFID tracking', href: '/projects/rfid-tracker' }] }],
  [['hire', 'contact', 'reach', 'email', 'talk', 'available', 'freelance', 'work with'], { text: 'Message me on LinkedIn. My resume has everything else.', actions: [{ label: 'LinkedIn', href: LINKEDIN, external: true }, { label: 'Resume', href: RESUME, external: true }] }],
  [['where', 'from', 'live', 'based', 'country'], { text: 'Sri Lanka. I went to school in Kandy, studied in Moratuwa and work in Malabe.', actions: [] }],
  [['tool', 'download', 'free'], { text: 'Three free tools so far: a QR generator you can use right here, Auto typer, and WhatsApp sender, which is coming soon.', actions: [{ label: 'See tools', href: '/tools' }] }],
  [['building', 'working on', 'current', 'side project', ' now', 'lately'], { text: 'Argus, my open source AI helper, plus Hush, Life Hub, Tracker, Cashly and a workout app.', actions: [{ label: 'Building now', href: '/building' }, { label: 'Argus', href: '/building/argus' }] }],
  [['research', 'paper', 'deepfake', 'security', ' ai '], { text: 'I’m researching deepfake detection (DeepLens), and I wrote a review of attacks on machine learning models.', actions: [{ label: 'Research', href: '/research' }] }],
  [['design', 'flyer', 'label', 'figma', 'photoshop'], { text: 'I design flyers, product labels and app screens, mostly for basketball events and Ceylon Spice Hub.', actions: [{ label: 'Designs', href: '/designs' }] }],
  [['study', 'degree', 'university', 'education', 'school'], { text: 'BSc in Information Technology at the University of Moratuwa, 2022 to 2026. Before that, Kingswood College in Kandy.', actions: [{ label: 'About me', href: '/about' }] }],
  [['basketball', 'sport', 'hoop', 'court'], { text: 'I managed the Moratuwa university team from 2022 to 2025, and we won SLUG in 2025. Try the hoop on this page.', actions: [{ label: 'Shoot a hoop', href: '/#hoop' }] }],
  [['experience', 'worked', 'career', 'compan', 'job', 'intern'], { text: 'DirectFN now, Zebra Technologies as an intern in 2025, Metacoders part-time, LoonsLab as a team lead in 2023, and freelance since 2022.', actions: [{ label: 'My story', href: '/#story' }, { label: 'About me', href: '/about' }] }],
  [['who', 'about', 'yourself', 'hello', ' hi ', 'hey'], { text: 'I’m Sasanka, a software engineer in Sri Lanka. I build web apps, desktop tools and things that talk to hardware.', actions: [{ label: 'About me', href: '/about' }] }],
];

export function answer(q: string): Answer {
  const k = ' ' + q.toLowerCase().replace(/[?!.,]/g, ' ') + ' ';
  if (!q.trim()) return FALLBACK;
  for (const [words, a] of RULES) if (words.some(w => k.includes(w))) return a;
  return FALLBACK;
}
