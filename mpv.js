(function () {
  if (window.mpv_lampa_plugin) return;
  window.mpv_lampa_plugin = true;

  var MPV = 'C:\\Users\\1\\AppData\\Local\\Programs\\MPV\\mpv.exe';
  // если Node недоступен, меняйте этот способ по очереди: 'open', 'location', 'iframe'
  var METHOD = 'open';

  function note(t) { try { Lampa.Noty.show(t); } catch (e) {} }

  function openMpv(url) {
    // 1) прямой запуск через Node, если он доступен в сборке
    try {
      if (typeof require === 'function') {
        var cp = require('child_process');
        cp.spawn(MPV, [url], { detached: true, stdio: 'ignore' }).unref();
        note('MPV: запущен через Node');
        return;
      }
    } catch (e) { note('Node ошибка: ' + e.message); }

    // 2) протокол mpvlampa://
    var link = 'mpvlampa://' + encodeURIComponent(url);
    note('MPV: Node нет, пробую способ ' + METHOD);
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
    note('MPV плагин загружен. UA: ' + navigator.userAgent.slice(0, 60));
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
