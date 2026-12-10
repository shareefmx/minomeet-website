/*! Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE. */
import { readdir, readFile } from 'node:fs/promises';
import { extname, join, relative, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const project = resolve(fileURLToPath(new URL('..', import.meta.url)));
const roots = [join(project, 'site'), join(project, 'scripts')];
const files = [];

async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.name === '.vercel') continue;
    const filename = join(directory, entry.name);
    if (entry.isDirectory()) await walk(filename);
    else files.push(filename);
  }
}

for (const directory of roots) await walk(directory);

let failed = 0;
for (const filename of files.filter((file) => extname(file) === '.js' || extname(file) === '.mjs')) {
  const result = spawnSync(process.execPath, ['--check', filename], { encoding: 'utf8' });
  if (result.status !== 0) {
    failed += 1;
    process.stdout.write(result.stderr || result.stdout);
    console.log('FAIL JavaScript syntax: ' + relative(project, filename));
  } else {
    console.log('PASS JavaScript syntax: ' + relative(project, filename));
  }
}

for (const filename of files.filter((file) => extname(file) === '.sh')) {
  const result = spawnSync('bash', ['-n', filename], { encoding: 'utf8' });
  if (result.status !== 0) {
    failed += 1;
    process.stdout.write(result.stderr || result.stdout);
    console.log('FAIL Bash syntax: ' + relative(project, filename));
  } else {
    console.log('PASS Bash syntax: ' + relative(project, filename));
  }
}

const shellcheckAvailable = spawnSync('shellcheck', ['--version'], { encoding: 'utf8' }).status === 0;
if (shellcheckAvailable) {
  for (const filename of files.filter((file) => extname(file) === '.sh')) {
    const result = spawnSync('shellcheck', ['-x', filename], { encoding: 'utf8' });
    if (result.status !== 0) {
      failed += 1;
      process.stdout.write(result.stderr || result.stdout);
      console.log('FAIL ShellCheck: ' + relative(project, filename));
    } else {
      console.log('PASS ShellCheck: ' + relative(project, filename));
    }
  }
} else {
  console.log('SKIP ShellCheck (binary is not installed)');
}

const css = await readFile(join(project, 'site/styles.css'), 'utf8');
if ((css.match(/\{/g) || []).length !== (css.match(/\}/g) || []).length) {
  failed += 1;
  console.log('FAIL CSS block balance');
} else {
  console.log('PASS CSS block balance');
}

console.log(failed ? failed + ' lint checks failed' : 'Lint passed');
process.exitCode = failed ? 1 : 0;
