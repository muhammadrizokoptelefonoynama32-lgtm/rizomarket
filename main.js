/* === Rizo Market: Asosiy Ishga Tushiruvchi (Main Entry) === */
document.addEventListener("DOMContentLoaded", function() {
  chrome();
  route();
  window.addEventListener("hashchange", route);
  
  // Realtime search
  var qInp = $("q");
  if (qInp) {
    qInp.addEventListener("input", function() {
      S.q = this.value;
      if (location.hash !== "#catalog") location.hash = "#catalog";
      else draw();
    });
  }

  // Countdown timer for deals
  setInterval(function() {
    var e = $("cd");
    if (!e) return;
    var n = new Date(), m = new Date(n);
    m.setHours(24, 0, 0, 0);
    var s = Math.floor((m - n) / 1000);
    var z = function(x) { return String(x).padStart(2, "0"); };
    e.textContent = z(Math.floor(s / 3600)) + ":" + z(Math.floor(s % 3600 / 60)) + ":" + z(s % 60);
  }, 1000);
});
