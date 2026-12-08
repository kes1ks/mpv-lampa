(function () {
  if (window.mpv_v2) return; window.mpv_v2 = true;
  function start() {
    var orig = Lampa.Player.play;
    Lampa.Player.play = function (data) {
      var url = data && data.url;
      if (url && /\/stream\//.test(url)) {
        Lampa.Noty.show('MPV: open');
        window.open('mpvlampa://' + encodeURIComponent(url));
        return;
      }
      return orig.apply(this, arguments);
    };
  }
  if (window.appready) start();
  else Lampa.Listener.follow('app', function (e) { if (e.type == 'ready') start(); });
})();
