// Kaikilla sivuilla: kehysesto ja sähköpostiosoitteen kokoaminen.
(function () {
  // Sivua ei saa upottaa toiselle sivustolle (GitHub Pages ei tue frame-ancestors-otsaketta).
  if (window.top !== window.self) {
    document.documentElement.hidden = true;
    return;
  }
  // Osoite ei ole lähdekoodissa valmiina, jotta roskapostibotit eivät poimi sitä.
  // Ilman JavaScriptiä linkin paikalla näkyy luettava muoto, jossa @-merkin tilalla on (ät).
  var osoite = ['mikko', 'kauppinen'].join('.') + String.fromCharCode(64) + ['hallitusammattilainen', 'fi'].join('.');
  window.POSTI = osoite;
  document.querySelectorAll('a[data-posti]').forEach(function (a) {
    a.href = 'mail' + 'to:' + osoite;
    a.firstChild.nodeValue = osoite;
  });
})();
