/*! Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE. */
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const source = await readFile(join(root, 'site/install-cta.js'), 'utf8');
const installers = {
  macos: {
    shell: 'Terminal · Intel macOS 10.13+ · Apple Silicon macOS 11+', endpoint: '/install.sh',
    command: '(d=$(mktemp -d) && trap \'rm -rf "$d"\' EXIT && curl -fsSL https://minomeet.in/install.sh -o "$d/install.sh" && bash "$d/install.sh")'
  },
  linux: {
    shell: 'Terminal · Linux x86_64', endpoint: '/install-linux.sh',
    command: '(d=$(mktemp -d) && trap \'rm -rf "$d"\' EXIT && curl -fsSL https://minomeet.in/install-linux.sh -o "$d/install-linux.sh" && bash "$d/install-linux.sh")'
  },
  windows: {
    shell: 'PowerShell · Windows x64', endpoint: '/install.ps1',
    command: "& ([scriptblock]::Create((Invoke-WebRequest -UseBasicParsing -Uri 'https://minomeet.in/install.ps1').Content))"
  }
};

function element({ id = '', choice = '' } = {}) {
  const attributes = new Map();
  const listeners = new Map();
  return {
    id, dataset: choice ? { installChoice: choice } : {}, textContent: '', href: '', hidden: false, focused: false,
    attributes, listeners,
    setAttribute(name, value) { attributes.set(name, value); },
    getAttribute(name) { return attributes.get(name); },
    addEventListener(name, callback) { listeners.set(name, callback); },
    focus() { this.focused = true; },
    async dispatch(name, event = {}) { const callback = listeners.get(name); if (callback) return callback(event); }
  };
}

function setup(platform) {
  const tabs = ['macos', 'windows', 'linux'].map((choice) => element({ id: `install-${choice}-tab`, choice }));
  const selectors = ['[data-install-platform]', '[data-install-title]', '[data-install-description]', '[data-install-command]', '[data-install-code]', '[data-install-shell]', '[data-copy-status]', '[data-install-download]', '[data-installer-source]', '[data-copy-install]'];
  const fields = new Map(selectors.map((selector) => [selector, element()]));
  const rootElement = {
    querySelector(selector) { return fields.get(selector) || null; },
    querySelectorAll(selector) { return selector === '[data-install-choice]' ? tabs : []; }
  };
  const writes = [];
  const navigator = { platform, clipboard: { async writeText(value) { writes.push(value); } } };
  const context = {
    document: { querySelectorAll: () => [rootElement], createRange: () => ({ selectNodeContents() {}, toString() { return ''; } }) },
    navigator, window: { getSelection: () => ({ removeAllRanges() {}, addRange() {} }) }
  };
  runInNewContext(source, context);
  return { fields, tabs, writes };
}

for (const [platform, config] of Object.entries(installers)) {
  const detected = platform === 'macos' ? 'MacIntel' : platform === 'windows' ? 'Win32' : 'Linux x86_64';
  const ui = setup(detected);
  assert.equal(ui.fields.get('[data-install-shell]').textContent, config.shell);
  assert.equal(ui.fields.get('[data-install-code]').textContent, config.command);
  assert.equal(ui.fields.get('[data-installer-source]').href, config.endpoint);
  assert.equal(ui.fields.get('[data-install-command]').hidden, false);
  assert.equal(ui.tabs.find((tab) => tab.dataset.installChoice === platform).getAttribute('aria-selected'), 'true');

  const other = platform === 'windows' ? 'linux' : 'windows';
  await ui.tabs.find((tab) => tab.dataset.installChoice === other).dispatch('click');
  assert.equal(ui.fields.get('[data-install-shell]').textContent, installers[other].shell);
  assert.equal(ui.fields.get('[data-installer-source]').href, installers[other].endpoint);
  assert.equal(ui.fields.get('[data-install-command]').getAttribute('aria-labelledby'), `install-${other}-tab`);
  await ui.fields.get('[data-copy-install]').dispatch('click');
  assert.deepEqual(ui.writes, [installers[other].command]);
}

const unknown = setup('FreeBSD');
assert.equal(unknown.fields.get('[data-install-command]').hidden, true);
assert.equal(unknown.fields.get('[data-install-platform]').textContent, 'Choose your platform');
assert.equal(unknown.fields.get('[data-installer-source]').hidden, true);
assert.equal(unknown.tabs[0].getAttribute('tabindex'), '0');
let prevented = false;
await unknown.tabs[0].dispatch('keydown', { key: 'ArrowRight', preventDefault() { prevented = true; } });
assert.equal(prevented, true);
assert.equal(unknown.tabs[1].focused, true);
assert.equal(unknown.fields.get('[data-install-shell]').textContent, installers.windows.shell);

console.log('3 platform selectors, unknown platform state, keyboard navigation, and clipboard behavior passed');
