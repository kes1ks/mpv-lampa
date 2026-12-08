(function () {
  if (window.mpv_lampa_plugin) return;
  window.mpv_lampa_plugin = true;

  function openMpv(url) {
    var a = document.createElement('a');
    a.href = 'mpvlampa://' + encodeURIComponent(url);
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function start() {
    Lampa.Noty.show('MPV плагин загружен');
    var orig = Lampa.Player.play;
    Lampa.Player.play = function (data) {
      if (data && data.url && /\/stream\//.test(data.url)) {
        openMpv(data.url);
        return;
      }
      return orig.apply(this, arguments);
    };
  }

  if (window.appready) start();
  else Lampa.Listener.follow('app', function (e) { if (e.type == 'ready') start(); });
})();
