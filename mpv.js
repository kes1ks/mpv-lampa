(function () {
  if (window.mpv_lampa_plugin) return;
  window.mpv_lampa_plugin = true;

  var MPV = 'C:\\Users\\1\\AppData\\Local\\Programs\\MPV\\mpv.exe';
  var METHOD = 'open';

  function note(t) { try { Lampa.Noty.show(t); } catch (e) {} }

  function openMpv(url) {
    try {
      if (typeof require === 'function') {
        var cp = require('child_process');
        cp.spawn(MPV, [url], { detached: true, stdio: 'ignore' }).unref();
        return;
      }
    } catch (e) { note('Node ошибка: ' + e.message); }

    var link = 'mpvlampa://' + encodeURIComponent(url);
    if (METHOD === 'open') window.open(link);
    else if (METHOD === 'location') window.location.href = link;
    else if (METHOD === 'iframe') {
      var f = document.createElement('iframe');
      f.style.display = 'none';
      f.src = link;
      document.body.appendChild(f);
      setTimeout(function () { f.remove(); }, 3000);
    }
  }

  function start() {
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
