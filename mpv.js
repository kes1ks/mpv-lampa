(function () {
  if (window.mpv_v1) return; window.mpv_v1 = true;
  var MPV = 'C:\\Users\\1\\AppData\\Local\\Programs\\MPV\\mpv.exe';
  function start() {
    var orig = Lampa.Player.play;
    Lampa.Player.play = function (data) {
      var url = data && data.url;
      if (url && /\/stream\//.test(url)) {
        try {
          Lampa.Noty.show('MPV: node');
          require('child_process').spawn(MPV, [url], { detached: true, stdio: 'ignore' }).unref();
        } catch (e) { Lampa.Noty.show('MPV ошибка: ' + e.message); }
        return;
      }
      return orig.apply(this, arguments);
    };
  }
  if (window.appready) start();
  else Lampa.Listener.follow('app', function (e) { if (e.type == 'ready') start(); });
})();
