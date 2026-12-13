(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Mobile navigation
  var toggle = document.querySelector('.menu-toggle');
  var body = document.body;

  function closeMenu() {
    body.classList.remove('nav-open');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = body.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? '收起菜单' : '展开菜单');
    });
  }

  document.querySelectorAll('.nav-links a').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeMenu();
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 860) closeMenu();
  });

  // Scrollable console log with a "back to latest" button
  var log = document.querySelector('.pt-log');
  var latestButton = document.querySelector('.pt-latest');

  if (log && latestButton) {
    function updateLatestButton() {
      var atBottom = log.scrollTop + log.clientHeight >= log.scrollHeight - 20;
      latestButton.classList.toggle('is-visible', !atBottom);
    }
    log.addEventListener('scroll', updateLatestButton, { passive: true });
    latestButton.addEventListener('click', function () {
      log.scrollTop = log.scrollHeight;
      updateLatestButton();
    });
    updateLatestButton();
  }

  // Install command tabs + copy button
  var installTabs = Array.prototype.slice.call(document.querySelectorAll('[data-install-tab]'));
  var installPanes = Array.prototype.slice.call(document.querySelectorAll('[data-install-pane]'));
  var copyButton = document.querySelector('[data-copy]');
  var copyLabel = copyButton ? copyButton.querySelector('[data-copy-label]') : null;

  installTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var name = tab.getAttribute('data-install-tab');
      installTabs.forEach(function (other) {
        var active = other === tab;
        other.classList.toggle('is-active', active);
        other.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      installPanes.forEach(function (pane) {
        pane.hidden = pane.getAttribute('data-install-pane') !== name;
      });
    });
  });

  function fallbackCopy(text, done) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try { document.execCommand('copy'); done(); } catch (error) { /* clipboard unavailable */ }
    document.body.removeChild(area);
  }

  if (copyButton) {
    copyButton.addEventListener('click', function () {
      var pane = installPanes.filter(function (item) { return !item.hidden; })[0];
      if (!pane) return;
      var text = pane.innerText || pane.textContent;
      function done() {
        if (copyLabel) copyLabel.textContent = '已复制';
        window.setTimeout(function () {
          if (copyLabel) copyLabel.textContent = '复制';
        }, 1600);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
      } else {
        fallbackCopy(text, done);
      }
    });
  }

  // Games marquee playhead label follows the tile closest to the centre
  var gameTiles = Array.prototype.slice.call(document.querySelectorAll('.game-tile[data-name]'));
  var gameName = document.querySelector('[data-game-name]');
  var gamePort = document.querySelector('[data-game-port]');

  if (gameTiles.length && gameName && gamePort && !reduceMotion) {
    var previousGame = '';
    window.setInterval(function () {
      var middle = window.innerWidth / 2;
      var nearest = null;
      var smallest = Infinity;
      gameTiles.forEach(function (tile) {
        var box = tile.getBoundingClientRect();
        if (box.right < 0 || box.left > window.innerWidth) return;
        var distance = Math.abs((box.left + box.right) / 2 - middle);
        if (distance < smallest) {
          smallest = distance;
          nearest = tile;
        }
      });
      if (!nearest) return;
      var key = nearest.getAttribute('data-name') + nearest.getAttribute('data-port');
      if (key === previousGame) return;
      previousGame = key;
      gameName.textContent = nearest.getAttribute('data-name');
      gamePort.textContent = nearest.getAttribute('data-port');
    }, 200);
  }

  // Feature index scroll spy
  var featureLinks = Array.prototype.slice.call(document.querySelectorAll('.feature-index nav a'));
  var features = featureLinks
    .map(function (link) { return document.querySelector(link.getAttribute('href')); })
    .filter(Boolean);

  if (features.length && 'requestAnimationFrame' in window) {
    var queued = false;
    function updateActive() {
      queued = false;
      var current = features[0].id;
      features.forEach(function (feature) {
        if (feature.getBoundingClientRect().top <= 180) current = feature.id;
      });
      featureLinks.forEach(function (link) {
        link.classList.toggle('is-active', link.getAttribute('href') === '#' + current);
      });
    }
    window.addEventListener('scroll', function () {
      if (!queued) {
        queued = true;
        window.requestAnimationFrame(updateActive);
      }
    }, { passive: true });
    updateActive();
  }

  // Subtle reveal on scroll, disabled when motion is reduced or IntersectionObserver is unavailable
  if (!reduceMotion && 'IntersectionObserver' in window) {
    var targets = document.querySelectorAll(
      '.feature, .loc-card, .eco-card, .steps li, .sponsor-block, .section-heading, .repo-card'
    );
    root.classList.add('js');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    targets.forEach(function (target, index) {
      target.classList.add('reveal');
      target.style.transitionDelay = (index % 3) * 60 + 'ms';
      observer.observe(target);
    });
  }
})();
