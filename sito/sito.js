(function () {
  var cfg = window.FDP || {};
  if (cfg.adsenseClient) {
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + encodeURIComponent(cfg.adsenseClient);
    s.crossOrigin = "anonymous";
    document.head.appendChild(s);
  }
  var dl = document.getElementById("dl");
  var attesa = document.getElementById("attesa");
  var sec = document.getElementById("sec");
  if (!dl) return;
  var locker = (cfg.locker || "").trim();
  var url = (locker && locker.indexOf("PASTE_") !== 0) ? locker : (cfg.fileZip || "#");
  dl.setAttribute("href", url);
  var n = 8;
  var t = setInterval(function () {
    n -= 1;
    if (sec) sec.textContent = String(n);
    if (n <= 0) {
      clearInterval(t);
      if (attesa) attesa.hidden = true;
      dl.hidden = false;
    }
  }, 1000);
})();
