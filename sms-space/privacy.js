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
})();
