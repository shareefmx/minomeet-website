/*! Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE. */
(() => {
  const platform = (() => {
    const value = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || navigator.userAgent || '';
    if (/mac/i.test(value)) return 'macos';
    if (/win/i.test(value)) return 'windows';
    if (/linux|x11/i.test(value)) return 'linux';
    return null;
  })();
  const installers = {
    macos: {
      command: '(d=$(mktemp -d) && trap \'rm -rf "$d"\' EXIT && curl -fsSL https://minomeet.in/install.sh -o "$d/install.sh" && bash "$d/install.sh")',
      shell: 'Terminal · Intel macOS 10.13+ · Apple Silicon macOS 11+',
      label: 'macOS · verified installer',
      title: 'Install Minomeet on your Mac.',
      description: 'The official installer selects the correct Intel or Apple Silicon build, checks the macOS minimum and Rosetta support, and verifies the latest stable release before installation.',
      endpoint: '/install.sh',
      source: 'Inspect the macOS installer source',
      status: 'Downloads the installer script over HTTPS, then checks the official stable release and checksum.'
    },
    linux: {
      command: '(d=$(mktemp -d) && trap \'rm -rf "$d"\' EXIT && curl -fsSL https://minomeet.in/install-linux.sh -o "$d/install-linux.sh" && bash "$d/install-linux.sh")',
      shell: 'Terminal · Linux x86_64',
      label: 'Linux · x86_64 AppImage',
      title: 'Install Minomeet on Linux.',
      description: 'The installer verifies the latest stable x86_64 AppImage and installs it per-user under ~/.local without sudo. Debian and Ubuntu users can select the optional DEB format.',
      endpoint: '/install-linux.sh',
      source: 'Inspect the Linux installer source',
      status: 'Downloads the installer script over HTTPS, then checks the official stable release and checksum.'
    },
    windows: {
      command: "& ([scriptblock]::Create((Invoke-WebRequest -UseBasicParsing -Uri 'https://minomeet.in/install.ps1').Content))",
      shell: 'PowerShell · Windows x64',
      label: 'Windows · verified MSI',
      title: 'Install Minomeet on Windows.',
      description: 'The PowerShell installer checks the latest stable x64 MSI against its SHA-256 manifest, then uses the standard Windows Installer and UAC flow. SmartScreen remains enabled.',
      endpoint: '/install.ps1',
      source: 'Inspect the Windows installer source',
      status: 'Fetches the PowerShell installer over HTTPS, then checks the official stable release and checksum.'
    }
  };

  for (const root of document.querySelectorAll('[data-quick-install]')) {
    const platformLabel = root.querySelector('[data-install-platform]');
    const title = root.querySelector('[data-install-title]');
    const description = root.querySelector('[data-install-description]');
    const commandPanel = root.querySelector('[data-install-command]');
    const commandCode = root.querySelector('[data-install-code]');
    const shellLabel = root.querySelector('[data-install-shell]');
    const copyStatus = root.querySelector('[data-copy-status]');
    const download = root.querySelector('[data-install-download]');
    const source = root.querySelector('[data-installer-source]');
    const tabs = [...root.querySelectorAll('[data-install-choice]')];
    let activePlatform = null;

    const render = (nextPlatform) => {
      const config = installers[nextPlatform] ? installers[nextPlatform] : null;
      activePlatform = config ? nextPlatform : null;
      tabs.forEach((tab, index) => {
        const selected = tab.dataset.installChoice === activePlatform;
        tab.setAttribute('aria-selected', String(selected));
        tab.setAttribute('tabindex', selected || (!activePlatform && index === 0) ? '0' : '-1');
      });
      if (commandPanel) commandPanel.hidden = !config;
      if (!config) {
        if (platformLabel) platformLabel.textContent = 'Choose your platform';
        if (title) title.textContent = 'Choose an installer for your platform.';
        if (description) description.textContent = 'Choose macOS, Windows, or Linux above to view its official install command, requirements, and installer source.';
        if (download) download.textContent = 'All platform downloads';
        if (source) source.hidden = true;
        return;
      }
      const selectedTab = tabs.find((tab) => tab.dataset.installChoice === activePlatform);
      if (platformLabel) platformLabel.textContent = config.label;
      if (title) title.textContent = config.title;
      if (description) description.textContent = config.description;
      if (commandCode) commandCode.textContent = config.command;
      if (shellLabel) shellLabel.textContent = config.shell;
      if (copyStatus) copyStatus.textContent = config.status;
      if (commandPanel && selectedTab) commandPanel.setAttribute('aria-labelledby', selectedTab.id);
      if (download) download.textContent = `${config.label.split(' · ')[0]} downloads`;
      if (source) {
        source.href = config.endpoint;
        source.textContent = config.source;
        source.hidden = false;
      }
    };

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => render(tab.dataset.installChoice));
      tab.addEventListener('keydown', (event) => {
        const current = tabs.indexOf(tab);
        let next = current;
        if (event.key === 'ArrowRight') next = (current + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') next = (current - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        else return;
        event.preventDefault();
        tabs[next].focus();
        render(tabs[next].dataset.installChoice);
      });
    });

    const copyButton = root.querySelector('[data-copy-install]');
    if (copyButton && commandCode) {
      copyButton.addEventListener('click', async () => {
        if (!activePlatform) return;
        try {
          await navigator.clipboard.writeText(commandCode.textContent);
          if (copyStatus) copyStatus.textContent = 'Command copied. Review it before running in your shell.';
        } catch {
          const selection = window.getSelection();
          const range = document.createRange();
          range.selectNodeContents(commandCode);
          selection.removeAllRanges();
          selection.addRange(range);
          if (copyStatus) copyStatus.textContent = 'Select and copy the highlighted command, then paste it into your shell.';
        }
      });
    }

    render(platform);
  }
})();
