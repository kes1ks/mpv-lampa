(function () {
  if (window.mpv_v3) return; window.mpv_v3 = true;
  function start() {
    var orig = Lampa.Player.play;
    Lampa.Player.play = function (data) {
      var url = data && data.url;
      if (url && /\/stream\//.test(url)) {
        Lampa.Noty.show('MPV: location');
        window.location.href = 'mpvlampa://' + encodeURIComponent(url);
        return;
      }
      return orig.apply(this, arguments);
    };
  }
  if (window.appready) start();
  else Lampa.Listener.follow('app', function (e) { if (e.type == 'ready') start(); });
})();
