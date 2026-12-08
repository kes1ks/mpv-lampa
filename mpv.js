(function () {
  if (window.mpv_lampa_plugin) return;
  window.mpv_lampa_plugin = true;

  var VERSION = 'debug-3';
  var MPV = 'C:\\Users\\1\\AppData\\Local\\Programs\\MPV\\mpv.exe';

  function note(t) { try { Lampa.Noty.show(t); } catch (e) {} }

  function openMpv(url) {
    var link = 'mpvlampa://' + encodeURIComponent(url);

    var steps = [
      ['1. Node spawn', function () {
        if (typeof require !== 'function') throw new Error('require недоступен');
        require('child_process').spawn(MPV, [url], { detached: true, stdio: 'ignore' }).unref();
      }],
      ['2. window.open', function () {
        var w = window.open(link);
        note('window.open вернул: ' + (w ? 'окно' : 'null'));
      }],
      ['3. window.open _self', function () { window.open(link, '_self'); }],
      ['4. location.href', function () { window.location.href = link; }],
      ['5. iframe', function () {
        var f = document.createElement('iframe');
        f.style.display = 'none';
        f.src = link;
        document.body.appendChild(f);
        setTimeout(function () { f.remove(); }, 3000);
      }],
      ['6. клик по ссылке', function () {
        var a = document.createElement('a');
        a.href = link;
        document.body.appendChild(a);
        a.click();
        a.remove();
      }]
    ];

    steps.forEach(function (s, i) {
      setTimeout(function () {
        note('Способ ' + s[0]);
        try { s[1](); } catch (e) { note('Ошибка в способе ' + s[0] + ': ' + e.message); }
      }, i * 4000);
    });
  }

  function start() {
    note('MPV плагин ' + VERSION);
    var orig = Lampa.Player.play;
    Lampa.Player.play = function (data) {
      var url = data && data.url;
      if (url && /\/stream\//.test(url)) { openMpv(url); return; }
      return orig.apply(this, arguments);
    };
  }

  if (window.appready) start();
  else Lampa.Listener.follow('app', function (e) { if (e.type == 'ready') start(); });
})();
