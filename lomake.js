// Yhteyslomake: tarkistaa kentät ja lähettää viestin lomakepalveluun (data-endpoint).
// Selaimen tarkistukset voi ohittaa, joten varsinainen roskapostisuodatus tehdään Formspreessä.
(function () {
  var form = document.getElementById('lomake');
  if (!form) return;
  var tila = document.getElementById('tila');
  var MIN_MS = 3000; // ihminen ei täytä lomaketta tätä nopeammin

  function show(text, ok) {
    tila.textContent = text;
    tila.className = 'msg ' + (ok ? 'ok' : 'err');
    tila.hidden = false;
  }

  // Yksiriviset kentät: ohjausmerkit ja rivinvaihdot pois (sähköpostiotsakkeiden väärentäminen).
  function rivi(s) {
    return String(s || '').replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029]+/g, ' ').trim();
  }
  // Viesti: rivinvaihdot ja sarkaimet säilyvät, muut ohjausmerkit pois.
  function teksti(s) {
    return String(s || '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f]+/g, '').trim();
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var puuttuu = [];
    ['nimi', 'email', 'viesti'].forEach(function (id) {
      var el = document.getElementById(id);
      var arvo = el.value.trim();
      var bad = !arvo || (el.type === 'email' && !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(arvo));
      el.setAttribute('aria-invalid', bad ? 'true' : 'false');
      if (bad) puuttuu.push(el.previousSibling ? el.previousSibling.textContent.trim() : id);
    });
    var soitto = document.getElementById('soitto'), puh = document.getElementById('puhelin');
    var puhPuuttuu = soitto.checked && !puh.value.trim();
    puh.setAttribute('aria-invalid', puhPuuttuu ? 'true' : 'false');
    if (puhPuuttuu) puuttuu.push('Puhelinnumero soittopyyntöä varten');
    if (puuttuu.length) {
      show('Täytä vielä: ' + puuttuu.join(', ').toLowerCase() + '.', false);
      return;
    }

    // Bottisuojaus: piilokenttä ja aika sivun avaamisesta. Ei evästeitä eikä ulkoista palvelua.
    if (form.elements._gotcha.value || performance.now() < MIN_MS) {
      show('Viestiä ei lähetetty. Odota hetki ja yritä uudelleen tai kirjoita suoraan osoitteeseen ' + window.POSTI + '.', false);
      form.elements._gotcha.value = '';
      return;
    }

    var lomake = new FormData(form), data = new FormData();
    ['nimi', 'email', 'puhelin', 'taloyhtio', 'rooli', 'soittopyynto'].forEach(function (k) {
      if (lomake.has(k)) data.append(k, rivi(lomake.get(k)));
    });
    data.append('viesti', teksti(lomake.get('viesti')));
    data.append('_gotcha', '');
    data.append('_subject', (data.get('soittopyynto') ? 'SOITTOPYYNTÖ – ' : 'Tarjouspyyntö: ') + data.get('rooli'));

    var btn = form.querySelector('button[type=submit]');
    btn.disabled = true;
    btn.textContent = 'Lähetetään…';
    // credentials: 'omit' = lomakepalvelun evästeitä ei oteta vastaan eikä lähetetä.
    fetch(form.getAttribute('data-endpoint'), {
      method: 'POST', body: data, headers: { Accept: 'application/json' }, credentials: 'omit'
    })
      .then(function (r) {
        if (!r.ok) throw new Error(r.status);
        form.reset();
        show('Kiitos! Viesti on perillä, ja palaan asiaan mahdollisimman pian.', true);
      })
      .catch(function () {
        show('Viesti ei lähtenyt. Kokeile uudelleen tai kirjoita suoraan osoitteeseen ' + window.POSTI + '.', false);
      })
      .then(function () {
        btn.disabled = false;
        btn.textContent = 'Lähetä viesti';
      });
  });
})();
