(function () {
  if (window.mpv_v4) return; window.mpv_v4 = true;
  function start() {
    var orig = Lampa.Player.play;
    Lampa.Player.play = function (data) {
      var url = data && data.url;
      if (url && /\/stream\//.test(url)) {
        Lampa.Noty.show('MPV: iframe');
        var f = document.createElement('iframe');
        f.style.display = 'none';
        f.src = 'mpvlampa://' + encodeURIComponent(url);
        document.body.appendChild(f);
        setTimeout(function () { f.remove(); }, 3000);
        return;
      }
      return orig.apply(this, arguments);
    };
  }
  if (window.appready) start();
  else Lampa.Listener.follow('app', function (e) { if (e.type == 'ready') start(); });
})();
