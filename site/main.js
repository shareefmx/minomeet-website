/*! Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE. */
(function () {
  'use strict';
  var doc = document;
  var root = doc.documentElement;
  var config = window.siteConfig || {};
  var cacheAge = 6 * 60 * 60 * 1000;
  var allowedHosts = ['github.com', 'objects.githubusercontent.com'];

  function updateThemeButton() {
    var button = doc.querySelector('.theme-btn');
    if (!button) return;
    var dark = root.getAttribute('data-theme') === 'dark';
    button.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    button.setAttribute('title', dark ? 'Switch to light mode' : 'Switch to dark mode');
    var meta = doc.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#0d1118' : '#fbfaf7');
  }

  var themeButton = doc.querySelector('.theme-btn');
  if (themeButton) {
    updateThemeButton();
    themeButton.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('minomeet-theme', next); } catch (error) {}
      updateThemeButton();
    });
  }

  var menuButton = doc.querySelector('.menu-btn');
  var nav = doc.querySelector('.nav');
  function closeMenu() {
    if (!menuButton || !nav) return;
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation menu');
  }
  if (menuButton && nav) {
    menuButton.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuButton.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    });
    nav.addEventListener('click', function (event) {
      if (event.target && event.target.closest('a')) closeMenu();
    });
    doc.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeMenu();
    });
  }

  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reducedMotion && 'IntersectionObserver' in window) {
    root.classList.add('motion-ready');

    // Subtle top scroll-progress bar
    var progressBar = doc.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.setAttribute('aria-hidden', 'true');
    doc.body.appendChild(progressBar);
    var scrollRaf = 0;
    var updateProgress = function () {
      scrollRaf = 0;
      var maxScroll = Math.max(1, doc.documentElement.scrollHeight - window.innerHeight);
      var ratio = Math.max(0, Math.min(1, (window.scrollY || 0) / maxScroll));
      progressBar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    };
    window.addEventListener('scroll', function () {
      if (!scrollRaf) scrollRaf = window.requestAnimationFrame(updateProgress);
    }, { passive: true });
    updateProgress();

    // Auto-tag section heads, demo frame, and release cards for smooth scroll reveal
    Array.prototype.forEach.call(doc.querySelectorAll('.section-head, .demo-frame, .release-card, .faq-item'), function (el) {
      el.classList.add('reveal');
    });

    // Stagger sibling grid items
    Array.prototype.forEach.call(doc.querySelectorAll('.feature-grid, .release-grid, .faq'), function (grid) {
      Array.prototype.forEach.call(grid.children, function (child, idx) {
        child.style.setProperty('--reveal-delay', Math.min(idx * 55, 330) + 'ms');
      });
    });

    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -24px 0px' });
    Array.prototype.forEach.call(doc.querySelectorAll('.reveal'), function (item) {
      revealObserver.observe(item);
    });
  }
  window.__siteReady = true;

  function safeUrl(value) {
    if (typeof value !== 'string') return null;
    try {
      var parsed = new URL(value);
      if (parsed.protocol === 'https:' && allowedHosts.indexOf(parsed.hostname.toLowerCase()) !== -1) return parsed.href;
    } catch (error) {}
    return null;
  }

  function readCache(key) {
    try {
      var stored = JSON.parse(localStorage.getItem(key) || 'null');
      if (stored && stored.value) return stored;
    } catch (error) {}
    return null;
  }

  function writeCache(key, value) {
    try { localStorage.setItem(key, JSON.stringify({ savedAt: Date.now(), value: value })); } catch (error) {}
  }

  function isFresh(entry) {
    return Boolean(entry && Date.now() - entry.savedAt < cacheAge);
  }

  async function getJson(url) {
    var controller = new AbortController();
    var timer = window.setTimeout(function () { controller.abort(); }, 5000);
    try {
      var response = await fetch(url, {
        headers: { Accept: 'application/vnd.github+json' },
        signal: controller.signal
      });
      if (!response.ok) return null;
      return await response.json();
    } catch (error) {
      return null;
    } finally {
      window.clearTimeout(timer);
    }
  }

  async function fetchCached(url, key, validate) {
    var cached = readCache(key);
    if (isFresh(cached) && validate(cached.value)) return cached.value;
    var fresh = await getJson(url);
    if (validate(fresh)) {
      writeCache(key, fresh);
      return fresh;
    }
    return null;
  }

  function sizeLabel(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return '';
    var units = ['B', 'KB', 'MB', 'GB'];
    var value = bytes;
    var index = 0;
    while (value >= 1024 && index < units.length - 1) {
      value /= 1024;
      index += 1;
    }
    return value.toFixed(index > 1 ? 1 : 0) + ' ' + units[index];
  }

  function releaseAssets(release, pattern) {
    if (!release || !Array.isArray(release.assets)) return [];
    return release.assets.filter(function (asset) {
      return asset && typeof asset.name === 'string' && pattern.test(asset.name) && safeUrl(asset.browser_download_url);
    }).map(function (asset) {
      return {
        name: asset.name,
        url: safeUrl(asset.browser_download_url),
        size: sizeLabel(asset.size)
      };
    });
  }

  function releaseDate(value) {
    if (!value || Number.isNaN(Date.parse(value))) return '';
    return new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' }).format(new Date(value));
  }

  function setReleaseStatus(card, state, label) {
    var status = card.querySelector('.release-status');
    if (!status) return;
    status.dataset.state = state;
    status.textContent = label;
  }

  function renderAssetList(list, assets) {
    if (!list) return;
    list.replaceChildren();
    assets.forEach(function (asset) {
      var item = doc.createElement('li');
      var link = doc.createElement('a');
      var name = doc.createElement('span');
      name.textContent = 'Download';
      link.setAttribute('aria-label', 'Download ' + asset.name);
      link.href = asset.url;
      link.appendChild(name);
      var details = doc.createElement('small');
      details.textContent = asset.name + (asset.size ? ' · ' + asset.size : '');
      link.appendChild(details);
      item.appendChild(link);
      list.appendChild(item);
    });
  }

  function detectPlatform() {
    var platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || navigator.userAgent || '';
    if (/mac|darwin/i.test(platform)) return 'macos';
    if (/win/i.test(platform)) return 'windows';
    if (/linux|x11/i.test(platform)) return 'linux';
    return null;
  }

  function renderDownload(release) {
    var verified = Boolean(release && typeof release.tag_name === 'string');
    var safeReleasePage = verified && safeUrl(release.html_url) ? safeUrl(release.html_url) : config.releasesUrl;
    var demoPreview = doc.querySelector('[data-demo-preview]');
    if (demoPreview) demoPreview.dataset.demoVersion = verified ? release.tag_name : 'latest';
    var platforms = {
      macos: releaseAssets(release, /\.dmg$/i),
      windows: releaseAssets(release, /\.(exe|msi)$/i),
      linux: releaseAssets(release, /\.(appimage|deb|rpm)$/i)
    };
    Array.prototype.forEach.call(doc.querySelectorAll('[data-release-summary]'), function (summary) {
      var version = summary.querySelector('[data-release-version]');
      var date = summary.querySelector('[data-release-date]');
      var pageLink = summary.querySelector('[data-release-link]');
      if (version) version.textContent = verified ? release.tag_name : 'Release not verified';
      if (date) {
        date.textContent = verified ? releaseDate(release.published_at) : '';
        date.hidden = !verified || !releaseDate(release.published_at);
      }
      if (pageLink) pageLink.href = safeReleasePage;
    });
    Array.prototype.forEach.call(doc.querySelectorAll('[data-release-message]'), function (message) {
      message.textContent = verified
        ? 'Installer names and availability below are read from the latest GitHub release.'
        : 'The current release could not be checked. Open GitHub to see the latest files.';
    });
    var currentPlatform = detectPlatform();
    Array.prototype.forEach.call(doc.querySelectorAll('.release-card[data-platform]'), function (card) {
      var platform = card.dataset.platform;
      var assets = platforms[platform] || [];
      var isCurrentPlatform = platform === currentPlatform;
      var list = card.querySelector('.release-list');
      var note = card.querySelector('.release-message');
      var currentBadge = card.querySelector('[data-platform-current]');
      card.classList.toggle('is-current-platform', isCurrentPlatform);
      if (currentBadge) currentBadge.hidden = !isCurrentPlatform;
      renderAssetList(list, assets);
      if (assets.length) {
        setReleaseStatus(card, 'available', 'Available');
        if (note) note.hidden = true;
      } else if (verified) {
        setReleaseStatus(card, 'coming', 'Coming soon');
        if (note) {
          note.hidden = false;
          note.textContent = 'No ' + card.querySelector('h3').textContent + ' installer is attached to this release.';
        }
      } else {
        setReleaseStatus(card, 'unknown', 'Not verified');
        if (note) {
          note.hidden = false;
          note.textContent = 'Installer availability could not be checked.';
        }
      }
    });
    Array.prototype.forEach.call(doc.querySelectorAll('[data-hero-release]'), function (note) {
      note.textContent = verified ? 'Latest release ' + release.tag_name : 'Release availability is checked on the download page';
    });
  }

  function validLatest(value) {
    return Boolean(value && !Array.isArray(value) && typeof value.tag_name === 'string' && Array.isArray(value.assets));
  }

  var downloadPage = doc.querySelector('[data-release-ui]');
  if (downloadPage) {
    // v6 invalidates cached release metadata so returning visitors see v0.1.32.
    fetchCached(config.latestReleaseApi, 'minomeet_latest_release_cache_v6', validLatest).then(renderDownload);
  }

  var fbForm = doc.querySelector('[data-feedback-form]');
  if (fbForm) {
    var fbStatus = fbForm.querySelector('[data-feedback-status]');
    var fbSubmit = fbForm.querySelector('button[type="submit"]');
    fbForm.addEventListener('submit', async function (ev) {
      ev.preventDefault();
      var fd = new FormData(fbForm);
      var entry = {
        name: String(fd.get('name') || '').trim(),
        email: String(fd.get('email') || '').trim(),
        company: String(fd.get('company') || '').trim() || null,
        designation: String(fd.get('designation') || '').trim() || null,
        feedback: String(fd.get('feedback') || '').trim(),
        public_consent: fd.get('public_consent') === 'true'
      };

      if (!entry.public_consent) {
        fbForm.querySelector('[name="public_consent"]').focus();
        return;
      }

      if (fbSubmit) {
        fbSubmit.disabled = true;
        fbSubmit.textContent = 'Submitting…';
      }

      var savedToSupabase = false;
      if (config.supabaseUrl && config.supabasePublishableKey) {
        try {
          var res = await fetch(config.supabaseUrl + '/rest/v1/feedback', {
            method: 'POST',
            headers: {
              apikey: config.supabasePublishableKey,
              Authorization: 'Bearer ' + config.supabasePublishableKey,
              'Content-Type': 'application/json',
              Prefer: 'return=minimal'
            },
            body: JSON.stringify(entry)
          });
          savedToSupabase = res.ok;
        } catch (err) {
          savedToSupabase = false;
        }
      }

      if (fbSubmit) {
        fbSubmit.disabled = false;
        fbSubmit.textContent = 'Submit Feedback';
      }

      if (fbStatus) {
        var subject = encodeURIComponent('Minomeet Feedback from ' + entry.name);
        var body = encodeURIComponent(
          'Name: ' + entry.name + '\n' +
          'Email: ' + entry.email + '\n' +
          (entry.company ? 'Company: ' + entry.company + '\n' : '') +
          (entry.designation ? 'Designation: ' + entry.designation + '\n' : '') +
          '\nFeedback:\n' + entry.feedback
        );
        fbStatus.hidden = false;
        if (savedToSupabase) {
          fbStatus.innerHTML = '<strong>Thank you, ' + entry.name.replace(/</g, '&lt;') + '!</strong> Your feedback has been saved.';
          fbForm.reset();
        } else {
          fbStatus.innerHTML =
            '<strong>Could not reach the feedback database yet.</strong> ' +
            '<a href="mailto:info@minomeet.in?subject=' + subject + '&body=' + body + '">Send via Email App →</a>';
        }
      }
    });
  }

  var feedbackTrack = doc.querySelector('.feedback-track');
  if (feedbackTrack && config.supabaseUrl && config.supabasePublishableKey) {
    fetch(config.supabaseUrl + '/rest/v1/feedback?select=name,company,designation,feedback,created_at,public_consent&public_consent=eq.true&order=created_at.desc&limit=20', {
      headers: {
        apikey: config.supabasePublishableKey,
        Authorization: 'Bearer ' + config.supabasePublishableKey
      }
    }).then(function (r) {
      return r.ok ? r.json() : null;
    }).then(function (rows) {
      if (!Array.isArray(rows) || !rows.length) return;
      var buildGroup = function (ariaHidden) {
        var group = doc.createElement('div');
        group.className = 'feedback-group';
        if (ariaHidden) group.setAttribute('aria-hidden', 'true');
        rows.forEach(function (item) {
          if (!item || !item.feedback || !item.name) return;
          var card = doc.createElement('article');
          card.className = 'feedback-card';
          var quote = doc.createElement('p');
          quote.className = 'feedback-quote';
          quote.textContent = '“' + item.feedback.replace(/^[“"]|[”"]$/g, '') + '”';
          var author = doc.createElement('div');
          author.className = 'feedback-author';
          var meta = doc.createElement('div');
          var strong = doc.createElement('strong');
          strong.textContent = item.name;
          var span = doc.createElement('span');
          var roleParts = [item.designation, item.company].filter(Boolean);
          span.textContent = roleParts.join(' · ') || 'Minomeet User';
          meta.appendChild(strong);
          meta.appendChild(span);
          author.appendChild(meta);
          card.appendChild(quote);
          card.appendChild(author);
          group.appendChild(card);
        });
        return group;
      };
      var g1 = buildGroup(false);
      var g2 = buildGroup(true);
      if (g1.children.length) {
        feedbackTrack.replaceChildren(g1, g2);
      }
    }).catch(function () {});
  }

  function addAssetList(parent, assets) {
    if (!assets.length) return;
    var list = doc.createElement('ul');
    list.className = 'changelog-assets';
    list.setAttribute('aria-label', 'Release files');
    assets.forEach(function (asset) {
      var row = doc.createElement('li');
      var link = doc.createElement('a');
      var size = doc.createElement('span');
      link.href = asset.url;
      link.textContent = asset.name;
      size.textContent = asset.size;
      row.appendChild(link);
      if (asset.size) row.appendChild(size);
      list.appendChild(row);
    });
    parent.appendChild(list);
  }

  function renderChangelog(releases) {
    var list = doc.querySelector('#changelog-list');
    if (!list) return;
    list.replaceChildren();
    if (!Array.isArray(releases) || !releases.length) {
      var empty = doc.createElement('div');
      empty.className = 'empty-state';
      var title = doc.createElement('h2');
      var copy = doc.createElement('p');
      var link = doc.createElement('a');
      title.textContent = 'Release history could not be checked.';
      copy.textContent = 'Open GitHub for the current release notes and installer file list.';
      link.className = 'btn btn-primary';
      link.href = config.releasesUrl;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = 'Open GitHub releases';
      empty.appendChild(title);
      empty.appendChild(copy);
      empty.appendChild(link);
      list.appendChild(empty);
      return;
    }
    releases.filter(function (release) { return release && !release.draft && typeof release.tag_name === 'string'; }).forEach(function (release) {
      var entry = doc.createElement('article');
      entry.className = 'changelog-entry';
      var meta = doc.createElement('div');
      var tag = doc.createElement('span');
      var time = doc.createElement('time');
      var title = doc.createElement('h2');
      var body = doc.createElement('pre');
      var link = doc.createElement('a');
      var safeReleasePage = safeUrl(release.html_url) || config.releasesUrl;
      meta.className = 'changelog-meta';
      tag.className = 'release-tag';
      tag.textContent = release.tag_name;
      time.textContent = releaseDate(release.published_at) || 'Date not listed';
      if (release.published_at) time.dateTime = release.published_at;
      title.textContent = release.name || release.tag_name;
      if (release.body) {
        body.className = 'release-body';
        body.textContent = release.body;
      } else {
        body.className = 'release-body';
        body.textContent = 'No release notes were provided.';
      }
      link.className = 'text-link';
      link.href = safeReleasePage;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = 'View on GitHub';
      meta.appendChild(tag);
      meta.appendChild(time);
      entry.appendChild(meta);
      entry.appendChild(title);
      entry.appendChild(body);
      addAssetList(entry, releaseAssets(release, /.+/));
      entry.appendChild(link);
      list.appendChild(entry);
    });
  }

  var changelogList = doc.querySelector('#changelog-list');
  if (changelogList) {
    fetchCached(config.releasesApi, 'minomeet_releases_list_cache_v3', function (value) {
      return Array.isArray(value);
    }).then(renderChangelog);
  }

  var reduce = reducedMotion;
  var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var raf = window.requestAnimationFrame || function (callback) { return window.setTimeout(callback, 16); };

  /* ---------- the living background ----------
     A dot grid behind the whole page. It drifts a little with scroll, leans away
     from the cursor and draws faint lines to the dots nearest it, and a click on
     empty space sends a ripple through it. When nothing is happening the loop
     stops: no drawing at rest. */
  var field = (function () {
    var canvas = doc.querySelector(".field");
    if (!canvas || !canvas.getContext) return null;
    var ctx = canvas.getContext("2d");
    var W = 0, H = 0, CH = 0, cols = 0, rows = 0, dpr = 1, GAP = 28, R = 170, PAD = R + 34;
    var px = -9999, py = -9999, active = false, running = false, intro = 0;
    var ink = "11,11,12", hot = "11,106,128", inkA = 0.12;
    var ripples = [], sy = window.scrollY || 0, shift = 0;
    var dots = [], tile = null, full = true, last = null;
    /* the resting dots are a plain tiled picture that scrolls with the page, drawn by the browser
       itself, so scrolling can never stutter. The canvas only paints what moves: the opening,
       the patch around the cursor, and ripples. */
    var hover = false, scrolling = false, bg = "#fff", staticEl = doc.querySelector(".field-bg") || doc.createElement("div"), scrollEnd;
    staticEl.className = "field-bg"; staticEl.setAttribute("aria-hidden", "true");
    doc.body.insertBefore(staticEl, doc.body.firstChild);
    function showStatic() { staticEl.classList.add("on"); }
    /* weak machines (little memory or few cores) draw at normal resolution: a quarter of the pixels */
    var weak = (navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
    function colours() {
      var cs = getComputedStyle(root);
      ink = (cs.getPropertyValue("--field-ink") || "").trim() || "20,19,15";
      hot = (cs.getPropertyValue("--field-hot") || "").trim() || "31,63,209";
      inkA = parseFloat(cs.getPropertyValue("--field-a")) || 0.12;
      bg = (cs.getPropertyValue("--bg") || "").trim() || "#ffffff";
      if (W) makeTile();
      full = true;
    }
    /* the canvas is one row taller above and below the screen; scrolling only slides it
       (a compositor move, no redraw), which keeps the drift cheap on any graphics chip */
    function build() {
      W = window.innerWidth; H = window.innerHeight; CH = H + GAP * 2;
      dpr = weak ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(CH * dpr);
      canvas.style.top = -GAP + "px"; canvas.style.bottom = "auto";
      canvas.style.width = W + "px"; canvas.style.height = CH + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(W / GAP) + 2; rows = Math.ceil(CH / GAP) + 2;
      dots = [];
      for (var j = 0; j < rows; j++) for (var i = 0; i < cols; i++) dots.push({ i: i, j: j, ox: 0, oy: 0 });
      makeTile(); full = true; last = null;
      place();
    }
    function makeTile() {
      var sz = Math.round(GAP * dpr);
      tile = tile || doc.createElement("canvas");
      tile.width = sz; tile.height = sz;
      var t = tile.getContext("2d");
      t.clearRect(0, 0, sz, sz);
      t.fillStyle = "rgba(" + ink + "," + inkA.toFixed(3) + ")";
      t.beginPath(); t.arc(sz / 2, sz / 2, dpr, 0, 6.2832); t.fill();
      try { staticEl.style.backgroundImage = "url(" + tile.toDataURL("image/png") + ")"; } catch (err) {}
      staticEl.style.backgroundSize = GAP + "px " + GAP + "px";
    }
    function place() {
      /* the canvas follows the page exactly (1:1) so its patch lines up with the resting dots */
      shift = reduce ? 0 : Math.round(-(sy % GAP) * dpr) / dpr;
      canvas.style.transform = "translate3d(0," + shift + "px,0)";
    }
    /* home of a dot, in canvas space; the pointer is mapped into the same space */
    function hx(d) { return d.i * GAP - GAP / 2; }
    function hy(d) { return d.j * GAP - GAP / 2; }
    function cy(vy) { return vy + GAP - shift; }
    /* move one dot toward where the cursor and ripples push it; returns its glow */
    function push(d, now, pcx, pcy, near) {
      var x0 = hx(d), y0 = hy(d), tx = 0, ty = 0, glow = 0;
      if (active) {
        var dx = x0 - pcx, dy = y0 - pcy, dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < R) {
          var n = 1 - dist / R, f = n * n * 20;
          tx += dx / (dist || 1) * f; ty += dy / (dist || 1) * f; glow = n;
          if (n > 0.45 && near) near.push([x0 + d.ox, y0 + d.oy, n]);
        }
      }
      for (var q = 0; q < ripples.length; q++) {
        var rp = ripples[q], age = (now - rp.t) / 1100, front = age * 420;
        var rx = x0 - rp.x, ry = y0 - cy(rp.y), rd = Math.sqrt(rx * rx + ry * ry);
        var band = Math.max(0, 1 - Math.abs(rd - front) / 46) * (1 - age);
        if (band > 0) { tx += rx / (rd || 1) * band * 14; ty += ry / (rd || 1) * band * 14; glow = Math.max(glow, band); }
      }
      d.ox += (tx - d.ox) * 0.18; d.oy += (ty - d.oy) * 0.18;
      d.moving = Math.abs(tx - d.ox) > 0.05 || Math.abs(ty - d.oy) > 0.05;
      if (!d.moving && !tx && !ty) { d.ox = 0; d.oy = 0; }
      return glow;
    }
    function paint(list, now, pcx, pcy, withIntro) {
      var plain = [], near = [], moving = false, maxD = Math.hypot(W, CH);
      for (var k = 0; k < list.length; k++) {
        var d = list[k], glow = push(d, now, pcx, pcy, near);
        if (d.moving) moving = true;
        var x = hx(d) + d.ox, y = hy(d) + d.oy, a = inkA, size = 1;
        if (withIntro && intro < 1) {
          var dd = Math.hypot(x - W * 0.7, y - CH * 0.42), f = intro * maxD, b = Math.max(0, 1 - Math.abs(dd - f) / 90);
          a = dd < f ? inkA : 0; a += b * 0.35; size += b * 0.8;
        }
        if (glow > 0) { ctx.fillStyle = "rgba(" + hot + "," + (0.2 + glow * 0.7).toFixed(3) + ")"; size = 1 + glow * 1.5; }
        else if (a === inkA) { plain.push(x, y); continue; }
        else if (a > 0) ctx.fillStyle = "rgba(" + ink + "," + a.toFixed(3) + ")";
        else continue;
        ctx.beginPath(); ctx.arc(x, y, size, 0, 6.2832); ctx.fill();
      }
      if (plain.length) {
        ctx.fillStyle = "rgba(" + ink + "," + inkA.toFixed(3) + ")";
        ctx.beginPath();
        for (var p = 0; p < plain.length; p += 2) { ctx.moveTo(plain[p] + 1, plain[p + 1]); ctx.arc(plain[p], plain[p + 1], 1, 0, 6.2832); }
        ctx.fill();
      }
      /* faint lines from the cursor to the closest dots */
      if (near.length) {
        ctx.lineWidth = 1;
        for (var m = 0; m < near.length; m++) {
          ctx.strokeStyle = "rgba(" + hot + "," + ((near[m][2] - 0.45) * 0.6).toFixed(3) + ")";
          ctx.beginPath(); ctx.moveTo(pcx, pcy); ctx.lineTo(near[m][0], near[m][1]); ctx.stroke();
        }
      }
      return moving;
    }
    function union(a, b) { if (!a) return b; if (!b) return a; return [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])]; }
    function draw(now) {
      ripples = ripples.filter(function (r) { return now - r.t < 1100; });
      var pcx = px, pcy = cy(py), moving;
      /* whole canvas: the opening, ripples, and after a size or theme change */
      if (full || intro < 1 || ripples.length) {
        if (intro >= 1) { ctx.fillStyle = bg; ctx.fillRect(0, 0, W, CH); } else ctx.clearRect(0, 0, W, CH);
        moving = paint(dots, now, pcx, pcy, true);
        if (intro < 1) { intro = Math.min(1, intro + 0.02); moving = true; }
        if (!moving && !ripples.length && intro >= 1) {
          /* everything is at rest: hand over to the page's own dots */
          ctx.clearRect(0, 0, W, CH); showStatic(); show(false); full = false; last = null;
          return active;
        }
        full = true;
        last = active ? [pcx - PAD, pcy - PAD, pcx + PAD, pcy + PAD] : null;
        return true;
      }
      /* otherwise only the patch around the cursor, plus the patch it just left */
      var here = active ? [pcx - PAD, pcy - PAD, pcx + PAD, pcy + PAD] : null;
      var box = union(here, last);
      if (!box) return false;
      var i0 = Math.max(0, Math.floor(box[0] / GAP)), i1 = Math.min(cols - 1, Math.ceil(box[2] / GAP) + 1);
      var j0 = Math.max(0, Math.floor(box[1] / GAP)), j1 = Math.min(rows - 1, Math.ceil(box[3] / GAP) + 1);
      var x0 = (i0) * GAP - GAP, y0 = (j0) * GAP - GAP, x1 = (i1) * GAP, y1 = (j1) * GAP;
      var list = [];
      for (var j = j0; j <= j1; j++) for (var i = i0; i <= i1; i++) list.push(dots[j * cols + i]);
      ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
      ctx.fillStyle = bg; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
      moving = paint(list, now, pcx, pcy, false);
      ctx.restore();
      if (!moving && !active) { ctx.clearRect(x0, y0, x1 - x0, y1 - y0); show(false); last = null; return false; }
      /* next frame must repaint wherever glow, lines or moving dots are now */
      last = active || moving ? union(here, moving ? box : null) : null;
      return moving;
    }
    function loop(now) { if (draw(now || performance.now())) raf(loop); else running = false; }
    /* the canvas is a compositor layer only while it has something to show; at rest it is removed,
       so on a touch screen scrolling moves nothing but the page's own picture of dots */
    function show(on) { canvas.style.display = on ? "block" : "none"; }
    function kick() { if (!running) { running = true; show(true); raf(loop); } }
    colours(); build();
    if (reduce) { intro = 1; showStatic(); show(false); }
    else kick();
    /* while the page scrolls the cursor effects rest, so nothing but the browser moves; they come
       back a moment after the scrolling stops */
    window.addEventListener("scroll", function () {
      if (reduce) return;
      sy = window.scrollY || 0;
      if (full) place();
      if (!scrolling) { scrolling = true; active = false; kick(); }
      window.clearTimeout(scrollEnd);
      scrollEnd = window.setTimeout(function () {
        scrolling = false; sy = window.scrollY || 0; place();
        active = hover; kick();
      }, 140);
    }, { passive: true });
    function leave() { hover = false; active = false; kick(); }
    if (fine && !reduce) {
      window.addEventListener("pointermove", function (e) { px = e.clientX; py = e.clientY; hover = true; active = !scrolling; kick(); }, { passive: true });
      doc.addEventListener("pointerleave", leave);
      doc.documentElement.addEventListener("mouseleave", leave);
      window.addEventListener("mouseout", function (e) { if (!e.relatedTarget) leave(); });
      window.addEventListener("blur", leave);
    }
    /* on a touch screen the finger is the cursor: the dots light up and part around
       it while it rests; they stay still while the page scrolls */
    if (!reduce) {
      var tx0 = 0, ty0 = 0, tScroll = false;
      var onTouch = function (e) {
        var t = e.touches && e.touches[0];
        if (!t) return;
        if (e.type === "touchstart") { tx0 = t.clientX; ty0 = t.clientY; tScroll = false; }
        else if (!tScroll && (Math.abs(t.clientX - tx0) > 8 || Math.abs(t.clientY - ty0) > 8)) { tScroll = true; active = false; kick(); }
        if (tScroll) return;
        px = t.clientX; py = t.clientY; active = !scrolling; kick();
      };
      var offTouch = function (e) { if (!e.touches || !e.touches.length) { tScroll = false; active = false; kick(); } };
      window.addEventListener("touchstart", onTouch, { passive: true });
      window.addEventListener("touchmove", onTouch, { passive: true });
      window.addEventListener("touchend", offTouch, { passive: true });
      window.addEventListener("touchcancel", offTouch, { passive: true });
    }
    var rt;
    window.addEventListener("resize", function () {
      window.clearTimeout(rt);
      rt = window.setTimeout(function () {
        /* mobile browsers resize the page a little as their address bar hides and shows while scrolling:
           rebuild only for a real change of screen, so scrolling never restarts the dots */
        if (Math.abs(window.innerWidth - W) < 2 && Math.abs(window.innerHeight - H) < 160) return;
        build(); if (!reduce) kick();
      }, 120);
    });
    new MutationObserver(function () { colours(); full = true; if (!reduce) { draw(performance.now()); kick(); } })
      .observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return {
      ripple: function (x, y) { if (reduce) return; ripples.push({ x: x, y: y, t: performance.now() }); kick(); }
    };
  })();

  /* a click on empty space ripples the field */
  doc.addEventListener("click", function (e) {
    if (!field) return;
    if (e.target.closest && e.target.closest("a,button,summary,input,label,form,code,pre,[role=tab],.cmd,.shot,.dd,.faq,details")) return;
    if (window.getSelection && String(window.getSelection())) return;
    field.ripple(e.clientX, e.clientY);
  });
})();
