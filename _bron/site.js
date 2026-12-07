// AP Digital, gedrag van de site (ontwerp v2, 07-12-2026). Wordt door de bouw naar /site.js gekopieerd.
// 1. Zacht invliegen bij scrollen ([data-in] van v2, [data-reveal] van de stadspagina's). Uit bij reduced motion.
// 2. WhatsApp-bolletje gaat even weg als het over een knop of formulierveld zou vallen.
// 3. Formulier (Web3Forms, zelfde route en ids als de vorige site, zodat events.js de aanvraag telt).
// 4. Meten (events.js met Google-tag en cookiebanner, en Clarity) pas na de pagina: bij de eerste interactie of 3,5 s na load.
;(function () {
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

  // ---------- 2. WhatsApp-bolletje nooit over een knop ----------
  var bol = document.querySelector('.wa-bol')
  if (bol) {
    var knoppen = [].slice.call(document.querySelectorAll('.knop, .knop-2, button[type=submit], input:not([type=hidden]):not(.hp), textarea'))
    var bezig = false
    function check() {
      bezig = false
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
    check()
  }

  // ---------- 3. formulier ----------
  var form = document.getElementById('contactForm')
  if (form) {
    var q = new URLSearchParams(location.search)
    var over = q.get('over')
    if (over) {
      form.querySelectorAll('input[name=over]').forEach(function (i) { if (i.value === over) i.checked = true })
      var lf0 = document.getElementById('looking_for'); if (lf0 && !lf0.value && !form.querySelector('input[name=over]')) lf0.value = over
    }
    ;['pakket', 'abo'].forEach(function (k) { var v = q.get(k), el = document.getElementById(k); if (v && el) el.value = v })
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
  if (document.readyState === 'complete') setTimeout(laadMeten, 3500)
  else addEventListener('load', function () { setTimeout(laadMeten, 3500) })
})()
