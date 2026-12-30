// AP Digital, gedrag van de site (ontwerp v2, 07-12-2026). Wordt door de bouw naar /site.js gekopieerd.
// 1. Zacht invliegen bij scrollen ([data-in] van v2, [data-reveal] van de stadspagina's). Uit bij reduced motion.
// 2. WhatsApp-bolletje gaat even weg als het over een knop of formulierveld zou vallen.
// 2b. Contactkaartje: opent alleen na een klik op het bolletje, met een groet op Nederlandse tijd.
// 3. Formulier (Web3Forms, zelfde route en ids als de vorige site, zodat events.js de aanvraag telt).
// 4. Meten (events.js met Google-tag en cookiebanner, en Clarity) pas na de pagina: bij de eerste interactie of 3,5 s na load.
;(function () {
  // Snelheid (19-12-2026): bij het inladen niets uitlezen (maten, innerWidth) en geen load-luisteraar, anders moet de browser
  // de hele pagina binnen dit script opmeten en telt dat als blokkeertijd. Na de load iets doen = naLoad.
  function naLoad(fn, ms) { (function kijk() { if (document.readyState === 'complete') setTimeout(fn, ms); else setTimeout(kijk, 100) })() }
  var rustig = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // ---------- 1. invliegen ----------
  var els = [].slice.call(document.querySelectorAll('[data-in],[data-reveal]'))
  function toon(el) { el.classList.add('zicht'); el.classList.add('in') }
  if (rustig || !('IntersectionObserver' in window)) {
    els.forEach(toon)
  } else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { toon(e.target); io.unobserve(e.target) } })
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
    els.forEach(function (el) { io.observe(el) })
    // Vangnet: wat bij laden al in beeld staat meteen tonen.
    requestAnimationFrame(function () {
      els.forEach(function (el) {
        var r = el.getBoundingClientRect()
        if (r.top < innerHeight && r.bottom > 0) toon(el)
      })
    })
  }

  // Oplichtende vakjes in het raster pas laten bewegen bij de eerste beweging van de bezoeker (muis, scroll, tik, toets).
  // Tot dan staan ze stil (css: .beweeg), want een animatie die vanaf het laden loopt kost op een telefoon blokkeertijd.
  // Bij reduced motion nooit.
  var beweegSignalen = ['pointermove', 'pointerdown', 'touchstart', 'scroll', 'keydown']
  var beweeg = function () {
    document.documentElement.classList.add('beweeg')
    beweegSignalen.forEach(function (s) { removeEventListener(s, beweeg, { passive: true }) })
  }
  if (!rustig) beweegSignalen.forEach(function (s) { addEventListener(s, beweeg, { passive: true }) })

  // ---------- 2. WhatsApp-bolletje nooit over een knop ----------
  var bol = document.querySelector('.wa-bol')
  if (bol) {
    // Ook de bel-, WhatsApp- en mailregels; op smalle telefoons (onder 360) ook de introzin naast een kop (09-12-2026).
    var knoppen = null, lijst = function () { return [].slice.call(document.querySelectorAll('.knop, .knop-2, .knop-rand, button[type=submit], input:not([type=hidden]):not(.hp), textarea, .wissel-stip, .contact-regels a, .direct a' + (innerWidth < 360 ? ', .kop2>p' : ''))) }
    var bezig = false
    function check() {
      bezig = false
      if (!knoppen) knoppen = lijst()
      var b = bol.getBoundingClientRect(), raak = false
      // Rekenen met de vaste plek van het bolletje, ook als het net weg is.
      var rechts = innerWidth - parseFloat(getComputedStyle(bol).right), onder = innerHeight - parseFloat(getComputedStyle(bol).bottom)
      var vak = { l: rechts - b.width - 8, r: rechts + 8, t: onder - b.height - 8, o: onder + 8 }
      for (var i = 0; i < knoppen.length && !raak; i++) {
        var k = knoppen[i].getBoundingClientRect()
        if (!k.width) continue
        raak = k.left < vak.r && k.right > vak.l && k.top < vak.o && k.bottom > vak.t
      }
      bol.classList.toggle('weg', raak)
    }
    function plan() { if (!bezig) { bezig = true; requestAnimationFrame(check) } }
    addEventListener('scroll', plan, { passive: true })
    addEventListener('resize', plan)
    requestAnimationFrame(check)
  }

  // ---------- 2b. contactkaartje ----------
  var kaartje = document.getElementById('contactkaart')
  if (bol && kaartje) {
    var melding = null
    // Pas bij het openen bepaald, in de browser: de pagina zelf komt uit de cache en kent de tijd niet.
    var groet = function () {
      var uur = NaN
      try { uur = parseInt(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Amsterdam', hour: '2-digit', hourCycle: 'h23' }).format(new Date()), 10) } catch (x) {}
      return uur >= 18 ? 'Goedenavond' : uur >= 12 ? 'Goedemiddag' : uur >= 6 ? 'Goedemorgen' : 'Hoi'
    }
    // De cookiemelding staat ook onderin: het kaartje schuift er dan boven.
    var plek = function () {
      var c = document.getElementById('ap-consent')
      kaartje.style.setProperty('--ck-op', (c ? c.offsetHeight + 12 : 0) + 'px')
    }
    var sluit = function (terug) {
      if (kaartje.hidden) return
      kaartje.hidden = true
      bol.setAttribute('aria-expanded', 'false')
      if (melding) melding.disconnect()
      removeEventListener('resize', plek)
      if (terug) bol.focus({ preventScroll: true })
    }
    bol.addEventListener('click', function () {
      kaartje.querySelector('.ck-groet').textContent = groet()
      plek()
      kaartje.hidden = false
      bol.setAttribute('aria-expanded', 'true')
      kaartje.focus({ preventScroll: true })
      melding = new MutationObserver(plek)
      melding.observe(document.body, { childList: true })
      addEventListener('resize', plek)
    })
    kaartje.querySelector('.ck-dicht').addEventListener('click', function () { sluit(true) })
    kaartje.querySelector('.ck-keuzes').addEventListener('click', function (e) { if (e.target.closest('a')) sluit(false) })
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') sluit(true) })
    // Ernaast klikken of met Tab eruit lopen sluit ook; de cookiemelding telt niet als ernaast.
    var buiten = function (el) { return !kaartje.contains(el) && !bol.contains(el) && !(el.closest && el.closest('#ap-consent')) }
    document.addEventListener('pointerdown', function (e) { if (buiten(e.target)) sluit(false) })
    kaartje.addEventListener('focusout', function (e) { if (e.relatedTarget && buiten(e.relatedTarget)) sluit(false) })
  }

  // ---------- 3. formulier ----------
  var form = document.getElementById('contactForm')
  if (form) {
    var q = new URLSearchParams(location.search)
    var over = q.get('over')
    // Vóór het invullen onthouden: bij een verborgen veld verandert defaultValue mee met value.
    var lfOud = (document.getElementById('looking_for') || {}).value || ''
    if (over) {
      form.querySelectorAll('input[name=over]').forEach(function (i) { if (i.value === over) i.checked = true })
      var lf0 = document.getElementById('looking_for'); if (lf0 && !lf0.value && !form.querySelector('input[name=over]')) lf0.value = over
    }
    // Vanuit het contactkaartje: onderwerp van de mail en het begin van het bericht staan al klaar, de bezoeker kan alles aanpassen.
    var VOORAF = {
      offerte: ['Offerteaanvraag', 'Offerteaanvraag via AP Digital', 'Ik wil graag een offerte voor: '],
      websitecheck: ['Gratis websitecheck', 'Aanvraag gratis websitecheck via AP Digital', 'Ik wil graag de gratis websitecheck: een korte check met 3 verbeterpunten.\nMijn website is: ']
    }
    var vooraf = Object.prototype.hasOwnProperty.call(VOORAF, over) && VOORAF[over]
    if (vooraf) {
      var lf1 = document.getElementById('looking_for'), tekst0 = document.getElementById('message')
      if (lf1) lf1.value = vooraf[0]
      form.dataset.onderwerp = vooraf[1]
      if (tekst0 && !tekst0.value) tekst0.value = vooraf[2]
    }
    var abo = q.get('abo'), aboVeld = document.getElementById('abo')
    if (abo && aboVeld) aboVeld.value = abo
    // Vanuit een knop in een prijsblok (?pakket=groei) of bij een dienst (?over=apps): de keuze staat zichtbaar boven het formulier en
    // gaat mee in de aanvraag (pakket, looking_for). Alleen keuzes uit de lijst in _bron/data.mjs, de bouw zet ze hier neer.
    var KEUZES = {"basis":"Maandpakket Basis","groei":"Maandpakket Groei","compleet":"Maandpakket Compleet","startsite":"Startsite","website":"Website","bedrijfssite":"Bedrijfssite","maatwerk":"Maatwerk website","nieuwe-opzet":"Nieuwe opzet van mijn website","wijziging":"Wijziging aan mijn website","online-houden":"Online houden","zelf-hosten":"Zelf hosten","webshop":"Webshop","tool-op-maat":"Tool op maat","app-op-maat":"App op maat","software-op-maat":"Software op maat","webapplicatie":"Webapplicatie (App op maat)"}, ONDERWERPEN = {"vindbaar":"Vindbaar in Google en AI","websites":"Websites","webshops":"Webshops","apps":"Apps","automatisering":"Automatiseringen"}
    var uit = function (lijst, k) { return Object.prototype.hasOwnProperty.call(lijst, k) ? lijst[k] : '' }
    var gekozen = uit(KEUZES, (q.get('pakket') || '').trim().toLowerCase().replace(/\s+/g, '-'))
    var onderwerp0 = uit(ONDERWERPEN, over), pakketVeld = document.getElementById('pakket'), velden = document.getElementById('formFields')
    if ((gekozen || onderwerp0) && velden && pakketVeld) {
      var lf2 = document.getElementById('looking_for')
      pakketVeld.value = gekozen
      if (onderwerp0 && lf2) lf2.value = onderwerp0
      var blok0 = document.createElement('div'), naam0 = document.createElement('p'), label0 = document.createElement('small'), weg0 = document.createElement('button')
      blok0.className = 'gekozen'
      label0.textContent = gekozen ? 'Je keuze' : 'Je vraag gaat over'
      naam0.appendChild(label0)
      naam0.appendChild(document.createTextNode(gekozen || onderwerp0))
      weg0.type = 'button'
      weg0.textContent = 'Weghalen'
      weg0.addEventListener('click', function () {
        pakketVeld.value = ''
        if (lf2) lf2.value = lfOud
        blok0.remove()
        document.getElementById('name').focus()
      })
      blok0.appendChild(naam0)
      blok0.appendChild(weg0)
      velden.insertBefore(blok0, velden.firstChild)
    }
    var veld = function (id) { return document.getElementById(id) }
    var fout = function (el, aan) { el.closest('.veld').classList.toggle('fout', aan) }
    form.addEventListener('submit', function (e) {
      e.preventDefault()
      var naam = veld('name'), mail = veld('email'), tel = veld('phone'), bericht = veld('message')
      var mailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail.value.trim())
      var ok = true
      fout(naam, !naam.value.trim()); if (!naam.value.trim()) ok = false
      var contact = form.dataset.mail === 'verplicht' ? mailOk : (mailOk || tel.value.replace(/\D/g, '').length >= 9)
      fout(mail, !contact); if (!contact) ok = false
      if (!ok) { var eerste = form.querySelector('.fout input, .fout textarea'); if (eerste) eerste.focus(); return }
      var keuzes = []
      form.querySelectorAll('input[name=over]:checked').forEach(function (i) { keuzes.push(i.parentElement.textContent.trim()) })
      var lf = veld('looking_for'); if (lf && keuzes.length) lf.value = keuzes.join(', ')
      var knop = form.querySelector('button[type=submit]')
      knop.disabled = true; knop.textContent = 'Versturen...'
      var data = new FormData(form)
      data.delete('over')
      // De access_key van Web3Forms is bedoeld om publiek in de pagina te staan (geen geheim).
      data.append('access_key', 'd33cb3a8-8112-40a2-a85d-9501a91cdeea')
      var onderwerp = form.dataset.onderwerp || 'Nieuwe aanvraag via AP Digital'
      data.append('subject', onderwerp)
      data.append('from_name', 'AP Digital contactformulier')
      function klaar() {
        veld('formFields').style.display = 'none'
        veld('formSuccess').classList.add('visible')
      }
      function vangnet() {
        var regels = ['Naam: ' + naam.value, 'Bedrijf: ' + (veld('company') ? veld('company').value : ''), 'E-mail: ' + mail.value, 'Telefoon: ' + tel.value]
        if (veld('stad') && veld('stad').value) regels.push('Plaats: ' + veld('stad').value)
        if (veld('pakket') && veld('pakket').value) regels.push('Pakket: ' + veld('pakket').value)
        regels.push('Waar gaat het over: ' + (lf ? lf.value : ''), '', 'Bericht:', bericht ? bericht.value : '')
        location.href = 'mailto:info@apdigital.nl?subject=' + encodeURIComponent(onderwerp) + '&body=' + encodeURIComponent(regels.join('\n'))
        // Eerlijk blijven: via deze route is nog niets verstuurd, de bezoeker moet de mail zelf versturen.
        var blok = veld('formSuccess'), kop = blok.querySelector('h2, h3'), tekst = blok.querySelector('p')
        if (kop) kop.textContent = 'Nog één stap.'
        if (tekst) tekst.textContent = 'Het formulier kon niet verzenden. Er opent nu een mail met je gegevens: verstuur die, of bel 06 1416 0265.'
        klaar()
      }
      fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { Accept: 'application/json' }, body: data })
        .then(function (r) { return r.json() })
        .then(function (j) {
          // Alleen een echte ontvangst zet data-verzonden="ja"; daarop telt events.js de aanvraag (één keer).
          if (j.success === true || j.success === 'true') { form.dataset.verzonden = 'ja'; klaar(); laadMeten() }
          else vangnet()
        })
        .catch(vangnet)
    })
  }

  // ---------- 4. meten pas na de pagina ----------
  var geladen = false, klaar = false, gemist = []
  var signalen = ['pointerdown', 'keydown', 'touchstart', 'scroll']
  // Vangt contactklikken op zolang events.js nog niet geladen is; een nagebootste klik opent de link niet nog een keer.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="wa.me"], a[href^="tel:"], a[href^="mailto:"]')
    if (!a) return
    if (a.getAttribute('data-natellen')) { e.preventDefault(); return }
    if (!klaar) gemist.push(a)
  }, true)
  function laadMeten() {
    if (geladen) return
    geladen = true
    signalen.forEach(function (s) { removeEventListener(s, laadMeten, { passive: true }) })
    var s = document.createElement('script')
    s.src = '/events.js'
    s.async = true
    // Klikken op bellen, mail of WhatsApp van vóór events.js er was: alsnog tellen, zonder de link opnieuw te openen.
    s.onload = function () {
      klaar = true
      gemist.forEach(function (a) { a.setAttribute('data-natellen', '1'); a.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })); a.removeAttribute('data-natellen') })
      gemist = []
    }
    document.head.appendChild(s)
    // Clarity alleen op het echte domein (niet op previews of lokaal).
    if (location.hostname.indexOf('apdigital.nl') > -1) {
      ;(function (c, l, a, r, i, t, y) {
        c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments) }
        t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i
        y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y)
      })(window, document, 'clarity', 'script', 'wlzolill5t')
    }
  }
  window.apLaadMeten = laadMeten
  signalen.forEach(function (s) { addEventListener(s, laadMeten, { passive: true, once: true }) })
  naLoad(laadMeten, 3500)

  // ---------- 5. wisselende banner op home (feedback Alex 09-12-2026, punt 1) ----------
  // Elke 5 s de volgende dia. Stil bij aanwijzen met de muis, bij toetsenbordfocus, als de banner uit beeld is of het tabblad
  // verborgen, en bij reduced motion (stipjes en vegen werken dan wel). Dia 2 en 3 laden pas 1 s na de load van de pagina.
  ;[].forEach.call(document.querySelectorAll('[data-wissel]'), function (w) {
    var dias = [].slice.call(w.querySelectorAll('.dia')), stip = [].slice.call(w.querySelectorAll('.wissel-stip button')), houder = w.querySelector('.wissel-dias')
    if (dias.length < 2 || !houder) return
    var nu = 0, klok = null, muis = false, focus = false, inBeeld = true, TIJD = 5000
    function laad() { [].forEach.call(w.querySelectorAll('img[data-src]'), function (i) { i.src = i.getAttribute('data-src'); i.removeAttribute('data-src') }) }
    function plan() {
      clearTimeout(klok)
      if (!rustig && !muis && !focus && inBeeld && !document.hidden) klok = setTimeout(function () { toon(nu + 1) }, TIJD)
    }
    function toon(n, zelf) {
      laad()
      nu = (n + dias.length) % dias.length
      dias.forEach(function (d, i) { d.classList.toggle('aan', i === nu); if (i === nu) d.removeAttribute('aria-hidden'); else d.setAttribute('aria-hidden', 'true') })
      stip.forEach(function (k, i) { k.setAttribute('aria-current', i === nu ? 'true' : 'false') })
      if (zelf) houder.setAttribute('aria-live', 'polite')
      plan()
    }
    stip.forEach(function (k, i) { k.addEventListener('click', function () { toon(i, true) }) })
    w.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { muis = true; plan() } })
    w.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { muis = false; plan() } })
    // Alleen toetsenbordfocus houdt de banner stil; een tik op een stipje op de telefoon niet.
    w.addEventListener('focusin', function (e) { var kb = true; try { kb = e.target.matches(':focus-visible') } catch (x) {} if (kb) { focus = true; plan() } })
    w.addEventListener('keydown', function () { focus = true; plan() })
    w.addEventListener('focusout', function (e) { if (!w.contains(e.relatedTarget)) { focus = false; plan() } })
    var x0 = null, y0 = 0
    houder.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY }, { passive: true })
    houder.addEventListener('touchend', function (e) {
      if (x0 === null) return
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0
      x0 = null
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) toon(nu + (dx < 0 ? 1 : -1), true)
    }, { passive: true })
    document.addEventListener('visibilitychange', plan)
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { inBeeld = es[0].isIntersecting; plan() }).observe(w)
    w.classList.add('klaar')
    naLoad(laad, 1000)
    plan()
  })
})()
