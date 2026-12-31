import { describe, expect, test } from 'vitest';
import { items, bySlug, ofKind, workItems, sectionOf, hrefOf } from '../items';
import { jobs } from '../path';

const PROJECTS = ['omniware-web','island-safaris','ceylon-spice-hub','basketball-scoreboard','medinvent-connect','rfid-tracker','taskgo','speech-text','velvet-bloom','sentinel-resq'];
const TOOLS = ['whatsapp-bot','auto-typer','qr-generator'];
const BUILDING = ['argus','hush','lifehub','tracker','cashly','workout-tracker','java-practice'];

describe('items', () => {
  test('every existing project slug is kept in the projects section', () => {
    for (const s of PROJECTS) expect(sectionOf(bySlug(s)!)).toBe('projects');
  });
  test('every tool slug is kept in the tools section', () => {
    for (const s of TOOLS) expect(sectionOf(bySlug(s)!)).toBe('tools');
  });
  test('every building slug exists in the building section', () => {
    for (const s of BUILDING) expect(sectionOf(bySlug(s)!)).toBe('building');
  });
  test('WhatsApp sender shows Coming soon and is not a link', () => {
    expect(bySlug('whatsapp-bot')!.action).toEqual({ label: 'Coming soon', icon: 'schedule' });
  });
  test('Cashly links to its public source', () => {
    expect(bySlug('cashly')!.source).toBe('https://github.com/SasankaRW/finance-tracking');
  });
  test('Argus has no source link while its repository is not public', () => {
    expect(bySlug('argus')!.source).toBeUndefined();
    expect(bySlug('argus')!.action).toBeUndefined();
  });
  test('no copy overclaims', () => {
    const text = JSON.stringify(items).toLowerCase();
    expect(text).not.toContain('every day');
    expect(text).not.toContain('quickest way');
  });
  test('counts match the design', () => {
    expect(ofKind('Design').length).toBe(10);
    expect(workItems().length).toBe(10);
    expect(ofKind('Building').length).toBe(7);
    expect(ofKind('Tool').length).toBe(3);
  });
  test('hrefOf builds section URLs', () => {
    expect(hrefOf(bySlug('auto-typer')!)).toBe('/tools/auto-typer');
    expect(hrefOf(bySlug('argus')!)).toBe('/building/argus');
    expect(hrefOf(bySlug('taskgo')!)).toBe('/projects/taskgo');
    expect(hrefOf(bySlug('deeplens')!)).toBe('/research#deeplens');
  });
  test('slugs are unique', () => {
    expect(new Set(items.map(i => i.slug)).size).toBe(items.length);
  });
});

describe('path', () => {
  test('Metacoders dates follow the resume', () => {
    expect(jobs.find(j => j.company === 'Metacoders')!.dates).toBe('Jan 2025 to 2026');
  });
  test('Ceylon Spice Hub role and dates follow the resume', () => {
    const j = jobs.find(j => j.company === 'The Ceylon Spice Hub')!;
    expect(j.role).toBe('Creative Designer and Web Developer');
    expect(j.dates).toBe('2022 to 2026');
  });
});
