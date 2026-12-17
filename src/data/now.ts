/* "How I got here": the steps under the story, oldest first. Colours match the old sideways chapters. */
export type PathIcon = 'star' | 'code' | 'team' | 'barcode' | 'orders' | 'orbit';
export interface PathStep { year: string; title: string; text: string; bg: string; c: string; icon: PathIcon }

export const PATH: PathStep[] = [
  { year: '2019', title: 'Olympiad finalist', text: 'Finalist in the National Olympiad in Informatics, and a President’s Scout the same year.', bg: '#33190f', c: '#ffc27a', icon: 'star' },
  { year: '2022', title: 'First clients', text: 'Started freelancing and my IT degree at Moratuwa: sites, automation and Python tools.', bg: '#231a40', c: '#d3c0ff', icon: 'code' },
  { year: '2023', title: 'Led a team', text: 'At LoonsLab I led the team behind MedInvent Connect, a platform for clinics.', bg: '#381a2c', c: '#ffb4c4', icon: 'team' },
  { year: '2025', title: 'Zebra Technologies', text: 'Connected apps to barcode scanners and RFID readers, down to device level.', bg: '#12301f', c: '#9fe0b0', icon: 'barcode' },
  { year: '2026', title: 'DirectFN', text: 'Order management for a trading platform, in Java.', bg: '#33233a', c: '#f0c4fa', icon: 'orders' },
  { year: 'Now', title: 'Building in the open', text: 'Argus, DeepLens and the apps above.', bg: '#244777', c: '#d5e3ff', icon: 'orbit' },
];

/* Sample orders for the day-job card. Made-up numbers, no real data. */
export const SAMPLE_ORDERS = [
  { side: 'Buy', qty: '500 @ 12.40' },
  { side: 'Sell', qty: '1,200 @ 8.15' },
  { side: 'Buy', qty: '250 @ 41.00' },
] as const;
