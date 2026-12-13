/*! Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE. */
import { readFile, readdir, stat } from 'node:fs/promises';
import { extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const project = resolve(fileURLToPath(new URL('..', import.meta.url)));
const site = join(project, 'site');
const textExtensions = new Set(['.html', '.css', '.js', '.mjs', '.md', '.txt', '.xml']);
const htmlFiles = [];
const files = [];
let passed = 0;
let failed = 0;

function test(condition, message) {
  if (condition) {
    passed += 1;
  } else {
    failed += 1;
    console.log('FAIL ' + message);
  }
}

async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.name === '.vercel') continue;
    const filename = join(directory, entry.name);
    if (entry.isDirectory()) await walk(filename);
    else {
      files.push(filename);
      if (extname(filename) === '.html') htmlFiles.push(filename);
    }
  }
}

async function exists(filename) {
  try { return (await stat(filename)).isFile(); } catch { return false; }
}

function htmlPathFromUrl(pathname) {
  let local = decodeURIComponent(pathname).replace(/^\/+/, '');
  if (!local) local = 'index.html';
  if (local.endsWith('/')) local += 'index.html';
  if (!extname(local)) local += '/index.html';
  return join(site, local);
}

await walk(site);
const htmlByPath = new Map(htmlFiles.map((file) => [relative(site, file), file]));

test(htmlByPath.has('index.html'), 'home page exists');
test(htmlByPath.has('404.html'), '404 page exists');
test(htmlByPath.has('download/index.html'), 'download page exists');
test(htmlByPath.has('changelog/index.html'), 'changelog page exists');
test(htmlByPath.has('privacy/index.html'), 'privacy page exists');
test(htmlByPath.has('security/index.html'), 'security and trust page exists');
test(htmlByPath.has('terms/index.html'), 'terms page exists');

for (const filename of files.filter((file) => textExtensions.has(extname(file)))) {
  const content = await readFile(filename, 'utf8');
  const relativePath = relative(site, filename);
  const expectedCopyright = relativePath === 'install.sh'
    ? 'Copyright (c) 2026 Muhammed Shareef M'
    : 'Copyright (c) 2026 Seif Hashish';
  test(content.includes(expectedCopyright), relativePath + ' retains its source copyright notice');
  test(!/google-analytics|googletagmanager|gtag\(|GTM-[0-9A-Z]+|posthog|hotjar|mixpanel/i.test(content), relative(site, filename) + ' contains a tracker reference');
}

for (const filename of [join(site, '_headers'), join(project, 'vercel.json')]) {
  const content = await readFile(filename, 'utf8');
  test(!/google-analytics|googletagmanager|GTM-[0-9A-Z]+/i.test(content), relative(project, filename) + ' allows an analytics tracker');
}

for (const filename of htmlFiles) {
  const content = await readFile(filename, 'utf8');
  const label = relative(site, filename);
  const title = content.match(/<title>([^<]+)<\/title>/i);
  const description = content.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
  const headings = content.match(/<h1(?:\s[^>]*)?>/gi) || [];
  const base = content.match(/<base\s+href="([^"]+)"/i);
  const currentPath = '/' + label.replace(/index\.html$/, '');
  const baseUrl = new URL(base ? base[1] : './', 'https://site-check.invalid' + currentPath);
  test(/<html lang="en"/i.test(content), label + ' declares its language');
  test(/<meta\s+name="viewport"\s+content="[^"]*width=device-width/i.test(content), label + ' declares a responsive viewport');
  test(Boolean(title && title[1].length >= 10), label + ' has a useful title');
  test(Boolean(description && description[1].length >= 70 && description[1].length <= 170), label + ' has a 70 to 170 character description');
  test(headings.length === 1, label + ' has exactly one h1');
  if (label !== '404.html') test((content.match(/<link\s+rel="canonical"/gi) || []).length === 1, label + ' has one canonical URL');
  test(/<script\s+src="[^"]+"/i.test(content), label + ' loads its local scripts');
  test(!/<script\s+src="https?:\/\//i.test(content), label + ' does not load a remote script');

  for (const match of content.matchAll(/<(?:a|link|script|img)[^>]+(?:href|src)="([^"]+)"[^>]*>/gi)) {
    const tag = match[0];
    const address = match[1];
    if (/\btarget="_blank"/i.test(tag)) test(/\brel="[^"]*noopener/i.test(tag), label + ' external new-tab link uses noopener');
    if (/^<img/i.test(tag)) test(/\balt="/i.test(tag) && /\bwidth="/i.test(tag) && /\bheight="/i.test(tag), label + ' image has alt text and dimensions');
    if (/^(https?:|mailto:|tel:|data:|javascript:)/i.test(address)) continue;
    const url = new URL(address, baseUrl);
    if (url.origin !== 'https://site-check.invalid') continue;
    const destination = htmlPathFromUrl(url.pathname);
    test(await exists(destination), label + ' links to an existing local file: ' + address);
    if (url.hash && await exists(destination)) {
      const target = await readFile(destination, 'utf8');
      const id = decodeURIComponent(url.hash.slice(1));
      test(target.includes('id="' + id + '"'), label + ' links to an existing local section: ' + address);
    }
  }
}

const css = await readFile(join(site, 'styles.css'), 'utf8');
const js = await readFile(join(site, 'main.js'), 'utf8');
test(/prefers-reduced-motion:\s*reduce/.test(css) && /reducedMotion/.test(js), 'reduced motion is respected');
test(/data-theme="dark"/.test(css) && /localStorage\.setItem\('minomeet-theme'/.test(js), 'light and dark themes are supported and remembered');
test(/https:\/\/api\.github\.com\/repos\/shareefmx\/Minomeet/.test(await readFile(join(site, 'site-config.js'), 'utf8')), 'GitHub release API is configured for the Minomeet repository');
test(/minomeet_latest_release_cache_v6/.test(js), 'release cache key is bumped for the 0.1.32 installer list');
test(/minomeet_releases_list_cache_v3/.test(js), 'changelog cache key is bumped for the 0.1.32 release notes');
test(!/backdrop-filter|mix-blend-mode/.test(css), 'stylesheet avoids costly blur and blend effects');
test((css.match(/will-change\s*:/g) || []).length <= 1, 'stylesheet uses at most one will-change declaration');
test(!/\b(purple|violet|indigo)\b/i.test(css), 'brand styles avoid purple colors');

const manifest = JSON.parse(await readFile(join(site, 'site.webmanifest'), 'utf8'));
test(manifest.name === 'Minomeet AI', 'web manifest names the product');
for (const icon of manifest.icons || []) test(await exists(join(site, icon.src)), 'manifest icon exists: ' + icon.src);
test((await readFile(join(site, 'robots.txt'), 'utf8')).includes('Sitemap: https://www.minomeet.in/sitemap.xml'), 'robots file points to the canonical sitemap');
test((await readFile(join(site, 'sitemap.xml'), 'utf8')).includes('https://www.minomeet.in/privacy/'), 'sitemap lists the privacy page on the canonical host');
test((await readFile(join(site, 'sitemap.xml'), 'utf8')).includes('https://www.minomeet.in/security/'), 'sitemap lists the security and trust page on the canonical host');

const installerPath = join(site, 'install.sh');
test(await exists(installerPath), 'official macOS installer script exists at /install.sh');
const installer = await readFile(installerPath, 'utf8');
test(/^#![^\n]*\bbash(?:\s|$)/.test(installer), 'installer has a Bash shebang');
test(/--dry-run/.test(installer) && /--check/.test(installer) && /--help/.test(installer), 'installer exposes safe check, dry-run, and help options');
test(!/\bsudo\b/.test(installer), 'installer does not request administrator privileges');
test(!/xattr\s+-[dr]/i.test(installer), 'installer does not remove macOS quarantine attributes');

const linuxInstallerPath = join(site, 'install-linux.sh');
test(await exists(linuxInstallerPath), 'official Linux installer script exists at /install-linux.sh');
const linuxInstaller = await readFile(linuxInstallerPath, 'utf8');
test(/^#![^\n]*\bbash(?:\s|$)/.test(linuxInstaller), 'Linux installer has a Bash shebang');
test(/--dry-run/.test(linuxInstaller) && /--check/.test(linuxInstaller) && /--help/.test(linuxInstaller), 'Linux installer exposes safe check, dry-run, and help options');
test(/install_appimage/.test(linuxInstaller) && /\.local\/opt\/minomeet/.test(linuxInstaller), 'default Linux install is per-user under ~/.local');
test(/install_deb/.test(linuxInstaller) && /sudo apt-get install/.test(linuxInstaller), 'optional DEB install requires explicit confirmation before apt');

const windowsInstallerPath = join(site, 'install.ps1');
test(await exists(windowsInstallerPath), 'official Windows installer script exists at /install.ps1');
const windowsInstaller = await readFile(windowsInstallerPath, 'utf8');
test(/PowerShell 5\.1/.test(windowsInstaller) && /-DryRun/.test(windowsInstaller) && /-Check/.test(windowsInstaller), 'Windows installer documents supported PowerShell and safe verification options');
test(!/ExecutionPolicy\s+Bypass/i.test(windowsInstaller), 'Windows installer does not bypass the PowerShell execution policy');
test(/Start-Process[\s\S]*-Verb RunAs/.test(windowsInstaller), 'Windows MSI uses the standard UAC installer flow');
const installCta = await readFile(join(site, 'install-cta.js'), 'utf8');
test(/https:\/\/minomeet\.in\/install-linux\.sh/.test(installCta), 'Linux quick-install command points at the official Linux installer');
test(/https:\/\/minomeet\.in\/install\.ps1/.test(installCta), 'Windows quick-install command points at the official PowerShell installer');

const metricsPath = join(site, 'security-metrics.json');
test(await exists(metricsPath), 'build-time security metrics snapshot exists');
const metrics = JSON.parse(await readFile(metricsPath, 'utf8'));
test(metrics.schemaVersion === 1 && metrics.repository === 'shareefmx/Minomeet', 'security metrics snapshot identifies its schema and repository');
test(Number.isFinite(metrics.metrics?.scorecard?.value), 'security metrics include the latest OpenSSF Scorecard value');
test(Number.isFinite(metrics.metrics?.coverage?.overall?.value), 'security metrics include Codecov overall coverage');
test(Array.isArray(metrics.metrics?.workflows) && metrics.metrics.workflows.length >= 5, 'security metrics include recent main-branch workflow results');
test((metrics.metrics?.latestRelease?.assets || []).every((asset) => asset.url.startsWith('https://github.com/shareefmx/Minomeet/releases/download/')), 'release inventory contains only official GitHub release assets');
test(metrics.metrics?.latestRelease?.url?.startsWith('https://github.com/shareefmx/Minomeet/releases'), 'latest release page link points to the official repository');
const evidenceFromAssets = (metrics.metrics?.latestRelease?.assets || []).map((asset) => asset.name);
test(metrics.metrics.latestRelease.evidence.sha256Manifest === evidenceFromAssets.includes('SHA256SUMS.txt'), 'release checksum status matches attached assets');

const userFacingHtml = htmlFiles.map((file) => readFile(file, 'utf8'));
const htmlContent = (await Promise.all(userFacingHtml)).join('\n');
const homepage = await readFile(join(site, 'index.html'), 'utf8');
const downloadPage = await readFile(join(site, 'download/index.html'), 'utf8');
const securityPage = await readFile(join(site, 'security/index.html'), 'utf8');
const publicEvidenceUrls = [
  'https://www.bestpractices.dev/en/projects/17654/gold',
  'https://www.bestpractices.dev/en/projects/17654/passing',
  'https://www.bestpractices.dev/en/projects/17654/silver',
  'https://scorecard.dev/viewer/?uri=github.com/shareefmx/Minomeet',
  'https://api.reuse.software/info/github.com/shareefmx/Minomeet',
  'https://app.codecov.io/gh/shareefmx/Minomeet',
];
for (const url of publicEvidenceUrls) {
  test(homepage.includes('href="' + url + '"'), 'homepage links evidence to ' + url);
  test(securityPage.includes('href="' + url + '"'), 'security page links evidence to ' + url);
}
test(homepage.indexOf('data-quick-install') < homepage.indexOf('data-release-summary'), 'homepage verified installer appears before the latest-release cards');
test(downloadPage.indexOf('data-quick-install') < downloadPage.indexOf('data-release-summary'), 'download page verified installer appears before the latest-release cards');
test(['macos', 'windows', 'linux'].every((platform) => { const start = downloadPage.indexOf('data-platform=\"' + platform + '\"'); return start >= 0 && downloadPage.slice(start, start + 350).includes('data-platform-current'); }), 'download cards identify the visitor platform when it is detected');
test(/<h1 class="page-title">Security &amp; Trust<\/h1>/.test(securityPage), 'security page uses the Security & Trust heading');
test(/Updating from v0\.1\.30 or earlier\?[\s\S]*?v0\.1\.31 changed the updater signing key/i.test(downloadPage), 'download page explains the one-time updater-key migration');
test(/Manual update required for versions v0\.1\.30 and earlier[\s\S]*?v0\.1\.31 changed the updater signing key/i.test(securityPage), 'security page documents the one-time updater-key migration');
test(/SHA-256 checksums/i.test(downloadPage) && /latest release over your existing app/i.test(securityPage), 'manual update guidance includes checksum verification and installing over the existing app');
test(!/xattr\s+-[dr]\s+com\.apple\.quarantine/i.test(htmlContent), 'website does not recommend removing macOS quarantine');
test(/https:\/\/minomeet\.in\/install\.sh/.test(htmlContent), 'homepage and download page advertise the official macOS installer endpoint');
test(/data-latest-release>v0\.1\.32<\/strong>/.test(securityPage), 'security page fallback identifies the current v0.1.32 release');
test(/install-cta\.js/.test(htmlContent), 'platform-aware install command script is loaded by user-facing pages');
test(/Do not disable SmartScreen/i.test(htmlContent), 'Windows download instructions preserve SmartScreen');

const image = await readFile(join(site, 'assets/og-image.png'));
const imageWidth = image.readUInt32BE(16);
const imageHeight = image.readUInt32BE(20);
test(imageWidth === 1200 && imageHeight === 630, 'Open Graph image is 1200 by 630 pixels');
console.log(passed + ' passed, ' + failed + ' failed');
process.exitCode = failed ? 1 : 0;
