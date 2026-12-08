(function () {
  if (window.mpv_lampa_plugin) return;
  window.mpv_lampa_plugin = true;

  function start() {
    var orig = Lampa.Player.play;
    Lampa.Player.play = function (data) {
      var url = data && data.url;
      if (url && /\/stream\//.test(url)) {
        window.location.href = 'mpvlampa://' + encodeURIComponent(url);
        return;
      }
      return orig.apply(this, arguments);
    };
  }

  if (window.appready) start();
  else Lampa.Listener.follow('app', function (e) { if (e.type == 'ready') start(); });
})();
