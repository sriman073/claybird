// Optional extras for the privacy page. The page reads fully without this file.
(function () {
  var KEY = 'claybird-theme';
  var root = document.documentElement;
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function systemDark() { return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches; }
  function isDark() { var t = root.getAttribute('data-theme'); return t ? t === 'dark' : systemDark(); }

  var choice = stored();
  if (choice === 'light' || choice === 'dark') root.setAttribute('data-theme', choice);

  var themeBtn = document.getElementById('theme-btn');
  if (themeBtn) {
    var sync = function () {
      var dark = isDark();
      themeBtn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
      // SVG elements have no .hidden property, so set the attribute directly.
      themeBtn.querySelector('.icon-sun').toggleAttribute('hidden', !dark);
      themeBtn.querySelector('.icon-moon').toggleAttribute('hidden', dark);
    };
    themeBtn.hidden = false;
    sync();
    themeBtn.addEventListener('click', function () {
      var next = isDark() ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem(KEY, next); } catch (e) {}
      sync();
    });
  }

  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return legacy(text); });
    }
    return Promise.resolve(legacy(text));
  }
  function legacy(text) {
    try {
      var area = document.createElement('textarea');
      area.value = text; area.setAttribute('readonly', ''); area.style.position = 'fixed'; area.style.opacity = '0';
      document.body.appendChild(area); area.select();
      var ok = document.execCommand('copy'); area.remove(); return ok;
    } catch (e) { return false; }
  }

  var buttons = document.querySelectorAll('[data-copy]');
  for (var i = 0; i < buttons.length; i++) {
    (function (btn) {
      btn.hidden = false;
      var status = document.getElementById(btn.getAttribute('aria-describedby'));
      btn.addEventListener('click', function () {
        copy(btn.getAttribute('data-copy')).then(function (ok) {
          if (!status) return;
          status.textContent = ok ? 'Copied' : 'Copy blocked. Select the address instead.';
          setTimeout(function () { status.textContent = ''; }, 2400);
        });
      });
    })(buttons[i]);
  }

  // Thin overlay scrollbar for mouse and trackpad users. Scrolling stays native.
  if (window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
    root.classList.add('os-on');
    var rail = document.createElement('div');
    rail.className = 'os-rail';
    rail.setAttribute('aria-hidden', 'true');
    var thumb = document.createElement('div');
    thumb.className = 'os-thumb';
    rail.appendChild(thumb);
    document.body.appendChild(rail);
    var geo = { top: 0, height: 0, range: 0, free: 0 };
    var hideTimer = 0, frame = 0, drag = null;

    var measure = function () {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(function () {
        var track = rail.clientHeight, view = window.innerHeight, full = root.scrollHeight;
        geo.range = full - view;
        if (geo.range <= 1) { rail.style.display = 'none'; return; }
        rail.style.display = '';
        geo.height = Math.max(36, (view / full) * track);
        geo.free = track - geo.height;
        geo.top = (window.scrollY / geo.range) * geo.free;
        thumb.style.height = geo.height + 'px';
        thumb.style.transform = 'translate3d(0,' + geo.top + 'px,0)';
      });
    };
    var wake = function () {
      thumb.classList.add('is-shown');
      clearTimeout(hideTimer);
      hideTimer = setTimeout(function () { thumb.classList.remove('is-shown'); }, 800);
    };
    var perPixel = function () { return geo.free > 0 ? geo.range / geo.free : 0; };

    window.addEventListener('scroll', function () { measure(); wake(); }, { passive: true });
    window.addEventListener('resize', measure);
    if (window.ResizeObserver) new ResizeObserver(measure).observe(document.body);
    measure();

    thumb.addEventListener('pointerdown', function (e) {
      if (e.button !== 0) return;
      e.preventDefault(); e.stopPropagation();
      thumb.setPointerCapture(e.pointerId);
      drag = { y: e.clientY, start: window.scrollY };
      thumb.classList.add('is-dragging');
      root.classList.add('os-dragging');
    });
    thumb.addEventListener('pointermove', function (e) {
      if (!drag) return;
      window.scrollTo(0, drag.start + (e.clientY - drag.y) * perPixel());
    });
    var end = function (e) {
      if (!drag) return;
      drag = null;
      thumb.classList.remove('is-dragging');
      root.classList.remove('os-dragging');
      if (thumb.hasPointerCapture(e.pointerId)) thumb.releasePointerCapture(e.pointerId);
    };
    thumb.addEventListener('pointerup', end);
    thumb.addEventListener('pointercancel', end);
    rail.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 || e.target !== rail) return;
      e.preventDefault();
      var rect = rail.getBoundingClientRect();
      window.scrollTo(0, Math.max(0, e.clientY - rect.top - geo.height / 2) * perPixel());
    });
  }
})();
