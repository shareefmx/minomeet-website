/*! Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE. */
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const source = await readFile(join(root, 'site/install-cta.js'), 'utf8');
const cases = [
  {
    platform: 'MacIntel',
    shell: 'Terminal · macOS 10.13 or later',
    endpoint: '/install.sh',
    command: '(d=$(mktemp -d) && trap \'rm -rf "$d"\' EXIT && curl -fsSL https://minomeet.in/install.sh -o "$d/install.sh" && bash "$d/install.sh")'
  },
  {
    platform: 'Linux x86_64',
    shell: 'Terminal · Linux x86_64',
    endpoint: '/install-linux.sh',
    command: '(d=$(mktemp -d) && trap \'rm -rf "$d"\' EXIT && curl -fsSL https://minomeet.in/install-linux.sh -o "$d/install-linux.sh" && bash "$d/install-linux.sh")'
  },
  {
    platform: 'Win32',
    shell: 'PowerShell · Windows x64',
    endpoint: '/install.ps1',
    command: "& ([scriptblock]::Create((Invoke-WebRequest -UseBasicParsing -Uri 'https://minomeet.in/install.ps1').Content))"
  }
];

function makeElement() {
  return { textContent: '', href: '', hidden: false, addEventListener() {} };
}

for (const scenario of cases) {
  const elements = new Map([
    ['[data-install-platform]', makeElement()], ['[data-install-title]', makeElement()],
    ['[data-install-description]', makeElement()], ['[data-install-command]', makeElement()],
    ['[data-install-code]', makeElement()], ['[data-install-shell]', makeElement()],
    ['[data-copy-status]', makeElement()], ['[data-install-download]', makeElement()],
    ['[data-installer-source]', makeElement()], ['[data-copy-install]', makeElement()]
  ]);
  const primary = makeElement();
  const rootElement = { querySelector: (selector) => elements.get(selector) || null };
  const document = { querySelectorAll: () => [rootElement], querySelector: () => primary };
  runInNewContext(source, { document, navigator: { platform: scenario.platform }, window: {} });
  assert.equal(elements.get('[data-install-shell]').textContent, scenario.shell);
  assert.equal(elements.get('[data-install-code]').textContent, scenario.command);
  assert.equal(elements.get('[data-installer-source]').href, scenario.endpoint);
  assert.equal(elements.get('[data-installer-source]').hidden, false);
  assert.equal(elements.get('[data-install-command]').hidden, false);
}

const unknownElements = new Map([
  ['[data-install-platform]', makeElement()], ['[data-install-title]', makeElement()],
  ['[data-install-description]', makeElement()], ['[data-install-command]', makeElement()],
  ['[data-install-code]', makeElement()], ['[data-install-shell]', makeElement()],
  ['[data-copy-status]', makeElement()], ['[data-install-download]', makeElement()],
  ['[data-installer-source]', makeElement()], ['[data-copy-install]', makeElement()]
]);
const unknownRoot = { querySelector: (selector) => unknownElements.get(selector) || null };
runInNewContext(source, {
  document: { querySelectorAll: () => [unknownRoot], querySelector: makeElement },
  navigator: { platform: 'FreeBSD' }, window: {}
});
assert.equal(unknownElements.get('[data-install-command]').hidden, true);
assert.equal(unknownElements.get('[data-installer-source]').hidden, true);

console.log('4 platform-aware quick-install cases passed');
