// Vier stadspagina's met een eigen opbouw (ontwerp 27-12-2026, go Alex "go for it"): Amstelveen, Doetinchem, Apeldoorn, Veenendaal.
// Reden: de stadspagina's waren gemiddeld 65% gelijk (reeksen van 5 woorden). Per pagina bepalen de echte zoekvragen de blokken.
// Zoekvragen: Search Console, 26-09 t/m 24-12-2026, vertoningen per pagina+zoekvraag. Feiten en bedragen: vault Areas/AP Digital/aanbod.md
// en voorwaarden 1.4; beschrijvingen van projecten gelijk aan /werk. Geen klant, kantoor of bezoek in deze plaatsen: dat staat er ook zo.
// De oude teksten van deze vier staan nog in steden.json (naam en slug komen daar nog vandaan), maar worden niet meer gebruikt.
const link = (href, t) => `<a class="tekst-link" href="${href}"${/^http/.test(href) ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`
const m = s => `<span class="serif">${s}</span>`
const sectie = (licht, inhoud, cls = '') => `<section class="sectie${licht ? ' licht' : ''}"${cls}><div class="wrap">${inhoud}</div></section>`

export default ({ duo, maten, appMaten, WERK, UUR }) => {
  const [start, web, bedrijf, op] = maten
  const [tool, app] = appMaten
  const werk = id => WERK.find(x => x[0] === id)
  // Voorbeeld uit het werk: beeld plus een eigen bijschrift. De naam en het adres komen uit WERK_SITES.
  const project = (id, tekst) => { const [, naam, , url] = werk(id); return `<figure data-in>${duo(`${id}-d.webp`, `${id}-m.webp`, `Website ${naam}`)}<figcaption><h3>${naam}</h3><p>${tekst}</p><p>${link(url, `Bekijk ${naam}`)}</p></figcaption></figure>` }

  return {
    // ---------- AMSTELVEEN ----------
    // Hoofdzoekwoord: website laten maken amstelveen (573). Ernaast: webdesign (670), webshop laten bouwen/op maat/bouwen/laten maken (1.259 samen),
    // website bouwen (427), website op maat (360), webapplicatie(s) (456), online marketing(bureau) (230).
    'websites-laten-maken-amstelveen': {
      beschrijving: 'Website, webshop of webapplicatie laten maken in Amstelveen? Website vanaf €299, online in 2 dagen. Webshop op maat vanaf €2.500. Prijzen excl. btw.',
      dienst: 'Websites vanaf €299, webshops en andere sites op maat vanaf €2.500 en webapplicaties vanaf €5.000, excl. btw. Op afstand gemaakt vanuit Arnhem.',
      offers: [['Website', start.getal], ['Webshop of site op maat', op.getal], ['Webapplicatie', app.getal]],
      intro: `Een website laten maken in Amstelveen kan vanaf ${start.prijs} excl. btw, online in 2 dagen. Een webshop of een andere site op maat begint bij ${op.prijs}, met de planning in overleg.`,
      knop: 'Vertel wat je zoekt',
      stijl: `.maat-rijen.keuze li{grid-template-columns:minmax(0,1fr) 210px 230px}.licht .paar{border-top:0;padding:56px 0 0}@media (max-width:760px){.maat-rijen.keuze li{grid-template-columns:minmax(0,1fr) auto}}`,
      blokken: [
        sectie(true, `<h2 data-in>Wat moet een bezoeker ${m('kunnen?')}</h2><p class="onder-kop" data-in>Dat bepaalt wat je nodig hebt, en dus de prijs.</p>
  <ul class="maat-rijen keuze"><li data-in><div><h3>Lezen en contact opnemen</h3><p>Dan is een website genoeg. Er zijn drie maten, tot 3, 5 of 10 pagina's. Altijd met een formulier, bel- en WhatsApp-knop.</p></div><p class="tijd">Online in 2 tot 14 dagen</p><p class="bedrag"><small>vanaf</small> ${start.prijs}</p></li><li data-in><div><h3>Kopen, boeken of betalen</h3><p>Dan wordt het een webshop of een site op maat.</p></div><p class="tijd">Planning in overleg</p><p class="bedrag"><small>vanaf</small> ${op.prijs}</p></li><li data-in><div><h3>Inloggen en gegevens bijhouden</h3><p>Dan heb je een webapplicatie nodig, bijvoorbeeld voor de uren of de voorraad van je team.</p></div><p class="tijd">Klaar in 4 tot 6 weken</p><p class="bedrag"><small>vanaf</small> ${app.prijs}</p></li></ul>
  <p class="noot">Bedragen excl. btw. Bij een webapplicatie komt beheer voor €249 per maand. Is het één klein hulpmiddel, zoals een offerte-rekenhulp, dan begint het bij ${tool.prijs}. Meer daarover bij ${link('/apps-laten-maken', 'app laten maken')}.</p>`),
        sectie(false, `<h2 data-in>Webshop op maat ${m('laten bouwen')}</h2><p class="onder-kop" data-in>Elke webshop maken we op maat. Met de antwoorden op deze vijf vragen kunnen we de prijs met je afspreken.</p>
  <ul class="werk-soorten"><li data-in><h3>Hoeveel producten?</h3><p>Tien vaste artikelen vragen ander werk dan een assortiment dat elke week wisselt.</p></li><li data-in><h3>Hoe rekenen klanten af?</h3><p>Met iDEAL, met een kaart, op rekening of alle drie.</p></li><li data-in><h3>Verzenden of ophalen?</h3><p>Schrijf op waar je naartoe stuurt en wat je daarvoor rekent.</p></li><li data-in><h3>Wat moet gekoppeld worden?</h3><p>Denk aan je kassa, je voorraad of je boekhouding.</p></li><li data-in><h3>Wie maakt teksten en foto's?</h3><p>Bij maatwerk spreken we samen af wie wat doet.</p></li></ul>`, ' id="webshop"'),
        sectie(true, `<h2 data-in>Twee sites die ${m('meer doen')}</h2>
  <div class="paar">${project('casa5', 'Vakantieappartement. Gasten zien de prijzen en welke dagen vrij zijn, en boeken op de site. In vier talen.')}${project('jmc', 'Handelaar in gebruikte bedrijfswagens. De voorraad op de site wordt elke nacht vanzelf bijgewerkt.')}</div>`),
        sectie(false, `<h2 data-in>Webdesign: vast of ${m('eigen ontwerp')}</h2>
  <div class="wie"><div data-in><h3>Een vast ontwerp</h3><p>Voor ${start.prijs} of ${web.prijs}. De indeling ligt vast. Bij de Startsite van ${start.prijs} zetten we hem in jouw kleuren, met je logo erop.</p></div><div data-in><h3>Een ontwerp voor jou alleen</h3><p>Voor ${bedrijf.prijs}. We tekenen de site speciaal voor je bedrijf, tot 10 pagina's, en je kunt er drie rondes op reageren.</p></div></div>`),
      ],
      faq: [
        ['Wat kost een webshop laten maken in Amstelveen?', `Vanaf ${op.prijs} excl. btw. Het aantal producten, de manieren van betalen en de koppelingen maken het verschil. We spreken de prijs af voordat we beginnen.`],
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
  <div class="drie-prijzen" data-in><div><h3>Startsite</h3><p class="bedrag">${start.prijs}</p><p>Drie pagina's, met teksten die je zelf aanlevert.</p></div><div><h3>Website</h3><p class="bedrag">${web.prijs}</p><p>Vijf pagina's in 7 dagen. Elke pagina krijgt een eigen zoekterm.</p></div><div><h3>Bedrijfssite</h3><p class="bedrag">${bedrijf.prijs}</p><p>Tien pagina's, zoals het schildersbedrijf hierboven. Met een eigen ontwerp.</p></div></div>
  <p class="noot">Steeds het maximum aantal pagina's, eenmalig en excl. btw. Hosting en domein komen er apart bij, zie ${link('/prijzen#websites', 'de prijslijst')}.</p>`),
      ],
      faq: [
        ['Werken jullie ook voor bedrijven in Zeddam, Kilder of Gaanderen?', 'Ja, in de hele Achterhoek, voor dezelfde prijs. Voor het werk maakt de afstand niet uit.'],
        ['Kom ik in al die plaatsen bovenaan in Google?', 'Dat kunnen we niet beloven, Google bepaalt de volgorde. Een goede pagina per plaats geeft Google wel iets om te laten zien.'],
        ['Wat kost een webshop maken in Doetinchem?', `Een webshop is maatwerk en begint bij ${op.prijs} excl. btw. Wat erin moet bepaalt de prijs, en die staat vast voordat we starten.`],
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
      kopNaast: `<div class="meting" data-in><p class="meting-kop">Snel kiezen</p><p class="meting-vraag">Wat is bij jou het geval?</p><dl><div><dt>Ik heb mijn teksten al</dt><dd>${start.prijs}</dd></div><div><dt>Jullie moeten schrijven</dt><dd>${web.prijs}</dd></div><div><dt>Ik wil een eigen ontwerp</dt><dd>${bedrijf.prijs}</dd></div><div><dt>Ik wil online verkopen</dt><dd>vanaf ${op.prijs}</dd></div></dl></div>`,
      stijl: `.krijg{width:100%;border-collapse:collapse;margin-top:44px;table-layout:fixed}.krijg th,.krijg td{text-align:left;vertical-align:top;padding:18px 20px 18px 0;border-top:1px solid var(--licht-lijn);font-size:17px;line-height:1.45}.krijg thead td{border-top:0}.krijg thead th{border-top:0;font-size:22px;font-weight:600;letter-spacing:-.02em}.krijg thead span{display:block;font-size:34px;letter-spacing:-.03em;line-height:1.15}.krijg tbody th{font-weight:600}.krijg td{color:var(--inkt-zacht)}.hosting .maat .bedrag{color:var(--inkt)}@media (max-width:760px){.krijg,.krijg thead,.krijg tbody{display:block}.krijg tr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px 12px;padding:16px 0;border-top:1px solid var(--licht-lijn)}.krijg thead tr{border-top:0}.krijg thead td{display:none}.krijg th,.krijg td{border:0;padding:0;font-size:15px}.krijg tbody th{grid-column:1/-1;font-size:16px}.krijg thead th{font-size:15px}.krijg thead span{font-size:24px}}`,
      blokken: [
        sectie(true, `<h2 data-in>Wat krijg je ${m('voor welk bedrag?')}</h2>
  <table class="krijg" data-in><thead><tr><td></td>${[start, web, bedrijf].map(x => `<th scope="col">${x.naam}<span>${x.prijs}</span></th>`).join('')}</tr></thead><tbody>${[
    ['Hoeveel pagina\'s', 'Hooguit 3', 'Hooguit 5', 'Hooguit 10'],
    ['Wie schrijft', 'Jij', 'Wij, met jouw vragenlijst', 'Wij'],
    ['Hoe het eruitziet', 'Vast ontwerp, jouw kleuren en logo', 'Vast ontwerp', 'Ontworpen voor jou'],
    ['Voor Google', 'Titel en omschrijving', 'Een zoekterm per pagina', 'Ook per dienst en per plaats'],
    ['Extra', 'Formulier, bellen en appen', 'Offerte-aanvraag', 'Reviews en projecten'],
    ['Aanpassen', '1 ronde', '2 rondes', '3 rondes'],
  ].map(([k, ...c]) => `<tr><th scope="row">${k}</th>${c.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>
  <p class="noot">Een grotere maat heeft ook wat er in de kleinere zit, en elke site werkt goed op de telefoon. Een webshop, boekingen of koppelingen vallen onder maatwerk, vanaf ${op.prijs}. Alles excl. btw.</p>`),
        sectie(false, `<h2 data-in>Zelf een website maken ${m('of niet?')}</h2>
  <div class="wie"><div data-in><h3>Zelf doen</h3><p>Slim als je tijd hebt en het leuk vindt. Je schrijft de teksten, zoekt de foto's uit, zorgt dat het op de telefoon klopt en stelt de titels voor Google in.</p></div><div data-in><h3>Uit handen geven</h3><p>Slim als je avonden al vol zitten. Jij stuurt foto's en vertelt over je werk. De bouw, de telefoonversie en de titels doen wij. Alleen bij de Startsite lever je ook de teksten.</p></div></div>`),
        sectie(true, `<div class="hosting"><h2 data-in>Hosting: bij ons ${m('of ergens anders')}</h2><p class="onder-kop" data-in>Een website moet ergens staan. Dat betaal je los van de bouw en je beslist zelf waar.</p>
  <div class="twee"><div class="maat" data-in><h3>Bij ons, met Online houden</h3><div class="bedrag">€49 <small>per maand, excl. btw</small></div><p class="wat">Wij zorgen voor de hosting, de updates en de back-ups. Tekst of foto's laten wijzigen valt er niet onder.</p></div><div class="maat" data-in><h3>Bij je eigen hostingpartij</h3><div class="bedrag">€0 <small>per maand aan ons</small></div><p class="wat">Je betaalt je hostingpartij. Bij de oplevering koppelen wij de site één keer, daarna doe je updates en back-ups zelf.</p></div></div>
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
    // "Gebruiken jullie zelf AI": ja, zie de commits van deze repo. Beslispunt Alex of dat zo op de site mag.
    'websites-laten-maken-veenendaal': {
      beschrijving: 'Website laten maken in Veenendaal vanaf €299 excl. btw, online in 2 dagen. Zoek je een AI-website? Lees wat je zelf kunt doen en wat wij voor je maken.',
      dienst: 'Websites voor bedrijven in Veenendaal, vanaf €299 excl. btw. Ook vindbaarheid in AI en software op maat. Op afstand vanuit Arnhem.',
      offers: maten.map(x => [x.naam, x.getal]),
      intro: `Een website laten maken in Veenendaal kan vanaf ${start.prijs} excl. btw, en de kleinste maat is in 2 dagen online. Zoek je een AI-website, kijk dan eerst welke van deze drie je bedoelt.`,
      knop: 'Stel je vraag',
      stijl: `.werkwijze.ai{grid-template-columns:repeat(3,minmax(0,1fr));margin-top:44px}.werkwijze.ai li{display:flex;flex-direction:column}.werkwijze.ai .tekst-link{display:inline-block;margin-top:auto;padding-top:18px}.tijdlijn.gelijk{grid-template-columns:repeat(4,minmax(0,1fr))}.tijdlijn.gelijk li{border-color:var(--geel)}@media (max-width:1000px){.werkwijze.ai{grid-template-columns:minmax(0,1fr)}.tijdlijn.gelijk{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width:760px){.tijdlijn.gelijk{grid-template-columns:minmax(0,1fr)}}`,
      blokken: [
        sectie(true, `<h2 data-in>AI-website laten maken: ${m('wat bedoel je?')}</h2>
  <ol class="werkwijze ai"><li data-in><span class="nr">1</span><h3>AI maakt de site</h3><p>Je typt wat je wilt en een AI-bouwer zet iets neer. Dat kun je zelf proberen, daar heb je ons niet voor nodig.</p></li><li data-in><span class="nr">2</span><h3>AI vindt de site</h3><p>Iemand vraagt ChatGPT om een bedrijf zoals dat van jou. Wij meten elke maand of je genoemd wordt en werken aan je site. Vanaf €299 per maand, excl. btw.</p>${link('/vindbaar-in-google-en-ai', 'Vindbaar in Google en AI')}</li><li data-in><span class="nr">3</span><h3>AI werkt achter de site</h3><p>Werk dat na een aanvraag steeds terugkomt, loopt dan vanzelf. De prijs hoor je na een gratis gesprek.</p>${link('/processen-automatiseren', 'Processen automatiseren')}</li></ol>`),
        sectie(false, `<h2 data-in>AI-bouwer of ${m('laten bouwen?')}</h2>
  <div class="wie"><div data-in><h3>Als je het met AI doet</h3><p>Je hebt snel iets op je scherm. Lees daarna elke zin na, want AI kan dingen verzinnen over je bedrijf. Vervang nepfoto's door echte en controleer of je formulier aankomt.</p></div><div data-in><h3>Als wij het doen</h3><p>Vanaf ${web.prijs} schrijven wij de teksten met wat jij in de vragenlijst zet. Elke pagina richten we op één zoekterm. Wat niet klopt geef je door in een aanpasronde.</p></div></div>`),
        sectie(true, `<h2 data-in>Hoe snel ${m('en voor hoeveel?')}</h2>
  <ol class="tijdlijn gelijk"><li data-in><span>2 dagen</span><h3>Startsite, ${start.prijs}</h3><p>Voor als je zelf al teksten, foto's en een logo hebt. Drie pagina's.</p></li><li data-in><span>7 dagen</span><h3>Website, ${web.prijs}</h3><p>Vijf pagina's met onze teksten en een offerte-aanvraag.</p></li><li data-in><span>14 dagen</span><h3>Bedrijfssite, ${bedrijf.prijs}</h3><p>Tien pagina's in een ontwerp dat alleen jij hebt.</p></li><li data-in><span>In overleg</span><h3>Maatwerk, vanaf ${op.prijs}</h3><p>Als je site moet verkopen, boeken of koppelen.</p></li></ol>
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
  }
}
