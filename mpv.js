(function () {
  if (window.mpv_lampa_plugin) return;
  window.mpv_lampa_plugin = true;

  function note(t) { try { Lampa.Noty.show(t); } catch (e) {} }

  function openMpv(url) {
    note('MPV: отправляю ссылку в систему');
    var a = document.createElement('a');
    a.href = 'mpvlampa://' + encodeURIComponent(url);
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function start() {
    note('MPV плагин загружен');
    var orig = Lampa.Player.play;
    Lampa.Player.play = function (data) {
      var url = data && data.url;
      note('Player.play вызван: ' + (url ? String(url).slice(0, 70) : 'url нет'));
      if (url && /\/stream\//.test(url)) {
        openMpv(url);
        return;
      }
      return orig.apply(this, arguments);
    };
  }

  if (window.appready) start();
  else Lampa.Listener.follow('app', function (e) { if (e.type == 'ready') start(); });
})();
