(function () {
  if (window.mpv_v6) return; window.mpv_v6 = true;
  function start() {
    var orig = Lampa.Player.play;
    Lampa.Player.play = function (data) {
      var url = data && data.url;
      if (url && /\/stream\//.test(url)) {
        try {
          Lampa.Noty.show('MPV: electron');
          require('electron').shell.openExternal('mpvlampa://' + encodeURIComponent(url));
        } catch (e) { Lampa.Noty.show('MPV ошибка: ' + e.message); }
        return;
      }
      return orig.apply(this, arguments);
    };
  }
  if (window.appready) start();
  else Lampa.Listener.follow('app', function (e) { if (e.type == 'ready') start(); });
})();
