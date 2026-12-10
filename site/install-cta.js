/*! Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE. */
(() => {
  const platform = (() => {
    const value = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || navigator.userAgent || '';
    if (/mac/i.test(value)) return 'macos';
    if (/win/i.test(value)) return 'windows';
    if (/linux|x11/i.test(value)) return 'linux';
    return 'unknown';
  })();
  const command = '(d=$(mktemp -d) && trap \'rm -rf "$d"\' EXIT && curl -fsSL https://minomeet.in/install.sh -o "$d/install.sh" && bash "$d/install.sh")';

  for (const root of document.querySelectorAll('[data-quick-install]')) {
    const platformLabel = root.querySelector('[data-install-platform]');
    const description = root.querySelector('[data-install-description]');
    const commandPanel = root.querySelector('[data-install-command]');
    const commandCode = root.querySelector('[data-install-code]');
    const copyStatus = root.querySelector('[data-copy-status]');
    const primary = document.querySelector('[data-install-primary]');
    const download = root.querySelector('[data-install-download]');
    if (platform === 'macos') {
      if (platformLabel) platformLabel.textContent = 'macOS · verified installer';
      if (description) description.textContent = 'The official installer detects Apple Silicon, Intel, or Rosetta; fetches the latest stable release; and checks its SHA-256 checksum before installation.';
      if (commandCode) commandCode.textContent = command;
      if (primary) { primary.textContent = 'Install for macOS'; primary.href = '#quick-install'; }
      if (download) download.textContent = 'Manual macOS downloads';
    } else {
      if (commandPanel) commandPanel.hidden = true;
      if (platformLabel) platformLabel.textContent = platform === 'windows' ? 'Windows downloads' : platform === 'linux' ? 'Linux downloads' : 'Choose your platform';
      if (description) description.textContent = platform === 'windows'
        ? 'Use the official Windows installer from the latest stable GitHub release. Review the SmartScreen note and verify the release checksum before opening it.'
        : platform === 'linux'
          ? 'Choose the DEB package or AppImage from the latest stable GitHub release. Verify the published SHA-256 checksum before opening it.'
          : 'Choose the official installer for your platform from the latest stable GitHub release, and verify its SHA-256 checksum before opening it.';
      if (primary) { primary.textContent = 'Choose a download'; primary.href = 'download/'; }
      if (download) download.textContent = platform === 'windows' ? 'Windows downloads' : platform === 'linux' ? 'Linux downloads' : 'All platform downloads';
    }
    const button = root.querySelector('[data-copy-install]');
    if (button && commandCode) {
      button.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(commandCode.textContent);
          if (copyStatus) copyStatus.textContent = 'Command copied. Review it before running in Terminal.';
        } catch {
          const selection = window.getSelection();
          const range = document.createRange();
          range.selectNodeContents(commandCode);
          selection.removeAllRanges();
          selection.addRange(range);
          if (copyStatus) copyStatus.textContent = 'Select and copy the highlighted command, then paste it into Terminal.';
        }
      });
    }
  }
})();
