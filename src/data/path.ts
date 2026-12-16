/* Career, wins and study. Dates follow the resume. */
export interface Job { start: string; role: string; company: string; dates: string; points: string[] }

export const jobs: Job[] = [
  { start: '2026', role: 'Software Engineer', company: 'DirectFN Sri Lanka', dates: 'Aug 2026 to now', points: ['Full time, on site in Malabe', 'Building and maintaining Java-based systems'] },
  { start: '2025', role: 'Software Engineer Intern', company: 'Zebra Technologies', dates: 'Mar to Sep 2025', points: ['Connected apps to barcode scanners and RFID readers', 'Built demo apps with 3D interfaces', 'Worked with machine learning and computer vision', 'Fixed bugs at device level'] },
  { start: '2025', role: 'Frontend Developer, part-time', company: 'Metacoders', dates: 'Jan 2025 to 2026', points: ['Responsive React apps, with unit tests'] },
  { start: '2023', role: 'Full Stack Developer', company: 'LoonsLab', dates: 'Jul 2023 to Jul 2024', points: ['Led the team that built MedInvent Connect', 'Secure sign-in, faster APIs and database indexing', 'Joined up the Flutter app and the Node.js back end'] },
  { start: '2023', role: 'Web Developer', company: 'GDG Sri Lanka', dates: '2023 to 2024', points: ['Contributed to the Google I/O website'] },
  { start: '2022', role: 'Creative Designer and Web Developer', company: 'The Ceylon Spice Hub', dates: '2022 to 2026', points: ['Branding, product labels and digital design', 'Designed and built the online store'] },
  { start: '2022', role: 'Software Engineer', company: 'Freelance', dates: '2022 to now', points: ['Full-stack sites, automation and research projects'] },
];

/* Short labels for the home page timeline, oldest first. */
export const milestones = [
  { year: '2022', title: 'Freelance', detail: 'Software Engineer' },
  { year: '2023', title: 'GDG', detail: 'Web Developer' },
  { year: '2023', title: 'LoonsLab', detail: 'Full Stack Developer' },
  { year: '2025', title: 'Metacoders', detail: 'Frontend Developer, part-time' },
  { year: '2025', title: 'Zebra Technologies', detail: 'Software Engineer Intern' },
  { year: '2026', title: 'DirectFN', detail: 'Software Engineer' },
];

export const wins = [
  { title: '10th in Sri Lanka', detail: 'Google Hash Code, 2021' },
  { title: 'Finalist', detail: 'National Olympiad in Informatics, 2019' },
  { title: 'SLUG basketball champions', detail: '2025, as manager of the Moratuwa team' },
  { title: 'University Colors for basketball', detail: '2023 and 2025' },
  { title: 'President’s Scout', detail: '2019' },
];

export const education = [
  { title: 'BSc in Information Technology', detail: 'University of Moratuwa, 2022 to 2026', icon: 'school' },
  { title: 'Diploma in Cyber Security and Ethical Hacking', detail: 'CICRA Campus, 2020', icon: 'security' },
  { title: 'A levels: maths A, ICT A, physics B', detail: 'Kingswood College, Kandy, 2020', icon: 'menu_book' },
];
