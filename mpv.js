(function () {
  if (window.mpv_v5) return; window.mpv_v5 = true;
  function start() {
    var orig = Lampa.Player.play;
    Lampa.Player.play = function (data) {
      var url = data && data.url;
      if (url && /\/stream\//.test(url)) {
        try {
          Lampa.Noty.show('MPV: nw');
          nw.Shell.openExternal('mpvlampa://' + encodeURIComponent(url));
        } catch (e) { Lampa.Noty.show('MPV ошибка: ' + e.message); }
        return;
      }
      return orig.apply(this, arguments);
    };
  }
  if (window.appready) start();
  else Lampa.Listener.follow('app', function (e) { if (e.type == 'ready') start(); });
})();
