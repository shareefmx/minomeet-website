/*! Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE. */
import { readdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const project = resolve(fileURLToPath(new URL('..', import.meta.url)));
const typeScriptFiles = [];

async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const filename = join(directory, entry.name);
    if (entry.isDirectory()) await walk(filename);
    else if (/\.tsx?$/.test(entry.name)) typeScriptFiles.push(filename);
  }
}

await walk(join(project, 'site'));
console.log(typeScriptFiles.length
  ? 'TypeScript source exists; use the configured typechecker.'
  : 'NOT APPLICABLE: the static site contains no TypeScript. JavaScript syntax is checked by npm run lint.');
if (typeScriptFiles.length) process.exitCode = 1;
