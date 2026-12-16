import localFont from 'next/font/local';

/* Bundled locally: no font or icon CDNs. Licences in src/fonts/README.md. */
export const flex = localFont({ src: '../fonts/flex.woff2', variable: '--f-flex', weight: '100 1000', display: 'swap', declarations: [{ prop: 'font-stretch', value: '25% 151%' }] });
export const mono = localFont({ src: '../fonts/mono.woff2', variable: '--f-mono', weight: '400 500', display: 'swap' });
export const vt323 = localFont({ src: '../fonts/vt323.woff2', variable: '--f-vt', weight: '400', display: 'swap' });
export const symbols = localFont({ src: '../fonts/symbols.woff2', variable: '--f-sym', weight: '500', display: 'block' });
