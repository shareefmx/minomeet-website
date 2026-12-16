/*! Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE. */
(function () {
  'use strict';

  var rootEl = document.querySelector('[data-demo-preview]');
  if (!rootEl) return;

  var viewportEl = rootEl.querySelector('.demo-desktop-viewport');
  var canvasEl = rootEl.querySelector('[data-demo-canvas]');
  var captionEl = rootEl.querySelector('[data-demo-caption]');
  var toastEl = rootEl.querySelector('[data-demo-toast]');
  var toastTitleEl = rootEl.querySelector('[data-demo-toast-title]');
  var toastBodyEl = rootEl.querySelector('[data-demo-toast-body]');
  var cursorEl = rootEl.querySelector('[data-demo-cursor]');
  var timerEl = rootEl.querySelector('[data-demo-timer]');
  var liveTimerEl = rootEl.querySelector('[data-demo-live-timer]');

  var homeView = rootEl.querySelector('[data-mapp-view="home"]');
  var recView = rootEl.querySelector('[data-mapp-view="recording"]');
  var notesView = rootEl.querySelector('[data-mapp-view="notes"]');
  var navItems = Array.prototype.slice.call(rootEl.querySelectorAll('.mapp-nav-item[data-mapp-nav]'));
  var noteItems = Array.prototype.slice.call(rootEl.querySelectorAll('.mapp-note-item[data-mapp-open-meeting]'));
  var searchInput = rootEl.querySelector('[data-mapp-search]');

  var modals = {
    record: rootEl.querySelector('[data-mapp-modal="record"]'),
    email: rootEl.querySelector('[data-mapp-modal="email"]'),
    ask: rootEl.querySelector('[data-mapp-modal="ask"]'),
    interpreter: rootEl.querySelector('[data-mapp-modal="interpreter"]'),
    calendar: rootEl.querySelector('[data-mapp-modal="calendar"]'),
    import: rootEl.querySelector('[data-mapp-modal="import"]'),
    settings: rootEl.querySelector('[data-mapp-modal="settings"]')
  };

  var importFileLabel = rootEl.querySelector('[data-mapp-import-file-label]');
  var titleInput = rootEl.querySelector('[data-mapp-title-input]');
  var emailSubj = rootEl.querySelector('[data-mapp-email-subj]');
  var emailBody = rootEl.querySelector('[data-mapp-email-body]');
  var toneBtns = Array.prototype.slice.call(rootEl.querySelectorAll('[data-mapp-tone]'));
  var askChips = Array.prototype.slice.call(rootEl.querySelectorAll('[data-mapp-ask-prompt]'));
  var askScope = rootEl.querySelector('[data-mapp-ask-scope]');
  var askForm = rootEl.querySelector('[data-mapp-ask-form]');
  var askInput = rootEl.querySelector('[data-mapp-ask-input]');
  var askQ = rootEl.querySelector('[data-demo-ask-q]');
  var askA = rootEl.querySelector('[data-demo-ask-a] p');
  var askSources = rootEl.querySelector('[data-demo-ask-sources]');

  var momTitle = rootEl.querySelector('[data-mapp-mom-title]');
  var momDate = rootEl.querySelector('[data-mapp-mom-date]');
  var momSummaryEl = rootEl.querySelector('[data-mapp-mom-summary]');
  var momDecisionsEl = rootEl.querySelector('[data-mapp-mom-decisions]');
  var momSummaryBlock = rootEl.querySelector('[data-mom-block="summary"]');
  var momDecisionsBlock = rootEl.querySelector('[data-mom-block="decisions"]');
  var momScroll = rootEl.querySelector('[data-mapp-mom]');
  var momProgress = rootEl.querySelector('[data-mapp-mom-progress]');
  var progPct = rootEl.querySelector('[data-mapp-prog-pct]');
  var progFill = rootEl.querySelector('[data-mapp-prog-fill]');

  var templateBtn = rootEl.querySelector('[data-mapp-template-btn]');
  var templateMenu = rootEl.querySelector('[data-mapp-template-menu]');
  var exportMenu = rootEl.querySelector('[data-mapp-export-menu]');
  var activeTemplateBadge = rootEl.querySelector('[data-mapp-active-template]');
  var modelSelect = rootEl.querySelector('[data-mapp-model-select]');
  var activeModelLabel = rootEl.querySelector('[data-mapp-active-model]');

  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SCENE_DURATION = 3000;
  var USER_PAUSE_DURATION = 10000;
  var CANVAS_WIDTH = 1060;

  // Exact 16-step flow:
  // home -> recording -> transcribing -> mom -> export -> email ->
  // home -> import -> transcribing -> mom -> export -> email ->
  // home -> note -> meeting login (calendar) -> ask your meeting
  var FLOW = [
    { state: 'home', caption: 'Home — Today\'s meetings and recent minutes at a glance.', toastTitle: 'Minomeet Ready', toastBody: '3 local meetings stored', cursor: { x: 95, y: 58 } },
    { state: 'recording', caption: 'Recording — Live on-device audio capture with Parakeet.', toastTitle: 'Parakeet Engine Active', toastBody: 'Streaming live audio locally', cursor: { x: 575, y: 175 } },
    { state: 'transcribing', caption: 'Transcribing — Name your meeting or let AI suggest a title.', toastTitle: 'Transcription Complete', toastBody: '35 segments transcribed', cursor: { x: 650, y: 390 } },
    { state: 'mom', caption: 'MOM Generation — Structured minutes built locally in seconds.', toastTitle: 'Generating MOM', toastBody: 'Writing sections with qwen3.5:4b', cursor: { x: 755, y: 105 } },
    { state: 'export', caption: 'Export — Save minutes as PDF, Word (.docx), Markdown, or Print.', toastTitle: 'Export Options', toastBody: 'PDF, DOCX, Markdown & Print', cursor: { x: 825, y: 165 } },
    { state: 'email', caption: 'Follow-Up Email — Draft ready-to-send emails with tone presets.', toastTitle: 'Draft Ready', toastBody: 'Professional & Concise tones', cursor: { x: 560, y: 195 } },
    { state: 'home', caption: 'Home — Return to your workspace anytime.', toastTitle: 'Saved Locally', toastBody: 'Stored in local SQLite', cursor: { x: 95, y: 120 } },
    { state: 'import', caption: 'Import Recording — Drop in MP3, WAV, MP4, MOV, or MKV files.', toastTitle: 'Import Recording', toastBody: 'Bundled FFmpeg · Offline ASR', cursor: { x: 560, y: 315 } },
    { state: 'transcribing', caption: 'Transcribing — Imported recording transcribed on device.', toastTitle: 'Transcription Complete', toastBody: 'Ready to generate MOM', cursor: { x: 650, y: 425 } },
    { state: 'mom', caption: 'MOM Generation — Executive summary, key decisions & action items.', toastTitle: 'Summary Ready', toastBody: 'Minutes generated locally', cursor: { x: 755, y: 105 } },
    { state: 'export', caption: 'Export — Share clean PDF, DOCX, or Markdown reports.', toastTitle: 'Export MOM', toastBody: 'Choose your document format', cursor: { x: 825, y: 195 } },
    { state: 'email', caption: 'Follow-Up Email — Switch tones and open in your mail app.', toastTitle: 'Email Prepared', toastBody: 'Mail, Gmail & Outlook ready', cursor: { x: 645, y: 430 } },
    { state: 'home', caption: 'Home — Access all your meetings and notes offline.', toastTitle: 'All Synced', toastBody: '100% on-device archive', cursor: { x: 380, y: 430 } },
    { state: 'notes', caption: 'Meeting Notes — Timestamped transcript and MOM side by side.', toastTitle: 'Notes Opened', toastBody: 'Review decisions & action items', cursor: { x: 105, y: 205 } },
    { state: 'calendar', caption: 'Meeting Login — Connect Google or Outlook calendar locally.', toastTitle: 'Connect Calendar', toastBody: 'Read-only · Stays on device', cursor: { x: 530, y: 315 } },
    { state: 'ask', caption: 'Ask Your Meetings — Grounded Q&A across your meeting archive.', toastTitle: 'Ask Your Meetings AI', toastBody: 'Cited answers from local MOMs', cursor: { x: 540, y: 440 } }
  ];

  var MEETINGS = {
    product: {
      title: 'Product Strategy, Book Club, and Team Reminders',
      date: '2026-12-02 · 06:26',
      summary: 'The team aligned on operational reminders: the \'Inspired\' book club on August 7th, customer interview tracking by CS & Sales, hiring Gabe Weaver to lead the 3rd PM group, and onboarding Dove Herschkovitz on monitoring.',
      decisions: [
        '<strong>D-01:</strong> Add the <em>Inspired</em> book to new-hire onboarding documentation.',
        '<strong>D-02:</strong> Assign Gabe Weaver to lead the newly formed 3rd PM group.',
        '<strong>D-03:</strong> Onboard Dove Herschkovitz as AP on monitoring.',
        '<strong>D-04:</strong> Complete at least 3 customer interviews per quarter before Q2.'
      ]
    },
    event: {
      title: 'Reviewing Event Support and GTM Alignment',
      date: '2026-12-03 · 02:49',
      summary: 'The team reviewed corporate event support following recent restructuring efforts, noting GTM handles sponsorship while PMMs execute campaigns.',
      decisions: [
        '<strong>D-01:</strong> Continue the current tactic where GTM signs up and sponsors events, with PMMs executing campaigns.',
        '<strong>D-02:</strong> Gather further feedback from GTM stakeholders via Slack before finalizing.'
      ]
    },
    integrations: {
      title: 'Managing integrations and stage items',
      date: '2026-12-03 · 01:38',
      summary: 'The team discussed managing three specific items per stage within the project workflow and bilingual ES→EN live interpretation.',
      decisions: [
        '<strong>D-01:</strong> Standardize three tracked items per stage across active integrations.',
        '<strong>D-02:</strong> Enable bilingual transcript export for international stakeholder calls.'
      ]
    }
  };

  var AI_TITLES = [
    'Product Strategy, Book Club, and Team Reminders',
    'Q3 Ops Sync: Book Club, Hiring & Customer Interviews',
    'Weekly Product Alignment & PM Group Leadership'
  ];
  var aiTitleIdx = 0;
  var emailRegenIdx = 0;
  var EMAIL_REGENERATIONS = [
    {
      subj: 'Recap: Product Strategy Discussion & Next Steps',
      body: 'Hi team,\n\nThanks for today’s productive discussion. Here are the key follow-ups:\n\n• Add “Inspired” to new-hire onboarding (Eric)\n• Gabe Weaver leads the 3rd PM group\n• Complete three customer interviews per quarter\n\nPlease reply if I missed anything.'
    },
    {
      subj: 'Next steps from our product strategy meeting',
      body: 'Hello everyone,\n\nHere is the recap from our product strategy meeting:\n\n1. Add Inspired to the onboarding materials.\n2. Gabe Weaver will lead the 3rd PM group.\n3. PMs will complete three customer interviews each quarter.\n\nThank you,\nMinomeet'
    }
  ];

  var EMAIL_TONES = {
    professional: {
      subj: 'Follow-up: Product Strategy, Book Club & Team Reminders',
      body: 'Hi team,\n\nThank you for a productive session on Product Strategy, the Book Club kickoff, and essential team reminders.\n\nHere is a summary of our key decisions:\n- Add \'Inspired\' to new-hire onboarding (Owner: Eric)\n- Assign Gabe Weaver to lead the 3rd PM group\n- Complete 3 customer interviews before Q2'
    },
    concise: {
      subj: 'Recap: Strategy, Book Club & Q2 Goals',
      body: 'Hi all — quick recap from today:\n• Book Club (\'Inspired\') on Aug 7; add to onboarding\n• Gabe Weaver leads 3rd PM group; Dove on monitoring\n• 3 customer interviews/quarter before Q2'
    },
    action: {
      subj: 'Action Items: Product Strategy & Team Reminders',
      body: 'Team — please review your next steps:\n1. [Eric] Add \'Inspired\' to onboarding docs\n2. [Gabe Weaver] Lead newly formed 3rd PM group\n3. [Dove Herschkovitz] Take point on monitoring\n4. [All PMs] Complete 3 customer interviews before Q2'
    }
  };

  var ASK_ANSWERS = {
    'Summarize this meeting': 'The team aligned on four operational updates: kicking off the "Inspired" book club on August 7th, tracking customer interviews via CS & Sales, assigning Gabe Weaver to lead the 3rd PM group, and onboarding Dove Herschkovitz on monitoring.',
    'What decisions were agreed on?': '1) Add the Inspired book to new-hire onboarding. 2) Assign Gabe Weaver to lead the 3rd PM group. 3) Onboard Dove Herschkovitz on monitoring. 4) Require 3 customer interviews per quarter before Q2.',
    'List all action items & assignees': '• Eric: Update new-hire onboarding with "Inspired". • Gabe Weaver: Lead the 3rd PM group. • Dove Herschkovitz: Lead AP monitoring. • All PMs: Complete 3 customer interviews before Q2.'
  };

  var currentIndex = 0;
  var isInView = false;
  var userCooldownUntil = 0;
  var elapsed = 0;
  var lastTick = 0;
  var tickTimer = null;
  var toastTimer = null;
  var subStepTimer = null;
  var liveRecInterval = null;
  var liveRecSeconds = 1;
  var liveRecPaused = false;

  function updateScale() {
    if (!viewportEl || !canvasEl) return;
    if (window.innerWidth < 640) {
      canvasEl.style.transform = '';
      return;
    }
    var w = viewportEl.clientWidth;
    if (w > 0) canvasEl.style.transform = 'scale(' + (w / CANVAS_WIDTH).toFixed(4) + ')';
  }

  function showToast(title, body) {
    if (!toastEl || reducedMotion) return;
    if (toastTitleEl) toastTitleEl.textContent = title;
    if (toastBodyEl) toastBodyEl.textContent = body;
    toastEl.classList.add('is-shown');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove('is-shown');
    }, 2200);
  }

  function moveCursor(pos) {
    if (!cursorEl || reducedMotion || !pos) return;
    cursorEl.style.left = pos.x + 'px';
    cursorEl.style.top = pos.y + 'px';
    cursorEl.classList.remove('is-clicking');
    window.setTimeout(function () { cursorEl.classList.add('is-clicking'); }, 450);
  }

  function closeAllMenusAndModals() {
    Object.keys(modals).forEach(function (key) {
      if (modals[key]) modals[key].classList.remove('is-open');
    });
    if (templateMenu) templateMenu.classList.remove('is-open');
    if (exportMenu) exportMenu.classList.remove('is-open');
  }

  function openModal(key) {
    closeAllMenusAndModals();
    if (modals[key]) modals[key].classList.add('is-open');
  }

  function loadMeeting(id) {
    var m = MEETINGS[id] || MEETINGS.product;
    if (momTitle) momTitle.textContent = m.title;
    if (momDate) momDate.textContent = m.date;
    if (momSummaryEl) momSummaryEl.textContent = m.summary;
    if (momDecisionsEl) {
      momDecisionsEl.innerHTML = m.decisions.map(function (d, index) {
        return '<li>' + d + '<button type="button" class="mapp-remove-decision" data-mapp-remove-decision aria-label="Remove decision ' + (index + 1) + '">×</button></li>';
      }).join('');
    }
    noteItems.forEach(function (btn) {
      btn.classList.toggle('is-selected', btn.dataset.mappOpenMeeting === id);
    });
  }

  function startLiveRecording(label, keepTimer) {
    closeAllMenusAndModals();
    if (homeView) homeView.classList.remove('is-active');
    if (notesView) notesView.classList.remove('is-active');
    if (recView) recView.classList.add('is-active');
    if (!keepTimer) liveRecSeconds = 1;
    liveRecPaused = false;
    if (liveTimerEl) liveTimerEl.textContent = '00:01';
    window.clearInterval(liveRecInterval);
    liveRecInterval = window.setInterval(function () {
      if (liveRecPaused) return;
      liveRecSeconds += 1;
      var mm = String(Math.floor(liveRecSeconds / 60)).padStart(2, '0');
      var ss = String(liveRecSeconds % 60).padStart(2, '0');
      if (liveTimerEl) liveTimerEl.textContent = mm + ':' + ss;
    }, 1000);
    if (label) showToast(label, 'Streaming live on-device audio');
  }

  function stopLiveRecording() {
    window.clearInterval(liveRecInterval);
    if (notesView) notesView.classList.add('is-active');
    if (recView) recView.classList.remove('is-active');
    openModal('record');
    showToast('Transcription Complete', 'Give your meeting a title or use AI');
  }

  function runMomProgressThenShow() {
    closeAllMenusAndModals();
    if (homeView) homeView.classList.remove('is-active');
    if (recView) recView.classList.remove('is-active');
    if (notesView) notesView.classList.add('is-active');
    if (!momProgress || !momScroll || reducedMotion) return;

    momScroll.hidden = true;
    momProgress.hidden = false;
    if (progPct) progPct.textContent = '20%';
    if (progFill) progFill.style.width = '20%';

    window.setTimeout(function () {
      if (progPct) progPct.textContent = '72%';
      if (progFill) progFill.style.width = '72%';
    }, 450);

    window.setTimeout(function () {
      if (progPct) progPct.textContent = '100%';
      if (progFill) progFill.style.width = '100%';
      momProgress.hidden = true;
      momScroll.hidden = false;
    }, 950);
  }

  function applyTone(toneKey) {
    var preset = EMAIL_TONES[toneKey] || EMAIL_TONES.professional;
    toneBtns.forEach(function (btn) {
      btn.classList.toggle('is-active', btn.dataset.mappTone === toneKey);
    });
    if (emailSubj) emailSubj.value = preset.subj;
    if (emailBody) emailBody.value = preset.body;
  }

  function answerQuestion(question) {
    var q = (question || '').trim() || 'What decisions were agreed on?';
    if (askQ) askQ.textContent = q;
    if (askInput) askInput.value = q;
    askChips.forEach(function (chip) {
      chip.classList.toggle('is-active', chip.dataset.mappAskPrompt === q);
    });
    var reply = ASK_ANSWERS[q];
    if (!reply && /how many/i.test(q)) {
      reply = 'Based on the provided context, there are 3 meetings available: Managing integrations and stage items (01:38), Reviewing Event Support and GTM Alignment (02:49), and Product Strategy, Book Club, and Team Reminders (06:26).';
    } else if (!reply) {
      var scopeVal = askScope ? askScope.value : 'product';
      reply = scopeVal === 'all'
        ? 'Across all 3 local meetings, key themes include Q2 customer interviews (3/quarter), GTM event alignment, and 3 tracked items per workflow stage.'
        : 'Based on your local meeting notes (06:26), the team agreed on the Aug 7th "Inspired" book club, Gabe Weaver leading the 3rd PM group, Dove on monitoring, and 3 customer interviews per quarter.';
    }
    if (askA) askA.textContent = reply;
    if (askSources) {
      askSources.textContent = askScope && askScope.value === 'all'
        ? 'Sources: Product Strategy 00:18–01:37 · Event Support 01:12–02:04 · Integrations 00:42–01:20'
        : 'Source: Product Strategy, Book Club, and Team Reminders · 00:18, 01:09, 01:37';
    }
  }

  function applyState(stateName) {
    window.clearInterval(liveRecInterval);
    window.clearTimeout(subStepTimer);
    closeAllMenusAndModals();
    if (momSummaryBlock) momSummaryBlock.classList.remove('is-highlighted');
    if (momDecisionsBlock) momDecisionsBlock.classList.remove('is-highlighted');
    if (momProgress) momProgress.hidden = true;
    if (momScroll) momScroll.hidden = false;

    if (stateName === 'home') {
      if (homeView) homeView.classList.add('is-active');
      if (recView) recView.classList.remove('is-active');
      if (notesView) notesView.classList.remove('is-active');
    } else if (stateName === 'recording') {
      startLiveRecording(null);
    } else if (stateName === 'transcribing') {
      if (homeView) homeView.classList.remove('is-active');
      if (recView) recView.classList.remove('is-active');
      if (notesView) notesView.classList.add('is-active');
      openModal('record');
      if (timerEl) timerEl.textContent = '02:49';
    } else if (stateName === 'mom') {
      runMomProgressThenShow();
    } else if (stateName === 'export') {
      if (homeView) homeView.classList.remove('is-active');
      if (recView) recView.classList.remove('is-active');
      if (notesView) notesView.classList.add('is-active');
      if (exportMenu) exportMenu.classList.add('is-open');
    } else if (stateName === 'email') {
      if (homeView) homeView.classList.remove('is-active');
      if (recView) recView.classList.remove('is-active');
      if (notesView) notesView.classList.add('is-active');
      openModal('email');
      applyTone('professional');
      if (!reducedMotion) {
        subStepTimer = window.setTimeout(function () { applyTone('concise'); }, 1400);
      }
    } else if (stateName === 'import') {
      if (homeView) homeView.classList.add('is-active');
      if (recView) recView.classList.remove('is-active');
      if (notesView) notesView.classList.remove('is-active');
      openModal('import');
    } else if (stateName === 'notes') {
      if (homeView) homeView.classList.remove('is-active');
      if (recView) recView.classList.remove('is-active');
      if (notesView) notesView.classList.add('is-active');
      if (momSummaryBlock) momSummaryBlock.classList.add('is-highlighted');
      if (!reducedMotion) {
        subStepTimer = window.setTimeout(function () {
          if (momSummaryBlock) momSummaryBlock.classList.remove('is-highlighted');
          if (momDecisionsBlock) momDecisionsBlock.classList.add('is-highlighted');
        }, 1300);
      }
    } else if (stateName === 'calendar') {
      if (homeView) homeView.classList.add('is-active');
      if (recView) recView.classList.remove('is-active');
      if (notesView) notesView.classList.remove('is-active');
      openModal('calendar');
    } else if (stateName === 'ask') {
      if (homeView) homeView.classList.remove('is-active');
      if (recView) recView.classList.remove('is-active');
      if (notesView) notesView.classList.add('is-active');
      openModal('ask');
    }

    var navTarget = (stateName === 'home' || stateName === 'import' || stateName === 'calendar') ? '0' : (stateName === 'ask' ? '4' : '2');
    navItems.forEach(function (btn) {
      btn.classList.toggle('is-active', btn.dataset.mappNav === navTarget);
    });
  }

  function setStep(index, withToast) {
    var nextIndex = ((index % FLOW.length) + FLOW.length) % FLOW.length;
    currentIndex = nextIndex;
    elapsed = 0;

    var item = FLOW[nextIndex];
    applyState(item.state);
    if (captionEl) captionEl.textContent = item.caption;
    if (withToast !== false) showToast(item.toastTitle, item.toastBody);
    if (item.cursor) moveCursor(item.cursor);
  }

  // Interactive clicks inside the app pause auto-tour for 10s so user can explore freely
  rootEl.addEventListener('click', function (e) {
    var modalBackdrop = e.target.closest('[data-mapp-modal]');
    if (modalBackdrop && e.target === modalBackdrop) {
      closeAllMenusAndModals();
      return;
    }

    var participantRemove = e.target.closest('[data-mapp-remove-participant]');
    if (participantRemove) {
      userCooldownUntil = Date.now() + USER_PAUSE_DURATION;
      participantRemove.remove();
      showToast('Participant removed', 'Updated the local meeting draft');
      return;
    }

    var decisionRemove = e.target.closest('[data-mapp-remove-decision]');
    if (decisionRemove) {
      userCooldownUntil = Date.now() + USER_PAUSE_DURATION;
      decisionRemove.closest('li').remove();
      showToast('Decision removed', 'Updated the local meeting draft');
      return;
    }

    var openMeetingBtn = e.target.closest('[data-mapp-open-meeting]');
    if (openMeetingBtn) {
      userCooldownUntil = Date.now() + USER_PAUSE_DURATION;
      loadMeeting(openMeetingBtn.dataset.mappOpenMeeting);
      applyState('notes');
      showToast('MOM opened', 'Loaded from local SQLite');
      return;
    }

    var tmplChoice = e.target.closest('[data-mapp-template]');
    if (tmplChoice) {
      userCooldownUntil = Date.now() + USER_PAUSE_DURATION;
      var tmplName = tmplChoice.dataset.mappTemplate;
      if (activeTemplateBadge) activeTemplateBadge.textContent = tmplName;
      if (templateBtn) templateBtn.textContent = tmplName.split('&')[0].trim() + ' ▾';
      if (templateMenu) {
        Array.prototype.forEach.call(templateMenu.querySelectorAll('button'), function (b) {
          b.classList.toggle('is-selected', b === tmplChoice);
        });
        templateMenu.classList.remove('is-open');
      }
      runMomProgressThenShow();
      return;
    }

    var exportFmt = e.target.closest('[data-mapp-export-fmt]');
    if (exportFmt) {
      userCooldownUntil = Date.now() + USER_PAUSE_DURATION;
      if (exportMenu) exportMenu.classList.remove('is-open');
      showToast('Exported', 'Saved MOM as ' + exportFmt.dataset.mappExportFmt);
      return;
    }

    var navBtn = e.target.closest('[data-mapp-nav]');
    if (navBtn) {
      userCooldownUntil = Date.now() + USER_PAUSE_DURATION;
      var target = navBtn.dataset.mappNav;
      if (target === '0') applyState('home');
      else if (target === '2') applyState('notes');
      else if (target === '3') applyState('email');
      else if (target === '4') applyState('ask');
      return;
    }

    var toneBtn = e.target.closest('[data-mapp-tone]');
    if (toneBtn) {
      userCooldownUntil = Date.now() + USER_PAUSE_DURATION;
      applyTone(toneBtn.dataset.mappTone);
      showToast('Tone updated', 'Switched to ' + toneBtn.textContent);
      return;
    }

    var askChip = e.target.closest('[data-mapp-ask-prompt]');
    if (askChip) {
      userCooldownUntil = Date.now() + USER_PAUSE_DURATION;
      answerQuestion(askChip.dataset.mappAskPrompt);
      return;
    }

    var actBtn = e.target.closest('[data-mapp-action]');
    if (!actBtn) return;
    var action = actBtn.dataset.mappAction;
    userCooldownUntil = Date.now() + USER_PAUSE_DURATION;

    if (action === 'start-record') {
      startLiveRecording('Parakeet Real-Time Engine Active');
    } else if (action === 'stop-recording') {
      stopLiveRecording();
    } else if (action === 'toggle-rec-pause') {
      liveRecPaused = !liveRecPaused;
      showToast(liveRecPaused ? 'Recording paused' : 'Recording resumed', 'On-device capture');
    } else if (action === 'import-recording') {
      applyState('import');
    } else if (action === 'select-import-file') {
      if (importFileLabel) importFileLabel.textContent = 'Selected: product-strategy-sync.mp4 (24.8 MB)';
      showToast('File selected', 'product-strategy-sync.mp4 ready');
    } else if (action === 'run-import-transcribe') {
      applyState('transcribing');
      showToast('Transcription Complete', 'Imported file transcribed offline');
    } else if (action === 'save-and-generate') {
      if (titleInput && momTitle) momTitle.textContent = titleInput.value.trim() || 'Untitled Meeting';
      runMomProgressThenShow();
    } else if (action === 'suggest-title') {
      aiTitleIdx = (aiTitleIdx + 1) % AI_TITLES.length;
      if (titleInput) titleInput.value = AI_TITLES[aiTitleIdx];
      showToast('AI Title Suggested', 'Generated from transcript');
    } else if (action === 'toggle-template-menu') {
      if (exportMenu) exportMenu.classList.remove('is-open');
      if (templateMenu) templateMenu.classList.toggle('is-open');
    } else if (action === 'toggle-export-menu') {
      if (templateMenu) templateMenu.classList.remove('is-open');
      if (exportMenu) exportMenu.classList.toggle('is-open');
    } else if (action === 'open-interpreter') {
      openModal('interpreter');
    } else if (action === 'start-interpreter') {
      startLiveRecording('AI Interpreter (Beta) Active');
    } else if (action === 'open-calendar') {
      applyState('calendar');
    } else if (action === 'connect-cal-provider') {
      closeAllMenusAndModals();
      showToast('Calendar connected', 'Read-only events stay on device');
    } else if (action === 'open-settings') {
      openModal('settings');
    } else if (action === 'open-about') {
      showToast('Minomeet AI ' + (rootEl.dataset.demoVersion || 'latest'), 'Privacy-first · MIT Open Source');
    } else if (action === 'close-modals') {
      closeAllMenusAndModals();
    } else if (action === 'copy-transcript' || action === 'copy-email') {
      showToast('Copied', 'Copied to clipboard locally');
    } else if (action === 'enhance-transcript') {
      showToast('Transcript enhanced', 'Cleaned punctuation & speakers');
    } else if (action === 'regen-mom') {
      runMomProgressThenShow();
    } else if (action === 'regen-email') {
      var variant = EMAIL_REGENERATIONS[emailRegenIdx % EMAIL_REGENERATIONS.length];
      emailRegenIdx += 1;
      if (emailSubj) emailSubj.value = variant.subj;
      if (emailBody) emailBody.value = variant.body;
      showToast('Email regenerated', 'Review and edit the new local draft');
    } else if (action === 'save-doc') {
      showToast('Saved locally', 'Stored in local SQLite');
    } else if (action === 'open-mail') {
      showToast('Mail draft ready', 'Opening default mail app');
    }
  });

  rootEl.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var hasOpenModal = Object.keys(modals).some(function (key) {
      return modals[key] && modals[key].classList.contains('is-open');
    });
    if (hasOpenModal) {
      e.preventDefault();
      closeAllMenusAndModals();
    }
  });

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      userCooldownUntil = Date.now() + USER_PAUSE_DURATION;
      var q = searchInput.value.trim().toLowerCase();
      noteItems.forEach(function (item) {
        item.style.display = !q || item.textContent.toLowerCase().indexOf(q) !== -1 ? '' : 'none';
      });
    });
  }

  if (modelSelect) {
    modelSelect.addEventListener('change', function () {
      userCooldownUntil = Date.now() + USER_PAUSE_DURATION;
      if (activeModelLabel) activeModelLabel.textContent = modelSelect.value;
      showToast('AI Model updated', 'Using ' + modelSelect.value);
    });
  }

  if (askForm) {
    askForm.addEventListener('submit', function (e) {
      e.preventDefault();
      userCooldownUntil = Date.now() + USER_PAUSE_DURATION;
      answerQuestion(askInput ? askInput.value : '');
    });
  }

  function canAutoAdvance() {
    if (reducedMotion || !isInView || document.hidden) return false;
    if (Date.now() < userCooldownUntil) return false;
    return true;
  }

  function step() {
    var now = Date.now();
    var dt = now - lastTick;
    lastTick = now;

    if (canAutoAdvance()) {
      elapsed += dt;
      if (elapsed >= SCENE_DURATION) setStep(currentIndex + 1, true);
    }
  }

  function startLoop() {
    if (tickTimer || reducedMotion) return;
    lastTick = Date.now();
    tickTimer = window.setInterval(step, 100);
  }

  function stopLoop() {
    window.clearInterval(liveRecInterval);
    if (tickTimer) {
      window.clearInterval(tickTimer);
      tickTimer = null;
    }
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        isInView = entry.isIntersecting;
        if (isInView && !reducedMotion) startLoop();
      });
    }, { threshold: 0.15 });
    io.observe(rootEl);
  } else {
    isInView = true;
    if (!reducedMotion) startLoop();
  }

  if ('ResizeObserver' in window && viewportEl) {
    var ro = new ResizeObserver(updateScale);
    ro.observe(viewportEl);
  }
  window.addEventListener('resize', updateScale, { passive: true });
  updateScale();
  setStep(0, false);

  window.addEventListener('pagehide', stopLoop, { once: true });

  window.__demoPreview = {
    getStep: function () { return currentIndex; },
    getState: function () { return FLOW[currentIndex].state; },
    getFlow: function () { return FLOW.map(function (f) { return f.state; }); },
    setStep: function (i) { setStep(i, false); },
    canAutoAdvance: canAutoAdvance
  };
})();
