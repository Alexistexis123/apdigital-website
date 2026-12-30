// Stadspagina's met een eigen opbouw. Go Alex 27-12-2026: Amstelveen, Doetinchem, Apeldoorn, Veenendaal (live). Ontwerp 27-12-2026: Ede, Wageningen, Nijmegen, Tiel, Zaltbommel, Den Haag.
// Reden: de stadspagina's waren gemiddeld 65% gelijk (reeksen van 5 woorden). Per pagina bepalen de echte zoekvragen de blokken.
// Zoekvragen: Search Console, 26-09 t/m 24-12-2026, vertoningen per pagina+zoekvraag. Feiten en bedragen: vault Areas/AP Digital/aanbod.md
// en voorwaarden 1.4; beschrijvingen van projecten gelijk aan /werk. Geen klant, kantoor of bezoek in deze plaatsen: dat staat er ook zo.
// De oude teksten van deze vier staan nog in steden.json (naam en slug komen daar nog vandaan), maar worden niet meer gebruikt.
const link = (href, t) => `<a class="tekst-link" href="${href}"${/^http/.test(href) ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`
const m = s => `<span class="serif">${s}</span>`
const sectie = (licht, inhoud, cls = '') => `<section class="sectie${licht ? ' licht' : ''}"${cls}><div class="wrap">${inhoud}</div></section>`

export default ({ kies, duo, webshop, maten, appMaten, WERK, UUR }) => {
  const [start, web, bedrijf, op] = maten
  const [tool, app] = appMaten
  // Knop in een prijsblok: naar het formulier onderaan dezelfde plaatspagina, met de keuze ingevuld.
  const k = (plaats, sleutel, tekst) => kies(sleutel, { tekst, pagina: `/websites-laten-maken-${plaats}` })
  const werk = id => WERK.find(x => x[0] === id)
  // Voorbeeld uit het werk: beeld plus een eigen bijschrift. De naam en het adres komen uit WERK_SITES.
  const project = (id, tekst) => { const [, naam, , url] = werk(id); return `<figure data-in>${duo(`${id}-d.webp`, `${id}-m.webp`, `Website ${naam}`)}<figcaption><h3>${naam}</h3><p>${tekst}</p><p>${link(url, `Bekijk ${naam}`)}</p></figcaption></figure>` }

  return {
    // ---------- AMSTELVEEN ----------
    // Hoofdzoekwoord: website laten maken amstelveen (573). Ernaast: webdesign (670), webshop laten bouwen/op maat/bouwen/laten maken (1.259 samen),
    // website bouwen (427), website op maat (360), webapplicatie(s) (456), online marketing(bureau) (230).
    'websites-laten-maken-amstelveen': {
      beschrijving: 'Website, webshop of webapplicatie laten maken in Amstelveen? Website vanaf €299, online in 2 dagen. Webshop vanaf €1.500. Prijzen excl. btw.',
      dienst: 'Websites vanaf €299, webshops vanaf €1.500, andere sites op maat vanaf €2.500 en webapplicaties vanaf €5.000, excl. btw. Op afstand gemaakt vanuit Arnhem.',
      offers: [['Website', start.getal], ['Webshop', webshop.getal], ['Site op maat', op.getal], ['Webapplicatie', app.getal]],
      intro: `Een website laten maken in Amstelveen kan vanaf ${start.prijs} excl. btw, online in 2 dagen. Een webshop begint bij ${webshop.prijs} en een andere site op maat bij ${op.prijs}, met de planning in overleg.`,
      knop: 'Vertel wat je zoekt',
      stijl: `.maat-rijen.keuze li{grid-template-columns:minmax(0,1fr) 176px 180px 190px}@media (max-width:1000px){.maat-rijen.keuze li{grid-template-columns:minmax(0,1fr) 210px 230px}}.licht .paar{border-top:0;padding:56px 0 0}@media (max-width:760px){.maat-rijen.keuze li{grid-template-columns:minmax(0,1fr) auto}}`,
      blokken: [
        sectie(true, `<h2 data-in>Wat moet een bezoeker ${m('kunnen?')}</h2><p class="onder-kop" data-in>Dat bepaalt wat je nodig hebt, en dus de prijs.</p>
  <ul class="maat-rijen keuze"><li data-in><div><h3>Lezen en contact opnemen</h3><p>Dan is een website genoeg. Er zijn drie maten, tot 3, 5 of 10 pagina's. Altijd met een formulier, bel- en WhatsApp-knop.</p></div><p class="tijd">Online in 2 tot 14 dagen</p><p class="bedrag"><small>vanaf</small> ${start.prijs}</p><a class="knop-rand kies" href="/websites-laten-maken-amstelveen?over=websites#contactForm">Kies een website</a></li><li data-in><div><h3>Kopen en afrekenen</h3><p>Dan wordt het een webshop.</p></div><p class="tijd">Planning in overleg</p><p class="bedrag"><small>vanaf</small> ${webshop.prijs}</p>${k('amstelveen', 'webshop')}</li><li data-in><div><h3>Boeken of koppelen</h3><p>Dan wordt het een site op maat.</p></div><p class="tijd">Planning in overleg</p><p class="bedrag"><small>vanaf</small> ${op.prijs}</p>${k('amstelveen', 'maatwerk')}</li><li data-in><div><h3>Inloggen en gegevens bijhouden</h3><p>Dan heb je een webapplicatie nodig, bijvoorbeeld voor de uren of de voorraad van je team.</p></div><p class="tijd">Klaar in 4 tot 6 weken</p><p class="bedrag"><small>vanaf</small> ${app.prijs}</p>${k('amstelveen', 'webapplicatie', 'Kies webapplicatie')}</li></ul>
  <p class="noot">Bedragen excl. btw. Bij een webapplicatie komt beheer voor €249 per maand. Is het één klein hulpmiddel, zoals een offerte-rekenhulp, dan begint het bij ${tool.prijs}. Meer daarover bij ${link('/apps-laten-maken', 'app laten maken')}.</p>`),
        sectie(false, `<h2 data-in>Webshop op maat ${m('laten bouwen')}</h2><p class="onder-kop" data-in>Elke webshop maken we op maat. Met de antwoorden op deze vijf vragen kunnen we de prijs met je afspreken.</p>
  <ul class="werk-soorten"><li data-in><h3>Hoeveel producten?</h3><p>Tien vaste artikelen vragen ander werk dan een assortiment dat elke week wisselt.</p></li><li data-in><h3>Hoe rekenen klanten af?</h3><p>Met iDEAL, met een kaart, op rekening of alle drie.</p></li><li data-in><h3>Verzenden of ophalen?</h3><p>Schrijf op waar je naartoe stuurt en wat je daarvoor rekent.</p></li><li data-in><h3>Wat moet gekoppeld worden?</h3><p>Denk aan je kassa, je voorraad of je boekhouding.</p></li><li data-in><h3>Wie maakt teksten en foto's?</h3><p>Bij maatwerk spreken we samen af wie wat doet.</p></li></ul>`, ' id="webshop"'),
        sectie(true, `<h2 data-in>Twee sites die ${m('meer doen')}</h2>
  <div class="paar">${project('casa5', 'Vakantieappartement. Gasten zien de prijzen en welke dagen vrij zijn, en boeken op de site. In vier talen.')}${project('jmc', 'Handelaar in gebruikte bedrijfswagens. De voorraad op de site wordt elke nacht vanzelf bijgewerkt.')}</div>`),
        sectie(false, `<h2 data-in>Webdesign: vast of ${m('eigen ontwerp')}</h2>
  <div class="wie"><div data-in><h3>Een vast ontwerp</h3><p>Voor ${start.prijs} of ${web.prijs}. De indeling ligt vast. Bij de Startsite van ${start.prijs} zetten we hem in jouw kleuren, met je logo erop.</p></div><div data-in><h3>Een ontwerp voor jou alleen</h3><p>Voor ${bedrijf.prijs}. We tekenen de site speciaal voor je bedrijf, tot 10 pagina's, en je kunt er drie rondes op reageren.</p></div></div>`),
      ],
      faq: [
        ['Wat kost een webshop laten maken in Amstelveen?', `Vanaf ${webshop.prijs} excl. btw. Het aantal producten, de manieren van betalen en de koppelingen maken het verschil. We spreken de prijs af voordat we beginnen.`],
        ['Kan ik klein beginnen en later een webshop nemen?', `Dat kan. De webshop is dan een nieuwe opdracht met een eigen prijs. Ga je binnen drie maanden van de Startsite naar een Website of Bedrijfssite, dan verrekenen we de ${start.prijs}.`],
        ['Hebben jullie een kantoor in Amstelveen?', 'Nee, we zitten in Arnhem. Je belt, appt of mailt met de persoon die je site bouwt, en tussendoor zie je wat er al staat.'],
        ['Doen jullie ook online marketing?', `Eén deel ervan: we maken je beter vindbaar in Google en AI, vanaf €299 per maand excl. btw. Advertenties en socialposts zitten daar niet in. Lees meer over <a href="/vindbaar-in-google-en-ai">vindbaar worden</a>.`],
      ],
      faqKop: `Vragen over een site ${m('of webshop')}`,
      slot: [`Wat moet jouw site ${m('straks doen?')}`, 'Schrijf op of mensen moeten kunnen bellen, kopen, boeken of inloggen. Dan weten wij waar we over praten als we reageren, binnen 1 werkdag.'],
    },

    // ---------- DOETINCHEM ----------
    // Hoofdzoekwoord: website laten maken doetinchem (609). Ernaast: webdesign/webontwikkeling (357), achterhoek (209),
    // zelhem, zeddam, wehl, gaanderen, kilder (177 samen), webshop (108).
    'websites-laten-maken-doetinchem': {
      beschrijving: 'Website laten maken in Doetinchem of de Achterhoek? Vanaf €299 excl. btw, online in 2 dagen. Met aparte pagina\'s voor de dorpen waar je werkt: €1.250.',
      dienst: 'Websites voor bedrijven in Doetinchem en de Achterhoek, vanaf €299 excl. btw. In de Bedrijfssite van €1.250 past een pagina per dienst en per plaats.',
      offers: [start, web, bedrijf].map(x => [x.naam, x.getal]),
      intro: `Een website laten maken in Doetinchem kost bij ons vanaf ${start.prijs} excl. btw en dan sta je in 2 dagen online. Werk je ook in de dorpen eromheen, dan past een site met een pagina per plaats beter: ${bedrijf.prijs}, in 14 dagen.`,
      knop: 'Bespreek je site',
      stijl: `.plan{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px;list-style:none;margin-top:44px}.plan li{background:#fff;border:1px solid var(--licht-lijn);border-radius:14px;padding:18px;font-weight:600;font-size:17px;line-height:1.3;min-height:104px;display:flex;flex-direction:column;justify-content:space-between;gap:12px;overflow-wrap:anywhere}.plan small{font-weight:400;font-size:14px;color:#66635C}.plan .plaats{background:var(--zwart);border-color:var(--zwart);color:var(--wit)}.plan .plaats small{color:var(--geel)}.plan-uitleg{max-width:680px;margin-top:32px}.bij-paar .paar{border-top:0;padding:56px 0 0}@media (max-width:1000px){.plan{grid-template-columns:repeat(2,minmax(0,1fr))}.plan li{min-height:88px;padding:16px}}`,
      blokken: [
        sectie(true, `<h2 data-in>Tien pagina's, ook voor ${m('Zelhem en Wehl')}</h2><p class="onder-kop" data-in>Zo kan een schildersbedrijf de Bedrijfssite indelen. Het bedrijf is een verzonnen voorbeeld.</p>
  <ol class="plan" data-in>${[['Voorpagina', 'Start'], ['Schilderen binnen', 'Dienst'], ['Schilderen buiten', 'Dienst'], ['Behangen', 'Dienst'], ['Doetinchem', 'Plaats', 1], ['Zelhem', 'Plaats', 1], ['Wehl', 'Plaats', 1], ['Gaanderen', 'Plaats', 1], ['Projecten en reviews', 'Bewijs'], ['Offerte aanvragen', 'Contact']].map(([n, s, p]) => `<li${p ? ' class="plaats"' : ''}><small>${s}</small>${n}</li>`).join('')}</ol>
  <p class="plan-uitleg">Een plaatspagina heeft alleen zin als er iets op staat wat nergens anders staat, zoals een klus die je daar deed. Heb je dat nog niet, begin dan met je diensten. Tien keer dezelfde tekst met een andere plaatsnaam raden we af.</p>`),
        sectie(false, `<div class="bij-paar"><h2 data-in>Zo deden we het ${m('voor anderen')}</h2>
  <div class="paar">${project('rhscooter', 'Reparateur van scooters. Wie zoekt op een merk of een plaats komt op een pagina die daarover gaat.')}${project('prijslift', 'Verhuurt verhuisliften. Per plaats een eigen pagina, met het offerteformulier meteen bovenaan.')}</div></div>`),
        sectie(true, `<div class="spoor-blok"><div><h2 data-in>Je hoeft de deur ${m('niet uit')}</h2><p class="onder-kop" data-in>Wij werken vanuit Arnhem en hebben geen kantoor in de Achterhoek. Alexander Prijs ontwerpt en bouwt je site, en hem krijg je ook aan de lijn.</p></div>
  <ol class="spoor"><li data-in><h3>Bellen</h3><p>Je noemt je diensten en de plaatsen waar je klanten zitten. Daarna krijg je een prijs op papier.</p></li><li data-in><h3>Vragenlijst</h3><p>Je vult hem in en stuurt je foto's mee. Daarmee schrijven wij de teksten. Alleen bij de Startsite schrijf je die zelf.</p></li><li data-in><h3>Meekijken</h3><p>Je bekijkt de site op je eigen scherm en stuurt één lijst met wat anders moet.</p></li><li data-in><h3>Online</h3><p>Zit er een fout in ons werk, dan herstellen we die de eerste 30 dagen gratis.</p></li></ol></div>`),
        sectie(false, `<h2 data-in>Wat je ${m('betaalt')}</h2>
  <div class="drie-prijzen" data-in><div><h3>Startsite</h3><p class="bedrag">${start.prijs}</p><p>Drie pagina's, met teksten die je zelf aanlevert.</p>${k('doetinchem', 'startsite')}</div><div><h3>Website</h3><p class="bedrag">${web.prijs}</p><p>Vijf pagina's in 7 dagen. Elke pagina krijgt een eigen zoekterm.</p>${k('doetinchem', 'website')}</div><div><h3>Bedrijfssite</h3><p class="bedrag">${bedrijf.prijs}</p><p>Tien pagina's, zoals het schildersbedrijf hierboven. Met een eigen ontwerp.</p>${k('doetinchem', 'bedrijfssite')}</div></div>
  <p class="noot">Steeds het maximum aantal pagina's, eenmalig en excl. btw. Hosting en domein komen er apart bij, zie ${link('/prijzen#websites', 'de prijslijst')}.</p>`),
      ],
      faq: [
        ['Werken jullie ook voor bedrijven in Zeddam, Kilder of Gaanderen?', 'Ja, in de hele Achterhoek, voor dezelfde prijs. Voor het werk maakt de afstand niet uit.'],
        ['Kom ik in al die plaatsen bovenaan in Google?', 'Dat kunnen we niet beloven, Google bepaalt de volgorde. Een goede pagina per plaats geeft Google wel iets om te laten zien.'],
        ['Wat kost een webshop maken in Doetinchem?', `Een webshop begint bij ${webshop.prijs} excl. btw. Wat erin moet bepaalt de prijs, en die staat vast voordat we starten.`],
        ['Is webdesign iets anders dan webontwikkeling?', 'Webdesign is hoe je site eruitziet, webontwikkeling is het bouwen. Bij ons doet één persoon allebei, dus je hoeft niets dubbel uit te leggen.'],
        ['Wat gebeurt er met mijn oude site?', 'Pagina\'s waar nu al mensen op binnenkomen houden we of sturen we door. Een oude site vernieuwen kost evenveel als een nieuwe laten bouwen.'],
      ],
      faqKop: `Een site in de Achterhoek: ${m('veelgevraagd')}`,
      faqOnder: `Benieuwd wat we dichter bij huis maakten? Kijk bij ${link('/websites-laten-maken-arnhem', 'website laten maken in Arnhem')}.`,
      slot: [`In welke plaatsen ${m('werk jij?')}`, 'Zet ze in je bericht, met de diensten die je levert. Zo zien we snel hoeveel pagina\'s je nodig hebt. We reageren binnen 1 werkdag.'],
    },

    // ---------- APELDOORN ----------
    // Hoofdzoekwoord: website laten maken apeldoorn (1.106). Ernaast: website maken/bouwen (172), hosting en webhosting (71, plek 10 tot 17),
    // webshop laten maken (104), webdesign (112). Dus: wat krijg je voor welk bedrag, zelf doen of niet, en hosting.
    'websites-laten-maken-apeldoorn': {
      beschrijving: 'Website laten maken in Apeldoorn voor €299, €595 of €1.250 excl. btw. Online in 2, 7 of 14 dagen. Zie per bedrag wat je krijgt en wat hosting kost.',
      dienst: 'Een website in drie vaste maten: €299, €595 of €1.250 excl. btw, online in 2, 7 of 14 dagen. Maatwerk vanaf €2.500.',
      offers: maten.map(x => [x.naam, x.getal]),
      intro: `Een website laten maken in Apeldoorn kost ${start.prijs}, ${web.prijs} of ${bedrijf.prijs} excl. btw. Die maten staan in 2, 7 of 14 dagen online.`,
      knop: 'Vraag wat bij je past',
      kopNaast: `<div class="meting" data-in><p class="meting-kop">Snel kiezen</p><p class="meting-vraag">Wat is bij jou het geval?</p><dl><div><dt>Ik heb mijn teksten al</dt><dd>${start.prijs}</dd></div><div><dt>Jullie moeten schrijven</dt><dd>${web.prijs}</dd></div><div><dt>Ik wil een eigen ontwerp</dt><dd>${bedrijf.prijs}</dd></div><div><dt>Ik wil online verkopen</dt><dd>vanaf ${webshop.prijs}</dd></div></dl></div>`,
      stijl: `.krijg{width:100%;border-collapse:collapse;margin-top:44px;table-layout:fixed}.krijg th,.krijg td{text-align:left;vertical-align:top;padding:18px 20px 18px 0;border-top:1px solid var(--licht-lijn);font-size:17px;line-height:1.45}.krijg thead td{border-top:0}.krijg thead th{border-top:0;font-size:22px;font-weight:600;letter-spacing:-.02em}.krijg thead span{display:block;font-size:34px;letter-spacing:-.03em;line-height:1.15}.krijg tbody th{font-weight:600}.krijg td{color:var(--inkt-zacht)}.kies-rij td{padding-top:24px}.krijg .kies{padding-left:16px;padding-right:16px;min-width:190px;box-sizing:border-box}.hosting .maat .bedrag{color:var(--inkt)}@media (max-width:760px){.krijg,.krijg thead,.krijg tbody{display:block}.krijg tr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px 12px;padding:16px 0;border-top:1px solid var(--licht-lijn)}.krijg thead tr{border-top:0}.krijg thead td{display:none}.krijg th,.krijg td{border:0;padding:0;font-size:15px}.krijg tbody th{grid-column:1/-1;font-size:16px}.krijg thead th{font-size:15px}.krijg thead span{font-size:24px}.krijg .kies-rij td{grid-column:1/-1;padding:4px 0}.krijg .kies-rij td:first-child{display:none}.krijg .kies{display:block}}`,
      blokken: [
        sectie(true, `<h2 data-in>Wat krijg je ${m('voor welk bedrag?')}</h2>
  <table class="krijg" data-in><thead><tr><td></td>${[start, web, bedrijf].map(x => `<th scope="col">${x.naam}<span>${x.prijs}</span></th>`).join('')}</tr></thead><tbody>${[
    ['Hoeveel pagina\'s', 'Hooguit 3', 'Hooguit 5', 'Hooguit 10'],
    ['Wie schrijft', 'Jij', 'Wij, met jouw vragenlijst', 'Wij'],
    ['Hoe het eruitziet', 'Vast ontwerp, jouw kleuren en logo', 'Vast ontwerp', 'Ontworpen voor jou'],
    ['Voor Google', 'Titel en omschrijving', 'Een zoekterm per pagina', 'Ook per dienst en per plaats'],
    ['Extra', 'Formulier, bellen en appen', 'Offerte-aanvraag', 'Reviews en projecten'],
    ['Aanpassen', '1 ronde', '2 rondes', '3 rondes'],
  ].map(([k, ...c]) => `<tr><th scope="row">${k}</th>${c.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}<tr class="kies-rij"><td></td>${['startsite', 'website', 'bedrijfssite'].map(x => `<td>${k('apeldoorn', x)}</td>`).join('')}</tr></tbody></table>
  <p class="noot">Een grotere maat heeft ook wat er in de kleinere zit, en elke site werkt goed op de telefoon. Een webshop begint bij ${webshop.prijs}. Boekingen of koppelingen vallen onder maatwerk, vanaf ${op.prijs}. Alles excl. btw.</p>`),
        sectie(false, `<h2 data-in>Zelf een website maken ${m('of niet?')}</h2>
  <div class="wie"><div data-in><h3>Zelf doen</h3><p>Slim als je tijd hebt en het leuk vindt. Je schrijft de teksten, zoekt de foto's uit, zorgt dat het op de telefoon klopt en stelt de titels voor Google in.</p></div><div data-in><h3>Uit handen geven</h3><p>Slim als je avonden al vol zitten. Jij stuurt foto's en vertelt over je werk. De bouw, de telefoonversie en de titels doen wij. Alleen bij de Startsite lever je ook de teksten.</p></div></div>`),
        sectie(true, `<div class="hosting"><h2 data-in>Hosting: bij ons ${m('of ergens anders')}</h2><p class="onder-kop" data-in>Een website moet ergens staan. Dat betaal je los van de bouw en je beslist zelf waar.</p>
  <div class="twee"><div class="maat" data-in><h3>Bij ons, met Online houden</h3><div class="bedrag">€49 <small>per maand, excl. btw</small></div><p class="wat">Wij zorgen voor de hosting, de updates en de back-ups. Tekst of foto's laten wijzigen valt er niet onder.</p>${k('apeldoorn', 'online-houden')}</div><div class="maat" data-in><h3>Bij je eigen hostingpartij</h3><div class="bedrag">€0 <small>per maand aan ons</small></div><p class="wat">Je betaalt je hostingpartij. Bij de oplevering koppelen wij de site één keer, daarna doe je updates en back-ups zelf.</p>${k('apeldoorn', 'zelf-hosten')}</div></div>
  <p class="noot">Je domeinnaam staat op jouw naam. Regelen wij hem voor je, dan komen de kosten daarvan apart op de rekening.</p></div>`, ' id="hosting"'),
        `<section><div class="wrap"><div class="dienst"><div class="tekst" data-in><h2>De aanvraag staat ${m('vooraan')}</h2><p class="intro">Wie een verhuizer zoekt, wil een prijs. Daarom staat bij verhuisbedrijf Jacobs Heteren de offerte-aanvraag direct op de voorpagina.</p><p class="los">${link('https://www.jacobsheteren.nl/', 'Bekijk de site van Jacobs Heteren')}</p></div><figure class="voorbeeld" data-in>${duo('jacobs-d.webp', 'jacobs-m.webp', 'Website Jacobs Heteren')}</figure></div></div></section>`,
      ],
      faq: [
        ['Waarom kost de ene site €299 en de andere €1.250?', 'Dat zit in het werk. Bij de goedkoopste schrijf jij de teksten en ligt de indeling vast. Bij de duurste schrijven wij, tekenen we een eigen ontwerp en maken we meer pagina\'s.'],
        ['Kan ik later uitbreiden?', `Ja. Stap je binnen drie maanden over van de Startsite naar de Website of Bedrijfssite, dan gaat de ${start.prijs} van de prijs af.`],
        ['Komen jullie naar Apeldoorn?', 'Nee, we doen dit op afstand vanuit Arnhem. We bellen, je stuurt je spullen per mail of WhatsApp en je bekijkt de site op je eigen telefoon.'],
        ['Wat kost een wijziging later?', `Een wijziging kost ${UUR}. Je hoort vooraf hoeveel uur we verwachten.`],
      ],
      faqKop: `Voordat je ${m('beslist')}`,
      faqOnder: `Liever eerst voorbeelden zien? Bekijk ${link('/werk', 'ons werk')} of wat we maakten ${link('/websites-laten-maken-arnhem', 'in en rond Arnhem')}.`,
      slot: [`Welk bedrag ${m('past bij jou?')}`, 'Twijfel je, schrijf dan op hoeveel pagina\'s je denkt nodig te hebben en of je teksten klaarliggen. Binnen 1 werkdag krijg je antwoord.'],
    },

    // ---------- VEENENDAAL ----------
    // Hoofdzoekwoord: website laten maken veenendaal (345 + 29 "in veenendaal"). Ernaast: ai website laten maken (188, plek 17),
    // website bouwen/maken (130), wordpress (55), software en app (69), webdesign (101).
    // "Gebruiken jullie zelf AI": ja, zie de commits van deze repo. Akkoord Alex 27-12-2026.
    'websites-laten-maken-veenendaal': {
      beschrijving: 'Website laten maken in Veenendaal vanaf €299 excl. btw, online in 2 dagen. Zoek je een AI-website? Lees wat je zelf kunt doen en wat wij voor je maken.',
      dienst: 'Websites voor bedrijven in Veenendaal, vanaf €299 excl. btw. Ook vindbaarheid in AI en software op maat. Op afstand vanuit Arnhem.',
      offers: maten.map(x => [x.naam, x.getal]),
      intro: `Een website laten maken in Veenendaal kan vanaf ${start.prijs} excl. btw, en de kleinste maat is in 2 dagen online. Zoek je een AI-website, kijk dan eerst welke van deze drie je bedoelt.`,
      knop: 'Stel je vraag',
      stijl: `.werkwijze.ai{grid-template-columns:repeat(3,minmax(0,1fr));margin-top:44px}.werkwijze.ai li{display:flex;flex-direction:column}.werkwijze.ai .tekst-link{display:inline-block;margin-top:auto;padding-top:18px}.tijdlijn.gelijk{grid-template-columns:repeat(4,minmax(0,1fr))}.tijdlijn.gelijk li{border-color:var(--geel);display:flex;flex-direction:column}.tijdlijn.gelijk .kies{margin-top:auto;padding-left:16px;padding-right:16px}.tijdlijn.gelijk li>p{margin-bottom:22px}@media (max-width:1000px){.werkwijze.ai{grid-template-columns:minmax(0,1fr)}.tijdlijn.gelijk{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width:760px){.tijdlijn.gelijk{grid-template-columns:minmax(0,1fr)}}`,
      blokken: [
        sectie(true, `<h2 data-in>AI-website laten maken: ${m('wat bedoel je?')}</h2>
  <ol class="werkwijze ai"><li data-in><span class="nr">1</span><h3>AI maakt de site</h3><p>Je typt wat je wilt en een AI-bouwer zet iets neer. Dat kun je zelf proberen, daar heb je ons niet voor nodig.</p></li><li data-in><span class="nr">2</span><h3>AI vindt de site</h3><p>Iemand vraagt ChatGPT om een bedrijf zoals dat van jou. Wij meten elke maand of je genoemd wordt en werken aan je site. Vanaf €299 per maand, excl. btw.</p>${link('/vindbaar-in-google-en-ai', 'Vindbaar in Google en AI')}</li><li data-in><span class="nr">3</span><h3>AI werkt achter de site</h3><p>Werk dat na een aanvraag steeds terugkomt, loopt dan vanzelf. De prijs hoor je na een gratis gesprek.</p>${link('/processen-automatiseren', 'Processen automatiseren')}</li></ol>`),
        sectie(false, `<h2 data-in>AI-bouwer of ${m('laten bouwen?')}</h2>
  <div class="wie"><div data-in><h3>Als je het met AI doet</h3><p>Je hebt snel iets op je scherm. Lees daarna elke zin na, want AI kan dingen verzinnen over je bedrijf. Vervang nepfoto's door echte en controleer of je formulier aankomt.</p></div><div data-in><h3>Als wij het doen</h3><p>Vanaf ${web.prijs} schrijven wij de teksten met wat jij in de vragenlijst zet. Elke pagina richten we op één zoekterm. Wat niet klopt geef je door in een aanpasronde.</p></div></div>`),
        sectie(true, `<h2 data-in>Hoe snel ${m('en voor hoeveel?')}</h2>
  <ol class="tijdlijn gelijk"><li data-in><span>2 dagen</span><h3>Startsite, ${start.prijs}</h3><p>Voor als je zelf al teksten, foto's en een logo hebt. Drie pagina's.</p>${k('veenendaal', 'startsite')}</li><li data-in><span>7 dagen</span><h3>Website, ${web.prijs}</h3><p>Vijf pagina's met onze teksten en een offerte-aanvraag.</p>${k('veenendaal', 'website')}</li><li data-in><span>14 dagen</span><h3>Bedrijfssite, ${bedrijf.prijs}</h3><p>Tien pagina's in een ontwerp dat alleen jij hebt.</p>${k('veenendaal', 'bedrijfssite')}</li><li data-in><span>In overleg</span><h3>Maatwerk, vanaf ${op.prijs}</h3><p>Als je site moet boeken of koppelen. Een webshop begint bij ${webshop.prijs}.</p>${k('veenendaal', 'maatwerk')}</li></ol>
  <p class="noot">Aantallen zijn maximaal, prijzen excl. btw. Hosting kies je daarna zelf, bij ons voor €49 per maand of elders. ${link('/websites-laten-maken', 'Alles over een website laten maken')}</p>`),
        `<section><div class="wrap"><div class="dienst om"><div class="tekst" data-in><h2>Software laten maken ${m('kan ook')}</h2><p class="intro">Dit is een cockpit voor iemand met meerdere bedrijven. Taken, mail, agenda en cijfers staan bij elkaar, en elke ochtend ligt er een overzicht van de dag klaar.</p><p class="prijs">Een klein hulpmiddel vanaf ${tool.prijs}, een app voor je team vanaf ${app.prijs}, excl. btw en met beheer per maand</p><p class="los">${link('/apps-laten-maken', 'Bekijk wat een app kost')}</p></div><figure class="voorbeeld" data-in>${duo('cockpit-d.webp', 'cockpit-m.webp', 'AI-cockpit met nepdata')}<figcaption>De gegevens in beeld zijn nep.</figcaption></figure></div></div></section>`,
      ],
      faq: [
        ['Gebruiken jullie zelf AI bij het bouwen?', 'Ja, als gereedschap. Alexander Prijs maakt het ontwerp, bouwt de site en is degene die je belt als er iets is.'],
        ['Noemt ChatGPT mijn bedrijf als ik een nieuwe site heb?', 'Dat weet niemand vooraf. ChatGPT kiest zelf wie het noemt. Een site met duidelijke tekst over wat je doet en waar is wel het begin.'],
        ['Kunnen jullie een WordPress-website maken?', 'Ja, de site van <a href="https://marketing-fit.nl/" target="_blank" rel="noopener">Marketing Fit</a> is er een. Of WordPress bij jou past, hangt af van wat je later zelf wilt aanpassen.'],
        ['Ik heb al een site uit een AI-bouwer. Wat nu?', 'Stuur de link. Je hoort of je ermee door kunt. Bouwen we hem opnieuw, dan gelden dezelfde prijzen als voor een nieuwe site.'],
        ['Zitten jullie in Veenendaal?', 'Nee, in Arnhem. Het gesprek doen we per telefoon en de rest gaat via WhatsApp en mail.'],
      ],
      faqKop: `Vragen over AI ${m('en je website')}`,
      slot: [`Weet je nog niet ${m('wat je zoekt?')}`, 'Geen probleem. Beschrijf wat je bedrijf doet en waarom je nu een site wilt, met of zonder AI. We antwoorden binnen 1 werkdag.'],
    },

    // ---------- EDE ----------
    // Onderwerp: kosten. "website kosten ede" 38 vertoningen op plek 11,4 (beste plek van deze pagina), "betaalbare website ede" 18. Hoofdzoekwoord website laten maken ede 416.
    // Som eerste jaar: bouwprijs + 12 x €49 (aanbod.md). Btw: 299 x 1,21 = 361,79. Betalen in twee delen: aanbod.md en voorwaarden art. 4.
    'websites-laten-maken-ede': {
      beschrijving: 'Website laten maken in Ede? Eenmalig €299, €595 of €1.250 excl. btw. Zie wat je het hele eerste jaar kwijt bent, met hosting erbij. We komen langs.',
      dienst: 'Websites voor bedrijven in Ede voor eenmalig €299, €595 of €1.250 excl. btw, met een kennismaking op locatie.',
      offers: [start, web, bedrijf].map(x => [x.naam, x.getal]),
      intro: `Een website laten maken in Ede kost eenmalig ${start.prijs}, ${web.prijs} of ${bedrijf.prijs} excl. btw, en de goedkoopste is na 2 dagen online. Hosting komt daar nog bij, en die tellen we hieronder gewoon mee.`,
      knop: 'Vraag je prijs op',
      stijl: `.som{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:44px}.som>div{background:#fff;border:1px solid var(--licht-lijn);border-radius:18px;padding:28px;display:flex;flex-direction:column}.som dl{margin-top:18px;margin-bottom:20px}.som .kies{margin-top:auto}.som dl div{display:flex;justify-content:space-between;gap:12px;padding:12px 0;border-top:1px solid var(--licht-lijn);font-size:16px}.som .totaal{border-top:2px solid var(--inkt);align-items:baseline;color:var(--inkt);font-weight:600}.som .totaal dd{font-size:30px;letter-spacing:-.03em}@media (max-width:760px){.ritme{gap:8px}}@media (max-width:900px){.som{grid-template-columns:minmax(0,1fr)}}`,
      blokken: [
        sectie(true, `<h2 data-in>Wat ben je kwijt ${m('in het eerste jaar?')}</h2><p class="onder-kop" data-in>Gerekend met onze hosting, twaalf maanden lang.</p>
  <div class="som">${[[start, '€887'], [web, '€1.183'], [bedrijf, '€1.838']].map(([x, t]) => `<div data-in><h3>${x.naam}</h3><dl><div><dt>Bouwen</dt><dd>${x.prijs}</dd></div><div><dt>Hosting, 12 x €49</dt><dd>€588</dd></div><div class="totaal"><dt>Jaar één</dt><dd>${t}</dd></div></dl>${k('ede', x.naam.toLowerCase())}</div>`).join('')}</div>
  <p class="noot">Excl. btw en zonder domeinnaam. Vanaf het tweede jaar betaal je alleen nog hosting en je domeinnaam, plus wat je laat aanpassen.</p>`),
        sectie(false, `<h2 data-in>Zo houd je ${m('de kosten laag')}</h2>
  <ul class="werk-soorten"><li data-in><h3>Schrijf zelf</h3><p>Dat scheelt €296, het verschil tussen de Website en de Startsite. Je hebt dan wel drie pagina's in plaats van vijf.</p></li><li data-in><h3>Host zelf</h3><p>Heb je al een hostingpartij, dan gaat de €588 uit de som. Updates en back-ups zijn dan jouw taak.</p></li><li data-in><h3>Begin klein</h3><p>Neem je binnen drie maanden toch een grotere maat, dan ben je de ${start.prijs} niet kwijt. Die trekken we ervan af.</p></li></ul>`),
        sectie(true, `<div class="ritme"><div><h2 data-in>We komen ${m('naar Ede')}</h2><p class="onder-kop" data-in>De kennismaking kan bij jou aan tafel. Wij zitten in Arnhem.</p></div>
  <ol><li data-in><h3>Bij de kennismaking</h3><p>Nog geen rekening. Je krijgt daarna een voorstel met één bedrag.</p></li><li data-in><h3>Bij de start</h3><p>Je betaalt de helft.</p></li><li data-in><h3>Bij de oplevering</h3><p>De andere helft, als de site klaar is. Voor elke factuur heb je 14 dagen.</p></li></ol></div>`),
        `<section><div class="wrap"><div class="dienst om"><div class="tekst" data-in><h2>Dichtbij ${m('gemaakt')}</h2><p class="intro">RH Scooter Service zit in Arnhem en repareert scooters. Op de site heeft elk merk een eigen pagina, met bellen en appen onder de duim.</p><p class="los">${link('https://rhscooterservicearnhem.nl/', 'Naar RH Scooter Service')}</p></div><figure class="voorbeeld" data-in>${duo('rhscooter-d.webp', 'rhscooter-m.webp', 'Website RH Scooter Service')}</figure></div></div></section>`,
      ],
      faq: [
        ['Wat is een betaalbare website als ik net begin?', `De Startsite van ${start.prijs}. Je hebt dan drie pagina's, een formulier en knoppen om te bellen en te appen.`],
        ['Hoeveel is dat met btw?', `Voor de Startsite €361,79. Als ondernemer kun je de btw meestal terugvragen, daarom noemen we de bedragen zonder.`],
        ['Is een oude site opknappen goedkoper?', 'Nee, een redesign kost bij ons hetzelfde als nieuw.'],
        ['Wat kost een webshop in Ede?', `Reken op minstens ${webshop.prijs} excl. btw. Het precieze bedrag hangt af van wat de winkel moet kunnen.`],
        ['Kan de prijs tijdens het bouwen stijgen?', 'Alleen als je er iets bij wilt dat niet was afgesproken. Dat melden we voordat we eraan beginnen.'],
      ],
      faqKop: `Meer over ${m('de kosten')}`,
      slot: [`Wil je weten wat ${m('jij betaalt?')}`, 'Vertel hoeveel pagina\'s je denkt nodig te hebben en of je al hosting hebt. Je krijgt binnen 1 werkdag een reactie.'],
    },

    // ---------- WAGENINGEN ----------
    // Geen duidelijk eigen onderwerp in de cijfers. Eigen keuze: de webdesigner die langskomt. Steun: webdesign/webdesigner/webbouwer wageningen 257 samen (plek 43 tot 58), hoofdzoekwoord website laten maken wageningen 328, online marketing 106.
    'websites-laten-maken-wageningen': {
      beschrijving: 'Website laten maken in Wageningen vanaf €299 excl. btw, online vanaf 2 dagen. De webdesigner komt bij je langs en bouwt je site daarna zelf.',
      dienst: 'Webdesign en het bouwen van websites voor bedrijven in Wageningen, vanaf €299 excl. btw, met een kennismaking op locatie.',
      offers: [start, web, bedrijf].map(x => [x.naam, x.getal]),
      intro: `Voor ${start.prijs} excl. btw heb je in Wageningen al een website, 2 dagen later online. We komen eerst kennismaken, en wie er dan aan tafel zit maakt je site ook echt.`,
      knop: 'Maak een afspraak',
      stijl: `@media (max-width:760px){.ritme{gap:8px}}.vragen-vooraf{list-style:none;counter-reset:v;margin-top:44px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 64px}.vragen-vooraf li{counter-increment:v;display:grid;grid-template-columns:56px minmax(0,1fr);padding:26px 0;border-top:1px solid #3a3a3a}.vragen-vooraf li::before{content:counter(v);font-family:'Instrument Serif',serif;font-style:italic;font-size:44px;line-height:1;color:var(--geel)}.vragen-vooraf p{margin-top:6px}@media (max-width:760px){.vragen-vooraf{grid-template-columns:minmax(0,1fr)}}`,
      blokken: [
        sectie(true, `<div class="ritme"><div><h2 data-in>Webdesigner en webbouwer ${m('in één')}</h2><p class="onder-kop" data-in>De webdesigner tekent, de webbouwer maakt. Bij AP Digital is dat allebei Alexander Prijs.</p></div>
  <ul><li data-in><b>Als webdesigner</b> kiest hij wat bovenaan staat, welke foto's werken en waar de knop komt.</li><li data-in><b>Als webbouwer</b> zorgt hij dat het op elke telefoon klopt en dat het formulier aankomt.</li><li data-in><b>Als aanspreekpunt</b> neemt hij de telefoon op, ook na de oplevering.</li></ul></div>`),
        sectie(false, `<h2 data-in>Denk hier vast ${m('over na')}</h2><p class="onder-kop" data-in>Je hoeft niets voor te bereiden. Met deze vier antwoorden schiet het gesprek wel op.</p>
  <ol class="vragen-vooraf"><li data-in><div><h3>Wie wil je als klant?</h3><p>Beschrijf iemand voor wie je graag werkt.</p></div></li><li data-in><div><h3>Wat vragen ze altijd?</h3><p>De vraag die je elke week krijgt hoort op je site.</p></div></li><li data-in><div><h3>Welke site vind je mooi?</h3><p>Eén voorbeeld zegt meer dan een lijst met wensen.</p></div></li><li data-in><div><h3>Wat moet iemand doen?</h3><p>Bellen, mailen of een offerte vragen. Kies er één als belangrijkste.</p></div></li></ol>`),
        sectie(true, `<h2 data-in>Rustig, met ${m('echte foto\'s')}</h2><figure class="groot-beeld" data-in>${duo('herbergen-d.webp', 'herbergen-m.webp', 'Website Her-bergen')}<figcaption style="color:var(--inkt-zacht)">Her-bergen is een praktijk voor systemische coaching. De site is warm en stil gehouden, zonder stockbeeld, en je leest hem in het Nederlands of Engels. ${link('https://her-bergen.nl/', 'Open de site')}</figcaption></figure>`),
        sectie(false, `<h2 data-in>Na het ${m('gesprek')}</h2>
  <dl class="drie-feiten"><div data-in><dt>Eerst een voorstel</dt><dd>Op papier, met de prijs erin. Zeg je nee, dan stopt het daar.</dd></div><div data-in><dt>Dan het ontwerp</dt><dd>Vast bij ${start.prijs} en ${web.prijs}. Bij ${bedrijf.prijs} getekend voor jouw bedrijf.</dd></div><div data-in><dt>Dan online</dt><dd>Na 2, 7 of 14 dagen, afhankelijk van de maat.</dd></div></dl>`),
      ],
      faq: [
        ['Moet ik naar Arnhem komen?', 'Nee, voor de eerste afspraak komen wij naar Wageningen. De rest kan daarna per telefoon, app of mail.'],
        ['Kan mijn site ook in het Engels?', 'Dat kan, de site van Her-bergen heeft ook twee talen. Wat het bij jou kost hoor je in het voorstel.'],
        ['Doen jullie online marketing in Wageningen?', 'Wel het deel dat over vindbaarheid gaat: <a href="/vindbaar-in-google-en-ai">SEO en gevonden worden in AI</a>, vanaf €299 per maand excl. btw. Socialposts en advertenties horen daar niet bij.'],
        ['Welke maat heb ik nodig?', `Kies op je teksten. Heb je die zelf, dan volstaat ${start.prijs}. Moeten wij schrijven, dan begint het bij ${web.prijs}.`],
      ],
      faqKop: `Voor je ${m('afspreekt')}`,
      slot: [`Wanneer kunnen we ${m('langskomen?')}`, 'Zet een paar momenten in je bericht die jou uitkomen, en waar in Wageningen je zit. Binnen 1 werkdag hoor je van ons.'],
    },

    // ---------- NIJMEGEN ----------
    // Onderwerp: een site die aanvragen oplevert. Zoekvragen met "marketing (website)" 97 vertoningen samen (plek 69 tot 91), "optimalisatie/optimaliseren" 19. Zwakke cijfers, dus deels eigen keuze. Hoofdzoekwoord website laten maken nijmegen 405.
    // Prijs Liftservice: zit in Heteren, werkt in Arnhem en Nijmegen (/werk en de Arnhem-pagina).
    'websites-laten-maken-nijmegen': {
      beschrijving: 'Website laten maken in Nijmegen vanaf €299 excl. btw, online vanaf 2 dagen. Een site die aanvragen oplevert, met een kennismaking bij jou.',
      dienst: 'Websites voor bedrijven in Nijmegen die aanvragen willen krijgen, vanaf €299 excl. btw, met een kennismaking op locatie.',
      offers: [start, web, op].map(x => [x.naam, x.getal]),
      intro: `In Nijmegen heb je vanaf ${start.prijs} excl. btw een nieuwe website, en die staat er in 2 dagen. Moet hij ook aanvragen opleveren, dan draait het om vier momenten.`,
      knop: 'Meer aanvragen? Vertel',
      stijl: `.momenten{list-style:none;margin-top:44px}.momenten li{display:grid;grid-template-columns:200px minmax(0,1fr) minmax(0,1fr);gap:40px;padding:28px 0;border-top:1px solid var(--licht-lijn);align-items:baseline}.momenten h3{font-size:26px}.momenten .nodig{color:var(--inkt);font-weight:500}@media (max-width:760px){.momenten li{grid-template-columns:minmax(0,1fr);gap:8px;padding:22px 0}}`,
      blokken: [
        sectie(true, `<h2 data-in>Van zoeken ${m('naar aanvraag')}</h2><p class="onder-kop" data-in>Op elk van deze momenten kan iemand afhaken.</p>
  <ol class="momenten"><li data-in><h3>Zoeken</h3><p>Iemand typt een klus of een product in, geen bedrijfsnaam.</p><p class="nodig">Nodig: een pagina die over precies dat ene onderwerp gaat.</p></li><li data-in><h3>Kijken</h3><p>Hij wil snel zien of hij goed zit.</p><p class="nodig">Nodig: bovenaan wat je doet, voor wie en waar.</p></li><li data-in><h3>Twijfelen</h3><p>Kan dit bedrijf het wel?</p><p class="nodig">Nodig: foto's van je eigen werk en reviews van klanten.</p></li><li data-in><h3>Vragen</h3><p>Nu moet het makkelijk zijn.</p><p class="nodig">Nodig: een kort formulier en een nummer waar je op kunt tikken.</p></li></ol>`),
        `<section><div class="wrap"><div class="dienst"><div class="tekst" data-in><h2>Een voorbeeld ${m('uit de regio')}</h2><p class="intro">Prijs Liftservice uit Heteren zet verhuisliften neer in Arnhem en Nijmegen. Wie in Nijmegen een lift zoekt, komt op de pagina over Nijmegen en kan daar meteen een offerte vragen.</p><p class="los">${link('https://prijsliftservice.nl/', 'Kijk bij Prijs Liftservice')}</p></div><figure class="voorbeeld" data-in>${duo('prijslift-d.webp', 'prijslift-m.webp', 'Website Prijs Liftservice')}</figure></div></div></section>`,
        sectie(true, `<h2 data-in>Je hebt al ${m('een website')}</h2><p class="onder-kop" data-in>Dan zijn er twee wegen.</p>
  <div class="twee"><div class="maat" data-in><h3>De site is goed, maar niemand vindt hem</h3><div class="bedrag"><small>vanaf</small> €299 <small>per maand</small></div><p class="wat">Elke maand maken of verbeteren we pagina's op vragen die jouw klanten stellen. Opzeggen kan elke maand, met een maand opzegtermijn.</p><a class="knop-rand kies" href="/websites-laten-maken-nijmegen?over=vindbaar#contactForm">Kies vindbaarheid</a></div><div class="maat" data-in><h3>Mensen komen wel, maar vragen niets aan</h3><div class="bedrag"><small>vanaf</small> ${start.prijs} <small>eenmalig</small></div><p class="wat">Dan is een nieuwe opzet het bekijken waard. Een redesign heeft dezelfde prijs als een nieuwe site.</p>${k('nijmegen', 'nieuwe-opzet', 'Kies een nieuwe opzet')}</div></div>
  <p class="noot">Bedragen excl. btw. Weet je niet welke van de twee het is? Vraag dan om de ${link('/vindbaar-in-google-en-ai', 'gratis check')}.</p>`),
        sectie(false, `<div class="wie"><div data-in><h2>Kennismaken ${m('bij jou')}</h2><p>Voor een eerste gesprek rijden we naar Nijmegen. Neem gerust je laptop erbij, dan lopen we samen door je huidige site.</p></div><div data-in><h2>Bouwen ${m('in Arnhem')}</h2><p>Daarna werken we vanuit Arnhem verder. Jij krijgt de site te zien voordat hij online gaat en zegt wat er anders moet.</p></div></div>`),
      ],
      faq: [
        ['Hoe laat ik een marketingwebsite maken in Nijmegen?', `Begin met één doel, bijvoorbeeld meer offerteaanvragen. Daarna kiezen we de maat. Met ${web.prijs} heb je vijf pagina's die elk op een eigen zoekwoord zijn gericht.`],
        ['Hoeveel aanvragen levert het op?', 'Dat kunnen we niet voorspellen. Het hangt af van hoeveel mensen zoeken en van je aanbod.'],
        ['Wat kost een webshop laten maken in Nijmegen?', `Minimaal ${webshop.prijs} excl. btw. Wat je winkel moet kunnen bepaalt het bedrag.`],
        ['Bouwen jullie ook apps?', `Ja. Een klein hulpmiddel begint bij ${tool.prijs} en een app voor je hele team bij ${app.prijs}, excl. btw en met beheer per maand. Kijk bij <a href="/apps-laten-maken">apps</a>.`],
        ['Doen jullie ook de advertenties?', 'Nee, advertenties beheren zit niet in het maandpakket. Daarin werken we aan je pagina\'s en je Google-profiel.'],
      ],
      faqKop: `Vragen over ${m('aanvragen')}`,
      slot: [`Waar gaat het ${m('nu mis?')}`, 'Stuur het adres van je site mee als je er een hebt. Zet erbij wat voor aanvragen je mist. We kijken en reageren binnen 1 werkdag.'],
    },

    // ---------- TIEL ----------
    // Onderwerp: zo wordt je site gebouwd en wat lever jij aan. website maken/bouwen/ontwerpen tiel 1.353 vertoningen samen, tegen 905 voor website laten maken tiel.
    // Tweede: webshop maken/laten maken/bouwen tiel en betuwe 687. Betuwe en rivierenland 141 (zonder webshop en vindbaarheid).
    'websites-laten-maken-tiel': {
      beschrijving: 'Website laten maken in Tiel vanaf €299 excl. btw, online vanaf 2 dagen. Lees wat je klaarlegt, hoe we bouwen en wat een webshop extra vraagt.',
      dienst: 'Websites bouwen voor bedrijven in Tiel en de Betuwe, vanaf €299 excl. btw. Webshops vanaf €1.500. Op afstand vanuit Arnhem.',
      offers: maten.map(x => [x.naam, x.getal]),
      intro: `Lever je alles zelf aan, dan kost een website laten maken in Tiel ${start.prijs} excl. btw en is hij in 2 dagen online. Schrijven wij de teksten, dan is het ${web.prijs} en duurt het een week.`,
      knop: 'Laat je site bouwen',
      stijl: `@media (max-width:760px){.ritme{gap:8px}}.klaarleggen{list-style:none;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:44px}.klaarleggen li{background:#fff;border:1px solid var(--licht-lijn);border-radius:18px;padding:26px 26px 26px 64px;position:relative}.klaarleggen li::before{content:'';position:absolute;left:26px;top:30px;width:20px;height:20px;border:2px solid var(--inkt);border-radius:6px;background:var(--geel)}.klaarleggen h3{font-size:20px}.klaarleggen p{margin-top:6px;font-size:16px}@media (max-width:900px){.klaarleggen{grid-template-columns:minmax(0,1fr);gap:12px}}`,
      blokken: [
        sectie(true, `<h2 data-in>Leg dit ${m('alvast klaar')}</h2><p class="onder-kop" data-in>Hoe completer het is, hoe vlotter het bouwen gaat.</p>
  <ul class="klaarleggen"><li data-in><h3>Je logo</h3><p>Het liefst het originele bestand van wie het maakte.</p></li><li data-in><h3>Foto's</h3><p>Van je werk, je zaak en jezelf. Van je telefoon is prima, als ze scherp zijn.</p></li><li data-in><h3>Je diensten</h3><p>Wat doe je wel en wat juist niet?</p></li><li data-in><h3>Je werkgebied</h3><p>Alleen Tiel, de hele Betuwe of verder.</p></li><li data-in><h3>Je gegevens</h3><p>Telefoon, mail, adres, openingstijden en KVK-nummer.</p></li><li data-in><h3>Je teksten</h3><p>Alleen voor de Startsite. Anders vul je onze vragenlijst in.</p></li></ul>`),
        sectie(false, `<div class="spoor-blok"><div><h2 data-in>Dan gaan wij ${m('bouwen')}</h2><p class="onder-kop" data-in>Alles gaat op afstand. Jij zit in Tiel, wij in Arnhem, en bellen of appen kan altijd tussendoor.</p></div>
  <ol class="spoor"><li data-in><h3>De opzet</h3><p>Welke pagina's komen er, en in welke volgorde staan ze in het menu?</p></li><li data-in><h3>De inhoud</h3><p>Tekst en beeld komen op hun plek. Elke pagina krijgt een titel en omschrijving voor Google.</p></li><li data-in><h3>De telefoon</h3><p>We lopen de site na op klein scherm en testen het formulier.</p></li><li data-in><h3>Jouw opmerkingen</h3><p>Je verzamelt ze en wij verwerken ze samen in één ronde. Bij ${web.prijs} heb je twee rondes, bij ${bedrijf.prijs} drie.</p></li></ol></div>`),
        sectie(true, `<div class="ritme"><div><h2 data-in>Een webshop ${m('vraagt meer')}</h2><p class="onder-kop" data-in>Daarom begint die bij ${webshop.prijs} excl. btw, en maken we samen een planning.</p></div>
  <ul><li data-in><b>Per product</b> heb je een naam, prijs, foto en omschrijving nodig. Begin met de tien die je het meest verkoopt.</li><li data-in><b>Voor het betalen</b> open je zelf een rekening bij een betaaldienst. Het geld komt dan rechtstreeks bij jou.</li><li data-in><b>Voor het bezorgen</b> bepaal je wat verzending kost en of ophalen in Tiel ook kan.</li></ul></div>`),
        `<section><div class="wrap"><div class="dienst om"><div class="tekst" data-in><h2>Gebouwd ${m('in WordPress')}</h2><p class="intro">Voor contentstrateeg Marketing Fit maakten we een WordPress-site. Bezoekers vinden er de diensten en cases, met een knop om kennis te maken.</p><p class="los">${link('https://marketing-fit.nl/', 'Ga naar Marketing Fit')}</p></div><figure class="voorbeeld" data-in>${duo('marketingfit-d.webp', 'marketingfit-m.webp', 'Website Marketing Fit')}</figure></div></div></section>`,
      ],
      faq: [
        ['Ik heb geen goede foto\'s. Kan het dan ook?', 'We kunnen starten met wat er is. Maak er later betere, dan zetten we die erin tegen het uurtarief van €85 excl. btw.'],
        ['Werken jullie ook in de rest van de Betuwe?', 'Ja. Of je nu in Tiel, Geldermalsen of Culemborg zit, de prijs en de manier van werken blijven gelijk.'],
        ['Kan ik na de bouw zelf dingen wijzigen?', 'Zeg vooraf wat je zelf wilt kunnen. Dan kiezen we een techniek die daarbij past.'],
        ['Helpen jullie ook met vindbaarheid in Tiel?', 'De basis zit in elke site. Wil je dat we er elke maand aan werken, kijk dan bij <a href="/vindbaar-in-google-en-ai">vindbaar in Google en AI</a>.'],
        ['Wat als ik nog geen logo heb?', 'Een logo ontwerpen zit niet in onze prijzen. Meld het bij je aanvraag, dan bespreken we hoe je naam bovenaan komt te staan.'],
      ],
      faqKop: `Vragen over ${m('het bouwen')}`,
      slot: [`Heb je alles ${m('al liggen?')}`, 'Zeg dan wat je klaar hebt en wat nog niet. Wij vertellen je welke maat erbij past. Je hoort binnen 1 werkdag iets.'],
    },

    // ---------- ZALTBOMMEL ----------
    // Onderwerp: webdesign. webdesign/webdesigner/webdesign bureau zaltbommel plus webdesign bommelerwaard en zuilichem 1.317 vertoningen, meer dan website laten maken zaltbommel (662).
    // Verder: bommelerwaard 230 (website laten maken) en 66 (kosten website, plek 4,5: die vraag moet blijven staan), vindbaarheid en zoekmachine optimalisatie 159.
    'websites-laten-maken-zaltbommel': {
      beschrijving: 'Website laten maken in Zaltbommel of de Bommelerwaard? Webdesign vanaf €299 excl. btw, online vanaf 2 dagen. Een ontwerp voor jou alleen kost €1.250.',
      dienst: 'Webdesign en websites voor bedrijven in Zaltbommel en de Bommelerwaard, vanaf €299 excl. btw. Op afstand vanuit Arnhem.',
      offers: [start, web, bedrijf].map(x => [x.naam, x.getal]),
      intro: `Webdesign voor een bedrijf in Zaltbommel begint bij ${start.prijs} excl. btw, in een vast ontwerp dat in 2 dagen online is. Laat je een ontwerp maken dat niemand anders heeft, dan betaal je ${bedrijf.prijs} en is je site er in twee weken.`,
      knop: 'Bespreek je ontwerp',
      stijl: `.kijkwijzer{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:72px;align-items:center;margin-top:44px}.kijkwijzer ol{list-style:none;counter-reset:s;display:grid;gap:26px}.kijkwijzer li{counter-increment:s;padding-left:58px;position:relative}.kijkwijzer li::before{content:counter(s);position:absolute;left:0;top:0;width:38px;height:38px;border-radius:50%;background:var(--geel);color:var(--zwart);font-weight:700;display:grid;place-items:center}.kijkwijzer li p{margin-top:4px}@media (max-width:900px){.kijkwijzer{grid-template-columns:minmax(0,1fr);gap:44px}}`,
      blokken: [
        sectie(true, `<h2 data-in>Goed webdesign ${m('zie je zo')}</h2><p class="onder-kop" data-in>Pak je telefoon en open je eigen site. Zie je deze vier dingen zonder te zoeken?</p>
  <div class="kijkwijzer"><ol><li data-in><h3>Wat je verkoopt</h3><p>In gewone woorden, niet in een slogan.</p></li><li data-in><h3>Waar je werkt</h3><p>Zaltbommel, de Bommelerwaard of het hele land.</p></li><li data-in><h3>Dat je echt bent</h3><p>Je eigen bus, je eigen mensen, je eigen werk.</p></li><li data-in><h3>Wat de volgende stap is</h3><p>Eén knop die opvalt, op elke pagina dezelfde.</p></li></ol><figure data-in>${duo('florent-d.webp', 'florent-m.webp', 'Website Flo-Rent Verhuizingen')}<figcaption style="margin-top:22px">Flo-Rent Verhuizingen uit Heteren. Hun aanvraag is in kleine stappen geknipt, zodat een verhuizing doorgeven makkelijk gaat. ${link('https://www.flo-rent.nl/', 'Bekijk Flo-Rent')}</figcaption></figure></div>`),
        sectie(false, `<h2 data-in>Mooi, en ook ${m('te vinden')}</h2><p class="onder-kop" data-in>Vindbaarheid begint bij het ontwerp. Hoe groter de site, hoe meer je erin kwijt kunt.</p>
  <dl class="drie-feiten"><div data-in><dt>Drie pagina's</dt><dd>Google krijgt van elke pagina een duidelijke titel en een korte omschrijving.</dd></div><div data-in><dt>Vijf pagina's</dt><dd>Iedere pagina mikt op één woord waar jouw klanten op zoeken.</dd></div><div data-in><dt>Tien pagina's</dt><dd>Ruimte voor losse pagina's over je diensten en over plaatsen als Zuilichem of Kerkdriel.</dd></div></dl>
  <p class="noot">Daarna elke maand verder groeien in Google en AI kan ook, vanaf €299 per maand excl. btw. ${link('/vindbaar-in-google-en-ai', 'Zo werkt dat')}</p>`),
        sectie(true, `<h2 data-in>Kosten van een website ${m('in de Bommelerwaard')}</h2>
  <div class="trap"><div class="trede" data-in><h3>Startsite</h3><p>Vast ontwerp, jouw kleuren en logo. De teksten komen van jou.</p><p class="bedrag">${start.prijs}</p>${k('zaltbommel', 'startsite')}</div><div class="trede trede-2" data-in><h3>Website</h3><p>Vast ontwerp met teksten van ons. Twee keer laten aanpassen.</p><p class="bedrag">${web.prijs}</p>${k('zaltbommel', 'website')}</div><div class="trede trede-3" data-in><h3>Bedrijfssite</h3><p>Helemaal voor jou ontworpen. Je reviews en projecten krijgen een eigen plek, en je mag drie keer bijsturen.</p><p class="bedrag">${bedrijf.prijs}</p>${k('zaltbommel', 'bedrijfssite')}</div></div>
  <p class="noot">Eenmalig en excl. btw. Wat hosting kost staat bij ${link('/prijzen', 'alle prijzen')}.</p>`),
        sectie(false, `<div class="wie"><div data-in><h2>Geen ${m('afspraak nodig')}</h2><p>We werken vanuit Arnhem en komen niet naar Zaltbommel. Dat hoeft ook niet: een website beoordeel je op een scherm, niet aan een vergadertafel.</p></div><div data-in><h2>Wel ${m('vast contact')}</h2><p>Bij vragen bel je Alexander Prijs. Hij heeft je site ontworpen en weet dus waar je het over hebt.</p></div></div>`),
      ],
      faq: [
        ['Zoek ik een webdesigner of een websitebouwer?', 'Bij een klein bedrijf meestal iemand die beide kan. Een ontwerp zonder bouwer blijft een plaatje.'],
        ['Kom ik met een nieuw ontwerp hoger in Google?', 'Dat kan niemand toezeggen. Google kijkt naar veel meer dan hoe je site eruitziet.'],
        ['Kan mijn oude logo blijven?', 'Ja, lever het aan met je foto\'s. Dan komt het op je nieuwe site.'],
        ['Maken jullie ook webshops in Zaltbommel?', `Ja, vanaf ${webshop.prijs} excl. btw.`],
      ],
      faqKop: `Vragen over ${m('webdesign')}`,
      slot: [`Hoe moet jouw site ${m('eruitzien?')}`, 'Noem een site die je mooi vindt en vertel wat je eraan aanspreekt. Daar beginnen we mee. Reactie krijg je binnen 1 werkdag.'],
    },

    // ---------- DEN HAAG ----------
    // Onderwerp: webshop, en wie hem daarna bijhoudt. webshop laten maken/bouwen den haag 198 (1 klik), wordpress 138, hosting 76 (hosting den haag 71 op plek 10,3), onderhoud 60. App laten maken 131.
    // Anders dan Amstelveen: daar de vragen vooraf, hier een bestelling van begin tot eind en de situaties na de oplevering.
    'websites-laten-maken-den-haag': {
      beschrijving: 'Website laten maken in Den Haag vanaf €299 excl. btw, online vanaf 2 dagen. Webshop vanaf €1.500. Lees ook wie je site daarna bijhoudt.',
      dienst: 'Websites vanaf €299 en webshops vanaf €1.500 excl. btw voor bedrijven in Den Haag, met hosting en onderhoud naar keuze.',
      offers: [['Website', start.getal], ['Webshop', webshop.getal]],
      intro: `Een website laten maken in Den Haag doe je bij ons vanaf ${start.prijs} excl. btw, met 2 dagen als kortste levertijd. Voor een webshop is ${webshop.prijs} het startbedrag en prikken we samen een datum.`,
      knop: 'Vertel over je plannen',
      stijl: `.tijdlijn.bestelling{grid-template-columns:repeat(4,minmax(0,1fr))}.tijdlijn.bestelling li{border-color:var(--geel)}.maat-rijen.daarna li{grid-template-columns:minmax(0,1fr) 220px 240px}@media (max-width:1000px){.maat-rijen.daarna li{grid-template-columns:minmax(0,1fr) 260px}}.maat-rijen.daarna .bedrag{font-size:26px}.maat-rijen.daarna .bedrag small{font-size:15px;font-weight:400}@media (max-width:1000px){.tijdlijn.bestelling{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width:760px){.tijdlijn.bestelling,.maat-rijen.daarna li{grid-template-columns:minmax(0,1fr)}.maat-rijen.daarna li{gap:10px}.maat-rijen.daarna .bedrag{text-align:left;grid-column:1}}`,
      blokken: [
        sectie(true, `<h2 data-in>Volg één bestelling ${m('in je webshop')}</h2><p class="onder-kop" data-in>Bij elke stap kies jij hoeveel vanzelf gaat. Dat bepaalt de prijs.</p>
  <ol class="tijdlijn bestelling"><li data-in><span>Stap 1</span><h3>De klant kiest</h3><p>Uit een paar producten, of met filters uit een groot aantal.</p></li><li data-in><span>Stap 2</span><h3>De klant betaalt</h3><p>Hij krijgt een bevestiging in zijn mail.</p></li><li data-in><span>Stap 3</span><h3>Jij pakt in</h3><p>Vanaf een lijst in je mail, of vanaf een scherm met alle open orders.</p></li><li data-in><span>Stap 4</span><h3>De voorraad klopt</h3><p>Je telt zelf af, of de winkel doet het voor je.</p></li></ol>`),
        `<section><div class="wrap"><div class="dienst"><div class="tekst" data-in><h2>Kassa en voorraad ${m('in één app')}</h2><p class="intro">Deze kassa-app bouwden we voor een winkel die ook online verkoopt. Je rekent ermee af, telt de voorraad en ziet wat je moet bijbestellen.</p><p class="los">${link('/werk#software', 'Meer software die we maakten')}</p></div><figure class="voorbeeld" data-in>${duo('kassa-d.webp', 'kassa-m.webp', 'Kassa-app met nepdata')}<figcaption>Getoond met verzonnen producten en bedragen.</figcaption></figure></div></div></section>`,
        sectie(true, `<h2 data-in>Onderhoud: wat als er ${m('iets moet gebeuren?')}</h2><p class="onder-kop" data-in>Dit kost het als je site eenmaal draait.</p>
  <ul class="maat-rijen daarna"><li data-in><div><h3>Updates en back-ups</h3><p>Die doen wij als je voor Online houden kiest. De hosting zit daar ook in.</p></div><p class="bedrag">€49 <small>per maand</small></p>${k('den-haag', 'online-houden')}</li><li data-in><div><h3>Andere tekst, nieuwe foto</h3><p>Je mailt wat er moet veranderen en hoort eerst hoe lang het duurt.</p></div><p class="bedrag">€85 <small>per uur</small></p>${k('den-haag', 'wijziging', 'Vraag een wijziging aan')}</li><li data-in><div><h3>Een fout van ons</h3><p>De eerste 30 dagen na oplevering lossen we die op zonder rekening.</p></div><p class="bedrag">€0</p></li><li data-in><div><h3>Alles zelf regelen</h3><p>Dan zet je de site bij een eigen hostingpartij. Het aansluiten doen we één keer mee.</p></div><p class="bedrag">€0 <small>per maand aan ons</small></p>${k('den-haag', 'zelf-hosten')}</li></ul>
  <p class="noot">Excl. btw. Je domeinnaam is altijd van jou en staat los van deze bedragen.</p>`),
        sectie(false, `<div class="wie"><div data-in><h2>Geen winkel, ${m('wel een site')}</h2><p>Voor een zakelijke website zonder verkoop zijn er vaste prijzen: ${start.prijs}, ${web.prijs} en ${bedrijf.prijs}. ${link('/websites-laten-maken', 'Vergelijk de drie')}</p></div><div data-in><h2>Liever ${m('een app?')}</h2><p>Als je team er dagelijks in moet werken, is een app handiger. Die maken we vanaf ${app.prijs} excl. btw. ${link('/apps-laten-maken', 'Lees over apps')}</p></div></div>`),
      ],
      faq: [
        ['Komen jullie naar Den Haag?', 'Nee. We zitten in Arnhem en doen alles via telefoon, mail en WhatsApp. Je ziet de site groeien terwijl we bouwen.'],
        ['Zit de hosting bij de site in?', 'Nee, die kies je apart. Neem hem bij ons voor €49 per maand excl. btw, of bij een hostingbedrijf dat je zelf uitzoekt.'],
        ['Werken jullie met WordPress?', 'Dat hebben we gedaan voor Marketing Fit. Vertel vooraf wat je zelf wilt bijwerken, dan kijken we of het bij je past.'],
        ['Is er een all-in prijs?', 'Voor het bouwen wel, dat is één bedrag. Hosting, domeinnaam en latere wijzigingen betaal je los.'],
      ],
      faqKop: `Goed om ${m('te weten')}`,
      slot: [`Wat ga je ${m('verkopen?')}`, 'Of heb je juist een gewone site nodig? Vertel het in een paar zinnen, dan antwoorden we binnen 1 werkdag.'],
    },
  }
}
