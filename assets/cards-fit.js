/* Telefon: etichetele de pe carduri (Game Art · ...) nu lasa un cuvant singur pe un rand; daca se rup urat, se micsoreaza putin. */
(function () {
  function rows(e) {
    var r = document.createRange(); r.selectNodeContents(e);
    var tops = {}; [].slice.call(r.getClientRects()).forEach(function (x) { tops[Math.round(x.top)] = (tops[Math.round(x.top)] || 0) + x.width; });
    var k = Object.keys(tops).map(Number).sort(function (a, b) { return a - b; });
    return { n: k.length, last: k.length ? tops[k[k.length - 1]] / e.getBoundingClientRect().width : 1 };
  }
  function fit() {
    var tags = [].slice.call(document.querySelectorAll('.card .tag'));
    tags.forEach(function (e) { e.style.fontSize = ''; e.style.letterSpacing = ''; });
    if (window.innerWidth > 640) return;
    tags.forEach(function (e) {
      if (!e.offsetParent) return;
      var s = rows(e); if (s.n < 2 || s.last >= 0.4) return;
      var base = parseFloat(getComputedStyle(e).fontSize), ok = false;
      for (var f = base; f >= base * 0.78; f -= 0.2) {
        e.style.fontSize = f + 'px'; e.style.letterSpacing = f < base * 0.9 ? '.02em' : '.04em';
        var t = rows(e); if (t.n === 1 || (t.n === s.n && t.last >= 0.4) || t.n < s.n) { ok = true; break; }
      }
      if (!ok) { e.style.fontSize = base * 0.78 + 'px'; e.style.letterSpacing = '.02em'; }
    });
  }
  window.addEventListener('load', fit); window.addEventListener('resize', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
})();
