(function () {
  if (window.mpv_lampa_plugin) return;
  window.mpv_lampa_plugin = true;

  function start() {
    var orig = Lampa.Player.play;
    Lampa.Player.play = function (data) {
      var url = data && data.url;
      if (url && /\/stream\//.test(url)) {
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
