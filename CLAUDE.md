# AP Digital — apdigital.nl

Bureau website voor AP Digital (websites, apps en automatisering).  
Live op **https://apdigital.nl/** — gehost op Vercel, repo: github.com/Alexistexis123/apdigital-website

## Ontwerp v2 (branch clean-v2, 07-12-2026, preview, nog niet live)

Go Alex 07-12-2026. Bron van het ontwerp: `apdigital/website-clean/ontwerp-v2/` (werkmap). Bouwen: `BOUWDATUM=JJJJ-MM-DD node _bron/build.mjs`.
- Hoofdmenu = alleen Home (logo), Diensten, Prijzen, Werk, Contact. Templates staan in build.mjs (`home`, `diensten`, `prijzen`, `werk`, `contact`, 404).
- Blijven, niet in het menu: 11 stadspagina's (Arnhem, Apeldoorn, Doetinchem, Veenendaal, Ede, Wageningen, Nijmegen, Tiel, Zaltbommel, Amstelveen, Den Haag; de andere 13 gaan sinds 27-12-2026 met een 301 naar /websites-laten-maken, lijst in `VERVALLEN`), app-laten-maken-arnhem, privacy, voorwaarden (inhoud zoals hij was, nieuwe kop/voet).
- Vier dienstpagina's (live sinds 27-12-2026): /vindbaar-in-google-en-ai, /websites-laten-maken, /apps-laten-maken en /processen-automatiseren. Niet in het menu, ingang via /diensten (`DIENST_PAD`), de voet en de tegels op home, en sinds 27-12-2026 ook de links op de stadspagina's en /app-laten-maken-arnhem (`P`, `T1`, `T2`). IndexNow (Bing): de sleutel is het bestand `ca5294e5a61714cec487aa9610d54cc2.txt` in de root, laten staan. Eén `.knop` per pagina, bedragen gelijk aan /prijzen, geen Arnhem in titel of h1 (dat is van /websites-laten-maken-arnhem en /app-laten-maken-arnhem). `V_SITE` = cache-buster van site.css, `V` = inhoud.css en site.js.
- Twee stylesheets: `site.css` (fonts + `_bron/css/basis.css` + `_bron/css/v2.css`) voor de vijf pagina's, `inhoud.css` (fonts + basis + `_bron/oud-site.css` zonder oude kop/voet/home-onderdelen, filter `OUD_WEG`) voor de rest. Bron van gedrag: `_bron/site.js` (wordt naar /site.js gekopieerd). Niet met de hand in site.css, inhoud.css, site.js of de .html's werken.
- Vervallen pagina's staan in `VERVALLEN` in build.mjs: de bouw zet per pagina een 301 voor /x in vercel.json (/x.html en /x/ stuurt Vercel eerst zelf met 308 naar /x), wist de oude .html en zet interne links om (`herlink`). De bouw stopt bij een dode interne link of een ontbrekend #anker.
- Webshoppagina /webshop-laten-maken (live sinds 29-12-2026, go Alex): template `webshopPagina`, stijl in `_bron/css/webshop.css` die in de pagina zelf komt, zodat site.css en de stadspagina's ongemoeid blijven. Ingang via /diensten, /prijzen en /websites-laten-maken, nog niet in de voet. /webshops gaat met 301 hierheen. Geen eigen webshop als voorbeeld (Radiant is niet openbaar, keuze Alex 07-12). Prijs €1.500 met grens (go Alex 29-12-2026) staat in `webshop` in `_bron/data.mjs`, los van Maatwerk (€2.500, boekingen en koppelingen). Geen tekstpijltjes meer op de site (Alex 29-12-2026).
- Meten: site.js laadt events.js en Clarity pas na de eerste interactie of 3,5 s na load. Contactklikken van vóór dat moment worden na het laden alsnog geteld. Formulier-ids ongewijzigd (Web3Forms).
- WhatsApp-bolletje rechtsonder op elke pagina; gaat weg als het over een knop of formulierveld valt. Opent sinds 29-12-2026 (live) het contactkaartje: `CONTACTKAART` in build.mjs, `.ck` in basis.css, 2b in site.js. Nooit vanzelf openen, geen belknop erin. `/contact?over=offerte` en `?over=websitecheck` vullen het formulier vooraf in (`VOORAF` in site.js).
- Knop in elk prijsblok (branch `feat/knoppen-prijsblokken`, 30-12-2026, voorbeeld, nog niet live): `kies('<sleutel>')` in build.mjs; de lijst met keuzes staat in `keuzes` in data.mjs en gaat bij de bouw in site.js. Link `/contact?over=websites&pakket=bedrijfssite#contactForm`, op plaatspagina's `?pakket=...#contactForm` naar het eigen formulier (dan komt de plaats mee). Het formulier toont de keuze in een geel vak (`.gekozen`) en stuurt hem mee als `pakket`. Nieuw prijsblok = ook een knop; de bouw stopt bij een onbekende keuze. In een licht vlak is `.knop-rand` zwart, in een donker vlak geel.
- home-motion.js/.css zijn weg. De secties hieronder over home-motion, /pakketten en de oude pagina's gelden niet meer voor deze branch.

## Herstart 11-2026 (branch herstart-bouw, nog niet live)

Alle pagina's komen uit een generator: `node _bron/build.mjs` (vanuit de repo-root). Daarna committen; niet met de hand in de .html's werken.
- `_bron/data.mjs`: pijlers, portfolio, verhalen, team (teksten uit het goedgekeurde ontwerp, branch `ontwerp-herstart`).
- `_bron/steden.json`: de stad-eigen teksten van de 11 stadspagina's (eenmalig uit de oude pagina's gehaald met `extract-steden.mjs`).
- `_bron/steden-eigen.mjs` (go live Alex 27-12-2026): Amstelveen, Doetinchem, Apeldoorn en Veenendaal hebben een eigen opbouw per zoekvraag uit Search Console, in de opmaak van de dienstpagina's. Van deze vier gebruikt de bouw uit steden.json alleen nog naam en slug. Ede, Wageningen, Nijmegen, Tiel, Zaltbommel en Den Haag staan er sinds 27-12-2026 ook in (ontwerp, branch `steden-6-eigen`, wacht op Alex). Nooit blokken tussen deze pagina's kopieren: dat is precies het probleem dat ze oplossen.
- `_bron/oud/`: de oude pagina's. Blogs, sectorpagina's, cases en juridisch houden die inhoud en krijgen de nieuwe kop, voet en stijl; tekstfixes in `FIXES` in build.mjs.
- Stijl `site.css`, gedrag `site.js`, schermen in `img/werk/`, fonts zelf gehost in `fonts/` (Geist, Geist Mono, Instrument Serif).
- Meten blijft `events.js` (GA4, Ads, Consent Mode, Meta Pixel na consent) + Vercel Analytics + Clarity. Formulier: Web3Forms, ids `contactForm`/`formSuccess`/`looking_for` niet hernoemen (events.js leunt erop).
- Beweging op de homepage (branch `home-motion`, 11-2026): `home-motion.js` + `home-motion.css`, alleen geladen door `index.html` via `voetExtra` bij `home` in build.mjs (een regel inline die het script na de load inlaadt; het script laadt zelf de css). Veld in de hero (WebGL, uit zonder grafische kaart), sectiekoppen per woord, werkkaarten als stapel op de telefoon. Alles achter de klasse `hm` op `<html>`; zonder JS of met reduced motion gebeurt er niets. `site.css`, `site.js` en `events.js` blijven er los van. Eén versienummer: `VM` in build.mjs zet `?v=` op het script, het script gebruikt datzelfde nummer voor de css. Verander je de inhoud van js of css, verhoog dan `VM`.
- Homepage (branch `home-algemeen`, 11-2026) = algemene ontvangst met bovenkant "kiezen": kop + drie tegels in de hero (`kiesHero` in build.mjs, stijl `.kies-*` onderaan site.css), daarna 4 projecten, over Alex met kleine foto (`.over-rij`), reviews en de gratis check. Het veld leunt op `.hero2`, `.hero2 h1`, `.hero-rechts` en `.kies-tegels`: hernoem je die, pas dan `measure()` in home-motion.js aan. De tegels moeten dekkend blijven (het veld loopt erachter langs).
- Veld loopt de hele homepage door (branch `prijzen-lijn-a`, 11-2026): het doek `.hm-veld` is een vaste laag achter de pagina (`position: fixed`, `z-index: -1`, kind van `<body>`), niet meer een vlak in de hero. Gevolgen om te onthouden: (1) alles met een eigen dekkende achtergrond ligt erboven, dus een nieuw blok met losse tekst direct op de zwarte achtergrond moet in de lijst `blokken` in `field()` (nu `.sectie-kop > div`, `.sectie-kop > a`, `.tak-kop`, `.over-rij > div`, `.reviews-top`), anders lopen er punten achter de tekst; (2) geef `html` geen eigen achtergrond en `main` of een sectie geen dekkende, anders is het veld weg; (3) vlak voor `.voet` dooft het veld uit en tekent het niet meer; (4) zuinige stand: na 1,5 s niets doen hooguit 30 beelden per seconde, na 12 s (telefoon) of 45 s (computer) staat het stil tot er weer gescrold, bewogen of getikt wordt; (5) op Windows tekent Chrome tekst boven zo'n laag met grijze randjes in plaats van gekleurde (in de hero en de eerste kaarten was dat al zo sinds de beweging live staat).
- Websiteprijzen = lijn B (branch `prijzen-lijn-b`, 11-2026): Startsite €299, Website €595, Bedrijfssite €1.250, Maatwerk vanaf €2.500. Eén bron: `maten`, `startsite` en `onlineHouden` in `_bron/data.mjs`. De oude pagina's (redesign, onderhoud, restaurant, B&B, blogs, case) krijgen hun prijzen via `PAGINA_FIXES` in build.mjs: klopt het aantal treffers van een fix niet, dan stopt de bouw. De stijl van de vier maten staat in `MATEN_STIJL` in de pagina zelf (alleen /pakketten en /websites-laten-maken), niet in site.css. Starter, Groei (als websitepakket), Premium, Brons, Zilver en Goud bestaan niet meer; "Groei" is alleen nog een maandpakket.
- Na de bouw (branch `maandbedrag-keuze`, twee besluiten Alex 12-11-2026). (1) "Ja, mag zelf": een maandbedrag is geen verplichting, over hosting kies je uit twee: Online houden €49 per maand (onze aanrader) of zelf hosten. Schrijf nergens meer dat een maandbedrag moet. (2) "doe maar hosting bij in": het maandpakket voor vindbaarheid (vanaf €299 per maand) is geen hosting-keuze maar een ander onderwerp, en Online houden zit erbij in (alle drie de pakketten, geen €49 erbovenop). Zet het maandpakket dus nooit als kaart naast Online houden en zelf hosten; op /pakketten en /onderhoud-en-hosting staat het als los blok "Ook gevonden worden?" eronder. De bouw stopt als een oude drie-keuze-zin of "Hosting en domein regelen we apart, zie" terugkomt (`VERBODEN` onderaan build.mjs). De vaste zinnen staan op één plek: `naDeBouw` in data.mjs (de doorlopende zin, via `startsite.meer` ook op de 24 stadspagina's) en in build.mjs `KEUZE`, `IN_PAKKET`, `IN_PAKKET_PRIJS`, `IN_PAKKET_GRENS` en `ZELF_GRENS`, plus `zelfHosten` in data.mjs voor de kaart. De grens bij Online houden in een maandpakket is een invulling van Harvey, niet door Alex beslist: één website die bij ons staat, precies wat Online houden is, het domein niet. De grens bij zelf hosten komt uitsluitend uit de voorwaarden art. 8 (wij helpen met het koppelen van de site) en uit wat Online houden is (updates, back-ups en wijzigingen doen wij dan niet; wijzigingen tegen uurtarief). Beloof nergens iets bij. Formulierwaarde: `?abo=Zelf hosten`.
- Wijzigingen (besluit Alex 13-11-2026, letterlijk "helemaal weg"): in Online houden zitten geen wijzigingen meer, ook geen "kleine wijzigingen" of andere vervanger. Online houden = hosting, updates en back-ups (`onlineHouden.punten` en `.inhoud` in data.mjs). Wijzigingen doen we altijd tegen uurtarief: de vaste zin is `WIJZIGINGEN` in build.mjs ("Wijzigingen doen we tegen uurtarief (€85 per uur, excl. btw)."). De bouw stopt als "half uur" of "halve uur" ergens in een pagina terugkomt (`VERBODEN` onderaan build.mjs).
- `_bron/`, CLAUDE.md en de werk-md's staan in `.vercelignore` en worden niet gepubliceerd.
- 301's: /webshops naar /websites-laten-maken, /horeca-websites naar /restaurant-websites (vercel.json).

## Stack (oud, voor de herstart)

Puur statische HTML/CSS/JS — geen framework. Bestanden:
- `index.html` — homepage met hero, animaties, scroll-reveal
- `diensten.html` — 3 flip cards (Websites / Apps / Social)
- `pakketten.html` — 3 flip cards (Starter / Groei / Premium)
- `portfolio.html` — project grid (Casa 5 live + 2 WIP placeholders)
- `contact.html` — contactformulier via formsubmit.co → info@apdigital.nl
- `style.css` — alle styling, donker thema, CSS variabelen, flip card logica
- `robots.txt` + `sitemap.xml` — SEO

## Deployen

Lokale werkmap: `C:/Users/alexa/Desktop/apdigital-website`. Pushen naar `main` (`git push origin main`) → Vercel deployt automatisch naar apdigital.nl. Het Vercel-project heet nog `ruflo-website` (team `abprijs-4201s-projects`) om historische redenen, maar de productie-URL is apdigital.nl. Vercel CLI is alleen nodig voor handmatige re-deploys.

## Contact form

Endpoint: `https://formsubmit.co/ajax/info@apdigital.nl` (zie [contact.html:165](contact.html)). Geen API-key nodig, formsubmit verifieert het ontvangst-adres eenmalig. Mails komen binnen op info@apdigital.nl.

## Flip cards (diensten + pakketten)

CSS: `.card-inner` met `transform-style: preserve-3d`, `.card-front` en `.card-back` met `backface-visibility: hidden`. Klikken toggle `.flipped` class → `rotateY(180deg)`.

## Portfolio

- **Casa 5** — B&B website (`/casa5`), thumbnail = echte hero foto van casa5.eu, gele tint overlay die oplicht bij hover
- **Marketing Fit** — Marketing bureau website (`/marketing-fit`), thumbnail = lokale `/img/portfolio/marketingfit.webp`

Alle portfolio-thumbnails draaien op lokale WebP in `/img/portfolio/` (casa5, marketingfit, bijdaan). Microlink is volledig uitgefaseerd, geen externe screenshot-calls meer.

## Workflow

- **Deploy direct, altijd** — PRs worden zonder extra bevestiging uit draft gehaald en gesquashed naar `main`. Vercel deployt automatisch naar apdigital.nl. Nooit wachten op "mag ik mergen?" tenzij CI rood is of er onopgeloste review comments zijn.

## Schrijfstijl regels

**ABSOLUUT GEEN em-dashes (—) of en-dashes (–) gebruiken in copy, content, alt-tags, meta descriptions, JSON-LD names, of waar dan ook in user-facing tekst.** Gebruik in plaats daarvan: komma's, punten, of woorden zoals "want", "dus", "of", "en", "maar". Em-dashes zijn een herkenbaar AI-stijl-pattern dat de site amateuristisch laat lijken.

Andere AI-tells om te vermijden:
- Repetitieve "Of je nu X bent, een Y hebt of een Z runt" patronen
- Loze adjectieven als "uniek", "passend", "professioneel", "innovatief"
- Cliché's als "klein team, korte lijnen", "geen consultancy-circus", "recht voor zijn raap" (één per pagina max, niet overal)
- Overdreven enthousiast taalgebruik

In commits, code comments en interne docs mogen em-dashes wel.

## Design tokens (style.css)

```css
--accent: oklch(0.92 0.18 100)  /* geel */
--bg-0:   oklch(0.13 0.004 250) /* donker navy */
--fg:     oklch(0.96 0.004 250) /* wit */
```

## SEO status

- OG tags + canonical + twitter:card op alle paginas
- og:image (branded SVG) op alle paginas
- JSON-LD schemas: LocalBusiness, Service, Product, FAQPage, ContactPage, AboutPage, CollectionPage
- Google Search Console: GEVERIFIEERD via HTML-bestand `googlebf71989ee444de94.html` (op zakelijke Gmail account)
- Sitemap.xml gesubmit (kan eerste keer "Couldn't fetch" tonen, retry'd vanzelf)
- 10 lokale landingspages voor SEO (websites-laten-maken-{stad})

## Account-strategie

Toekomstplan: alle business-tools naar zakelijke Gmail (NIET a.b.prijs@gmail.com privé):
- Search Console (eerst, want gratis en makkelijk)
- Vercel (migreren via team transfer)
- TransIP (domein verhuizen naar zakelijke account)
- Web3Forms email destination doorzetten naar zakelijke gmail

Voor nu staat alles nog op a.b.prijs@gmail.com, maar Search Console gaat direct op zakelijk.

## TODO (input van klant nodig)

Deze items zijn onafgemaakt omdat ze klant-content/-actie vragen die Claude niet kan vervullen:

### Legal / GDPR
- **Cookie consent banner**: site gebruikt Vercel Analytics en Microsoft Clarity (beide geen tracking cookies, GDPR-OK) en Google Fonts (externe IP-call). Banner technisch niet verplicht maar overweeg er één toe te voegen voor duidelijkheid en SEA-compliance later.
- **Privacy/voorwaarden review na KVK** (juni 2026): KVK nummer invullen op /privacy en /voorwaarden, eventueel door jurist laten reviewen voor zekerheid.

### Account / setup
- **FormSubmit destination** doorzetten van `a.b.prijs@gmail.com` naar zakelijke gmail (na email setup).

### Content (voorheen al genoemd)

- **Echte portfolio screenshots**: KLAAR. Alle thumbnails draaien op lokale WebP in `/img/portfolio/` (casa5, marketingfit, bijdaan). Microlink uitgefaseerd.
- **Casa 5 images**: nu extern geladen vanuit `casa5.eu`. Klant downloadt en uploadt lokaal voor controle/snelheid.
- **Testimonials sectie homepage**: klant verzamelt 2-3 quotes van Casa5/Bij Daan met naam + bedrijf + ster-rating.
- **Logo strip onder hero**: klant levert logo's of toestemming voor 3-5 klanten.
- **About pagina foto**: `/over` pagina staat live (Alex, Arnhem, fotograaf-verleden), maar foto van Alex moet nog worden geüpload en geintegreerd.
- **Case studies**: per project een detail-pagina met probleem, oplossing, resultaten (vraagt klant-data per case).
- **Project highlights per stad**: welke projecten horen bij welke landingspages?
- **Blog/artikelen**: eerste 1-2 artikelen onderwerp + tekst van klant.
- **KVK nummer**: footer toont nu `KVK in aanvraag` (overal). KVK afspraak op 23 juni 2026, daarna echte nummer invullen + LocalBusiness JSON-LD update.
- **Self-host Google Fonts**: Space Grotesk + JetBrains Mono lokaal hosten voor snellere render + GDPR. Vergt download van .woff2 files.

## Marketing roadmap

### Nu meteen (week 1)
- **Google Business Profile aanmaken** (gratis): https://business.google.com → verschijnt in Maps + lokale zoekresultaten voor "websitebureau Arnhem". Levert direct lokale leads zonder advertentiekosten.

### Foundation eerst (week 1-3)
Voordat SEA (Google Ads) zin heeft, moet dit staan:
1. **Vercel Web Analytics aanzetten** (gratis, 5 min werk in Vercel dashboard) → meet hoeveel mensen organisch komen
2. **Privacy policy + Algemene voorwaarden publiceren** (Google Ads vereist deze)
3. **KVK invullen** in footer (Google Ads checkt business identity)
4. **1-2 testimonials verzamelen** voor social proof
5. **2-4 weken organisch wachten** → Search Console laat zien welke steden traffic krijgen

### SEA / Google Ads (week 4-6)
Pas starten als foundation hierboven staat. Strategie:
- Begin met €5-15/dag op **één stad** (waar minste organische traffic, of meeste vraag)
- Target keywords: *"website laten maken [stad]"*, *"webdesigner [stad]"*, *"website bureau [stad]"*
- USP vaste prijs €299 + 7 dagen = sterke ad copy
- Test 2-4 weken → schaal op wat werkt

### Waarom NU NOG GEEN SEA
- Geen analytics → optimaliseren is blind, budget verbrandt
- Geen privacy policy → Google kan account weigeren
- KVK 00000000 in footer → ziet er onaf uit, verlaagt vertrouwen
- Geen testimonials → bezoekers haken af, hoge cost-per-lead
- Geen blog/content → lage Quality Score = duurdere clicks dan concurrenten

## Toekomstige ideeën

- Meer portfolio projecten toevoegen als ze live gaan
- Blog/artikelen sectie voor SEO
- Testimonials sectie
- SEA campagnes starten (zie marketing roadmap hierboven)
- Google Business Profile claimen en optimaliseren
- **App-propositie aanscherpen op /diensten**: nu vaag ('klantenportalen of dashboards'). Klant wil meer focus op apps want hogere bedragen + minder concurrentie. Strategie:
  - Hybride: websites blijven cash cow (snel geld), apps als upsell na 6-12 mnd bij bestaande klanten
  - Niche: klantenportalen voor MKB, internal tools (urenregistratie/voorraad), SaaS prototypes
  - Niet: consumer apps (Uber voor X, social, gaming) want concurrentiemoeras
  - Pricing: web-app simpel €2,5-5k, complex €5-15k, native iOS+Android €15-50k+, maintenance €200-1k/mnd
  - Concrete actie: 5 bestaande klanten vragen welk handmatig proces ze willen automatiseren = warme lead + app idee
  - Showcase bouwen: AP Digital intern dashboard als demo web-app op portfolio
- **Eigen unified analytics dashboard** (`/dashboard` of `/admin` met auth):
  - Combineert data uit Vercel Analytics API, Vercel Speed Insights API, Search Console API
  - Chart.js voor grafieken (page views over tijd, top pages, top queries, Core Web Vitals trend)
  - Vereist: Vercel Pro plan ($20/mnd) voor Analytics API + OAuth setup voor Search Console
  - Sales-tool: kan als upsell aangeboden worden bij Premium pakket of als losse dienst
  - Bouwen na 1-2 maanden, wanneer er echte data is om mee te visualiseren
