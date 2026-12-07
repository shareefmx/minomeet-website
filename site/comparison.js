/*! Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE. */
(function () {
  'use strict';

  var data = window.MINOMEET_COMPARISON_DATA;
  if (!data) return;

  var doc = document;
  var legendEl = doc.getElementById('compare-legend');
  var tableEl = doc.getElementById('compare-table');
  var mobileWrap = doc.getElementById('compare-mobile-wrap');
  var sourcesList = doc.getElementById('compare-sources-list');
  var isMinimal = Boolean(doc.querySelector('[data-compare-mode="minimal"]'));
  var MINIMAL_IDS = [
    'realtime-transcription',
    'bot-free-capture',
    'on-device-privacy',
    'local-ai-byok',
    'open-source',
    'followup-emails',
    'no-subscription-caps'
  ];
  var activeFeatures = isMinimal
    ? data.features.filter(function (f) { return MINIMAL_IDS.indexOf(f.id) !== -1; })
    : data.features;

  var STATUS_META = {
    supported: { label: 'Fully supported', cls: 'is-supported' },
    partial: { label: 'Partial / Limited / Paid', cls: 'is-partial' },
    unsupported: { label: 'Not supported', cls: 'is-unsupported' },
    unverified: { label: 'Not verified', cls: 'is-unverified' }
  };

  function createStatusIcon(status) {
    var svg = doc.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 16 16');
    svg.setAttribute('width', '15');
    svg.setAttribute('height', '15');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('aria-hidden', 'true');
    svg.classList.add('compare-status-svg');

    var meta = STATUS_META[status] || STATUS_META.unverified;
    var wrap = doc.createElement('span');
    wrap.className = 'compare-status-badge ' + meta.cls;
    wrap.setAttribute('role', 'img');
    wrap.setAttribute('aria-label', meta.label);
    wrap.setAttribute('title', meta.label);

    var path = doc.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', '2');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');

    if (status === 'supported') {
      path.setAttribute('d', 'M3.5 8.5l3 3 6-6.5');
      svg.appendChild(path);
    } else if (status === 'partial') {
      var circle = doc.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', '8');
      circle.setAttribute('cy', '8');
      circle.setAttribute('r', '5.5');
      circle.setAttribute('stroke', 'currentColor');
      circle.setAttribute('stroke-width', '1.6');
      path.setAttribute('d', 'M5.5 8h5');
      svg.appendChild(circle);
      svg.appendChild(path);
    } else if (status === 'unsupported') {
      path.setAttribute('d', 'M4.5 4.5l7 7M11.5 4.5l-7 7');
      svg.appendChild(path);
    } else {
      path.setAttribute('d', 'M6.2 6.2a2 2 0 1 1 2.8 1.8c-.6.3-1 .7-1 1.4v.4M8 12.4h.01');
      svg.appendChild(path);
    }

    wrap.appendChild(svg);
    return wrap;
  }

  function createProductHeaderContent(product) {
    var box = doc.createElement('div');
    box.className = 'compare-product-head' + (product.isPrimary ? ' is-primary' : '');

    var topRow = doc.createElement('div');
    topRow.className = 'compare-product-title-row';

    if (product.logo) {
      var logo = doc.createElement('img');
      logo.src = product.logo;
      logo.width = 22;
      logo.height = 22;
      logo.alt = '';
      logo.className = 'compare-product-logo' + (product.isPrimary ? ' is-primary-logo' : '');
      topRow.appendChild(logo);
    } else {
      var mark = doc.createElement('span');
      mark.className = 'compare-product-monogram';
      mark.setAttribute('aria-hidden', 'true');
      mark.textContent = product.name.charAt(0);
      topRow.appendChild(mark);
    }

    var nameSpan = doc.createElement('span');
    nameSpan.className = 'compare-product-name';
    nameSpan.textContent = product.name;
    topRow.appendChild(nameSpan);
    box.appendChild(topRow);

    if (product.badge) {
      var badge = doc.createElement('span');
      badge.className = 'compare-primary-badge';
      badge.textContent = product.badge;
      box.appendChild(badge);
    } else if (product.tagline) {
      var tag = doc.createElement('span');
      tag.className = 'compare-product-tag';
      tag.textContent = product.tagline;
      box.appendChild(tag);
    }

    return box;
  }

  function createCellContent(cell, product, feature) {
    var inner = doc.createElement('div');
    inner.className = 'compare-cell-inner';

    var top = doc.createElement('div');
    top.className = 'compare-cell-top';
    top.appendChild(createStatusIcon(cell.status));

    var label = doc.createElement('span');
    label.className = 'compare-cell-label';
    label.textContent = cell.label;
    top.appendChild(label);
    inner.appendChild(top);

    if (cell.isBeta) {
      var beta = doc.createElement('span');
      beta.className = 'release-tag compare-beta-tag';
      beta.textContent = 'Beta';
      inner.appendChild(beta);
    }

    if (cell.detail || cell.planRestrictions || cell.platformRestrictions) {
      var sub = doc.createElement('span');
      sub.className = 'compare-cell-sub';
      sub.textContent = cell.detail || cell.planRestrictions || cell.platformRestrictions;
      inner.appendChild(sub);
    }

    return inner;
  }

  function createFeatureNameCell(feature) {
    var box = doc.createElement('div');
    box.className = 'compare-feature-cell';

    var titleRow = doc.createElement('div');
    titleRow.className = 'compare-feature-title-row';

    var name = doc.createElement('span');
    name.className = 'compare-feature-name';
    name.textContent = feature.name;
    titleRow.appendChild(name);

    if (feature.detailedExplanation) {
      var infoBtn = doc.createElement('button');
      infoBtn.type = 'button';
      infoBtn.className = 'compare-info-btn';
      infoBtn.setAttribute('aria-label', 'More details about ' + feature.name);
      infoBtn.setAttribute('aria-expanded', 'false');
      infoBtn.textContent = '?';

      var tip = doc.createElement('div');
      tip.className = 'compare-feature-detail';
      tip.hidden = true;
      tip.textContent = feature.detailedExplanation;

      infoBtn.addEventListener('click', function () {
        var expanded = infoBtn.getAttribute('aria-expanded') === 'true';
        infoBtn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        tip.hidden = expanded;
      });

      titleRow.appendChild(infoBtn);
      box.appendChild(titleRow);
      box.appendChild(tip);
    } else {
      box.appendChild(titleRow);
    }

    return box;
  }

  function renderLegend() {
    if (!legendEl) return;
    legendEl.replaceChildren();
    ['supported', 'partial', 'unsupported', 'unverified'].forEach(function (key) {
      var item = doc.createElement('span');
      item.className = 'compare-legend-item';
      item.appendChild(createStatusIcon(key));
      var text = doc.createElement('span');
      text.textContent = STATUS_META[key].label;
      item.appendChild(text);
      legendEl.appendChild(item);
    });
  }

  function renderDesktopTable() {
    if (!tableEl) return;

    var thead = doc.createElement('thead');
    var headRow = doc.createElement('tr');

    var featureTh = doc.createElement('th');
    featureTh.scope = 'col';
    featureTh.className = 'compare-col-feature';
    featureTh.textContent = 'Feature';
    headRow.appendChild(featureTh);

    data.products.forEach(function (product) {
      var th = doc.createElement('th');
      th.scope = 'col';
      th.className = 'compare-col-product' + (product.isPrimary ? ' is-primary-col' : '');
      th.appendChild(createProductHeaderContent(product));
      headRow.appendChild(th);
    });

    thead.appendChild(headRow);
    tableEl.appendChild(thead);

    var tbody = doc.createElement('tbody');

    data.categories.forEach(function (cat) {
      var catFeatures = activeFeatures.filter(function (f) { return f.category === cat.id; });
      if (!catFeatures.length) return;

      var catRow = doc.createElement('tr');
      catRow.className = 'compare-category-row';
      var catCell = doc.createElement('th');
      catCell.scope = 'colgroup';
      catCell.colSpan = data.products.length + 1;
      catCell.textContent = cat.label;
      catRow.appendChild(catCell);
      tbody.appendChild(catRow);

      catFeatures.forEach(function (feature) {
        var row = doc.createElement('tr');
        row.className = 'compare-data-row';

        var rowHead = doc.createElement('th');
        rowHead.scope = 'row';
        rowHead.className = 'compare-col-feature';
        rowHead.appendChild(createFeatureNameCell(feature));
        row.appendChild(rowHead);

        data.products.forEach(function (product) {
          var td = doc.createElement('td');
          td.className = product.isPrimary ? 'is-primary-col' : '';
          var cell = feature.values[product.id] || { status: 'unverified', label: 'Not verified' };
          td.appendChild(createCellContent(cell, product, feature));
          row.appendChild(td);
        });

        tbody.appendChild(row);
      });
    });

    tableEl.appendChild(tbody);
  }

  function renderMobileComparison() {
    if (!mobileWrap) return;
    mobileWrap.replaceChildren();

    var competitors = data.products.filter(function (p) { return !p.isPrimary; });
    var primary = data.products[0];
    var selectedId = competitors[0].id;

    var selectorWrap = doc.createElement('div');
    selectorWrap.className = 'compare-mobile-controls';

    var selectorLabel = doc.createElement('label');
    selectorLabel.className = 'compare-mobile-label';
    selectorLabel.setAttribute('for', 'compare-competitor-select');
    selectorLabel.textContent = 'Compare Minomeet against:';
    selectorWrap.appendChild(selectorLabel);

    var pills = doc.createElement('div');
    pills.className = 'compare-mobile-pills';
    pills.setAttribute('role', 'tablist');
    pills.setAttribute('aria-label', 'Select competitor to compare');

    var select = doc.createElement('select');
    select.id = 'compare-competitor-select';
    select.className = 'compare-mobile-select';

    competitors.forEach(function (comp) {
      var pill = doc.createElement('button');
      pill.type = 'button';
      pill.role = 'tab';
      pill.className = 'compare-mobile-pill' + (comp.id === selectedId ? ' is-active' : '');
      pill.setAttribute('aria-selected', comp.id === selectedId ? 'true' : 'false');
      pill.textContent = comp.name;
      pill.dataset.competitorId = comp.id;
      pill.addEventListener('click', function () {
        updateSelection(comp.id);
      });
      pills.appendChild(pill);

      var opt = doc.createElement('option');
      opt.value = comp.id;
      opt.textContent = comp.name;
      select.appendChild(opt);
    });

    select.addEventListener('change', function () {
      updateSelection(select.value);
    });

    selectorWrap.appendChild(pills);
    selectorWrap.appendChild(select);
    mobileWrap.appendChild(selectorWrap);

    var cardsHost = doc.createElement('div');
    cardsHost.className = 'compare-mobile-cards';
    cardsHost.setAttribute('aria-live', 'polite');
    mobileWrap.appendChild(cardsHost);

    function renderSelected(compId) {
      var competitor = competitors.find(function (c) { return c.id === compId; }) || competitors[0];
      cardsHost.replaceChildren();

      // Sticky comparison header
      var stickyHead = doc.createElement('div');
      stickyHead.className = 'compare-mobile-sticky-head';
      var leftH = doc.createElement('div');
      leftH.className = 'is-primary-head';
      leftH.appendChild(createProductHeaderContent(primary));
      var rightH = doc.createElement('div');
      rightH.appendChild(createProductHeaderContent(competitor));
      stickyHead.appendChild(leftH);
      stickyHead.appendChild(rightH);
      cardsHost.appendChild(stickyHead);

      data.categories.forEach(function (cat) {
        var catFeatures = activeFeatures.filter(function (f) { return f.category === cat.id; });
        if (!catFeatures.length) return;

        var catHeading = doc.createElement('h3');
        catHeading.className = 'compare-mobile-cat';
        catHeading.textContent = cat.label;
        cardsHost.appendChild(catHeading);

        catFeatures.forEach(function (feature) {
          var card = doc.createElement('article');
          card.className = 'compare-mobile-card';

          var title = doc.createElement('h4');
          title.className = 'compare-mobile-feature';
          title.textContent = feature.name;
          card.appendChild(title);

          if (feature.detailedExplanation) {
            var desc = doc.createElement('p');
            desc.className = 'compare-mobile-desc';
            desc.textContent = feature.detailedExplanation;
            card.appendChild(desc);
          }

          var grid = doc.createElement('div');
          grid.className = 'compare-mobile-pair';

          var minoCol = doc.createElement('div');
          minoCol.className = 'compare-mobile-col is-primary-col';
          var minoTitle = doc.createElement('span');
          minoTitle.className = 'compare-mobile-col-name';
          minoTitle.textContent = primary.name;
          minoCol.appendChild(minoTitle);
          minoCol.appendChild(createCellContent(feature.values[primary.id], primary, feature));

          var compCol = doc.createElement('div');
          compCol.className = 'compare-mobile-col';
          var compTitle = doc.createElement('span');
          compTitle.className = 'compare-mobile-col-name';
          compTitle.textContent = competitor.name;
          compCol.appendChild(compTitle);
          compCol.appendChild(createCellContent(feature.values[competitor.id], competitor, feature));

          grid.appendChild(minoCol);
          grid.appendChild(compCol);
          card.appendChild(grid);
          cardsHost.appendChild(card);
        });
      });
    }

    function updateSelection(newId) {
      selectedId = newId;
      select.value = newId;
      Array.prototype.forEach.call(pills.querySelectorAll('.compare-mobile-pill'), function (btn) {
        var active = btn.dataset.competitorId === newId;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      renderSelected(newId);
    }

    renderSelected(selectedId);
  }

  function renderSources() {
    if (!sourcesList || !Array.isArray(data.sources)) return;
    sourcesList.replaceChildren();
    data.sources.forEach(function (src) {
      var li = doc.createElement('li');
      var a = doc.createElement('a');
      a.href = src.url;
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = src.name;
      li.appendChild(a);
      sourcesList.appendChild(li);
    });
  }

  renderLegend();
  renderDesktopTable();
  renderMobileComparison();
  renderSources();
})();
