import { expect, test } from 'vitest';
import { FOLDERS, fromShell, toShell } from '../shell';

test('every button types a command that leads back to the same action', () => {
  for (const c of [
    ...FOLDERS,
    'about',
    'path',
    'contact',
    'guestbook',
    'demos',
    'home',
    'snake',
    'sleep',
    'room',
    'surprise',
    'clear',
    'help',
    'theme amber',
    'find Node.js',
    'find machine learning',
    'open hush',
    'open velvet-bloom',
    'qr thesasgrid.com',
    'who are you',
  ])
    expect(fromShell(toShell(c))).toBe(c);
  expect(toShell('open event-flyer', () => true)).toBe('start event-flyer.png');
});
test('understands the ways people type Windows commands', () => {
  expect(fromShell('START  hush.exe')).toBe('open hush');
  expect(fromShell('hush.exe')).toBe('open hush');
  expect(fromShell('type C:\\about.txt')).toBe('about');
  expect(fromShell('dir C:\\projects')).toBe('dir projects');
  expect(fromShell('dir /w')).toBe('dir');
  expect(fromShell('ls -la')).toBe('dir');
  expect(fromShell('cd..')).toBe('cd \\');
  expect(fromShell('cd \\projects')).toBe('cd projects');
  expect(fromShell('color 0a')).toBe('theme matrix');
  expect(fromShell('taskkill /im hush.exe /f')).toBe('kill hush');
  expect(fromShell('findstr java')).toBe('find java');
  expect(fromShell('what do you do with java')).toBe('what do you do with java');
});
