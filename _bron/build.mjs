// Generator apdigital.nl (ontwerp v2, bouw 07-12-2026). Draai vanuit de repo-root: BOUWDATUM=JJJJ-MM-DD node _bron/build.mjs
// - Vijf hoofdpagina's (home, diensten, prijzen, werk, contact) uit ontwerp v2 (apdigital/website-clean/ontwerp-v2/), plus 404.
// - Blijven staan, niet in het menu: 11 stadspagina's, app-laten-maken-arnhem, privacy en voorwaarden. Nieuwe kop, voet en
//   bolletje, inhoud zoals hij was (inhoud.css). Links naar vervallen pagina's worden omgezet (herlink).
// - Vervallen pagina's krijgen een 301 in vercel.json (VERVALLEN). Schrijft ook site.css, inhoud.css, site.js en sitemap.xml.
// - _bron/ zelf gaat niet mee naar Vercel (.vercelignore).
import { readFileSync, writeFileSync, existsSync, unlinkSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { execFileSync } from 'node:child_process'
import { keuzes, onderwerpen, projecten, pijlers, team, webshop, maten, startsite, onlineHouden, zelfHosten, hoofd, naDeBouw, appMaten, appBelofte, appGrens } from './data.mjs'
import stedenEigen from './steden-eigen.mjs'

const D = dirname(fileURLToPath(import.meta.url))
const ROOT = join(D, '..')
const OUD = join(D, 'oud')
const SITE = 'https://apdigital.nl'
const VANDAAG = process.env.BOUWDATUM || new Date().toISOString().slice(0, 10)
const V = '19' // cache-buster inhoud.css / site.js
const V_SITE = '21' // cache-buster site.css, los van V: zo blijven de stadspagina's en hun lastmod ongemoeid als alleen site.css wijzigt
const steden = JSON.parse(readFileSync(join(D, 'steden.json'), 'utf8'))
const oud = f => readFileSync(join(OUD, f), 'utf8')
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const kaal = s => String(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()

const TEL = '06 1416 0265', TEL_HREF = 'tel:+31614160265', MAIL = 'info@apdigital.nl'
const WA = (t = 'Hoi AP Digital, ik heb een vraag.') => `https://wa.me/31614160265?text=${encodeURIComponent(t)}`
// Linkdoelen op de stadspagina's en app-laten-maken-arnhem: de vier dienstpagina's (go Alex 27-12-2026), niet de blokken op /diensten.
// Knop in een prijsblok: naar het formulier met de keuze ingevuld (site.js, 3). Zonder `pagina` naar /contact, met `pagina` naar het
// formulier op die (plaats)pagina zelf, zodat de plaats meekomt. De lijst met keuzes staat in data.mjs.
const kies = (sleutel, { tekst, pagina = '', klasse = 'knop-rand' } = {}) => {
  const k = keuzes[sleutel]
  if (!k) throw new Error(`onbekende keuze: ${sleutel}`)
  return `<a class="${klasse} kies" href="${pagina ? `${pagina}?pakket=${sleutel}` : `/contact?over=${k[1]}&amp;pakket=${sleutel}`}#contactForm">${tekst || (sleutel === 'maatwerk' ? 'Bespreek je plan' : `Kies ${k[0].replace('Maandpakket ', '')}`)}</a>`
}
const sleutelVan = naam => naam.toLowerCase().replace(/ /g, '-')
const P = { websites: '/websites-laten-maken', apps: '/apps-laten-maken', automatisering: '/processen-automatiseren' }
const T1 = '/vindbaar-in-google-en-ai', T2 = '/apps-laten-maken', CHECK = '/contact'


// Afmetingen van de schermen (tegen verspringen bij laden)
const MAAT = { d: [1200, 750], dl: [1440, 900], m: [390, 844], ml: [420, 909] }
const maat = f => {
  if (/postleads-dashboard/.test(f)) return [1440, 961]
  if (/urenapp/.test(f)) return [534, 526]
  if (/(casa5|florent|herbergen|jacobs|jmc|marketingfit|rhscooter|prijslift)-d/.test(f)) return MAAT.d
  if (/(casa5|florent|herbergen|jacobs|jmc|marketingfit|rhscooter|prijslift)-m/.test(f)) return MAAT.m
  if (/-m\.webp|baby|pt-/.test(f)) return MAAT.ml
  return MAAT.dl
}
const img = (f, alt, extra = '') => { const [w, h] = maat(f); return `<img src="/img/werk/${f}" alt="${esc(alt)}" width="${w}" height="${h}" decoding="async" loading="lazy"${extra} />` }

const ICO = {
  websites: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/></svg>',
  apps: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg>',
  automatisering: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h10M4 17h6M14 7a3 3 0 1 0 6 0 3 3 0 0 0-6 0zM10 17a3 3 0 1 0 6 0 3 3 0 0 0-6 0zM16 17h4"/></svg>',
}

// Google-bedrijfsprofiel (opent de reviews in Google Maps). Reviews: zie REVIEWS hieronder. Ook sameAs in BEDRIJF.
const GOOGLE = 'https://g.page/r/CW935XvUw1JkEBM'
// Instagram (09-12-2026, go Alex "Ja, toevoegen"): nieuw account @apdigital_nl (het oude @apdigital.nl is weg sinds de Meta-blokkade). Ook sameAs in BEDRIJF.
const IG = 'https://www.instagram.com/apdigital_nl/'
// Vaste Google Maps-link van hetzelfde profiel (cid, 11-12-2026, go Alex): alleen voor sameAs. De ster-links houden GOOGLE (opent de reviews).
// Bron: g.page/r/CW935XvUw1JkEBM stuurt door naar Maps-id 0x6452c3d47be5776f = cid 7229055669262186351, naam APDigital, website apdigital.nl.
const GOOGLE_PROFIEL = 'https://www.google.com/maps?cid=7229055669262186351'

// ---------- JSON-LD ----------
// Adres (go Alex 11-12-2026): postcode, plaats en provincie, BEWUST geen straat of huisnummer (huisadres Alex, blijft offline). Nooit streetAddress toevoegen.
const BEDRIJF = {
  '@type': 'LocalBusiness', '@id': `${SITE}/#business`, name: 'AP Digital', legalName: 'AP Digital',
  identifier: { '@type': 'PropertyValue', propertyID: 'KVK', value: '42080619' },
  url: `${SITE}/`, email: MAIL, telephone: '+31614160265', priceRange: '€€',
  address: { '@type': 'PostalAddress', postalCode: '6831 AT', addressLocality: 'Arnhem', addressRegion: 'Gelderland', addressCountry: 'NL' },
  sameAs: [IG, GOOGLE_PROFIEL],
}
const ld = o => `<script type="application/ld+json">\n${JSON.stringify({ '@context': 'https://schema.org', ...o }, null, 2)}\n</script>`
const kruimelLd = items => ld({ '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ...items].map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + u })) })
const faqLd = faq => ld({ '@type': 'FAQPage', mainEntity: faq.map(([v, a]) => ({ '@type': 'Question', name: kaal(v), acceptedAnswer: { '@type': 'Answer', text: kaal(a) } })) })
const dienstLd = (naam, beschrijving, pad, extra = {}) => ld({ '@type': 'Service', name: naam, serviceType: naam, description: beschrijving, provider: { '@id': `${SITE}/#business` }, areaServed: { '@type': 'Country', name: 'Nederland' }, url: SITE + pad, ...extra })

// ---------- kop en voet (ontwerp v2, besluit Alex 07-12-2026 "Ja, verder hiermee") ----------
// Hoofdmenu alleen de vijf pagina's (Home via het logo). Stadspagina's, app-laten-maken-arnhem, privacy en voorwaarden staan niet in het menu.
const MENU = [['/diensten', 'Diensten', 'diensten'], ['/prijzen', 'Prijzen', 'prijzen'], ['/werk', 'Werk', 'werk'], ['/contact', 'Contact', 'contact']]
// GOOGLE en IG staan bovenaan bij JSON-LD (nodig voor sameAs in BEDRIJF).
// Bovenbalk (feedback Alex 07-12, punt 3): sterren "5,0 op Google" plus WhatsApp-knop rechts. Telefoon: alleen ster + cijfer en het icoon.
// Instagram-knop: zelfde gele rondje als WhatsApp.
const IG_ICO = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1.1" class="ig-punt"/></svg>'
// sub = een pagina onder een menupunt (dienstpagina's): wel gemarkeerd, maar niet als de pagina zelf.
function kop(actief, sub = false) {
  return `<a class="skip-link" href="#main">Naar de inhoud</a>
<header class="kop"><div class="wrap">
  <a class="logo" href="/" aria-label="AP Digital, naar de voorpagina"><b>AP</b><span>AP Digital</span></a>
  <nav class="menu" aria-label="Hoofdmenu">${MENU.map(([h, t, k]) => `<a href="${h}"${actief === k ? ` aria-current="${sub ? 'true' : 'page'}"` : ''}>${t}</a>`).join('')}</nav>
  <div class="kop-extra"><a class="kop-ster" href="${GOOGLE}" target="_blank" rel="noopener" aria-label="5,0 sterren op Google, bekijk de reviews"><span aria-hidden="true">★</span> 5,0<span class="kop-lang"> op Google</span></a><a class="kop-ico" href="${WA()}" target="_blank" rel="noopener" aria-label="Stuur ons een WhatsApp-bericht">${WA_ICO}</a><a class="kop-ico kop-ig" href="${IG}" target="_blank" rel="noopener" aria-label="AP Digital op Instagram">${IG_ICO}</a></div>
</div></header>`
}
const WA_ICO = '<svg viewBox="0 0 448 512" aria-hidden="true"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.4-5-3.8-10.5-6.6z"/></svg>'
// Voet op elke pagina (feedback Alex 07-12, punt 7): vier kolommen (logo + zin, Diensten, AP Digital, Contact) plus de rij
// "Website laten maken in" met alle stadspagina's en app-laten-maken-arnhem, zodat die weer een link vanaf de site hebben.
// Telefoon: alles onder elkaar. Plus het zwevende WhatsApp-bolletje.
function voet() {
  const kol = (kop, links) => `<div class="voet-kol"><h2>${kop}</h2><ul>${links.map(([h, t, ext]) => `<li><a href="${h}"${ext ? ' target="_blank" rel="noopener"' : ''}>${t}</a></li>`).join('')}</ul></div>`
  return `<footer class="voet"><div class="wrap">
  <div class="voet-boven">
    <div class="voet-kol voet-merk"><a class="logo" href="/"><b>AP</b><span>AP Digital</span></a><p class="voet-zin">Websites, vindbaarheid en software voor ondernemers, <span class="serif">uit Arnhem.</span></p></div>
    ${kol('Diensten', [['/vindbaar-in-google-en-ai', 'Vindbaar in Google en AI'], ['/websites-laten-maken', 'Websites'], ['/apps-laten-maken', 'Apps'], ['/processen-automatiseren', 'Automatiseringen met AI']])}
    ${kol('AP Digital', [['/prijzen', 'Prijzen'], ['/werk', 'Werk'], ['/contact', 'Contact'], ['/privacy', 'Privacy'], ['/voorwaarden', 'Voorwaarden']])}
    ${kol('Contact', [[TEL_HREF, `Bel ${TEL}`], [`mailto:${MAIL}`, MAIL], [WA(), 'WhatsApp', true], [GOOGLE, '★ 5,0 op Google', true]])}
  </div>
  <div class="voet-steden"><h2>Website laten maken in</h2><ul>${steden.map(s => `<li><a href="/${s.slug}">${s.naam}</a></li>`).join('')}<li><a href="/app-laten-maken-arnhem">App laten maken in Arnhem</a></li></ul></div>
  <div class="voet-onder"><span>© 2026 AP Digital · 6831&nbsp;AT Arnhem · KVK&nbsp;42080619</span><span>Digitaal werk dat gewoon werkt.</span></div>
</div></footer>
<button type="button" class="wa-bol" aria-haspopup="dialog" aria-expanded="false" aria-controls="contactkaart" aria-label="Contact met Alex">${WA_ICO}</button>
${CONTACTKAART}`
}
// Contactkaartje (29-12-2026, voorbeeld): opent alleen na een klik op het bolletje, nooit vanzelf. Groet en gedrag in site.js (2b).
// Precies drie keuzes en bewust geen belknop (Alex). ?over= vult het formulier op /contact in (site.js, VOORAF).
const CONTACTKAART = `<div class="ck" id="contactkaart" role="dialog" aria-labelledby="ck-titel" tabindex="-1" data-nosnippet hidden>
  <div class="ck-top">
    <img src="/img/alex-kaart-2.webp" alt="" width="1200" height="648" loading="lazy" decoding="async">
    <p id="ck-titel"><span class="ck-groet">Hoi</span>, <span class="ck-naam">ik ben Alex.</span> <span class="serif">Waar kan ik je mee helpen?</span></p>
    <button type="button" class="ck-dicht" aria-label="Sluiten"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
  </div>
  <div class="ck-keuzes">
    <a class="ck-hoofd" href="/contact?over=offerte#contactForm"><b>Offerte aanvragen</b> <span>Vertel kort wat je nodig hebt</span></a>
    <a href="/contact?over=websitecheck#contactForm"><b>Gratis websitecheck</b> <span>Korte check met 3 verbeterpunten</span></a>
    <a href="${WA()}" target="_blank" rel="noopener"><b>Vraag via WhatsApp</b> <span>Stuur Alex een bericht</span></a>
  </div>
</div>`

// Raster van 64px dat naar de randen vervaagt, in zwarte vlakken (bovenkant D, besluit Alex 07-12-2026 "D wel grappig").
// Raster en vakjes hangen allebei aan een laag van 2560px rond het midden (telefoon: aan de linkerrand), zodat een vakje
// altijd precies in een hokje valt. vakjes = [[kolom, rij, vertraging], ...] met kolom 0 = eerste hokje rechts van het midden;
// klein = vakjes alleen voor de telefoon (kolom 0 = eerste hokje vanaf links). De rest staat op de telefoon uit.
const vakje = ([k, r, d], cls = '') => `<i${cls} style="--k:${k};--r:${r};--d:${d}s"></i>`
function ruit(vakjes = [], klein = []) {
  const v = vakjes.length + klein.length
    ? `<div class="vakjes" aria-hidden="true"><div>${vakjes.map(x => vakje(x)).join('')}${klein.map(x => vakje(x, ' class="klein"')).join('')}</div></div>`
    : ''
  return `<div class="ruit" aria-hidden="true"><div></div></div>${v}`
}
// Home: 5 vakjes op de computer, op plekken zonder tekst; telefoon 2 vakjes in de lege rand. Paginakoppen: 2, rechts, alleen computer.
// Feedback Alex 09-12 (punt 2 en 3): geen vakje meer tegen een beeld, kaart of tekst. Naast de inhoud alleen kolom 10 en -11
// (minstens 88px van de rand van de inhoud), of rij 0 (boven de inhoud, in de bovenruimte van het vlak).
const HERO_VAKJES = [[-5, 0, 0], [3, 0, 2.2], [10, 2, 1.5], [-11, 4, 4.5], [10, 6, 3]]
// Telefoon: kolom 4 en 5 in rij 0, rechts van het label "AP Digital · Arnhem" (kolom 3 kwam er op 7px naast, feedback 09-12).
const HERO_KLEIN = [[4, 0, 0], [5, 0, 3]]
// Paginakop: kolom 6 in rij 0 kwam 41px boven de lange kop van /app-laten-maken-arnhem; nu kolom 10 (feedback 09-12).
const KOP_VAKJES = [[10, 0, 0], [8, 3, 3]]
// Grote zwarte vlakken (feedback Alex 07-12, punt 14): 2 vakjes, alleen op de computer, nooit achter tekst. Feedback Alex 09-12
// (punt 2 en 3): kolom 9 en -10 zaten maar 24px van de inhoud en kwamen tegen beelden en kaarten aan. Nu rij 0 (de bovenruimte
// van het vlak, daar staat nooit inhoud) in kolom 10 en -11 (minstens 88px buiten de inhoud, die loopt tot 552px vanaf het midden).
const VAK_RAND = [[10, 0, 0], [-11, 0, 3]]
// Elk zwart vlak krijgt het raster (punt 14). Lichte vlakken (.licht) blijven licht. Werkt op de gebouwde HTML: een <section>
// zonder licht en zonder met-ruit krijgt met-ruit en een kaal raster. Vlakken met vakjes zetten dat zelf (ruit(VAK_RAND)).
function ruitOveral(html) {
  return html.replace(/<section(\s[^>]*)?>/g, (m, attr = '') => {
    const cls = (attr.match(/class="([^"]*)"/) || [, ''])[1]
    if (/\b(licht|met-ruit)\b/.test(cls)) return m
    const nieuw = /class="/.test(attr) ? attr.replace(/class="([^"]*)"/, (x, c) => `class="${(c + ' met-ruit').trim()}"`) : `${attr} class="met-ruit"`
    return `<section${nieuw}>${ruit()}`
  })
}

// Meten: site.js laadt events.js (Google-tag, Consent Mode, cookiebanner, events) en Clarity pas na de pagina
// (eerste interactie of 3,5 s na load), zodat mobiel snel blijft. Vercel Analytics blijft gewoon defer.
const METEN = `<script defer src="/site.js?v=${V}"></script>
<script defer src="/_vercel/insights/script.js"></script>
<script defer src="/_vercel/speed-insights/script.js"></script>`

// soort 'v2' = de vijf nieuwe pagina's (site.css). soort 'inhoud' = stadspagina's, app-laten-maken-arnhem, privacy en
// voorwaarden: zelfde kop, voet en bolletje, hun eigen inhoud in de vorige opmaak (inhoud.css).
function pagina({ pad, titel, beschrijving, actief = '', sub = false, body, jsonld = [], og = {}, kopExtra = '', voetExtra = '', noindex = false, soort = 'v2' }) {
  const url = SITE + (pad === '/' ? '/' : pad)
  const css = soort === 'inhoud' ? 'inhoud.css' : 'site.css'
  return `<!doctype html>
<html lang="nl">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(titel)}</title>
<meta name="description" content="${esc(beschrijving)}" />
${noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${url}" />`}
<meta property="og:title" content="${esc(og.titel || titel)}" />
<meta property="og:description" content="${esc(og.beschrijving || beschrijving)}" />
<meta property="og:url" content="${url}" />
<meta property="og:type" content="${og.type || 'website'}" />
<meta property="og:locale" content="nl_NL" />
<meta property="og:site_name" content="AP Digital" />
<meta property="og:image" content="${SITE}/og-image.png" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="AP Digital, websites, apps en automatisering" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:image" content="${SITE}/og-image.png" />
<meta name="theme-color" content="#0A0A0A" />
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
<link rel="preload" href="/fonts/geist-latin.woff2" as="font" type="font/woff2" crossorigin />
<link rel="preload" href="/fonts/instrument-serif-italic-latin.woff2" as="font" type="font/woff2" crossorigin />
<link rel="stylesheet" href="/${css}?v=${soort === 'inhoud' ? V : V_SITE}" />
${jsonld.join('\n')}
${kopExtra}
<script>if('IntersectionObserver' in window&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))document.documentElement.classList.add('js')</script>
</head>
<body>
${kop(actief, sub)}
<main id="main" tabindex="-1">
${body}
</main>
${voet()}
${METEN}${voetExtra}
</body>
</html>
`
}

// ---------- bouwstenen ----------
function beeld(p, rustig = false) {
  if (p.beeld === 'telefoons') {
    return `<div class="beeld telefoons">${p.telefoons.map((f, i) => `<div class="tel tel-${i + 1}">${img(f, i === 0 ? p.alt : '')}</div>`).join('')}</div>`
  }
  if (p.beeld === 'telefoon') {
    return `<div class="beeld" style="display:grid;place-items:center;background:radial-gradient(closest-side,rgba(255,214,10,.12),#141414)"><div class="telefoon" style="width:44%;margin-top:26px;box-shadow:none">${img(p.img, p.alt, ' style="aspect-ratio:534/520"')}</div></div>`
  }
  const mini = p.mobiel && !rustig ? `<div class="mini">${img(p.mobiel, p.mobielAlt || `${p.alt}, op de telefoon`)}</div>` : ''
  if (p.galerij && !rustig) {
    const beelden = p.galerij.map((g, i) => img(g[0], g[2], ` class="g-beeld${i ? '' : ' aan'}"`)).join('')
    const knoppen = p.galerij.map((g, i) => `<button type="button"${i ? '' : ' class="aan"'} data-i="${i}" aria-label="Toon scherm ${g[1]}">${g[1]}</button>`).join('')
    return `<div class="beeld galerij" data-galerij>${beelden}${mini}<div class="g-knoppen">${knoppen}</div></div>`
  }
  return `<div class="beeld">${img(p.img, p.alt)}${mini}</div>`
}

// Projectkaart: kort en visueel (go Alex 13-11-2026). Echt beeld, naam, één zin, hooguit drie kenmerken en één knop.
// Geen verhaal, geen cijfers, geen status. Is er een site, dan gaat de knop daarheen; anders een stille regel.
function kaart(p, { rustig = false, klasse = '' } = {}) {
  const extern = p.url && /^https?:/.test(p.url)
  const link = p.url ? `<a class="link" href="${p.url}"${extern ? ' target="_blank" rel="noopener"' : ''}>${p.linktekst || 'Bekijk de site'}</a>` : `<span class="link stil">${p.geenlink || 'Demo op aanvraag'}</span>`
  return `<article class="case${klasse ? ' ' + klasse : ''}" data-pijler="${p.pijler}" data-reveal>
  ${beeld(p, rustig)}
  <div class="tekst">
    <div class="meta"><span class="pil">${p.soort}</span></div>
    <h3>${p.titel}</h3>
    <p>${p.kort}</p>
    <div class="gebouwd">${p.gebouwd.slice(0, 3).map(g => `<span>${g}</span>`).join('')}</div>
    <div class="links">${link}</div>
  </div>
</article>`
}
const proj = id => projecten.find(p => p.id === id)
const perPijler = k => projecten.filter(p => p.pijler === k)
const uitgelicht = k => perPijler(k).filter(p => p.top)
const rest = k => perPijler(k).filter(p => !p.top)

const ctaBand = (titel = 'Benieuwd wat er bij jou <span class="serif">te winnen valt?</span>', tekst = 'In een kennismaking kijken we samen naar je site en je werkdag. Je hoort eerlijk wat zin heeft en wat niet.', href = '/contact', licht = false) => `
<section class="sectie smal${licht ? ' licht' : ''}"><div class="wrap"><div class="cta-band">
  <div><h2>${titel}</h2><p>${tekst}</p></div>
  <div class="acties"><a class="knop" href="${href}">Plan een gratis kennismaking</a><a class="tel" href="${TEL_HREF}">of bel ${TEL}</a>${sterRegel}</div>
</div></div></section>`

const stappen = `
<ol class="stappen">
  <li class="stap" data-reveal><div class="nr">01</div><h3>Jij vertelt waar het knelt</h3><p>Aan de telefoon of aan tafel. Wat kost je tijd, wat loopt vast, wat wil je anders.</p></li>
  <li class="stap" data-reveal><div class="nr">02</div><h3>Wij zeggen wat we zouden bouwen</h3><p>En wat we níet zouden doen. Soms is een betere site genoeg, soms is het een app.</p></li>
  <li class="stap" data-reveal><div class="nr">03</div><h3>Je krijgt het op papier</h3><p>Wat we bouwen, wanneer het af is en wat het kost. Pas na jouw ja beginnen we.</p></li>
  <li class="stap" data-reveal><div class="nr">04</div><h3>We bouwen, jij kijkt mee</h3><p>Je ziet tussendoor wat er staat. Daarna live, en we blijven bereikbaar.</p></li>
</ol>`

const faqBlok = (faq, kop = 'Veel gesteld') => `
<section class="sectie smal"><div class="wrap twee">
  <div><div class="label">Vragen</div><h2 style="margin-top:12px">${kop}</h2></div>
  <div class="faq">${faq.map(f => `<details class="faq-item"><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')}</div>
</div></section>`

// Websites = lijn B uit de vault (Areas/AP Digital/aanbod.md), vastgesteld door Alex op 11-11-2026: Startsite €299, Website €595,
// Bedrijfssite €1.250, Maatwerk vanaf €2.500. Na de bouw (twee besluiten Alex 12-11-2026, zie data.mjs):
// 1. over hosting kies je uit twee, een maandbedrag is geen verplichting ("Ja, mag zelf"): Online houden €49 of zelf hosten;
// 2. het maandpakket uit lijn A is geen hosting-keuze maar een ander onderwerp, en Online houden zit erbij in ("doe maar hosting bij in").
// De data staat in data.mjs (maten, startsite, onlineHouden, zelfHosten, naDeBouw). Standaardkeuzes zolang Alex niet
// besliste (elk los te wijzigen): prijzen excl. btw, domein niet in de €49, de januari-actie staat niet op de site, 30 dagen
// fouten oplossen bij alle maten, geen "90+" meer. Titels van rankende pagina's zijn ongewijzigd.
const UUR = '€85 per uur, excl. btw'
// WIJZIGINGEN = de vaste zin over wijzigingen (besluit Alex 13-11-2026, letterlijk "helemaal weg"): niets meer inbegrepen in Online houden,
//   wijzigingen gaan altijd tegen uurtarief. Geen "kleine wijzigingen" of andere vervanger.
const WIJZIGINGEN = `Wijzigingen doen we tegen uurtarief (${UUR}).`
// De vaste zinnen over na de bouw, op elke pagina gelijk. De _EURO-varianten zijn voor de oude pagina's en hun JSON-LD ("49 euro").
// KEUZE = de doorlopende zin: de keuze uit twee over hosting plus kort dat Online houden in een maandpakket zit (uit data.mjs,
//   staat via startsite.meer ook op de stadspagina's; de bouw stopt onderaan als die uit elkaar lopen).
// IN_PAKKET + IN_PAKKET_PRIJS = de belofte voluit. IN_PAKKET_GRENS = de grens erbij (invulling Harvey 12-11-2026, niet door Alex beslist, dus zo
//   zuinig mogelijk): één website die bij ons staat, precies wat Online houden is en niets meer, het domein zit er niet in.
//   Er staat bewust niets over korting voor wie zelf host: dat belooft niemand.
// ZELF_GRENS = de grens bij zelf hosten: alleen wat in de voorwaarden art. 8 staat (helpen bij het koppelen) plus wat je dan
//   niet hebt omdat het in Online houden zit. Geen nieuwe belofte, geen nieuw tarief.
const EURO = s => s.replace(/€(\d+)/g, '$1 euro')
const KEUZE = `${naDeBouw.keuze} ${naDeBouw.inPakket}`
const KEUZE_EURO = EURO(KEUZE)
const IN_PAKKET = `Neem je een maandpakket, dan zit ${onlineHouden.naam} erbij in.`
const IN_PAKKET_PRIJS = `Je betaalt dan geen ${onlineHouden.prijs} per maand erbovenop.`
const IN_PAKKET_GRENS = `Dat geldt voor één website die bij ons staat. Je krijgt precies wat in ${onlineHouden.naam} zit: ${onlineHouden.inhoud}. ${WIJZIGINGEN} Het domein zit er niet in, dat regelen we apart.`
const ZELF_GRENS = `Je neemt hosting en domein dan zelf af, bij een partij naar keuze, en wij helpen met het koppelen van je site. Updates en back-ups regel je dan ook zelf. Wijzigingen doen we tegen uurtarief (${UUR}).`
const ZELF_GRENS_EURO = EURO(ZELF_GRENS)
const OH_LINK = s => s.replace(onlineHouden.naam, `<a href="/onderhoud-en-hosting">${onlineHouden.naam}</a>`)
// Stijl voor de vier maten en de twee keuzekaarten (Online houden, zelf hosten). Staat in de pagina zelf (alleen /pakketten en /websites-laten-maken),
// zodat site.css en dus alle andere pagina's ongemoeid blijven.
const MATEN_STIJL = `<style>
.pkgs.vier { grid-template-columns: repeat(4, 1fr); }
.pkgs.vier .pkg { padding: 26px 22px; }
.pkgs.vier .pkg h3 { font-size: 19px; margin: 10px 0 0; }
.maat { margin: 14px 0 24px; }
.maat > div { padding: 10px 0; border-top: 1px solid var(--lijn); }
.maat dt { font-family: var(--mono); font-size: 11px; letter-spacing: .12em; text-transform: uppercase; color: var(--grijs); }
.maat dd { margin: 3px 0 0; font-size: 15px; color: var(--tekst); }
.maat-onder { margin: 18px 0 0; font-size: 14px; color: var(--grijs); }
.abo-grid.keuze-abo { grid-template-columns: repeat(2, 1fr); }
.abo-grid.keuze-abo .knop-2 { margin-top: auto; justify-content: center; }
.abo-grid.keuze-abo .abo-price.rustig { color: var(--tekst); }
.aanbod.vier { grid-template-columns: repeat(4, 1fr); }
.pkgs.vier > *, .abo-grid.keuze-abo > *, .aanbod.vier > *, .pkgs.app-maten > * { min-width: 0; }
.pkgs.app-maten .pkg h3 { font-size: 19px; margin: 10px 0 0; }
@media (max-width: 1100px) { .pkgs.vier, .aanbod.vier { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 900px) { .abo-grid.keuze-abo { grid-template-columns: 1fr; } }
@media (max-width: 900px) { .pkgs.app-maten { grid-template-columns: 1fr; } }
@media (max-width: 640px) { .pkgs.vier, .aanbod.vier { grid-template-columns: 1fr; } }
</style>`

// ---------- LIJN C (APPS) EN LIJN D (AUTOMATISERING MET AI) ----------
// Bron: vault Areas/AP Digital/aanbod.md, vastgesteld door Alex op 13-11-2026. De drie app-maten staan in data.mjs (appMaten).
// Lijn D heeft geen pakketten, geen maten en geen vanaf-prijs: alleen "prijs op aanvraag". Zet daar nooit een bedrag bij.
// Formulierwaarde: ?pakket=Tool op maat|App op maat|Software op maat (zelfde verborgen veld als de websitematen).
const APP_KORT = `Een tool op maat begint bij ${appMaten[0].prijs}, een app op maat bij ${appMaten[1].prijs} en software op maat bij ${appMaten[2].prijs}, excl. btw.`
const APP_VAST = 'Dat zijn vanaf-prijzen. Het vaste bedrag krijg je na een gratis gesprek op papier, vóór we beginnen.'
const AUTO_UITLEG = 'De prijs is op aanvraag. Een automatisering kan heel klein of heel groot zijn, daarom werken we hier zonder pakketten. Na een gratis gesprek krijg je de prijs op papier, vóór we beginnen.'
const appKaarten = `<div class="pkgs app-maten">${appMaten.map(m => `<div class="pkg" data-reveal><div class="pkg-name">${m.naam}</div><h3>${m.kop}</h3><div class="pkg-prijs"><small>vanaf </small>${m.prijs}</div><dl class="maat">${m.rijen.map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl><a class="knop-2" href="/contact?over=apps&pakket=${encodeURIComponent(m.naam)}">Plan een gratis gesprek</a></div>`).join('')}</div>
  <p class="maat-onder">${appBelofte} Prijzen excl. btw.</p>
  <div class="uitleg-blok"><strong style="color:var(--wit)">De grens.</strong> ${appGrens.join(' ')} Het uurtarief is ${UUR}.</div>`
const appAanbod = m => ({ '@type': 'Offer', name: m.naam, description: `${m.kop} ${m.rijen.map(r => `${r[0]}: ${r[1].charAt(0).toLowerCase()}${r[1].slice(1)}`).join('. ')}.`, priceCurrency: 'EUR', price: m.getal, priceSpecification: { '@type': 'PriceSpecification', minPrice: m.getal, priceCurrency: 'EUR', valueAddedTaxIncluded: false }, seller: { '@id': `${SITE}/#business` } })
// De actie (aanbod.md lijn B): Startsite gratis bij een jaar maandpakket. Op de site is "maandpakket" altijd het maandpakket voor
// vindbaarheid (lijn A). Wat er gebeurt als iemand eerder stopt is niet door Alex beslist: beloof daar niets over.
const ACTIE = 'Leg je een maandpakket voor een jaar vast, dan krijg je de Startsite gratis.'

// Formulier: ids en velden zoals events.js ze verwacht (contactForm, formSuccess, looking_for).
// check: true = formulier van /gratis-check (website + zoekterm, e-mail verplicht, eigen onderwerp en bedankregel).
function formulier({ knop = 'Plan mijn kennismaking', keuzes = true, stad = '', vraag = 'Je vraag in een paar zinnen', standaard = '', check = false } = {}) {
  const extra = check ? ' data-mail="verplicht" data-onderwerp="Aanvraag gratis check via AP Digital"' : ''
  const mailFout = check ? 'Vul je e-mailadres in, daar sturen we de check naartoe' : 'Vul een e-mailadres of telefoonnummer in'
  const bedankt = check
    ? '<h3>Aanvraag binnen. Bedankt!</h3><p>Je gratis check staat binnen 5 werkdagen in je mailbox.</p>'
    : '<h3>Verstuurd. Bedankt!</h3><p>We reageren binnen 1 werkdag, meestal sneller.</p>'
  return `<form class="form" id="contactForm" novalidate${extra}>
  <input type="hidden" id="pakket" name="pakket" value="" />
  <input type="hidden" id="abo" name="abo" value="" />
  ${stad ? `<input type="hidden" id="stad" name="stad" value="${stad}" />` : ''}
  <input type="hidden" id="looking_for" name="looking_for" value="${standaard}" />
  <input type="checkbox" name="botcheck" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true" />
  <div id="formFields" style="display:grid;gap:16px">
    <div class="rij2"><label class="veld">Naam<input id="name" name="name" autocomplete="name" required /><span class="veld-fout">Vul je naam in</span></label><label class="veld">Bedrijf<input id="company" name="company" autocomplete="organization" /></label></div>
    ${check ? '<label class="veld">Je website<input id="website" name="website" type="url" inputmode="url" autocomplete="url" placeholder="jouwbedrijf.nl" /></label>' : ''}
    <div class="rij2"><label class="veld">Telefoon<input id="phone" name="phone" type="tel" autocomplete="tel" /></label><label class="veld">E-mail<input id="email" name="email" type="email" autocomplete="email"${check ? ' required' : ''} /><span class="veld-fout">${mailFout}</span></label></div>
    ${keuzes ? `<div><span style="display:block;font-size:14px;color:var(--tekst);margin-bottom:8px">Waar gaat het over?</span>
      <div class="keuzes"><label><input type="checkbox" name="over" value="websites" />Website</label><label><input type="checkbox" name="over" value="apps" />App</label><label><input type="checkbox" name="over" value="automatisering" />Automatisering</label><label><input type="checkbox" name="over" value="weet-niet" />Weet ik nog niet</label></div></div>` : ''}
    ${check ? '<label class="veld">Waar wil je op gevonden worden?<input id="zoekterm" name="zoekterm" placeholder="bijv. loodgieter Velp" /></label>' : `<label class="veld">${vraag}<textarea id="message" name="message" rows="4"></textarea></label>`}
    <button class="knop" type="submit">${knop}</button>
    <p class="klein-tekst">We gebruiken je gegevens alleen om contact met je op te nemen. Zie ons <a class="tekst-link" href="/privacy">privacybeleid</a>.</p>
  </div>
  <div class="form-success" id="formSuccess" role="status"><div class="vink"></div>${bedankt}</div>
</form>`
}

const contactRegels = (waTekst) => `<div class="contact-regels">
  <a href="${TEL_HREF}"><small>Bellen</small>${TEL}</a>
  <a href="${WA(waTekst)}" target="_blank" rel="noopener"><small>WhatsApp</small>Stuur een bericht</a>
  <a href="mailto:${MAIL}"><small>Mail</small>${MAIL}</a>
</div>`


// Reviews: zoals ze op 05-11-2026 op de live site stonden (5,0, 3 reviews). Vlak voor livegang opnieuw checken.
const REVIEWS = { score: '5,0', aantal: 3, items: [
  ['Topbedrijf! Vanaf de eerste stap tot en met de oplevering ben ik ontzettend goed geholpen. Alles werd duidelijk uitgelegd en er werd echt met mij meegedacht. Een ervaren en professionele man die goed luistert naar de wensen van de klant en deze perfect weet om te zetten in een prachtige website. Ik raad dit bedrijf dan ook aan iedereen aan. Bedankt voor onze topwebsite!', 'RH Scooter Service Arnhem'],
  ['Top ervaring met APDigital. Duidelijke communicatie, snel geschakeld en het resultaat mag er zijn: professioneel, snel en werkt perfect op desktop en mobiel. Er werd ook goed meegedacht, ze doen meer dan alleen uitvoeren. Aanrader voor iedereen die een betrouwbare partij zoekt voor een nieuwe website.', 'Laisser-faire'],
  ['Fantastische service!', 'Gijs R.'],
] }
// Eén regel sterren onder de knop van elk slotblok (feedback Alex 07-12, punt 8), link naar de reviews op Google.
const sterRegel = `<a class="ster-regel" href="${GOOGLE}" target="_blank" rel="noopener"><span aria-hidden="true">★★★★★</span> ${REVIEWS.score} op Google, ${REVIEWS.aantal} reviews</a>`

// Grenzen bij een maandpakket (van de vorige /vindbaar-in-google-en-ai). Staan nu onder Prijzen.
const GRENS = [
  ['Geen garantie op posities', 'Google en de AI\'s bepalen zelf wie ze laten zien. Wat we wel beloven: elke maand meten, verbeteren en laten zien wat het deed.'],
  ['Foto\'s en feiten lever jij', 'Wij schrijven de teksten en bouwen de pagina\'s. Jij levert de foto\'s en checkt of de feiten kloppen.'],
  ['Reviews vragen doe je zelf', 'Je krijgt van ons een reviewlink en een kant-en-klaar berichtje. Vragen en versturen doe je zelf.'],
  ['Niet in het pakket', 'Linkbuilding, socialposts en advertentiebeheer zitten er niet in.'],
  [`${onlineHouden.naam} zit erbij in`, `Je betaalt geen ${onlineHouden.prijs} per maand voor <a class="tekst-link" href="/onderhoud-en-hosting">${onlineHouden.naam}</a> erbovenop. ${IN_PAKKET_GRENS}`],
  ['Nieuwe site of grote verbouwing', 'Valt niet onder het pakket. Daarvoor krijg je een aparte offerte, vóór we beginnen.'],
  ['Per maand opzegbaar', 'Geen minimale looptijd, je zegt op met een maand opzegtermijn. Blijf je minstens 3 maanden, dan is de nulmeting gratis. Stop je eerder, dan rekenen we de €295. Alleen bij de actie met de gratis Startsite leg je het pakket een jaar vast.'],
]

// Blok "daarna vindbaar blijven" op de websitepagina's (stadspagina's en /websites-laten-maken).
const vindbaarBlok = `
<section class="sectie smal"><div class="wrap"><div class="tip">
  <div class="label geel">Daarna</div>
  <h2>Daarna vindbaar blijven?</h2>
  <p>Een nieuwe site is de basis. Met een vast maandpakket meten we elke maand hoe je staat in Google en in AI's als ChatGPT, en maken we je stap voor stap beter vindbaar. Vanaf €299 per maand, excl. btw.</p>
  <div class="knoppen-rij" style="margin-top:18px"><a class="knop-2" href="${T1}">Vindbaar in Google en AI</a><a class="knop-2" href="${CHECK}">Doe de gratis check</a></div>
</div></div></section>`

// ---------- DE VIJF PAGINA'S (ontwerp v2, besluit Alex 07-12-2026) ----------
// Opmaak, teksten en beelden 1-op-1 uit apdigital/website-clean/ontwerp-v2/. Toegevoegd op besluit Alex 07-12: FAQ en grenzen
// onder Prijzen, werkwijze in 4 stappen op Diensten, 3 regels over Alex met foto op Contact, werkend formulier, schema per pagina.
// Kleine keuzes al gemaakt (Alex 07-12): Groei geen "aanrader"-label, geen werk voor Jacobs/Floris, gratis check één zin.
// voorrang = fetchpriority high (het eerste beeld van de banner op home). uitgesteld = het beeld laadt pas na de load van de
// pagina (site.js zet data-src om), zodat dia 2 en 3 van de banner de snelheid van de pagina niet raken.
const LEEG = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='
const w = (f, alt, { lui = true, voorrang = false, uitgesteld = false } = {}) => { const [b, h] = maat(f); const bron = uitgesteld ? `src="${LEEG}" data-src="/img/werk/${f}"` : `src="/img/werk/${f}"`; return `<img ${bron} alt="${esc(alt)}" width="${b}" height="${h}" decoding="async"${lui && !uitgesteld ? ' loading="lazy"' : ''}${voorrang ? ' fetchpriority="high"' : ''}>` }
const laptop = (f, alt, o) => `<div class="laptop"><div class="scherm">${w(f, alt, o)}</div><div class="voet-l"></div></div>`
const duo = (d, m, alt, o = {}) => `<div class="duo">${laptop(d, alt, o)}<div class="telefoon">${w(m, alt + ' op de telefoon', { ...o, voorrang: false })}</div></div>`
// Home-banner (feedback Alex 09-12, punt 1): drie dia's die elke 5 s wisselen (site.js, deel 5), dezelfde beelden als op Diensten.
// Label onder het beeld, drie stipjes als knoppen, vegen op de telefoon, stil bij aanwijzen of toetsenbordfocus, en bij reduced
// motion geen automatische wissel. Alleen dia 1 laadt meteen (fetchpriority high); dia 2 en 3 pas na de load. De dia's liggen
// op elkaar in één rastercel, dus de hoogte staat vast vanaf het begin (geen verspringen).
const DIAS = [['jacobs', 'Website', 'Website Jacobs Heteren'], ['moveflow', 'App', 'MoveFlow met nepdata'], ['dozenrit', 'Automatisering', 'Werkbon van de Dozenrit met nepdata']]
const wissel = `<div class="wissel" data-wissel role="region" aria-roledescription="carrousel" aria-label="Voorbeelden van ons werk">
    <div class="wissel-dias" aria-live="off">${DIAS.map(([id, soort, alt], i) => `<div class="dia${i ? '' : ' aan'}" role="group" aria-roledescription="dia" aria-label="${i + 1} van ${DIAS.length}: ${soort}"${i ? ' aria-hidden="true"' : ''}>${duo(`${id}-d.webp`, `${id}-m.webp`, alt, i ? { uitgesteld: true } : { lui: false, voorrang: true })}<p class="dia-label">${soort}</p></div>`).join('')}</div>
    <div class="wissel-stip">${DIAS.map(([, soort], i) => `<button type="button" aria-label="Toon dia ${i + 1}: ${soort}" aria-current="${i ? 'false' : 'true'}"></button>`).join('')}</div>
  </div>`
const ICO2 = {
  vindbaar: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/><path d="M8 10.5h5M10.5 8v5"/></svg>',
  websites: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 8h18M8 21h8M12 18v3"/></svg>',
  apps: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg>',
  auto: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.7"/><path d="M20 4v4.7h-4.7"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.3"/><path d="M4 20v-4.7h4.7"/></svg>',
}
const slot = (kop, tekst, href, knop, metRuit = true) => `
<section class="slot${metRuit ? ' met-ruit' : ''}">${metRuit ? ruit() : ''}<div class="wrap" data-in>
  <h2>${kop}</h2>
  ${tekst ? `<p>${tekst}</p>` : ''}
  <a class="knop" href="${href}">${knop}</a>
  <p class="ster-onder">${sterRegel}</p>
</div></section>`
// Reviews: ingekort, zoals in het ontwerp. Staan echt op Google (REVIEWS hierboven, 5,0 uit 3).
const reviewsV2 = (label = 'Wat klanten zeggen') => `
<section class="sectie licht"><div class="wrap"><div class="sectie-kop" data-in><div>${label ? `<div class="label">${label}</div>` : ''}<h2>Reviews op <span class="serif">Google.</span></h2></div><div class="reviews-top"><strong>${REVIEWS.score}</strong><span class="klein">${REVIEWS.aantal} reviews, ingekort</span></div></div><div class="reviews"><figure class="review" data-in><div class="ster" aria-label="5 sterren">★★★★★</div><blockquote>“Topbedrijf! Vanaf de eerste stap tot en met de oplevering ben ik ontzettend goed geholpen. Alles werd duidelijk uitgelegd en er werd echt met mij meegedacht.”</blockquote><figcaption>RH Scooter Service Arnhem, Google-review</figcaption></figure><figure class="review" data-in><div class="ster" aria-label="5 sterren">★★★★★</div><blockquote>“Top ervaring met APDigital. Duidelijke communicatie, snel geschakeld en het resultaat mag er zijn: professioneel, snel en werkt perfect op desktop en mobiel.”</blockquote><figcaption>Laisser-faire, Google-review</figcaption></figure></div></div></section>`

// ---------- HOME ----------
// Homepage 29-12-2026, live op go Alex. Keuzes Alex: kop blijft, vier witte kaarten blijven, webshops
// in de kaart Websites, labeltjes weg. Op de telefoon een kaart per scherm: gewone horizontale scroll met scroll-snap (werkt zonder
// script), het script doet alleen de streepjes eronder. De kaart Websites heeft twee links naast elkaar, geen link in een link:
// de titel is over de hele kaart gelegd (::after), de webshoplink ligt daarbovenop. Prijzen: vault aanbod.md.
const HOME_DIENSTEN = [
  ['vindbaar', '/vindbaar-in-google-en-ai', 'Vindbaar in Google en AI', 'Elke maand gemeten en verbeterd, zodat klanten je vinden.', 'vanaf €299 per maand'],
  ['websites', '/websites-laten-maken', 'Websites en webshops', 'Nieuw of vernieuwd, en goed op mobiel.', `website vanaf ${maten[0].prijs}`, ['/webshop-laten-maken', `webshop vanaf ${webshop.prijs}`]],
  ['apps', '/apps-laten-maken', 'Apps', 'Software die past op hoe jouw bedrijf werkt.', `vanaf ${appMaten[0].prijs}`],
  ['auto', '/processen-automatiseren', 'Automatiseringen met AI', 'Werk dat elke week terugkomt, loopt vanzelf.', 'prijs op aanvraag'],
]
const homeTegel = ([ico, href, naam, zin, prijs, extra]) => extra
  ? `<div class="tegel dubbel" data-in><span class="ico">${ICO2[ico]}</span><h3><a href="${href}">${naam}</a></h3><p>${zin}</p><div class="prijzen"><span class="prijs">${prijs}</span><a class="prijs shop" href="${extra[0]}">${extra[1]}</a></div></div>`
  : `<a class="tegel" href="${href}" data-in><span class="ico">${ICO2[ico]}</span><h3>${naam}</h3><p>${zin}</p><span class="prijs">${prijs}</span></a>`
const HOME_JS = `<script>(function(){
var l=document.querySelector('.diensten-veeg'),s=document.querySelector('.diensten-stip');if(!l||!s)return
var k=[].slice.call(l.children),b=[].slice.call(s.children),bezig=0,van=-1,stap=0
s.classList.add('aan')
function maat(){stap=k[1].offsetLeft-k[0].offsetLeft}
function nu(){bezig=0;maat();var i=Math.round(l.scrollLeft/stap);b.forEach(function(e,n){e.setAttribute('aria-current',n===i?'true':'false')})}
// Vangnet bij een heel harde veeg: sommige browsers schieten ondanks scroll-snap-stop een kaart te ver door.
l.addEventListener('touchstart',function(e){if(e.touches.length===1){maat();van=Math.round(l.scrollLeft/stap)}},{passive:true})
l.addEventListener('scroll',function(){
if(van>-1&&stap){var x=l.scrollLeft,m=(van+1)*stap,n=(van-1)*stap,d=x>m+1?m:x<n-1?n:-1
if(d>-1){l.style.overflowX='hidden';l.scrollTo({left:d,behavior:'instant'});requestAnimationFrame(function(){l.style.overflowX=''})}}
if(!bezig){bezig=1;requestAnimationFrame(nu)}},{passive:true})
b.forEach(function(e,n){e.addEventListener('click',function(){van=-1;maat();l.scrollLeft=n*stap})})
;['focusin','wheel','keydown'].forEach(function(t){l.addEventListener(t,function(){van=-1},{passive:true})})
})()</script>`
const home = pagina({
  pad: '/', kopExtra: `<style>\n${readFileSync(join(D, 'css/home.css'), 'utf8').replace(/\r\n/g, '\n').replace(/^\/\*.*\*\/\n/, '')}</style>`, voetExtra: HOME_JS,
  titel: 'AP Digital Arnhem | Vindbaar in Google en AI, sites en apps',
  beschrijving: 'Websites, apps en automatiseringen voor ondernemers, en vindbaar in Google en AI. AP Digital, Arnhem.',
  jsonld: [
    ld({ ...BEDRIJF, description: 'Websites, apps en automatiseringen voor ondernemers, en vindbaar in Google en AI.', image: `${SITE}/og-image.png`, logo: `${SITE}/favicon.svg`, founder: { '@type': 'Person', name: 'Alexander Prijs', jobTitle: 'Oprichter AP Digital' }, areaServed: { '@type': 'Country', name: 'Nederland' } }),
    ld({ '@type': 'WebSite', '@id': `${SITE}/#website`, name: 'AP Digital', url: `${SITE}/`, inLanguage: 'nl-NL', publisher: { '@id': `${SITE}/#business` } }),
  ],
  body: `
<section class="hero met-ruit">${ruit(HERO_VAKJES, HERO_KLEIN)}<div class="wrap">
  <div>
    <h1>Digitaal werk dat <span class="serif">gewoon werkt.</span></h1>
    <p class="intro">Het digitale bureau dat meedenkt: websites, apps, vindbaarheid en slimme automatisering met AI.</p>
    <div class="knoppen"><a class="knop" href="/contact">Neem contact op</a><p class="score"><span>★★★★★</span> ${REVIEWS.score} op Google, ${REVIEWS.aantal} reviews</p></div>
  </div>
  <div data-in>${wissel}</div>
</div></section>

<section class="sectie licht"><div class="wrap">
  <div class="sectie-kop diensten-kop" data-in><div><h2>Waar we je <span class="serif">mee helpen</span></h2></div><a class="tekst-link" href="/diensten">Alle diensten</a></div>
  <div class="tegels diensten-veeg">${HOME_DIENSTEN.map(homeTegel).join('')}</div>
  <div class="diensten-stip" role="group" aria-label="Kies een dienst">${HOME_DIENSTEN.map(([, , naam], i) => `<button type="button" aria-label="Toon ${naam}" aria-current="${i ? 'false' : 'true'}"></button>`).join('')}</div>
  <p class="noot">Prijzen excl. btw.</p>
</div></section>

<section class="sectie met-ruit">${ruit(VAK_RAND)}<div class="wrap">
  <div class="sectie-kop" data-in><div><h2>Ons <span class="serif">werk</span></h2></div><a class="tekst-link" href="/werk">Bekijk al ons werk</a></div>
  <div class="drie"><figure data-in><a href="/werk" class="beeld">${w('jacobs-d.webp', 'Website Jacobs Heteren')}</a><figcaption><h3>Jacobs Heteren</h3><p>Verhuisbedrijf in Gelderland.</p></figcaption></figure><figure data-in><a href="/werk" class="beeld">${w('rhscooter-d.webp', 'Website RH Scooter Service')}</a><figcaption><h3>RH Scooter Service</h3><p>Scooterwerkplaats in Arnhem.</p></figcaption></figure><figure data-in><a href="/werk" class="beeld">${w('casa5-d.webp', 'Website Casa Agosto Azul')}</a><figcaption><h3>Casa Agosto Azul</h3><p>Vakantieappartement in de Algarve.</p></figcaption></figure></div>
</div></section>
${reviewsV2('')}
${slot('Even <span class="serif">kennismaken?</span>', 'Vertel kort waar het over gaat. We reageren binnen 1 werkdag, meestal sneller.', '/contact', 'Neem contact op', true)}`,
})

// ---------- DIENSTEN ----------
// Werkwijze in 4 stappen = de vaste stappen van de vorige site (const stappen), als één rij (besluit Alex 07-12).
const WERKWIJZE = [
  ['Jij vertelt waar het knelt', 'Aan de telefoon of aan tafel. Wat kost je tijd, wat loopt vast, wat wil je anders.'],
  ['Wij zeggen wat we zouden bouwen', 'En wat we níet zouden doen. Soms is een betere site genoeg, soms is het een app.'],
  ['Je krijgt het op papier', 'Wat we bouwen, wanneer het af is en wat het kost. Pas na jouw ja beginnen we.'],
  ['We bouwen, jij kijkt mee', 'Je ziet tussendoor wat er staat. Daarna live, en we blijven bereikbaar.'],
]
// Titel, beeld en "Lees meer" gaan naar de eigen dienstpagina (24-12-2026). Het beeld is een dubbele link: niet in de tabvolgorde.
const DIENST_PAD = { vindbaar: ['/vindbaar-in-google-en-ai', 'vindbaar in Google en AI'], websites: ['/websites-laten-maken', 'websites'], apps: ['/apps-laten-maken', 'apps'], auto: ['/processen-automatiseren', 'automatiseringen met AI'] }
const DIENST_CONTACT = { vindbaar: ['vindbaar', 'Bespreek je vindbaarheid'], websites: ['websites', 'Bespreek je website'], apps: ['apps', 'Bespreek je app'], auto: ['automatisering', 'Bespreek je automatisering'] }
const dienst = (id, licht, om, ico, kop, intro, punten, prijs, beeld, onder) => `
<section class="${licht ? 'licht' : 'met-ruit'}">${licht ? '' : ruit(VAK_RAND)}<div class="wrap"><div class="dienst${om ? ' om' : ''}" id="${id}">
    <div class="tekst" data-in><span class="ico">${ico}</span><h2><a href="${DIENST_PAD[id][0]}">${kop}</a></h2><p class="intro">${intro}</p><ul>${punten.map(p => `<li>${p}</li>`).join('')}</ul><p class="prijs">${prijs}</p><div class="dienst-knoppen"><a class="knop-rand" href="/contact?over=${DIENST_CONTACT[id][0]}#contactForm">${DIENST_CONTACT[id][1]}</a><p class="lees"><a class="tekst-link" href="${DIENST_PAD[id][0]}">Lees meer<span class="vo"> over ${DIENST_PAD[id][1]}</span></a></p></div></div>
    <figure class="voorbeeld" data-in><a class="beeld-link" href="${DIENST_PAD[id][0]}" tabindex="-1" aria-hidden="true">${beeld}</a><figcaption>${onder}</figcaption></figure>
  </div></div></section>`
const diensten = pagina({
  pad: '/diensten', actief: 'diensten',
  titel: 'Diensten: vindbaar in Google en AI, websites en apps | AP Digital',
  beschrijving: 'Vindbaar in Google en AI, websites, apps en automatiseringen met AI. Eén vaste contactpersoon voor alles. AP Digital, Arnhem.',
  jsonld: [kruimelLd([['Diensten', '/diensten']]), ld({ '@type': 'ItemList', name: 'Diensten van AP Digital', itemListElement: [['Vindbaar in Google en AI', 'vindbaar'], ['Websites', 'websites'], ['Apps', 'apps'], ['Automatiseringen met AI', 'auto']].map(([n, a], i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Service', name: n, url: `${SITE}/diensten#${a}`, provider: { '@id': `${SITE}/#business` } } })) })],
  body: `
<section class="paginakop met-ruit">${ruit(KOP_VAKJES)}<div class="wrap">
  <h1>Onze <span class="serif">diensten</span></h1>
  <p class="intro">Je hebt één vaste contactpersoon voor alles.</p>
</div></section>
${dienst('vindbaar', true, false, ICO2.vindbaar, 'Vindbaar in <span class="heel">Google en AI</span>', 'Elke maand meten we waar je staat in Google en in de AI\'s, en verbeteren we wat het meeste oplevert.', ['Elke maand gemeten in Google en AI', 'Nieuwe en betere pagina\'s, elke maand', 'Je Google-bedrijfsprofiel en reviews bijgehouden'], 'vanaf €299 per maand', duo('rhscooter-d.webp', 'rhscooter-m.webp', 'Website RH Scooter Service'), 'Voorbeeld uit ons werk: <b>RH Scooter Service</b>, pagina\'s per merk en per plaats, zodat mensen hem vinden op wat ze zoeken.')}
${dienst('websites', false, true, ICO2.websites, 'Websites', 'Nieuw of vernieuwd. Een herdesign kost hetzelfde als een nieuwe site. Online verkopen? Bekijk <a class="tekst-link" href="/webshop-laten-maken">webshop laten maken</a>.', ['Goed op mobiel, snel en beveiligd', 'Formulier, bel- en WhatsApp-knop', 'Je eigen huisstijl en echte foto\'s'], 'vanaf €299', duo('jacobs-d.webp', 'jacobs-m.webp', 'Website Jacobs Heteren'), 'Voorbeeld uit ons werk: <b>Jacobs Heteren</b>, verhuisbedrijf in Gelderland. De offerte-aanvraag staat direct op de voorpagina. Meer werk uit de regio staat bij <a class="tekst-link" href="/websites-laten-maken-arnhem">website laten maken in Arnhem</a>.')}
${dienst('apps', true, false, ICO2.apps, 'Apps', 'Software die past op hoe jouw bedrijf werkt, in plaats van andersom.', ['Binnen een week een werkende eerste versie om op te klikken', 'Werkt op telefoon en computer', 'Beheer per maand hoort erbij'], 'vanaf €1.500', duo('moveflow-d.webp', 'moveflow-m.webp', 'MoveFlow met nepdata'), 'Voorbeeld uit ons werk: <b>MoveFlow</b>, planningssysteem voor een verhuisbedrijf. Aanvraag, offerte, planning en werkbon in één dossier per verhuizing. Getoond met nepdata.')}
${dienst('auto', false, true, ICO2.auto, 'Automatiseringen met AI', 'Werk dat elke week terugkomt, laten we automatisch lopen. Jij houdt de controle.', ['Gegevens ophalen en koppelen', 'Mails en rapporten op vaste momenten', 'Een moment waarop jij kijkt of goedkeurt'], 'prijs op aanvraag', duo('dozenrit-d.webp', 'dozenrit-m.webp', 'Werkbon van de Dozenrit met nepdata'), 'Voorbeeld uit ons werk: <b>Dozenrit</b> voor Jacobs Heteren. Haalt de klanten voor de dozenrit uit de planning, zet ze in de snelste route en geeft de chauffeur een werkbon op zijn telefoon. De mail met de tijd per klant staat klaar om te versturen. Getoond met nepdata.')}
<section class="sectie licht" id="werkwijze"><div class="wrap">
  <div class="sectie-kop" data-in><div><h2>Zo <span class="serif">werken we</span></h2></div></div>
  <ol class="werkwijze">${WERKWIJZE.map(([k, t], i) => `<li data-in><span class="nr">${i + 1}</span><h3>${k}</h3><p>${t}</p></li>`).join('')}</ol>
</div></section>
${slot('Wil je weten <span class="serif">wat het kost?</span>', 'Alle prijzen staan gewoon op de site, excl. btw.', '/prijzen', 'Bekijk de prijzen')}`,
})

// ---------- VIER DIENSTPAGINA'S (ontwerp 24-12-2026, vraag Alex: op een dienst kunnen klikken en er meer over lezen) ----------
// Op de oude adressen. Niet in het hoofdmenu; ingang is /diensten (kop, beeld en "Lees meer"). Per pagina twee volle gele knoppen met dezelfde tekst: in de kop en in het slotblok (go Alex 30-12-2026).
// Bedragen komen uit data.mjs of staan gelijk op /prijzen. Bron van de feiten: vault Areas/AP Digital/aanbod.md en voorwaarden 1.4.
// Hoofdzoekwoord per pagina (KWFinder NL, 24-12-2026): vindbaar in google 150, website laten maken 4.400, app laten maken 260,
// processen automatiseren 90. /websites-laten-maken noemt Arnhem bewust niet in titel of h1: die term is van ARNHEM.
const terug = a => `<p class="terug"><a href="/diensten#${a}">Alle diensten</a></p>`
const vragenOpen = (faq, a, verder, licht = true) => `
<section class="sectie${licht ? ' licht' : ''}" id="vragen"><div class="wrap">
  <h2 data-in>Veelgestelde <span class="serif">vragen</span></h2>
  <div class="vragen-open">${faq.map(([v, x]) => `<div data-in><h3>${v}</h3><p>${x}</p></div>`).join('')}</div>
  <p class="verder">${verder} <a class="tekst-link" href="/diensten#${a}">Terug naar alle diensten</a></p>
</div></section>`
const aanbodLd = (naam, prijs, { vanaf = false, maand = false, tekst = '' } = {}) => ({ '@type': 'Offer', name: naam, ...(tekst ? { description: tekst } : {}), priceCurrency: 'EUR', price: prijs, priceSpecification: { '@type': maand ? 'UnitPriceSpecification' : 'PriceSpecification', ...(vanaf ? { minPrice: prijs } : { price: prijs }), priceCurrency: 'EUR', ...(maand ? { unitCode: 'MON' } : {}), valueAddedTaxIncluded: false }, seller: { '@id': `${SITE}/#business` } })

// 1. Vindbaar in Google en AI: de meting als kern, daarna het maandritme.
const VINDBAAR_FAQ = [
  ['Garanderen jullie een plek in Google of ChatGPT?', 'Nee. Google en de AI\'s bepalen zelf wie ze laten zien. Wat we wel beloven: elke maand meten, verbeteren en laten zien wat het deed.'],
  ['Wanneer zie ik verschil?', 'Dat hangt af van Google en de AI\'s, dus daar noemen we geen datum voor. In je dashboard zie je elke maand wat er veranderd is.'],
  ['Heb ik een nieuwe website nodig?', 'Niet altijd. Is je site goed genoeg om op te bouwen, dan werken we daarop verder. Een nieuwe site valt buiten het maandpakket. Wat die kost staat bij <a href="/websites-laten-maken">website laten maken</a>.'],
  ['Zit ik ergens aan vast?', 'Nee, je kunt elke maand opzeggen, met een maand opzegtermijn. Stop je binnen 3 maanden, dan rekenen we de nulmeting van €295.'],
]
const vindbaar = pagina({
  pad: '/vindbaar-in-google-en-ai', actief: 'diensten', sub: true,
  titel: 'Vindbaar in Google en AI, vanaf €299 per maand | AP Digital',
  beschrijving: 'Beter vindbaar in Google en in AI\'s als ChatGPT. We meten elke maand waar je staat en verbeteren je site. Vanaf €299 per maand, elke maand opzegbaar.',
  jsonld: [kruimelLd([['Diensten', '/diensten'], ['Vindbaar in Google en AI', '/vindbaar-in-google-en-ai']]), dienstLd('Vindbaar in Google en AI', 'Maandpakket: elke maand meten waar je staat in Google en AI, pagina\'s maken en verbeteren, en laten zien wat het deed.', '/vindbaar-in-google-en-ai', { offers: [['Basis', '299'], ['Groei', '499'], ['Compleet', '799']].map(([n, p]) => aanbodLd(n, p, { maand: true })) }), faqLd(VINDBAAR_FAQ)],
  body: `
<section class="paginakop met-ruit">${ruit()}<div class="wrap kop-twee">
  <div>${terug('vindbaar')}
    <h1>Vindbaar in <span class="serif heel">Google en AI</span></h1>
    <p class="intro">Vindbaar in Google en AI worden is elke maand werk. Wij meten waar je staat, verbeteren je site en laten zien wat het deed. Vanaf €299 per maand excl. btw, elke maand opzegbaar.</p>
    <div class="knoppen"><a class="knop" href="/contact?over=vindbaar#contactForm">Vraag de gratis check aan</a></div>
  </div>
  <div class="meting" data-in>
    <p class="meting-kop">Zo volgen we een klantvraag</p>
    <p class="meting-vraag">“Welke loodgieter in Velp kan ik bellen?”</p>
    <dl><div><dt>Google</dt><dd>Op welke plek sta je?</dd></div><div><dt>AI-antwoord van Google</dt><dd>Word je genoemd?</dd></div><div><dt>ChatGPT</dt><dd>Word je genoemd?</dd></div><div><dt>Gemini</dt><dd>Word je genoemd?</dd></div></dl>
    <p class="meting-noot">Een verzonnen voorbeeldvraag. Bij jou zijn het de vragen van jouw klanten.</p>
  </div>
</div></section>
<section class="sectie licht"><div class="wrap ritme">
  <div class="ritme-start" data-in><h2>Eerst zetten we <span class="serif">de basis goed</span></h2>
    <ul><li><b>Nulmeting.</b> We leggen vast waar je nu staat. Kost €295, gratis als je minstens 3 maanden blijft.</li><li><b>Je gegevens.</b> We zetten je bedrijf goed in Google, Bing, Apple Kaarten en enkele Nederlandse gidsen.</li></ul></div>
  <div class="ritme-maand" data-in><h2>Daarna <span class="serif">elke maand</span></h2>
    <ol><li><h3>Meten</h3><p>Je klantvragen in Google en AI, en een technische controle van je site.</p></li><li><h3>Verbeteren</h3><p>Nieuwe pagina's of betere versies van wat er al staat. Er gaat niets online zonder jouw akkoord.</p></li><li><h3>Laten zien</h3><p>In je eigen dashboard zie je hoe je ervoor staat en wat we deden.</p></li></ol></div>
</div></section>
<section class="met-ruit">${ruit(VAK_RAND)}<div class="wrap"><div class="dienst">
  <div class="tekst" data-in><h2>Gevonden op wat <span class="serif">mensen zoeken</span></h2><p class="intro">RH Scooter Service is een scooterwerkplaats in Arnhem. We bouwden een site met een eigen pagina per merk en per plaats, zodat mensen hem vinden op wat ze zoeken.</p><p class="los"><a class="tekst-link" href="https://rhscooterservicearnhem.nl/" target="_blank" rel="noopener">Bekijk de site van RH Scooter Service</a></p></div>
  <figure class="voorbeeld" data-in>${duo('rhscooter-d.webp', 'rhscooter-m.webp', 'Website RH Scooter Service')}</figure>
</div></div></section>
<section class="sectie licht"><div class="wrap">
  <h2 data-in>Wie doet <span class="serif">wat?</span></h2>
  <div class="wie"><div data-in><h3>Dit doen wij</h3><ul><li>Uitzoeken wat jouw klanten vragen</li><li>Teksten schrijven en pagina's bouwen</li><li>Je Google-bedrijfsprofiel bijhouden</li><li>Antwoorden op je reviews schrijven</li></ul></div><div data-in><h3>Dit doe jij</h3><ul><li>Foto's en feiten aanleveren</li><li>Akkoord geven op wat online gaat</li><li>Klanten om een review vragen, met een link en berichtje van ons</li></ul></div></div>
  <p class="noot">Linkbuilding, socialposts en advertenties zitten niet in het pakket.</p>
</div></section>
<section class="sectie" id="prijs"><div class="wrap">
  <h2 data-in>Wat het kost <span class="serif">per maand</span></h2>
  <div class="drie-prijzen" data-in>${[['Basis', '€299', 'Tot 8 pagina\'s, 15 klantvragen gevolgd'], ['Groei', '€499', 'Tot 15 pagina\'s, 30 klantvragen, en we volgen je concurrenten'], ['Compleet', '€799', 'Tot 30 pagina\'s, 60 klantvragen, en we volgen je concurrenten']].map(([n, p, t]) => `<div><h3>${n}</h3><p class="bedrag">${p}</p><p>${t}</p>${kies(sleutelVan(n))}</div>`).join('')}</div>
  <p class="noot">Per maand, excl. btw. Pagina's zijn nieuw of verbeterd. <a class="tekst-link" href="/prijzen#vindbaar">Bekijk precies wat erin zit</a></p>
</div></section>
${vragenOpen(VINDBAAR_FAQ, 'vindbaar', '')}
${slot('Hoe sta jij er <span class="serif">nu voor?</span>', 'Vraag in je bericht om de gratis check. Je krijgt één pagina met waar je staat in Google en AI, en de 3 grootste gaten.', '/contact?over=vindbaar', 'Vraag de gratis check aan')}`,
})

// 2. Website laten maken: beeld eerst, dan de vier maten als kern.
const WEBSITE_FAQ = [
  ['Wat kost een website laten maken?', 'Bij ons €299, €595 of €1.250, excl. btw. Moet je site meer doen, zoals boekingen of koppelingen, dan begint het bij €2.500. Een webshop begint bij €1.500.'],
  ['Kost een herdesign meer dan een nieuwe site?', 'Nee, het kost hetzelfde.'],
  ['Houd ik mijn plek in Google?', 'Pagina\'s die nu al gevonden worden houden we, of we sturen ze netjes door naar de nieuwe pagina. Een vaste plek kan niemand beloven.'],
  ['Kan ik daarna zelf teksten aanpassen?', 'Dat hangt af van hoe we de site bouwen. We bespreken vooraf wat je zelf wilt kunnen en kiezen de bouw daarop.'],
  ['Is de website van mij?', 'Ja, na volledige betaling. Stop je met ons, dan leveren we op verzoek binnen 14 dagen de bestanden aan.'],
]
const MAAT_ZIN = { Startsite: 'Tot 3 pagina\'s. Teksten, foto\'s en logo lever je zelf aan.', Website: 'Tot 5 pagina\'s. Wij schrijven de teksten en stellen elke pagina in op een zoekterm.', Bedrijfssite: 'Tot 10 pagina\'s. Eigen ontwerp, met je reviews en projecten in beeld.', Maatwerk: 'Voor boekingen, betalen of koppelingen.' }
const websitesPagina = pagina({
  pad: '/websites-laten-maken', actief: 'diensten', sub: true,
  titel: 'Website laten maken, vaste prijs vanaf €299 | AP Digital',
  beschrijving: 'Website laten maken voor je bedrijf? Nieuw of vernieuwd, vanaf €299 excl. btw en online vanaf 2 dagen. Bekijk de vier maten en wat erin zit.',
  jsonld: [kruimelLd([['Diensten', '/diensten'], ['Website laten maken', '/websites-laten-maken']]), dienstLd('Website laten maken', 'Een nieuwe website of een herdesign, in vier maten met een prijs vooraf.', '/websites-laten-maken', { offers: maten.map(m => aanbodLd(m.naam, m.getal, { vanaf: !!m.vanaf, tekst: MAAT_ZIN[m.naam] })) }), faqLd(WEBSITE_FAQ)],
  body: `
<section class="paginakop kop-beeld met-ruit">${ruit(KOP_VAKJES)}<div class="wrap">
  ${terug('websites')}
  <h1>Website laten <span class="serif">maken</span></h1>
  <p class="intro">Een website laten maken kan bij ons vanaf €299 excl. btw, online vanaf 2 dagen. Een herdesign kost hetzelfde als een nieuwe site.</p>
  <div class="knoppen"><a class="knop" href="/contact?over=websites#contactForm">Bespreek je website</a></div>
  <figure class="groot-beeld">${duo('casa5-d.webp', 'casa5-m.webp', 'Website Casa Agosto Azul', { lui: false, voorrang: true })}<figcaption><b>Casa Agosto Azul</b>, vakantieappartement in de Algarve. In vier talen, met prijzen en beschikbaarheid, zodat gasten direct kunnen boeken. <a class="tekst-link" href="https://casa5.nl/" target="_blank" rel="noopener">Bekijk de site</a></figcaption></figure>
</div></section>
<section class="sectie licht" id="maten"><div class="wrap">
  <h2 data-in>Kies de maat <span class="serif">die past</span></h2>
  <ul class="maat-rijen">${maten.map(m => `<li data-in><div><h3>${m.naam}</h3><p>${MAAT_ZIN[m.naam]}</p></div><p class="tijd">${m.vanaf ? 'Planning in overleg' : `Online in ${m.rijen[1][1]}`}</p><p class="bedrag">${m.vanaf ? '<small>vanaf</small> ' : ''}${m.prijs}</p>${kies(sleutelVan(m.naam))}</li>`).join('')}</ul>
  <p class="noot">Prijzen excl. btw. Elke site is goed op mobiel, snel en beveiligd, met een formulier, bel- en WhatsApp-knop. <a class="tekst-link" href="/prijzen#websites">Bekijk alles per maat</a> of lees meer over een <a class="tekst-link" href="/webshop-laten-maken">webshop laten maken</a>, vanaf €1.500.</p>
</div></section>
<section class="sectie"><div class="wrap spoor-blok">
  <h2 data-in>Van gesprek <span class="serif">naar online</span></h2>
  <ol class="spoor"><li data-in><h3>Je vertelt wat je zoekt</h3><p>Dan zeggen we eerlijk welke maat past.</p></li><li data-in><h3>Je krijgt de prijs op papier</h3><p>Pas na jouw akkoord beginnen we.</p></li><li data-in><h3>Je levert alles in één keer aan</h3><p>Foto's, logo en antwoorden op een vragenlijst. Bij de Startsite ook de teksten.</p></li><li data-in><h3>Jij kijkt, wij passen aan</h3><p>1 aanpasronde bij de Startsite, 2 bij de Website, 3 bij de Bedrijfssite.</p></li><li data-in><h3>Je site gaat online</h3><p>Fouten in ons werk lossen we de eerste 30 dagen gratis op.</p></li></ol>
</div></section>
<section class="sectie licht"><div class="wrap">
  <h2 data-in>En als hij <span class="serif">online staat?</span></h2>
  <div class="wie met-kies"><div data-in><h3>Online houden</h3><p>Voor €49 per maand excl. btw regelen we hosting, updates en back-ups.</p>${kies('online-houden')}</div><div data-in><h3>Zelf hosten</h3><p>Je kiest zelf een hostingpartij en wij helpen met het koppelen. Dan betaal je ons geen maandbedrag.</p>${kies('zelf-hosten')}</div></div>
  <p class="noot">Het domein regelen we apart. Wijzigingen na de oplevering kosten ${UUR}. Wil je ook elke maand beter gevonden worden, kijk dan bij <a class="tekst-link" href="/vindbaar-in-google-en-ai">vindbaar in Google en AI</a>. Staat je site bij ons, dan zit Online houden daar bij in.</p>
</div></section>
${vragenOpen(WEBSITE_FAQ, 'websites', 'Zit je in de buurt? Bekijk wat we bouwden bij <a class="tekst-link" href="/websites-laten-maken-arnhem">website laten maken in Arnhem</a>.', false)}
${slot('Welke maat past <span class="serif">bij jou?</span>', 'Vertel kort wat je zoekt. We reageren binnen 1 werkdag, meestal sneller.', '/contact?over=websites', 'Bespreek je website')}`,
})

// 3. App laten maken: de drie maten als trap, daarna één groot voorbeeld.
const APP_FAQ = [
  ['Werkt de app op telefoon en computer?', 'Ja. We bouwen apps die in de browser werken, op allebei. Je hebt er geen app store voor nodig.'],
  ['Kan de app koppelen met wat ik al gebruik?', 'Vaak wel, bijvoorbeeld met je boekhouding, agenda of e-mail. In het gratis gesprek kijken we wat er kan.'],
  ['Wat zit er in het beheer per maand?', `Hosting, updates en back-ups. Beheer hoort bij elke app en je kunt het elke maand opzeggen. Wijzigingen kosten ${UUR}. Diensten van anderen, zoals een betaalprovider of sms, betaal je zelf.`],
  ['Is de app van mij?', 'Na volledige betaling krijg je de broncode van je eigen app.'],
]
const APP_MAAT = { 'Tool op maat': 'Een hulpmiddel voor één taak, zoals een offerte-rekenhulp of een boekingsformulier.', 'App op maat': 'Een eigen app waar je team elke dag mee werkt, zoals uren of voorraad.', 'Software op maat': 'Je hele bedrijf in één systeem, zoals een klantportaal met planning.' }
const appsPagina = pagina({
  pad: '/apps-laten-maken', actief: 'diensten', sub: true,
  titel: 'App laten maken op maat, vanaf €1.500 | AP Digital',
  beschrijving: 'App laten maken voor je bedrijf? Van een kleine tool tot software voor je hele bedrijf, vanaf €1.500 excl. btw. Vaste prijs op papier vóór we beginnen.',
  jsonld: [kruimelLd([['Diensten', '/diensten'], ['App laten maken', '/apps-laten-maken']]), dienstLd('App laten maken', 'Apps en software op maat voor bedrijven, van een tool voor één taak tot één systeem voor het hele bedrijf.', '/apps-laten-maken', { offers: appMaten.map(m => aanbodLd(m.naam, m.getal, { vanaf: true, tekst: APP_MAAT[m.naam] })) }), faqLd(APP_FAQ)],
  body: `
<section class="paginakop met-ruit">${ruit(KOP_VAKJES)}<div class="wrap">
  ${terug('apps')}
  <h1>App laten maken <span class="serif">op maat</span></h1>
  <p class="intro">Een app laten maken kan bij ons vanaf €1.500 excl. btw. Je krijgt software die past op hoe jouw bedrijf werkt, met een vaste prijs op papier vóór we beginnen.</p>
  <div class="knoppen"><a class="knop" href="/contact?over=apps#contactForm">Plan een gratis gesprek</a></div>
</div></section>
<section class="sectie licht" id="maten"><div class="wrap">
  <h2 data-in>Hoe groot <span class="serif">is je klus?</span></h2>
  <div class="trap">${appMaten.map((m, i) => `<div class="trede trede-${i + 1}" data-in><h3>${m.naam}</h3><p>${APP_MAAT[m.naam]}</p><p class="bedrag"><small>vanaf</small> ${m.prijs}</p><p class="klein">${i < 2 ? `Klaar in ${m.rijen[2][1]}, daarna beheer voor ${m.rijen[3][1]} per maand` : 'Planning en beheer in overleg'}</p>${kies(sleutelVan(m.naam))}</div>`).join('')}</div>
  <p class="noot">Prijzen excl. btw. Wat buiten de afgesproken opdracht valt kost extra, en dat melden we vooraf.</p>
</div></section>
<section class="sectie"><div class="wrap">
  <div class="app-voorbeeld-kop" data-in><h2>Een kassa die ook <span class="serif">de voorraad kent</span></h2><p>Gebouwd voor een winkel die ook online verkoopt.</p></div>
  <figure class="groot-beeld" data-in>${duo('kassa-d.webp', 'kassa-m.webp', 'Kassa-app met nepdata')}</figure>
  <dl class="drie-feiten" data-in><div><dt>Afrekenen</dt><dd>Op de telefoon en op de computer.</dd></div><div><dt>Voorraad tellen</dt><dd>In dezelfde app als de kassa.</dd></div><div><dt>Besteladvies</dt><dd>De app zegt wat er bij moet.</dd></div></dl>
  <p class="noot">Getoond met nepdata. <a class="tekst-link" href="/werk#software">Bekijk meer software die we bouwden</a></p>
</div></section>
<section class="sectie licht"><div class="wrap">
  <h2 data-in>Je klikt er <span class="serif">snel doorheen</span></h2>
  <ol class="tijdlijn"><li data-in><span>Eerst</span><h3>Gratis gesprek</h3><p>Jij vertelt waar het knelt. Is een app niet nodig, dan zeggen we dat.</p></li><li data-in><span>Daarna</span><h3>Prijs op papier</h3><p>Wat we bouwen, wat het kost en wanneer het af is.</p></li><li class="nadruk" data-in><span>Binnen een week</span><h3>Eerste werkende versie</h3><p>Je klikt er zelf doorheen. De week telt vanaf je akkoord en eerste betaling. Bij Software op maat is het een eerste onderdeel.</p></li><li data-in><span>Tot het af is</span><h3>Verder bouwen</h3><p>Jij kijkt mee, wij bouwen verder tot de app klaar is voor gebruik.</p></li></ol>
</div></section>
${vragenOpen(APP_FAQ, 'apps', 'Gaat het om één klus die vanzelf moet lopen? Kijk bij <a class="tekst-link" href="/processen-automatiseren">processen automatiseren</a>. In de regio? Zie <a class="tekst-link" href="/app-laten-maken-arnhem">app laten maken in Arnhem</a>.', false)}
${slot('Waar loopt je bedrijf <span class="serif">op vast?</span>', 'Vertel het in een gratis gesprek. Je hoort eerlijk of een app zin heeft.', '/contact?over=apps', 'Plan een gratis gesprek')}`,
})

// 4. Processen automatiseren: één echt voorbeeld als stroom. Dozenrit in de verleden tijd, zoals op /werk (zit nu in het planningssysteem).
// Bewust geen bedrag, geen maat en niets over beheer of AI-kosten: dat heeft Alex voor lijn D nog niet beslist.
const AUTO_FAQ = [
  ['Moet ik alles uit handen geven?', 'Nee. We bouwen een moment in waarop jij kijkt of goedkeurt.'],
  ['Werkt het met mijn huidige systemen?', 'Vaak wel. In het gratis gesprek kijken we welke systemen je gebruikt en wat daarmee te koppelen is. Kan het niet netjes, dan zeggen we dat ook.'],
  ['Waarom staat er geen prijs?', 'Een automatisering kan heel klein of heel groot zijn. Daarom krijg je de prijs na een gratis gesprek, op papier, vóór we beginnen.'],
]
const autoPagina = pagina({
  pad: '/processen-automatiseren', actief: 'diensten', sub: true,
  titel: 'Processen automatiseren met AI voor je bedrijf | AP Digital',
  beschrijving: 'Processen automatiseren: werk dat elke week terugkomt loopt vanzelf, en jij houdt de controle. Prijs op papier na een gratis gesprek.',
  jsonld: [kruimelLd([['Diensten', '/diensten'], ['Processen automatiseren', '/processen-automatiseren']]), dienstLd('Processen automatiseren', 'Automatiseringen met AI voor werk dat elke week terugkomt, met een moment waarop een mens kijkt of goedkeurt. Prijs op aanvraag.', '/processen-automatiseren'), faqLd(AUTO_FAQ)],
  body: `
<section class="paginakop met-ruit">${ruit(KOP_VAKJES)}<div class="wrap">
  ${terug('auto')}
  <h1>Processen automatiseren <span class="serif heel">met AI</span></h1>
  <p class="intro">Processen automatiseren betekent dat werk dat elke week terugkomt vanzelf loopt. Jij houdt de controle. De prijs krijg je op papier na een gratis gesprek.</p>
  <div class="knoppen"><a class="knop" href="/contact?over=automatisering#contactForm">Plan een gratis gesprek</a></div>
</div></section>
<section class="sectie licht"><div class="wrap stroom-blok">
  <div><h2 data-in>Zo liep een rit <span class="serif">vanzelf</span></h2><p class="onder-kop" data-in>Voor verhuisbedrijf Jacobs Heteren bouwden we de Dozenrit, voor het brengen en ophalen van verhuisdozen.</p>
    <ol class="stroom"><li data-in><h3>Klanten uit de planning</h3><p>De klanten voor de rit kwamen er vanzelf uit.</p></li><li data-in><h3>In de snelste route</h3><p>De adressen kwamen in de goede volgorde.</p></li><li data-in><h3>Werkbon op de telefoon</h3><p>De chauffeur zag per stop wat hij moest doen.</p></li><li data-in><h3>Een mail per klant</h3><p>Met de tijd erin, klaar om te versturen.</p></li></ol>
    <p class="noot">De Dozenrit zit nu in het planningssysteem dat we voor hetzelfde bedrijf bouwden.</p></div>
  <figure data-in>${`<div class="telefoon">${w('dozenrit-m.webp', 'Werkbon van de Dozenrit met nepdata, op de telefoon')}</div>`}<figcaption>De werkbon van de chauffeur, getoond met nepdata.</figcaption></figure>
</div></section>
<section class="sectie"><div class="wrap">
  <h2 data-in>Welk werk kan <span class="serif">vanzelf?</span></h2>
  <ul class="werk-soorten"><li data-in><h3>Overtypen</h3><p>Gegevens ophalen en koppelen tussen systemen die nu los staan.</p></li><li data-in><h3>Steeds dezelfde mail</h3><p>Mails en rapporten staan op vaste momenten klaar.</p></li><li data-in><h3>Puzzelen met de planning</h3><p>Klanten in de snelste route, met een werkbon voor onderweg.</p></li></ul>
  <div class="knoppen"><a class="knop-rand" href="/contact?over=automatisering#contactForm">Plan een gratis gesprek</a></div>
</div></section>
<section class="sectie licht"><div class="wrap spoor-blok">
  <h2 data-in>Zo pakken <span class="serif">we het aan</span></h2>
  <ol class="spoor"><li data-in><h3>Jij vertelt wat je tijd kost</h3><p>In een gratis gesprek, aan de telefoon of aan tafel.</p></li><li data-in><h3>Je krijgt een voorstel op papier</h3><p>Wat we bouwen, wanneer het af is en wat het kost.</p></li><li data-in><h3>We bouwen, jij kijkt mee</h3><p>Je ziet tussendoor wat er staat, en waar jij blijft goedkeuren.</p></li></ol>
</div></section>
${vragenOpen(AUTO_FAQ, 'auto', 'Wil je dat je team erin werkt? Kijk dan bij <a class="tekst-link" href="/apps-laten-maken">app laten maken</a>.', false)}
${slot('Welk werk wil jij <span class="serif">nooit meer zelf doen?</span>', 'Noem één klus die elke week terugkomt. We reageren binnen 1 werkdag, meestal sneller.', '/contact?over=automatisering', 'Plan een gratis gesprek')}`,
})

// 5. Webshop laten maken (punt 5 van het verbeterplan, live sinds 29-12-2026, go Alex).
// Hoofdzoekwoord (KWFinder NL, 29-12-2026): webshop laten maken 430, KD 15. Plaatsnamen bewust niet: die termen zijn van de stadspagina's.
// Bewust geen eigen webshop als voorbeeld: Radiant is niet openbaar (keuze Alex 07-12) en de kassa is geen webshop. De bestelpagina is getekend en zo genoemd.
// Prijs en grens komen uit data.mjs (webshop), go Alex 29-12-2026. Termijn, betaalprovider en systeem staan er bewust niet.
// Regels voor webshops: https://ondernemersplein.overheid.nl/regels-voor-online-verkoop/, acm.nl/nl/bedenktijd en de KVK (gelezen 29-12-2026).
const WEBSHOP = '/webshop-laten-maken'
const WEBSHOP_FAQ = [
  ['Wat kost een webshop laten maken?', `Bij ons vanaf ${webshop.prijs} excl. btw. Daarvoor krijg je een winkel met tot ${webshop.producten} producten, online betalen en één verzendtarief binnen Nederland. Teksten en foto's lever je zelf aan. Heb je meer nodig, dan staat de prijs daarvan in je voorstel.`],
  ['Heb ik wel een webshop nodig?', 'Niet altijd. Wil je vooral aanvragen en telefoontjes, dan is een gewone website genoeg. Die is er vanaf €299 excl. btw. Bekijk <a href="/websites-laten-maken">website laten maken</a>.'],
  ['Hoe lang duurt het?', 'Dat verschilt per winkel, dus hier noemen we geen termijn. De planning staat in je voorstel.'],
  ['Kan ik zelf producten toevoegen?', 'Vertel in het gesprek wat je zelf wilt kunnen, zoals producten toevoegen of prijzen aanpassen. Dan nemen we dat mee in de bouw en in de prijs.'],
  ['Kom ik met mijn webshop bovenaan in Google?', 'Dat kan niemand beloven. Wil je er elke maand aan werken, dan is daar een apart maandpakket voor: <a href="/vindbaar-in-google-en-ai">vindbaar in Google en AI</a>.'],
  ['Is de webshop van mij?', 'Ja, na volledige betaling. Stop je met ons, dan leveren we op verzoek binnen 14 dagen de bestanden aan.'],
]
const WEBSHOP_PRIJS = [
  ['Producten', `Tot ${webshop.producten}`, 'Meer producten, of filters om te zoeken'],
  ['Tekst en foto\'s', 'Lever je zelf aan, per product', 'Wij schrijven de teksten of zetten alles over'],
  ['Betalen', 'Klanten betalen meteen online', 'Ook op rekening, of met een abonnement'],
  ['Verzenden', 'Eén tarief binnen Nederland', 'Meer landen, of een tarief per gewicht'],
  ['Koppelingen', 'Geen, je verwerkt bestellingen zelf', 'Met je kassa, voorraad of boekhouding'],
]
const stip = n => `<span class="stip-nr" aria-hidden="true">${n}</span>`
const webshopPagina = pagina({
  pad: WEBSHOP, actief: 'diensten', sub: true, kopExtra: `<style>\n${readFileSync(join(D, 'css/webshop.css'), 'utf8').replace(/\r\n/g, '\n').replace(/^\/\*.*\*\/\n/, '')}</style>`,
  titel: `Webshop laten maken, vanaf ${webshop.prijs} | AP Digital`,
  beschrijving: `Webshop laten maken? Dat kan vanaf ${webshop.prijs} excl. btw, met tot ${webshop.producten} producten. Bekijk wat erin zit, wat extra kost en wat je daarna betaalt.`,
  jsonld: [kruimelLd([['Diensten', '/diensten'], ['Webshop laten maken', WEBSHOP]]), dienstLd('Webshop laten maken', 'Een webshop laten bouwen, met een prijs op papier voordat de bouw begint.', WEBSHOP, { offers: [aanbodLd('Webshop', webshop.getal, { vanaf: true, tekst: `Tot ${webshop.producten} producten die je zelf aanlevert met tekst en foto\'s, online betalen en één verzendtarief binnen Nederland. Zonder koppelingen.` })] }), faqLd(WEBSHOP_FAQ)],
  body: `
<section class="paginakop met-ruit">${ruit()}<div class="wrap kop-twee">
  <div>${terug('websites')}
    <h1>Webshop laten <span class="serif">maken</span></h1>
    <p class="intro">Een webshop laten maken kan bij ons vanaf ${webshop.prijs} excl. btw. Je weet vooraf wat erin zit, en de prijs staat op papier vóór we beginnen.</p>
  </div>
  <div class="winkelprijs" data-in>
    <p class="bedrag"><small>vanaf</small> ${webshop.prijs}</p>
    <p>Eenmalig, voor een webshop met tot ${webshop.producten} producten.</p>
    <h2>Dit komt er los bij</h2>
    <ul><li><b>Online houden</b> €49 per maand voor hosting, updates en back-ups. Zelf hosten mag ook.</li><li><b>Wijzigingen na oplevering</b> €85 per uur.</li><li><b>Domein en betaaldienst</b> Die betaal je apart.</li></ul>
    <p class="noot">Alle bedragen excl. btw.</p>
    ${kies('webshop')}
  </div>
</div></section>
<section class="sectie licht" id="prijs"><div class="wrap">
  <h2 data-in>Wat zit er <span class="serif">in de prijs?</span></h2>
  <p class="onder-kop" data-in>Dit krijg je voor ${webshop.prijs}, en dit kost extra.</p>
  <table class="klein-groot" data-in><thead><tr><td></td><th scope="col">Voor ${webshop.prijs}</th><th scope="col">Kost extra</th></tr></thead><tbody>${WEBSHOP_PRIJS.map(([k, a, b]) => `<tr><th scope="row">${k}</th><td data-kop="Voor ${webshop.prijs}">${a}</td><td data-kop="Kost extra">${b}</td></tr>`).join('')}</tbody></table>
  <p class="noot">Ook met minder producten begint een webshop bij ${webshop.prijs}. In je voorstel staat precies wat je krijgt en wat het kost. Komt er later iets bij, dan hoor je de prijs vooraf.</p>
</div></section>
<section class="sectie"><div class="wrap kassa-blok">
  <figure data-in><div class="bestel" role="img" aria-label="Getekend voorbeeld van een bestelpagina, met zes genummerde onderdelen">
    <div aria-hidden="true">
      <p class="bestel-titel">Je bestelling</p>
      <div class="bestel-rij">${stip(1)}<svg viewBox="0 0 64 64"><rect width="64" height="64" rx="10"/><path d="M18 22h24v18a6 6 0 0 1-6 6H24a6 6 0 0 1-6-6zM42 26h3a5 5 0 0 1 0 12h-3"/></svg><div><b>Mok, 300 ml</b><small>Kleur: wit</small></div><b>€18,00</b></div>
      <div class="bestel-som"><p><span>Verzenden</span><span>€5,00</span></p><p class="som">${stip(2)}<b>Totaal incl. btw</b><b>€23,00</b></p></div>
      <p class="bestel-lijn">${stip(3)}<span>Bezorgd op donderdag</span></p>
      <p class="bestel-knop">${stip(4)}<span>Bestellen en betalen</span></p>
      <p class="bestel-lijn">${stip(5)}<span>14 dagen bedenktijd. <u>Koop ongedaan maken</u></span></p>
      <p class="bestel-voet">${stip(6)}<span>Bedrijfsnaam, adres, KVK, btw-nummer, contact</span></p>
    </div></div><figcaption>Een getekend voorbeeld, geen bestaande winkel.</figcaption></figure>
  <div><h2 data-in>Wat je klant ziet <span class="serif heel">vóór hij betaalt</span></h2><p class="onder-kop" data-in>Verkoop je online aan consumenten, dan moet dit duidelijk in je winkel staan.</p></div>
  <div class="kassa-lijst"><ol class="nummers"><li data-in><h3>Wat hij koopt</h3><p>Het product, met de maat of kleur die hij koos.</p></li><li data-in><h3>Wat het in totaal kost</h3><p>Met btw en verzendkosten erbij.</p></li><li data-in><h3>Wanneer het komt</h3><p>En hoe en waar je bezorgt.</p></li><li data-in><h3>Dat hij nu gaat betalen</h3><p>Dat staat op de knop zelf.</p></li><li data-in><h3>Hoe hij de koop ongedaan maakt</h3><p>Meestal heeft hij 14 dagen bedenktijd, en daar hoort een knop bij.</p></li><li data-in><h3>Van wie hij koopt</h3><p>Je bedrijfsgegevens en hoe je te bereiken bent.</p></li></ol>
    <p class="noot">Een samenvatting, geen juridisch advies. Voor sommige producten gelden andere regels. Alles staat bij <a class="tekst-link" href="https://ondernemersplein.overheid.nl/regels-voor-online-verkoop/" target="_blank" rel="noopener">Ondernemersplein</a>. Je voorwaarden en retourregels lever je zelf aan.</p></div>
</div></section>
<section class="sectie licht"><div class="wrap">
  <h2 data-in>Zo komt je <span class="serif">webshop er</span></h2>
  <ol class="tijdlijn vier"><li data-in><h3>Je vertelt wat je verkoopt</h3><p>Neem je productlijst mee, ook als die nog niet af is.</p></li><li data-in><h3>Je krijgt een voorstel</h3><p>Met wat we bouwen, de planning en de prijs. Pas na jouw akkoord beginnen we.</p></li><li data-in><h3>Wij bouwen, jij kijkt mee</h3><p>Je ziet tussendoor wat er staat.</p></li><li data-in><h3>De winkel gaat open</h3><p>Fouten in ons werk lossen we de eerste 30 dagen gratis op. Nieuwe wensen vallen daar niet onder.</p></li></ol>
</div></section>
${vragenOpen(WEBSHOP_FAQ, 'websites', 'Zoek je een kassa of voorraadsysteem voor je team? Kijk dan bij <a class="tekst-link" href="/apps-laten-maken">app laten maken</a>.', false)}
${slot('Wat wil jij <span class="serif">online verkopen?</span>', 'Vertel het kort. We reageren binnen 1 werkdag, meestal sneller.', '/contact?over=webshops', 'Bespreek je webshop')}`,
})

// ---------- PRIJZEN ----------
// Grenzen per maandpakket = het oude blok "Wat er wel en niet onder valt" (GRENS, van /vindbaar-in-google-en-ai).
// Twee aanpassingen: de link naar /onderhoud-en-hosting wijst naar het blok Websites hieronder, en de zin over de actie
// met de gratis Startsite is weggelaten, want die actie staat niet op de nieuwe site.
const ACTIE_ZIN = ' Alleen bij de actie met de gratis Startsite leg je het pakket een jaar vast.'
const zonderActie = s => { if (!s.includes(ACTIE_ZIN)) throw new Error('actiezin niet gevonden'); return s.replace(ACTIE_ZIN, '') }
const GRENS_V2 = GRENS.map(([k, t]) => [k, t.includes(ACTIE_ZIN) ? zonderActie(t) : t.replace('href="/onderhoud-en-hosting"', 'href="#websites"')])
// Veelgestelde vragen: antwoorden letterlijk uit de FAQ's van de vorige site (/pakketten, /vindbaar-in-google-en-ai) en het ontwerp.
const PRIJS_FAQ = [
  ['Wat zit er bij de prijs van een website?', 'Ontwerp, bouw en wat er per maat hierboven staat. Hosting en domein zitten niet in de bouwprijs. Met Online houden (€49 per maand) regelen wij de hosting, of je regelt die zelf. Het domein regelen we apart. Geen verborgen kosten.'],
  ['Hoe regel ik hosting en domein?', `Dat kies je zelf, een maandbedrag is niet verplicht. Met Online houden (€49 per maand) doen wij de hosting, updates en back-ups. Het domein zit daar niet in, dat regelen we apart. Je mag de hosting ook zelf regelen. ${ZELF_GRENS} ${naDeBouw.inPakket}`],
  ['Is de website of app van mij?', 'Ja. Na volledige betaling is de site van jou. Stop je met ons, dan leveren we op verzoek binnen 14 dagen de bestanden aan. Bij een app krijg je na volledige betaling de broncode van je eigen app.'],
  ['Kan ik een maandpakket opzeggen?', zonderActie('Ja, elke maand, met een maand opzegtermijn. Er is geen minimale looptijd. Alleen bij de actie met de gratis Startsite leg je het pakket een jaar vast.')],
  ['Wat als ik na de oplevering iets wil veranderen?', `De eerste 30 dagen na oplevering lossen we fouten in wat we bouwden gratis op. Nieuwe wensen vallen daar niet onder. ${WIJZIGINGEN} Dat geldt ook als je Online houden hebt. We zeggen vooraf hoeveel uur we verwachten.`],
]
const maatV2 = (naam, bedrag, wat, punten, extra = '') => `<div class="maat${extra}" data-in>${extra.includes('aanrader') ? '<span class="markering">Onze aanrader</span>' : ''}<h3>${naam}</h3><div class="bedrag">${bedrag}</div><p class="wat">${wat}</p><ul>${punten.map(p => `<li>${p}</li>`).join('')}</ul>${kies(sleutelVan(naam), extra.includes('aanrader') ? { klasse: 'knop' } : {})}</div>`
const prijzen = pagina({
  pad: '/prijzen', actief: 'prijzen',
  titel: 'Prijzen: maandpakketten, websites en apps | AP Digital',
  beschrijving: 'Alle prijzen van AP Digital, excl. btw: maandpakketten vanaf €299, websites vanaf €299, apps vanaf €1.500. Automatiseringen op aanvraag.',
  jsonld: [kruimelLd([['Prijzen', '/prijzen']]), faqLd(PRIJS_FAQ)],
  body: `
<section class="paginakop met-ruit">${ruit(KOP_VAKJES)}<div class="wrap">
  <h1>Wat het kost, <span class="serif">vooraf duidelijk.</span></h1>
  <p class="intro">Alle prijzen zijn excl. btw. Kies wat je zoekt:</p>
  <nav class="sprong" aria-label="Naar prijzen per dienst"><a href="#vindbaar">Vindbaar in Google en AI</a><a href="#websites">Websites</a><a href="#apps">Apps</a><a href="#auto">Automatiseringen</a><a href="#vragen">Vragen</a></nav>
</div></section>
<section class="prijsblok licht" id="vindbaar"><div class="wrap">
  <div class="kop2" data-in><div><div class="label">Maandpakket</div><h2 style="margin-top:10px">Vindbaar in Google en AI</h2></div><p>Elke maand opzegbaar. We starten met een nulmeting van €295, gratis als je minstens 3 maanden blijft.</p></div>
  <div class="maten">${maatV2('Basis', '€299 <small>per maand</small>', 'Je weet waar je staat.', ['Tot 8 pagina\'s per maand, nieuw of verbeterd', '15 klantvragen gevolgd in Google en AI', 'Elke maand overleg als je dat wilt'])}${maatV2('Groei', '€499 <small>per maand</small>', 'Elke maand een stap vooruit.', ['Tot 15 pagina\'s per maand', '30 klantvragen gevolgd', 'We volgen je concurrenten', 'Elk kwartaal een gesprek'])}${maatV2('Compleet', '€799 <small>per maand</small>', 'Hard groeien.', ['Tot 30 pagina\'s per maand', '60 klantvragen gevolgd', 'We volgen je concurrenten', 'Elk kwartaal een gesprek'])}</div>
  <p class="noot">In elk pakket: meting in Google en AI, een technische controle van je site, je Google-bedrijfsprofiel en reviewbeheer, in je eigen dashboard. Staat je site bij ons, dan zit Online houden erbij in. Geen garantie op posities: Google en de AI's bepalen zelf wie ze laten zien.</p>
  <div class="grens" data-in><h3>Wat er wel en niet onder valt</h3><dl>${GRENS_V2.map(([k, t]) => `<div><dt>${k}</dt><dd>${t}</dd></div>`).join('')}</dl></div>
</div></section><section class="prijsblok met-ruit" id="websites">${ruit(VAK_RAND)}<div class="wrap">
  <div class="kop2" data-in><div><div class="label">Eenmalig</div><h2 style="margin-top:10px">Websites</h2></div><p>Nieuw of herdesign, zelfde prijs.</p></div>
  <div class="maten">${maatV2('Startsite', '€299', 'Online in 2 dagen.', ['Tot 3 pagina\'s', 'Teksten, foto\'s en logo lever je zelf aan', 'Vast ontwerp in jouw kleuren', '1 aanpasronde'])}${maatV2('Website', '€595', 'Wij schrijven je teksten.', ['Tot 5 pagina\'s', 'Online in 7 dagen', 'Elke pagina ingesteld op een zoekterm', '2 aanpasrondes'])}${maatV2('Bedrijfssite', '€1.250', 'Een eigen ontwerp, speciaal voor jou.', ['Tot 10 pagina\'s', 'Online in 14 dagen', 'Reviews en projecten in beeld', '3 aanpasrondes'])}${maatV2('Maatwerk', '<small>vanaf</small> €2.500', 'Voor als de site meer moet doen.', ['Boekingen, betalen of koppelingen', 'Planning in overleg'])}</div><div class="twee">${maatV2('Online houden', '€49 <small>per maand</small>', 'Wij houden je site in de lucht.', ['Hosting', 'Updates', 'Back-ups'], ' aanrader')}${maatV2('Zelf hosten', '€0', 'Je regelt hosting en domein zelf.', ['Wij helpen met het koppelen van je site', 'Updates en back-ups regel je zelf'])}</div>
  <p class="noot">Na de bouw kies je zelf hoe je site online blijft. Wijzigingen na de oplevering doen we tegen uurtarief. Een webshop begint bij €1.500. Wat daarin zit lees je bij <a class="tekst-link" href="/webshop-laten-maken">webshop laten maken</a>.</p>
</div></section><section class="prijsblok licht" id="apps"><div class="wrap">
  <div class="kop2" data-in><div><div class="label">Software op maat</div><h2 style="margin-top:10px">Apps</h2></div><p>Na een gratis gesprek krijg je een vaste prijs op papier, voordat we beginnen.</p></div>
  <div class="maten">${maatV2('Tool op maat', '<small>vanaf</small> €1.500', 'Een hulpmiddel voor één taak, zoals een offerte-rekenhulp of een boekingsformulier.', ['Klaar in 1 tot 2 weken', 'Beheer €99 per maand'])}${maatV2('App op maat', '<small>vanaf</small> €5.000', 'Een eigen app waar je team elke dag mee werkt, zoals uren of voorraad.', ['Klaar in 4 tot 6 weken', 'Beheer €249 per maand'])}${maatV2('Software op maat', '<small>vanaf</small> €15.000', 'Je hele bedrijf in één systeem, zoals een klantportaal met planning.', ['Planning en beheer in overleg'])}</div>
  <p class="noot">Wat buiten de afgesproken opdracht valt kost extra, en dat melden we vooraf. Na volledige betaling krijg je de broncode van je eigen app.</p>
</div></section><section class="prijsblok met-ruit" id="auto">${ruit(VAK_RAND)}<div class="wrap">
  <div class="kop2" data-in><div><div class="label">Op aanvraag</div><h2 style="margin-top:10px">Automatiseringen met AI</h2></div><p>Een automatisering kan heel klein of heel groot zijn, daarom werken we hier zonder pakketten.</p></div>
  <div class="auto-kaart" data-in>
    <div><h3>Voorbeelden van wat we automatiseren</h3><ul><li>Klanten uit je planning in de snelste route zetten, met een werkbon voor de chauffeur. Zoals de Dozenrit die we voor een verhuisbedrijf bouwden.</li><li>Gegevens ophalen en koppelen tussen systemen die nu los staan.</li><li>Mails en rapporten die op vaste momenten klaarstaan, met een moment waarop jij kijkt of goedkeurt.</li></ul></div>
    <div class="auto-prijs"><div class="bedrag">Prijs na een gratis gesprek</div><p>Je krijgt de prijs op papier, vóór we beginnen.</p><a class="knop-rand" href="/contact?over=automatisering#contactForm">Vraag een prijs aan</a></div>
  </div>
</div></section>
<section class="prijsblok licht" id="vragen"><div class="wrap">
  <div class="kop2" data-in><div><div class="label">Vragen</div><h2 style="margin-top:10px">Veelgestelde vragen</h2></div><p></p></div>
  <div class="faq">${PRIJS_FAQ.map(([v, a]) => `<details class="faq-item"><summary>${v}</summary><p>${a}</p></details>`).join('')}</div>
</div></section>
${slot('Twijfel je welke <span class="serif">maat past?</span>', 'Vertel wat je zoekt, dan zeggen we eerlijk wat past.', '/contact', 'Neem contact op')}`,
})

// ---------- WERK ----------
// Werk (feedback Alex 07-12, punt 19): twee groepen, websites en software, groot beeld per project, om en om.
// Keuze Alex 07-12. Websites: Jacobs Heteren, Jacobs Motor Company, Flo-Rent, Prijs Liftservice, RH Scooter, Casa Agosto Azul,
// Marketing Fit, Her-bergen (lager in de lijst). Software: MoveFlow, Uren-app, AI-cockpit, Kassa, OccasionIQ, Dozenrit.
// PostLeads erbij (besluit Alex 07-12, eigen product, demo-portaal met nepdata). Financieel overzicht erbij (go Alex 09-12, nepdata, geen link). Bewust niet: demo-sites, Rubens en alles wat op NEE staat.
// Apps altijd met nepdata.
const caseV2 = (om, media, soort, naam, tekst, url, eerste = false, linktekst = 'Bekijk de site') => `
  <div class="case${om ? ' om' : ''}${eerste ? ' eerste' : ''}"><div class="media" data-in>${media}</div><div data-in><div class="label">${soort}</div><h2>${naam}</h2><p>${tekst}</p>${url ? `<a class="tekst-link" href="${url}" target="_blank" rel="noopener">${linktekst}</a>` : ''}</div></div>`
// Volgorde (feedback Alex 09-12, punt 4): meer afwisseling, niet vier verhuis- en Jacobs-sites achter elkaar.
const WERK_SITES = [
  ['jacobs', 'Jacobs Heteren', 'Verhuisbedrijf in Gelderland. Website met de offerte-aanvraag direct op de voorpagina.', 'https://www.jacobsheteren.nl/'],
  ['rhscooter', 'RH Scooter Service', 'Scooterwerkplaats in Arnhem. Pagina\'s per merk en per plaats, zodat mensen hem vinden op wat ze zoeken.', 'https://rhscooterservicearnhem.nl/'],
  ['jmc', 'Jacobs Motor Company', 'Handel in gebruikte bedrijfswagens en export. Site met de voorraad, die elke nacht vanzelf bijgewerkt wordt, en een aanvraag voor export.', 'https://jacobsmc.eu/'],
  ['casa5', 'Casa Agosto Azul', 'Vakantieappartement in de Algarve. Site in vier talen met foto\'s, prijzen en beschikbaarheid, zodat gasten direct kunnen boeken.', 'https://casa5.nl/'],
  ['florent', 'Flo-Rent Verhuizingen', 'Verhuisbedrijf uit Heteren. Nieuwe site met een offerte-aanvraag in stappen, zodat mensen hun verhuizing makkelijk doorgeven.', 'https://www.flo-rent.nl/'],
  ['marketingfit', 'Marketing Fit', 'Contentstrateeg. WordPress-site met diensten, cases en een duidelijke knop voor een kennismaking.', 'https://marketing-fit.nl/'],
  ['prijslift', 'Prijs Liftservice', 'Verhuisliften in de regio Arnhem en Nijmegen. Site met een pagina per plaats en het offerteformulier meteen bovenaan.', 'https://prijsliftservice.nl/'],
  ['herbergen', 'Her-bergen', 'Praktijk voor systemische coaching. Rustige, warme site in het Nederlands en Engels, met echte foto\'s in plaats van stockbeeld.', 'https://her-bergen.nl/'],
]
const appLos = (f, alt) => `<div class="app-los">${w(f, alt)}</div>`
const WERK_SOFTWARE = [
  [duo('moveflow-d.webp', 'moveflow-m.webp', 'MoveFlow met nepdata'), 'App op maat', 'MoveFlow', 'Planningssysteem voor een verhuisbedrijf, gebouwd voor Jacobs Heteren. Aanvraag, offerte, planning en werkbon in één dossier per verhuizing. Getoond met nepdata.'],
  [duo('postleads-d.webp', 'postleads-m.webp', 'PostLeads met nepdata'), 'Eigen product', 'PostLeads, leadmachine voor verhuisbedrijven', 'Elke week vanzelf de nieuw verkochte huizen in het gebied van een verhuisbedrijf, met de adreslijst klaar voor de drukker. Het verhuisbedrijf ziet in een eigen portaal wat er in zijn gebied gebeurt.', 'https://www.postleads.nl', 'Bekijk PostLeads'],
  [appLos('urenapp-registreren.webp', 'Uren-app: uren registreren'), 'App op maat', 'Uren-app', 'Urenregistratie voor Jacobs Heteren. Medewerkers schrijven hun uren op de telefoon, kantoor keurt ze goed.'],
  [duo('cockpit-d.webp', 'cockpit-m.webp', 'AI-cockpit met nepdata'), 'Software op maat', 'AI-cockpit', 'Eén scherm voor wie meerdere bedrijven runt: taken, mail, agenda en cijfers, met elke ochtend een dagoverzicht. Getoond met nepdata.'],
  [duo('kassa-d.webp', 'kassa-m.webp', 'Kassa-app met nepdata'), 'App op maat', 'Kassa', 'Kassa- en voorraadapp voor een winkel die ook online verkoopt. Afrekenen, voorraad tellen en een advies voor wat er bij moet. Getoond met nepdata.'],
  [duo('occasioniq-d.webp', 'occasioniq-m.webp', 'OccasionIQ met een verzonnen voorbeeldauto'), 'App op maat', 'OccasionIQ', 'Inkooptool voor autohandelaren. Per veilingauto een advies: hoeveel je maximaal biedt, wat je eraan overhoudt en hoe snel hij verkoopt. Getoond met een verzonnen voorbeeldauto.'],
  [duo('dozenrit-d.webp', 'dozenrit-m.webp', 'Werkbon van de Dozenrit met nepdata'), 'Automatisering', 'Dozenrit', 'Gebouwd voor Jacobs Heteren. Haalde de klanten voor de dozenrit uit de planning, zette ze in de snelste route en gaf de chauffeur een werkbon op zijn telefoon, met een mail per klant klaar om te versturen. Zit nu in MoveFlow. Getoond met nepdata.'],
  [duo('finance-d.webp', 'finance-m.webp', 'Financieel overzicht met nepdata'), 'App op maat', 'Financieel overzicht', 'Alle rekeningen, vaste lasten en betalingen in één scherm. Elke maand vanzelf een overzicht, en doelen om naartoe te sparen. Getoond met nepdata.'],
]
const werk = pagina({
  pad: '/werk', actief: 'werk',
  titel: 'Werk: websites en apps die we bouwden | AP Digital',
  beschrijving: 'Websites en software die AP Digital bouwde: Jacobs Heteren, Flo-Rent, Prijs Liftservice, RH Scooter Service, Casa Agosto Azul, MoveFlow en meer.',
  jsonld: [kruimelLd([['Werk', '/werk']])],
  body: `
<section class="paginakop met-ruit">${ruit(KOP_VAKJES)}<div class="wrap">
  <h1>Ons <span class="serif">werk</span></h1>
  <p class="intro">Websites voor klanten en software die we bouwden.</p>
  <div class="knoppen"><a class="knop" href="/contact#contactForm">Neem contact op</a></div>
  <nav class="sprong" aria-label="Naar soort werk"><a href="#websites">Websites</a><a href="#software">Software</a></nav>
</div></section>
<section class="licht" id="websites"><div class="wrap">
  <h2 class="groep-kop">Websites</h2>${WERK_SITES.map(([id, naam, tekst, url, alleenLaptop], i) => caseV2(i % 2 === 1, alleenLaptop ? laptop(`${id}-d.webp`, `Website ${naam}`, { lui: i > 0 }) : duo(`${id}-d.webp`, `${id}-m.webp`, `Website ${naam}`, { lui: i > 0 }), 'Website', naam, tekst, url, i === 0)).join('')}
  <div class="knoppen"><a class="knop-rand" href="/contact?over=websites#contactForm">Bespreek je website</a></div>
</div></section>
<section class="met-ruit" id="software">${ruit(VAK_RAND)}<div class="wrap">
  <h2 class="groep-kop">Software</h2>${WERK_SOFTWARE.map(([media, soort, naam, tekst, url, linktekst], i) => caseV2(i % 2 === 1, media, soort, naam, tekst, url || '', i === 0, linktekst)).join('')}
</div></section>
${reviewsV2()}
${slot('Ook zoiets voor <span class="serif">jouw bedrijf?</span>', '', '/contact', 'Neem contact op')}`,
})

// ---------- CONTACT ----------
// Formulier: zelfde ids en Web3Forms-route als de vorige site (contactForm, formFields, formSuccess, looking_for, name, email,
// phone, company, message), zodat site.js verstuurt en events.js de aanvraag telt. Over Alex: drie zinnen uit de vorige /over.
// Gratis check: één zin (besluit Alex 07-12), want /gratis-check stuurt nu door naar deze pagina.
const contact = pagina({
  pad: '/contact', actief: 'contact',
  titel: 'Contact en gratis kennismaking | AP Digital Arnhem',
  beschrijving: 'Neem contact op met AP Digital uit Arnhem. Bel, mail, app of laat je gegevens achter: we reageren binnen 1 werkdag.',
  jsonld: [ld({ '@type': 'ContactPage', name: 'Contact AP Digital', url: `${SITE}/contact`, about: { '@id': `${SITE}/#business` } }), kruimelLd([['Contact', '/contact']])],
  body: `
<section class="paginakop met-ruit">${ruit(KOP_VAKJES)}<div class="wrap">
  <h1>Even <span class="serif">kennismaken?</span></h1>
  <p class="intro">Vertel kort waar het over gaat. We reageren binnen 1 werkdag, meestal sneller.</p>
  <p class="check-zin">Wil je eerst weten hoe je nu in Google en AI staat, vraag dan in je bericht om de gratis check.</p>
</div></section>
<section class="licht contact-blok"><div class="wrap"><div class="contact">
  <div class="formkaart" data-in>
    <form class="form" id="contactForm" novalidate>
      <input type="hidden" id="pakket" name="pakket" value="">
      <input type="hidden" id="abo" name="abo" value="">
      <input type="hidden" id="looking_for" name="looking_for" value="">
      <input type="checkbox" name="botcheck" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
      <div id="formFields" class="form">
        <div class="rij">
          <label class="veld">Naam<input id="name" name="name" autocomplete="name" required><span class="veld-fout">Vul je naam in</span></label>
          <label class="veld">Bedrijf<input id="company" name="company" autocomplete="organization"></label>
        </div>
        <div class="rij">
          <label class="veld">Telefoon<input id="phone" name="phone" type="tel" autocomplete="tel"></label>
          <label class="veld">E-mail<input id="email" name="email" type="email" autocomplete="email"><span class="veld-fout">Vul een e-mailadres of telefoonnummer in</span></label>
        </div>
        <label class="veld">Je vraag in een paar zinnen<textarea id="message" name="message" rows="4"></textarea></label>
        <div><button class="knop" type="submit">Versturen</button><p class="privacy-regel">We gebruiken je gegevens alleen om contact met je op te nemen. Zie ons <a href="/privacy">privacybeleid</a>.</p></div>
      </div>
      <div class="form-success" id="formSuccess" role="status"><h2>Verstuurd. Bedankt!</h2><p>We reageren binnen 1 werkdag, meestal sneller.</p></div>
    </form>
  </div>
  <div data-in>
    <div class="persoon"><img class="foto" src="/img/alex-1.webp" alt="Alexander Prijs" width="1100" height="792" decoding="async" loading="lazy"><h2>Je spreekt met Alexander Prijs</h2><p>Webdesigner en developer, oprichter van AP Digital.</p><p class="over"><b>Van de verhuisvloer naar software op maat.</b> Alex werkt bij Jacobs Heteren, een verhuisbedrijf in de Betuwe. Daar zag hij elke dag waar het werk bleef hangen, dus bouwde hij het zelf: een uren-app, een planningssysteem en een website die aanvragen binnenhaalt. Met AP Digital bouwt hij hetzelfde voor jouw bedrijf.</p></div>
    <div class="direct">
      <a href="${TEL_HREF}"><small>Bellen</small>${TEL}</a>
      <a href="${WA()}" target="_blank" rel="noopener"><small>WhatsApp</small>Stuur een bericht</a>
      <a href="mailto:${MAIL}"><small>Mail</small>${MAIL}</a>
    </div>
  </div>
</div></div></section>`,
})

// ---------- 404 ----------
const nietGevonden = pagina({
  pad: '/404', titel: '404, pagina niet gevonden | AP Digital', beschrijving: 'Deze pagina bestaat niet. Via de voorpagina vind je de weg terug.', noindex: true,
  body: `
<section class="paginakop met-ruit">${ruit(KOP_VAKJES)}<div class="wrap">
  <div class="label">404</div>
  <h1 style="margin-top:16px">Deze pagina <span class="serif">bestaat niet.</span></h1>
  <p class="intro">Misschien is hij verhuisd of klopt de link niet. Via de voorpagina vind je de weg terug.</p>
  <p style="margin-top:32px"><a class="knop" href="/">Naar de voorpagina</a></p>
</div></section>`,
})

// ---------- STADSPAGINA'S ----------
const stadVoorbeelden = ['casa5', 'jacobs', 'rhscooter'].map(id => kaart(proj(id), { rustig: true })).join('')
function stadPagina(s) {
  const waTekst = `Hoi AP Digital, ik wil een website laten maken in ${s.naam}.`
  const anderen = steden.filter(x => x.slug !== s.slug)
  return pagina({
    pad: '/' + s.slug, titel: s.title, beschrijving: s.description, soort: 'inhoud',
    og: { titel: s.ogTitle, beschrijving: s.ogDescription },
    jsonld: [
      kruimelLd([['Diensten', '/diensten'], [`Website laten maken in ${s.naam}`, '/' + s.slug]]),
      ld({ '@type': 'Service', serviceType: `Website laten maken in ${s.naam}`, name: `Website laten maken ${s.naam}`, description: s.serviceDescription, provider: BEDRIJF, areaServed: { '@type': 'City', name: s.naam }, url: `${SITE}/${s.slug}` }),
    ],
    body: `
<section class="pkop met-ruit">${ruit(KOP_VAKJES)}<div class="wrap">
  <div class="kruimel"><a href="${P.websites}">Websites</a><span>/</span>${s.naam}</div>
  <h1>Website laten maken in <span class="serif">${s.naam}</span></h1>
  <p class="kicker">${s.kicker}</p>
  <p class="lead">${s.lead}</p>
  <div class="knoppen-rij" style="margin-top:26px"><a class="knop" href="#offerte">Vraag een gratis offerte aan</a><a class="knop-2" href="${WA(waTekst)}" target="_blank" rel="noopener">WhatsApp ons</a><a class="knop-2" href="${TEL_HREF}">Bel ${TEL}</a></div>
  <ul class="feiten"><li>Startsite <strong>online in 2 dagen</strong></li><li>Vaste prijs <strong>vanaf €299</strong></li><li>Reactie binnen 1 werkdag</li><li>Gebouwd in Arnhem</li></ul>
</div></section>

<section class="sectie smal licht"><div class="wrap twee">
  <div><div class="label">Ondernemen in ${s.naam}</div><h2 style="margin-top:12px">${s.waarom.kop}</h2></div>
  <div class="prose">${s.waarom.p.map(x => `<p>${x}</p>`).join('')}</div>
</div></section>

<section class="sectie smal"><div class="wrap">
  <div class="sectie-kop"><div><div class="label">Wat je krijgt</div><h2 style="margin-top:12px">Een website <span class="serif">vanaf €299.</span></h2></div><a class="knop-2" href="/prijzen#websites">Alle prijzen</a></div>
  <div class="aanbod-grens" style="margin-top:0"><h3>${startsite.kop}</h3><ul class="vinklijst">${startsite.punten.map(x => `<li>${x}</li>`).join('')}</ul><p>${startsite.meer}</p></div>
  <div class="prose" style="margin-top:34px"><h3 style="margin-bottom:10px">${s.prijs.kop}</h3>${s.prijs.p.map(x => `<p>${x}</p>`).join('')}</div>
</div></section>

<section class="sectie smal licht"><div class="wrap">
  <div class="sectie-kop"><div><div class="label">Voorbeelden</div><h2 style="margin-top:12px">Websites die we <span class="serif">bouwden.</span></h2></div><a class="knop-2" href="/werk">Al ons werk</a></div>
${GELDERLAND.has(s.slug) ? `  <p class="lead" style="margin:0 0 22px">AP Digital zit in Arnhem. Wat we in de regio bouwden, wat het kost en waar we langskomen staat op <a class="tekst-link" href="${ARNHEM}">website laten maken in Arnhem</a>.</p>\n` : ''}  <div class="klein">${stadVoorbeelden}</div>
</div></section>

<section class="sectie smal"><div class="wrap twee">
  <div><div class="label">Voor wie</div><h2 style="margin:12px 0 16px">${s.voorWie.kop}</h2><div class="prose">${s.voorWie.p.map(x => `<p>${x}</p>`).join('')}</div></div>
  <div class="tip"><div class="label geel">Tip</div><h2>${s.tip.kop}</h2>${s.tip.p.map(x => `<p>${x}</p>`).join('')}</div>
</div></section>

<section class="sectie smal licht"><div class="wrap">
  <div class="sectie-kop"><div><div class="label">Meer dan een website</div><h2 style="margin-top:12px">Loopt je bedrijf vast op <span class="serif">Excel en losse lijstjes?</span></h2><p class="lead">Dan bouwen we dat er gewoon achteraan. Een app die past op je werk, of automatisering voor het handwerk dat elke week terugkomt. Zo draait het al elke dag bij Jacobs Heteren.</p></div></div>
  <div class="knoppen-rij"><a class="knop-2" href="${T2}">Software en automatisering</a><a class="knop-2" href="${P.apps}">Apps op maat</a><a class="knop-2" href="${P.automatisering}">Processen automatiseren</a></div>
</div></section>
${vindbaarBlok}

<section class="sectie smal licht"><div class="wrap">
  <div class="sectie-kop"><div><h2>Zo <span class="serif">werken we</span></h2></div></div>
  ${stappen}
</div></section>

<section class="sectie smal" id="offerte"><div class="wrap twee">
  <div>
    <div class="label geel">Offerte</div>
    <h2 style="margin:12px 0 16px">${s.slot.kop}</h2>
    <p>Vertel kort wat je nodig hebt. Je hoort binnen 1 werkdag van ons, met een vaste prijs vooraf en zonder verkooppraatje. Heb je al een site? Zet de link erbij, dan kijken we er eerst naar.</p>
    ${contactRegels(waTekst)}
  </div>
  ${formulier({ knop: 'Vraag offerte aan', keuzes: false, stad: s.naam, vraag: 'Wat heb je nodig?', standaard: 'Website laten maken' })}
</div></section>

<section class="sectie smal licht"><div class="wrap">
  <div class="label" style="margin-bottom:14px">Ook in de buurt en daarbuiten</div>
  <ul class="stad-lijst">${anderen.map(x => `<li><a href="/${x.slug}">${x.naam}</a></li>`).join('')}</ul>
</div></section>
`,
  })
}

// ---------- ARNHEM: DE HOOFDPAGINA VOOR WEBSITES IN DE REGIO (go Alex 19-12-2026, besluit SEO apdigital.nl in beheer Daan) ----------
// Pillar voor "website laten maken arnhem". De andere stadspagina's in Gelderland en /diensten linken hierheen (GELDERLAND, ARNHEM_LINK).
// Alleen feiten met bron, nagekeken op 19-12-2026:
// - RH Scooter Service: Delta 61, Presikhaaf, Arnhem (footer rhscooterservicearnhem.nl; PDOK: wijk Presikhaaf-Oost); live sinds juni 2026 (vault rh-scooter).
// - Jacobs Heteren, Flo-Rent (adres Heteren in hun JSON-LD) en Prijs Liftservice (Heteren, werkt in Arnhem, Nijmegen en omgeving, hun JSON-LD); alle vier met AP-credit in de voet.
// - Her-bergen staat in Eelderwolde, dus niet als project uit de regio. Rotisserie Rubens bouwt zelf en staat nergens publiek bij ons: niet tonen.
// - Langskomen in Arnhem, Ede, Nijmegen en Wageningen: zelfde zin als op /app-laten-maken-arnhem. NAP zonder straat (besluit Alex 11-12-2026).
// - Kaartpunten: PDOK-locatieserver (woonplaats-centroide); AP Digital als punt op Arnhem zelf, nooit op het eigen adres.
// Top 3 Google (gl=nl, niet ingelogd, 19-12-2026): website-laten-maken-arnhem.nl, digiswift.nl, eazyonline.nl. Geen van drie toont een project
// uit Arnhem met naam, geen kaart, FAQ zonder bedragen. Deze pagina doet dat wel, en blijft even lang als de vorige versie.
const GELDERLAND = new Set(['apeldoorn', 'doetinchem', 'ede', 'nijmegen', 'tiel', 'wageningen', 'zaltbommel'].map(s => 'websites-laten-maken-' + s))
const ARNHEM = '/websites-laten-maken-arnhem'
const REGIO_WERK = [
  { pijler: 'websites', soort: 'Presikhaaf, Arnhem', titel: 'RH Scooter Service', kort: 'Scooter- en fatbikewerkplaats. Site live sinds juni 2026, met een eigen pagina per merk en per plaats in de regio.', gebouwd: ['Website', 'Pagina per merk', 'Pagina per plaats'], img: 'rhscooter-d.webp', alt: 'Website RH Scooter Service in Arnhem', url: 'https://rhscooterservicearnhem.nl/' },
  { pijler: 'websites', soort: 'Heteren', titel: 'Jacobs Heteren', kort: 'Verhuisbedrijf. Website met de offerte-aanvraag op de voorpagina. Voor hetzelfde bedrijf bouwden we ook een uren-app en een planningssysteem.', gebouwd: ['Website', 'Uren-app', 'Planning'], img: 'jacobs-d.webp', alt: 'Website Jacobs Heteren', url: 'https://www.jacobsheteren.nl/' },
  { pijler: 'websites', soort: 'Heteren', titel: 'Flo-Rent Verhuizingen', kort: 'Verhuisbedrijf. Nieuwe site met een offerte-aanvraag in stappen, zodat mensen hun verhuizing makkelijk doorgeven.', gebouwd: ['Redesign', 'Offerte in stappen'], img: 'florent-d.webp', alt: 'Website Flo-Rent Verhuizingen', url: 'https://www.flo-rent.nl/' },
  { pijler: 'websites', soort: 'Arnhem en Nijmegen', titel: 'Prijs Liftservice', kort: 'Verhuisliften vanuit Heteren. Site met een pagina per plaats en het offerteformulier meteen bovenaan.', gebouwd: ['Website', 'Pagina per plaats'], img: 'prijslift-d.webp', alt: 'Website Prijs Liftservice', url: 'https://prijsliftservice.nl/' },
]
const KAART_PUNTEN = [
  [52.0011, 5.8926, 'AP Digital', 'Arnhem, 6831 AT', '', true],
  [51.9762, 5.9776, 'RH Scooter Service', 'Presikhaaf, Arnhem', 'https://rhscooterservicearnhem.nl/'],
  [51.9518, 5.7546, 'Heteren', 'Jacobs Heteren, Flo-Rent, Prijs Liftservice', '/werk'],
  [51.8348, 5.8332, 'Nijmegen', 'Website laten maken in Nijmegen', '/websites-laten-maken-nijmegen'],
  [52.0460, 5.6849, 'Ede', 'Website laten maken in Ede', '/websites-laten-maken-ede'],
  [51.9735, 5.6635, 'Wageningen', 'Website laten maken in Wageningen', '/websites-laten-maken-wageningen'],
  [52.2108, 5.9737, 'Apeldoorn', 'Website laten maken in Apeldoorn', '/websites-laten-maken-apeldoorn'],
  [51.9648, 6.3151, 'Doetinchem', 'Website laten maken in Doetinchem', '/websites-laten-maken-doetinchem'],
  [51.8942, 5.4280, 'Tiel', 'Website laten maken in Tiel', '/websites-laten-maken-tiel'],
]
const LANGS = 'In Arnhem, Ede, Nijmegen en Wageningen komen we voor de kennismaking ook gewoon langs.'
const ARNHEM_FAQ = [
  ['Wat kost een website laten maken in Arnhem?', `Er zijn vier maten, alle prijzen excl. btw: Startsite €299 (tot 3 pagina's), Website €595 (tot 5 pagina's, wij schrijven de teksten), Bedrijfssite €1.250 (tot 10 pagina's, eigen ontwerp) en Maatwerk vanaf €2.500 voor boekingen of koppelingen. Een webshop begint bij €1.500. Een herdesign kost hetzelfde als een nieuwe site.`],
  ['Hoe snel staat mijn website online?', 'Een Startsite staat in 2 dagen online, een Website in 7 dagen en een Bedrijfssite in 14 dagen. Maatwerk plannen we in overleg.'],
  ['Kunnen we in Arnhem afspreken?', `Ja. AP Digital zit in Arnhem. ${LANGS} Verder loopt alles via telefoon, WhatsApp en mail.`],
  ['Hebben jullie voorbeelden uit Arnhem en omgeving?', 'Ja: RH Scooter Service in Presikhaaf, en in Heteren Jacobs Heteren, Flo-Rent Verhuizingen en Prijs Liftservice. Hierboven staan ze met een link naar de site, en <a href="/werk">al ons werk</a> staat op een aparte pagina.'],
  ['Houd ik mijn plek in Google als jullie mijn site vernieuwen?', 'Pagina\'s die nu al gevonden worden houden we, of we sturen ze netjes door naar de nieuwe pagina. Zo raak je geen bezoekers kwijt.'],
  ['Wat gebeurt er na de oplevering?', `De eerste 30 dagen na oplevering lossen we fouten in wat we bouwden gratis op. Nieuwe wensen vallen daar niet onder. ${naDeBouw.keuze} ${WIJZIGINGEN}`],
  ['Is de website daarna van mij?', 'Ja. Na volledige betaling is de site van jou. Stop je met ons, dan leveren we op verzoek binnen 14 dagen de bestanden aan.'],
]
const KAART_STIJL = `<style>
.regio-werk{grid-template-columns:repeat(2,1fr)}
.prijstabel{width:100%;border-collapse:collapse;font-size:15px}
.prijstabel th,.prijstabel td{text-align:left;padding:12px 10px;border-bottom:1px solid var(--lijn-2);vertical-align:top}
.prijstabel th{font-family:var(--mono,monospace);font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--grijs);font-weight:500}
.prijstabel td:first-child{font-weight:600;color:var(--wit)}
.prijstabel .bedrag{white-space:nowrap;font-weight:600;color:var(--wit)}
.prijstabel td{vertical-align:middle}.prijstabel .kies-cel{text-align:right;padding-right:0}.prijstabel .kies{justify-content:center;min-width:158px;box-sizing:border-box;white-space:nowrap}
.prijs-onder{margin:16px 0 0;font-size:14.5px;color:var(--tekst)}
.werkgebied{display:grid;grid-template-columns:1fr 1.3fr;gap:36px;align-items:start}
#kaart{position:relative;z-index:0;isolation:isolate;height:400px;border-radius:18px;overflow:hidden;background:#E8E6DF;border:1px solid var(--lijn-2)}
#kaart .leaflet-tile-pane{filter:grayscale(.85) brightness(1.06) contrast(.92)}
.speld{width:14px;height:14px;border-radius:50%;background:#0A0A0A;border:3px solid #FFD60A;box-shadow:0 1px 4px rgba(0,0,0,.4)}
.speld.thuis{width:22px;height:22px;background:#FFD60A;border-color:#0A0A0A}
.nap{margin:18px 0 0;font-size:15px;line-height:1.7}
.vraag-lijst{display:grid;grid-template-columns:1fr 1fr;gap:26px 40px}
.vraag-lijst h3{font-size:17px;margin:0 0 6px}
.vraag-lijst p{margin:0;font-size:15.5px;line-height:1.65}
.vraag-lijst a{color:inherit;text-decoration:underline;text-decoration-color:var(--geel);text-decoration-thickness:2px}
.review-arnhem{margin:0;max-width:760px}
.review-arnhem blockquote{margin:12px 0;font-size:19px;line-height:1.55;color:var(--wit)}
.review-arnhem figcaption{font-size:14px;color:var(--grijs)}
@media (max-width:900px){.werkgebied,.vraag-lijst{grid-template-columns:1fr}#kaart{height:320px}}
@media (max-width:640px){.regio-werk{grid-template-columns:1fr}.prijstabel .verberg{display:none}.prijstabel{font-size:14px}.prijstabel th,.prijstabel td{padding:10px 5px;white-space:nowrap}
.prijstabel,.prijstabel thead,.prijstabel tbody{display:block}.prijstabel tr{display:grid;grid-template-columns:1.2fr 1.25fr 1fr 1fr;border-bottom:1px solid var(--lijn-2)}.prijstabel th,.prijstabel td{border-bottom:0}.prijstabel thead .kies-cel{display:none}.prijstabel tbody .kies-cel{grid-column:1/-1;padding:4px 0 16px}.prijstabel .kies{display:flex}}
</style>`
// Kaart laadt pas als hij in beeld komt (Leaflet zelf gehost in /kaart/, OSM-tegels met grijsfilter, zie naslag lesson_kaart_tiles_carto_sleutel).
// Op een touchscherm niet slepen met één vinger (anders blijft de pagina hangen), wel de zoomknoppen.
const KAART_JS = `<script>(function(){var el=document.getElementById('kaart');if(!el)return;var P=${JSON.stringify(KAART_PUNTEN)};function start(){var c=document.createElement('link');c.rel='stylesheet';c.href='/kaart/leaflet.css?v=1';document.head.appendChild(c);var s=document.createElement('script');s.src='/kaart/leaflet.js?v=1';s.onload=function(){var aanraak=window.matchMedia&&matchMedia('(pointer: coarse)').matches;var m=L.map(el,{scrollWheelZoom:false,dragging:!aanraak,tap:false});L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap-bijdragers</a>'}).addTo(m);var g=[];P.forEach(function(p){var mk=L.marker([p[0],p[1]],{icon:L.divIcon({className:'',html:'<div class="speld'+(p[5]?' thuis':'')+'"></div>',iconSize:p[5]?[22,22]:[14,14],iconAnchor:p[5]?[11,11]:[7,7]}),title:p[2],zIndexOffset:p[5]?1000:0}).addTo(m);var t='<strong>'+p[2]+'</strong><br>'+p[3];if(p[4])t+='<br><a href="'+p[4]+'"'+(/^http/.test(p[4])?' target="_blank" rel="noopener"':'')+'>Bekijk</a>';mk.bindPopup(t);g.push([p[0],p[1]])});m.fitBounds(g,{padding:[24,24]})};document.body.appendChild(s)}if('IntersectionObserver' in window){var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){o.disconnect();start()}},{rootMargin:'300px'});o.observe(el)}else start()})()</script>`
function arnhemPagina(s) {
  const waTekst = `Hoi AP Digital, ik wil een website laten maken in ${s.naam}.`
  const gld = steden.filter(x => GELDERLAND.has(x.slug))
  const rest = steden.filter(x => x.slug !== s.slug && !GELDERLAND.has(x.slug))
  const plaatsen = ['Arnhem', ...gld.map(x => x.naam)]
  return pagina({
    pad: '/' + s.slug, titel: s.title, beschrijving: s.description, soort: 'inhoud', kopExtra: KAART_STIJL, voetExtra: KAART_JS,
    og: { titel: s.ogTitle, beschrijving: s.ogDescription },
    jsonld: [
      kruimelLd([['Diensten', '/diensten'], [`Website laten maken in ${s.naam}`, '/' + s.slug]]),
      ld({ '@type': 'Service', serviceType: `Website laten maken in ${s.naam}`, name: `Website laten maken ${s.naam}`, description: s.serviceDescription, provider: BEDRIJF, areaServed: plaatsen.map(n => ({ '@type': 'City', name: n })), url: `${SITE}/${s.slug}`,
        offers: maten.map(m => ({ '@type': 'Offer', name: m.naam, priceCurrency: 'EUR', price: m.getal, priceSpecification: { '@type': 'PriceSpecification', ...(m.vanaf ? { minPrice: m.getal } : { price: m.getal }), priceCurrency: 'EUR', valueAddedTaxIncluded: false } })) }),
      faqLd(ARNHEM_FAQ),
    ],
    body: `
<section class="pkop met-ruit">${ruit(KOP_VAKJES)}<div class="wrap">
  <div class="kruimel"><a href="${P.websites}">Websites</a><span>/</span>${s.naam}</div>
  <h1>Website laten maken in <span class="serif">${s.naam}</span></h1>
  <p class="kicker">${s.kicker}</p>
  <p class="lead">${s.lead}</p>
  <div class="knoppen-rij" style="margin-top:26px"><a class="knop" href="#offerte">Vraag een gratis offerte aan</a><a class="knop-2" href="${WA(waTekst)}" target="_blank" rel="noopener">WhatsApp ons</a><a class="knop-2" href="${TEL_HREF}">Bel ${TEL}</a></div>
  <ul class="feiten"><li>Startsite <strong>online in 2 dagen</strong></li><li>Vaste prijs <strong>vanaf €299</strong></li><li>Reactie binnen 1 werkdag</li><li>Gevestigd in <strong>Arnhem</strong></li></ul>
</div></section>

<section class="sectie smal licht" id="werk"><div class="wrap">
  <div class="sectie-kop"><div><div class="label">In de regio</div><h2 style="margin-top:12px">Wat we in en rond Arnhem <span class="serif">bouwden.</span></h2></div><a class="knop-2" href="/werk">Al ons werk</a></div>
  <div class="klein regio-werk">${REGIO_WERK.map(p => kaart(p, { rustig: true })).join('')}</div>
</div></section>

<section class="sectie smal"><div class="wrap">
  <figure class="review-arnhem"><div class="label geel">Review van een klant uit Arnhem</div><blockquote>“${REVIEWS.items[0][0].split('. ').slice(0, 2).join('. ')}.”</blockquote><figcaption>${REVIEWS.items[0][1]}, Google-review · ${sterRegel}</figcaption></figure>
</div></section>

<section class="sectie smal licht" id="prijzen"><div class="wrap">
  <div class="sectie-kop"><div><div class="label">Prijzen</div><h2 style="margin-top:12px">${s.prijs.kop}</h2></div><a class="knop-2" href="/prijzen#websites">Alle prijzen</a></div>
  <table class="prijstabel"><thead><tr><th>Maat</th><th>Prijs</th><th>Pagina's</th><th>Online in</th><th class="verberg">Teksten</th><td class="kies-cel"></td></tr></thead><tbody>${maten.map(m => `<tr><td>${m.naam}</td><td class="bedrag">${m.vanaf ? 'vanaf ' : ''}${m.prijs}</td><td>${m.rijen[0][1]}</td><td>${m.rijen[1][1]}</td><td class="verberg">${m.rijen[2][1]}</td><td class="kies-cel">${kies(sleutelVan(m.naam), { pagina: ARNHEM, klasse: 'knop-2' })}</td></tr>`).join('')}</tbody></table>
  <p class="prijs-onder">Prijzen excl. btw, vast vooraf. Een herdesign kost hetzelfde als een nieuwe site. ${naDeBouw.keuze} ${naDeBouw.inPakket}</p>
</div></section>

<section class="sectie smal"><div class="wrap">
  <div class="sectie-kop"><div><h2>Zo <span class="serif">werken we</span></h2></div></div>
  ${stappen}
</div></section>

<section class="sectie smal licht" id="werkgebied"><div class="wrap werkgebied">
  <div>
    <div class="label">Werkgebied</div>
    <h2 style="margin:12px 0 16px">Arnhem en <span class="serif">omgeving.</span></h2>
    <div class="prose"><p>AP Digital zit in Arnhem. ${LANGS} Verder loopt alles via telefoon, WhatsApp en mail, dus we bouwen ook voor bedrijven elders in Nederland.</p></div>
    <p class="nap"><strong>AP Digital</strong><br>6831 AT Arnhem, Gelderland<br><a class="tekst-link" href="${TEL_HREF}">${TEL}</a> · <a class="tekst-link" href="mailto:${MAIL}">${MAIL}</a><br>KVK 42080619</p>
    <ul class="stad-lijst" style="margin-top:20px">${gld.map(x => `<li><a href="/${x.slug}">${x.naam}</a></li>`).join('')}</ul>
  </div>
  <div id="kaart" role="region" aria-label="Kaart van Arnhem en omgeving met ons werk en de plaatsen waar we werken"></div>
</div></section>

<section class="sectie smal" id="vragen"><div class="wrap">
  <div class="sectie-kop"><div><div class="label">Vragen</div><h2 style="margin-top:12px">Veelgestelde vragen over een <span class="serif">website in Arnhem</span></h2></div></div>
  <div class="vraag-lijst">${ARNHEM_FAQ.map(([v, a]) => `<div><h3>${v}</h3><p>${a}</p></div>`).join('')}</div>
</div></section>
<section class="sectie smal licht" id="offerte"><div class="wrap twee">
  <div>
    <div class="label geel">Offerte</div>
    <h2 style="margin:12px 0 16px">${s.slot.kop}</h2>
    <p>Vertel kort wat je nodig hebt. Je hoort binnen 1 werkdag van ons, met een vaste prijs vooraf en zonder verkooppraatje. Heb je al een site? Zet de link erbij, dan kijken we er eerst naar.</p>
    ${contactRegels(waTekst)}
  </div>
  ${formulier({ knop: 'Vraag offerte aan', keuzes: false, stad: s.naam, vraag: 'Wat heb je nodig?', standaard: 'Website laten maken' })}
</div></section>

${vindbaarBlok}

<section class="sectie smal licht"><div class="wrap">
  <div class="label" style="margin-bottom:14px">Ook buiten Gelderland</div>
  <ul class="stad-lijst">${rest.map(x => `<li><a href="/${x.slug}">${x.naam}</a></li>`).join('')}<li><a href="/app-laten-maken-arnhem">App laten maken in Arnhem</a></li></ul>
</div></section>
`,
  })
}

// ---------- VIER STADSPAGINA'S MET EIGEN OPBOUW (go Alex 27-12-2026): Amstelveen, Doetinchem, Apeldoorn, Veenendaal ----------
// Teksten, blokken en eigen stijl staan in steden-eigen.mjs. Opmaak van de dienstpagina's (site.css); wat alleen hier nodig is staat in de
// pagina zelf, zodat site.css en dus de andere pagina's gelijk blijven. Bovenaan een volle gele knop naar het formulier (wens Alex 27-12-2026), alleen op deze vier; de dienstpagina's houden de randknop.
const EIGEN = stedenEigen({ kies, duo, webshop, maten, appMaten, WERK: WERK_SITES, UUR })
function stadEigen(s, e) {
  const waTekst = `Hoi AP Digital, ik wil een website laten maken in ${s.naam}.`
  const naam = `Website laten maken in ${s.naam}`
  return pagina({
    pad: '/' + s.slug, actief: 'diensten', sub: true, titel: `${naam}, vanaf ${maten[0].prijs} | AP Digital`, beschrijving: e.beschrijving,
    kopExtra: `<style>${e.stijl}</style>`,
    jsonld: [
      kruimelLd([['Website laten maken', P.websites], [naam, '/' + s.slug]]),
      ld({ '@type': 'Service', serviceType: 'Website laten maken', name: naam, description: e.dienst, provider: BEDRIJF, areaServed: { '@type': 'City', name: s.naam }, url: `${SITE}/${s.slug}`,
        offers: e.offers.map(([n, p]) => aanbodLd(n, p, { vanaf: !maten.some(x => x.naam === n && !x.vanaf) || (n === 'Website' && p === maten[0].getal) })) }),
      faqLd(e.faq),
    ],
    body: `
<section class="paginakop met-ruit">${ruit(e.kopNaast ? [] : KOP_VAKJES)}<div class="wrap${e.kopNaast ? ' kop-twee' : ''}">
  <div><p class="terug"><a href="${P.websites}">Website laten maken</a></p>
    <h1>Website laten maken in <span class="serif">${s.naam.replace(' ', '&nbsp;')}</span></h1>
    <p class="intro">${e.intro}</p>
    <p class="los"><a class="knop" href="#offerte">${e.knop}</a></p>
  </div>${e.kopNaast || ''}
</div></section>
${e.blokken.join('\n')}
<section class="sectie licht" id="vragen"><div class="wrap">
  <h2 data-in>${e.faqKop}</h2>
  <div class="vragen-open">${e.faq.map(([v, x]) => `<div data-in><h3>${v}</h3><p>${x}</p></div>`).join('')}</div>${e.faqOnder ? `
  <p class="noot">${e.faqOnder}</p>` : ''}
</div></section>
<section class="sectie" id="offerte"><div class="wrap"><div class="contact">
  <div data-in><h2>${e.slot[0]}</h2><p class="onder-kop">${e.slot[1]}</p>
    <div class="direct"><a href="${TEL_HREF}"><small>Bellen</small>${TEL}</a><a href="${WA(waTekst)}" target="_blank" rel="noopener"><small>WhatsApp</small>Stuur een bericht</a><a href="mailto:${MAIL}"><small>Mail</small>${MAIL}</a></div>
    <p style="margin-top:28px">${sterRegel}</p></div>
  <div class="formkaart" data-in>
    <form class="form" id="contactForm" novalidate>
      <input type="hidden" id="pakket" name="pakket" value=""><input type="hidden" id="abo" name="abo" value="">
      <input type="hidden" id="stad" name="stad" value="${s.naam}"><input type="hidden" id="looking_for" name="looking_for" value="Website laten maken">
      <input type="checkbox" name="botcheck" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
      <div id="formFields" class="form">
        <div class="rij"><label class="veld">Naam<input id="name" name="name" autocomplete="name" required><span class="veld-fout">Vul je naam in</span></label><label class="veld">Bedrijf<input id="company" name="company" autocomplete="organization"></label></div>
        <div class="rij"><label class="veld">Telefoon<input id="phone" name="phone" type="tel" autocomplete="tel"></label><label class="veld">E-mail<input id="email" name="email" type="email" autocomplete="email"><span class="veld-fout">Vul een e-mailadres of telefoonnummer in</span></label></div>
        <label class="veld">Je bericht<textarea id="message" name="message" rows="4"></textarea></label>
        <div><button class="knop" type="submit">Versturen</button><p class="privacy-regel">We gebruiken je gegevens alleen om contact met je op te nemen. Zie ons <a href="/privacy">privacybeleid</a>.</p></div>
      </div>
      <div class="form-success" id="formSuccess" role="status"><h2>Verstuurd. Bedankt!</h2><p>We reageren binnen 1 werkdag, meestal sneller.</p></div>
    </form>
  </div>
</div></div></section>`,
  })
}

// ---------- APP LATEN MAKEN ARNHEM ----------
const appArnhemFaq = [
  ['Web-app of een echte app in de App Store?', 'Voor de meeste bedrijven is een web-app de slimste keuze. Die werkt op iPhone, Android en desktop vanuit een en dezelfde code, en je kunt hem op het startscherm zetten als een gewone app. Een native app in de App Store is alleen nodig bij zware eisen zoals offline gebruik of camera- en sensorfuncties. We adviseren eerlijk welke kant het op moet, voordat je iets bouwt.'],
  ['Wat kost een app laten maken?', `${APP_KORT} ${APP_VAST} Beheer per maand hoort erbij: €99 bij een tool op maat en €249 bij een app op maat. Zie <a class="tekst-link" href="/prijzen#apps">de drie maten</a>.`],
  ['Hoe lang duurt het om een app te bouwen?', `${appBelofte} Een tool op maat is in 1 tot 2 weken klaar, een app op maat in 4 tot 6 weken. Software op maat plannen we in overleg.`],
  ['Kan de app koppelen met mijn bestaande software?', 'Ja. We koppelen aan systemen die je al gebruikt, zoals je boekhouding, agenda, e-mail of een bestaande database. Zo hoef je niets dubbel in te voeren en blijft alles op een plek kloppen.'],
  ['Werken jullie ook buiten Arnhem?', 'Ja, heel Nederland. We werken remote, dus locatie maakt niet uit. Voor klanten in de regio Arnhem, Ede, Nijmegen en Wageningen komen we ook gewoon langs.'],
]
const appArnhem = pagina({
  pad: '/app-laten-maken-arnhem',
  titel: 'App laten maken of ontwikkelen in Arnhem | AP Digital',
  beschrijving: 'App laten maken of ontwikkelen in Arnhem? AP Digital uit Arnhem bouwt web-apps, klantportalen en interne tools. Tool op maat vanaf €1.500, app op maat vanaf €5.000.',
  soort: 'inhoud',
  jsonld: [dienstLd('App laten maken in Arnhem', 'Web-apps, klantenportalen en interne tools voor ondernemers in Arnhem en omgeving, gebouwd rond het proces dat beter moet. Tool op maat vanaf 1.500 euro, app op maat vanaf 5.000 euro.', '/app-laten-maken-arnhem', { areaServed: { '@type': 'City', name: 'Arnhem' } }), faqLd(appArnhemFaq), kruimelLd([['Diensten', '/diensten'], ['App laten maken in Arnhem', '/app-laten-maken-arnhem']])],
  body: `
<section class="pkop met-ruit">${ruit(KOP_VAKJES)}<div class="wrap">
  <div class="kruimel"><a href="${P.apps}">Apps</a><span>/</span>Arnhem</div>
  <h1>App laten maken in Arnhem die een proces <span class="serif">echt simpeler maakt.</span></h1>
  <p class="lead">AP Digital ontwikkelt apps vanuit Arnhem. Voor ondernemers in Arnhem en omgeving die een handmatig proces willen automatiseren of klanten een eigen portaal willen geven. Geen dure app die niemand opent, maar een tool die je elke dag gebruikt. We adviseren eerlijk welke kant het op moet voordat je iets bouwt.</p>
  <div class="knoppen-rij" style="margin-top:26px"><a class="knop" href="/contact?over=apps">Plan een gratis kennismaking</a><a class="knop-2" href="#werk">Bekijk voorbeelden</a></div>
</div></section>

<section class="sectie smal licht"><div class="wrap twee">
  <div><div class="label">Herken je dit?</div><h2 style="margin-top:12px">Waar de meeste app-plannen <span class="serif">op vastlopen.</span></h2><p style="margin-top:16px">Veel ondernemers lopen al een tijd rond met een idee, maar de drempel is hoog. Vaak terecht, want de meeste app-trajecten gaan op een van deze punten mis.</p></div>
  <ul class="vinklijst" style="grid-template-columns:1fr">
    <li><strong style="color:var(--wit)">Te zwaar opgezet.</strong> Een bureau begint meteen over een native app, terwijl een eenvoudige web-app hetzelfde probleem oplost voor een fractie van de prijs.</li>
    <li><strong style="color:var(--wit)">Het proces blijft handmatig.</strong> Offertes, planning of voorraad gaan nog via Excel, papier en losse appjes. Fouten en dubbel werk sluipen erin.</li>
    <li><strong style="color:var(--wit)">Geen idee waar te beginnen.</strong> Wel een idee, maar geen technische partner die meedenkt over wat haalbaar en betaalbaar is.</li>
    <li><strong style="color:var(--wit)">Gebouwd en daarna stil.</strong> De app is af, maar er is niemand die hem onderhoudt of meegroeit als het bedrijf verandert.</li>
  </ul>
</div></section>

<section class="sectie smal"><div class="wrap">
  <div class="sectie-kop"><div><div class="label">Wat wij anders doen</div><h2 style="margin-top:12px">Eerst het proces, <span class="serif">dan de app.</span></h2></div></div>
  <div class="drie">
    <div><div class="nr">01</div><h3>Web-app, tenzij het echt anders moet</h3><p>Werkt op iPhone, Android en desktop vanuit een code. Op het startscherm te zetten als een gewone app, zonder App Store-gedoe.</p></div>
    <div><div class="nr">02</div><h3>Eerst het proces, dan de app</h3><p>We kijken naar wat je nu handmatig doet en automatiseren juist dat. Geen functies die er goed uitzien maar niemand gebruikt.</p></div>
    <div><div class="nr">03</div><h3>Vaste prijs vooraf</h3><p>Je weet wat het kost voordat we beginnen. Geen open eind, geen verrassingen op de factuur.</p></div>
    <div><div class="nr">04</div><h3>Getest op een echte werkvloer</h3><p>Onze apps draaien elke dag bij Jacobs Heteren, met kantoor, planners en de ploeg op de weg. Wat niet handig werkt, horen we meteen.</p></div>
    <div><div class="nr">05</div><h3>Snel een eerste werkende versie</h3><p>Liever snel iets dat draait en daarna uitbouwen op basis van de praktijk, dan een dik plan vooraf.</p></div>
    <div><div class="nr">06</div><h3>Onderhoud en doorontwikkeling</h3><p>Via een maandabonnement houden we de app actueel en bouwen we mee als je bedrijf verandert.</p></div>
  </div>
</div></section>

<section class="sectie smal licht" id="werk"><div class="wrap">
  <div class="sectie-kop"><div><div class="label">Voorbeelden</div><h2 style="margin-top:12px">Apps die we <span class="serif">bouwden.</span></h2></div><a class="knop-2" href="${P.apps}">Meer over apps</a></div>
  <div class="cases">${['kassa', 'occasioniq'].map(id => kaart(proj(id))).join('')}</div>
</div></section>

<section class="sectie smal"><div class="wrap twee">
  <div><h2 style="margin:0 0 16px">Apps die we <span class="serif">vaak bouwen</span></h2><p>Tools die intern tijd besparen of klanten beter bedienen. Ook benieuwd naar een nieuwe site? Kijk dan bij <a class="tekst-link" href="/websites-laten-maken-arnhem">websites laten maken in Arnhem</a> of het <a class="tekst-link" href="/diensten">dienstenoverzicht</a>.</p></div>
  <ul class="vinklijst">
    <li>Klantenportaal met eigen login en dossier</li><li>Intern dashboard voor planning of voorraad</li><li>Urenregistratie en werkbonnen</li><li>Offerte- of aanvraagtool met automatische mail</li><li>Boekings- of reserveringssysteem</li><li>Koppeling tussen systemen die nu los staan</li><li>Veilige login en gebruikersrollen</li><li>Hosting, onderhoud en updates</li>
  </ul>
</div></section>

<section class="sectie smal licht"><div class="wrap">
  <div class="sectie-kop"><div><div class="label">Hoe het werkt</div><h2 style="margin-top:12px">In vier stappen</h2></div></div>
  <ol class="stappen">
    <li class="stap"><div class="nr">01</div><h3>Kennismaking</h3><p>We bespreken het proces dat beter moet en kijken of een app de juiste oplossing is. Soms is het antwoord eerlijk gezegd nee.</p></li>
    <li class="stap"><div class="nr">02</div><h3>Voorstel met vaste prijs</h3><p>Je krijgt een helder voorstel: wat we bouwen, wat het kost en wanneer het klaar is.</p></li>
    <li class="stap"><div class="nr">03</div><h3>Bouwen in stappen</h3><p>Eerst een werkende versie voor het belangrijkste proces, daarna uitbouwen op basis van wat in de praktijk werkt.</p></li>
    <li class="stap"><div class="nr">04</div><h3>Live en onderhoud</h3><p>De app gaat live, wij houden hem draaiend en bouwen mee als je bedrijf groeit.</p></li>
  </ol>
</div></section>
${faqBlok(appArnhemFaq, 'Veel gestelde vragen')}
${ctaBand('Een idee dat je al een tijd <span class="serif">uitstelt?</span>', 'Leg het in een kort gesprek voor. We zeggen eerlijk of een app de moeite waard is. Daarna krijg je een vaste prijs op papier.', '/contact?over=apps', true)}
`,
})


// ---------- OUDE PAGINA'S IN NIEUWE KOP, VOET EN STIJL ----------
// Tekstfixes voor alle oude pagina's (ook in JSON-LD en meta). Elke regel: [zoek, vervang, waarom].
const FIXES = [
  [/href="\/webshops"/g, `href="${P.websites}"`, '/webshops krijgt een 301 naar /websites-laten-maken'],
  [/href="\/horeca-websites"/g, 'href="/restaurant-websites"', '/horeca-websites krijgt een 301 naar /restaurant-websites'],
  [/De nieuwe site is te bekijken op <a href="\/casa5\/?">apdigital\.nl\/casa5<\/a>\. Op het eigen domein staat op dit moment nog de oude site\./g, 'De nieuwe site staat inmiddels live op <a href="https://casa5.nl/">casa5.nl</a>.', 'Casa 5 staat live op casa5.nl (go Alex 13-11)'],
  [/(href="|"url": ")(https:\/\/apdigital\.nl)?\/casa5\/?"/g, '$1https://casa5.nl/"', 'Casa 5 staat live op casa5.nl, /casa5 is een 301 (go Alex 13-11)'],
  [/href="\/diensten#websites"/g, `href="${P.websites}"`, 'pijlerpagina Websites'],
  [/href="https:\/\/apdigital\.nl\/webshops"/g, `href="${SITE}${P.websites}"`, '301'],
  [/href="(https:\/\/apdigital\.nl)?\/marketing-fit"([^>]*)>apdigital\.nl\/marketing-fit</g, 'href="https://marketing-fit.nl/"$2>marketing-fit.nl<', 'Marketing Fit staat live op eigen domein'],
  [/href="(https:\/\/apdigital\.nl)?\/marketing-fit"/g, 'href="https://marketing-fit.nl/"', 'Marketing Fit staat live op eigen domein'],
  [/Een web-app of klantportaal start vanaf 2\.500 euro\./g, 'Een app op maat is er vanaf 1.500 euro voor een tool en vanaf 5.000 euro voor een app waar je team in werkt.', 'lijn C, vastgesteld door Alex 13-11'],
  [/Webshops en maatwerk op offerte, web-apps vanaf 2\.500 euro/g, 'Webshops en ander maatwerk vanaf 2.500 euro, apps op maat vanaf 1.500 euro', 'lijn B en lijn C (13-11)'],
  [/web-apps starten vanaf 2\.500 euro/g, 'apps op maat zijn er vanaf 1.500 euro', 'lijn C, vastgesteld door Alex 13-11'],
  // Besluit Alex 05-11: hosting en domein zitten niet bij de websiteprijs, die regelen we apart.
  [/ Hosting en domein voor het eerste jaar zitten erbij in\./g, ' Hosting en domein regelen we apart, bijvoorbeeld via <a href="/onderhoud-en-hosting">onderhoud en hosting</a>.', 'hosting/domein apart (besluit Alex 05-11)'],
  [/<li>Hosting, domein en SSL eerste jaar inbegrepen<\/li>/g, `<li>${OH_LINK(KEUZE)} Het domein regelen we apart</li>`, 'hosting/domein apart (besluit Alex 05-11), hosting is een keuze uit twee, Online houden zit in een maandpakket (besluiten Alex 12-11)'],
  [/Logo, foto, tekst, contactformulier, hosting en domein eerste jaar inbegrepen\./g, 'Logo, foto, tekst en contactformulier. Hosting en domein regelen we apart.', 'hosting/domein apart (besluit Alex 05-11)'],
  [/\s*<li>Hosting voor het eerste jaar, vanaf jaar 2 vaak rond 12 tot 18 euro per maand\.<\/li>\s*<li>Domeinregistratie voor het eerste jaar, daarna ongeveer 12 euro per jaar\.<\/li>/g, '\n      <li>Hosting en domein zitten niet in de pakketprijs. Die regelen we apart, bijvoorbeeld via <a href="/onderhoud-en-hosting">onderhoud en hosting</a>.</li>', 'hosting/domein apart (besluit Alex 05-11)'],
  [/Bij elk pakket dat we leveren zitten een paar zaken standaard inbegrepen\. Dat scheelt verrassingen achteraf\./g, 'Bij elk pakket zitten een paar zaken standaard, en één ding regelen we apart. Dat scheelt verrassingen achteraf.', 'hosting/domein apart (besluit Alex 05-11)'],
  [/Is hosting en domein bij de prijs inbegrepen\?/g, 'Zitten hosting en domein bij de prijs?', 'hosting/domein apart (besluit Alex 05-11)'],
  [/Bij ons zit hosting en domein voor het eerste jaar standaard in elk pakket\. Vanaf jaar 2 reken je op ongeveer 12 tot 30 euro per maand voor hosting en 12 euro per jaar voor je domein\./g, `Nee. Hosting en domein zitten niet in de bouwprijs. Online houden kost 49 euro per maand en daar zit de hosting in, zie <a href="/onderhoud-en-hosting">onderhoud en hosting</a>. Het domein regelen we apart. Je mag de hosting ook zelf regelen. ${ZELF_GRENS_EURO}`, 'hosting/domein apart (besluit Alex 05-11), maandbedrag is een keuze (besluit Alex 12-11)'],
  [/ Hosting en domein zitten het eerste jaar in elk pakket\./g, ` ${OH_LINK(KEUZE_EURO)} Het domein regelen we apart.`, 'hosting/domein apart (besluit Alex 05-11), hosting is een keuze uit twee, Online houden zit in een maandpakket (besluiten Alex 12-11)'],
  [/ Hosting en domein eerste jaar inbegrepen\./g, ' Hosting en domein regelen we apart.', 'hosting/domein apart (besluit Alex 05-11)'],
  // Voorwaarden art. 8 (juridisch, concept ter goedkeuring Alex voor livegang).
  [/<p>Bij elk pakket is hosting en domein voor één jaar inbegrepen\. Na het eerste jaar kan de klant kiezen:<\/p>\s*<ul>\s*<li>Doorlopende hosting via AP Digital tegen jaartarief \(op aanvraag\)<\/li>\s*<li>Zelf overnemen van hosting en domein, met technische ondersteuning bij overdracht<\/li>\s*<\/ul>/g, '<p>Hosting en domein vallen niet onder de prijs van een website of pakket en worden apart geregeld. De klant kan kiezen:</p>\n      <ul>\n        <li>Hosting en domein via AP Digital, met een maandabonnement of tegen een tarief op aanvraag</li>\n        <li>Hosting en domein zelf afnemen bij een partij naar keuze, met technische ondersteuning van AP Digital bij het koppelen van de website</li>\n      </ul>', 'voorwaarden art. 8 (besluit Alex 05-11, ter goedkeuring)'],
  // Voorwaarden art. 7 versie 1.2 (go Alex 10-11, bron vault Areas/AP Digital/voorwaarden-art7-concept.md).
  [/<h2>7\. Eigendomsrecht en gebruik<\/h2>\s*<p>Na volledige betaling ontvangt de klant het gebruiksrecht[\s\S]*?<p>AP Digital mag het project gebruiken in haar portfolio, tenzij de klant hier schriftelijk bezwaar tegen maakt\.<\/p>/g, `<h2>7. Eigendom en gebruik</h2>
      <p>7.1 Na volledige betaling is van de klant: de website of app die voor hem is gemaakt, de teksten, foto's en ander materiaal dat voor hem is gemaakt, de pagina's en content uit een maandpakket, de rapporten en zijn eigen gegevens.</p>
      <p>7.2 AP Digital blijft eigenaar van haar eigen bouwstenen: templates, generatoren, meet- en rapportsystemen, en code en onderdelen die AP Digital bij meerdere klanten gebruikt. De klant krijgt een blijvend gebruiksrecht op deze bouwstenen voor zover ze in zijn eigen website of app zitten. Hij mag ze niet los doorverkopen of in een ander product gebruiken.</p>
      <p>7.3 Bij maatwerksoftware (een app of automatisering) krijgt de klant na volledige betaling de broncode van zijn eigen toepassing. AP Digital mag dezelfde bouwstenen en kennis gebruiken voor andere opdrachten.</p>
      <p>7.4 Stopt de samenwerking, dan levert AP Digital op verzoek binnen 14 dagen de bestanden van de website of app, de content en de laatste rapporten aan. Hosting en domein dragen we over zoals in artikel 8 staat. Extra werk bij de overdracht, zoals verhuizen naar een andere partij, rekenen we tegen ons uurtarief.</p>
      <p>7.5 De klant blijft verantwoordelijk voor het materiaal dat hij zelf aanlevert (teksten, foto's, logo's). Bij geschillen over auteursrecht op dat materiaal is de klant aansprakelijk.</p>
      <p>7.6 AP Digital mag het project gebruiken in haar portfolio, tenzij de klant hier schriftelijk bezwaar tegen maakt.</p>`, 'voorwaarden art. 7 v1.2 (go Alex 10-11)'],
  // Blogs gelijk met art. 7 v1.2: eigendom na volledige betaling, bestanden op verzoek binnen 14 dagen, hosting en domein volgens art. 8.
  [/<li>Volledig eigenaarschap\. De site is van jou, je zit niet vast aan ons\.<\/li>/g, '<li>Eigendom na betaling. Na volledige betaling is de site van jou, je zit niet vast aan ons.</li>', 'gelijk met voorwaarden art. 7 v1.2'],
  [/<li>Volledig eigenaarschap, geen lock in\.<\/li>/g, '<li>Na volledige betaling is de site van jou, geen lock in.</li>', 'gelijk met voorwaarden art. 7 v1.2'],
  [/Ja\. Je krijgt de bronbestanden, hosting en domein op jouw naam\. Je zit nergens aan vast en kan altijd wisselen\./g, 'Ja, na volledige betaling is de site van jou. Stop je met ons, dan leveren we op verzoek binnen 14 dagen de bestanden aan. Je zit nergens aan vast en kan altijd wisselen.', 'gelijk met voorwaarden art. 7 v1.2'],
  [/Bij ons altijd, ja\. Je site is van jou\. Wij geven toegang tot hosting, domein en bronbestanden zodat je nooit vastzit aan ons\./g, 'Ja. Na volledige betaling is je site van jou. Stop je met ons, dan leveren we op verzoek binnen 14 dagen de bestanden aan, zodat je nooit vastzit aan ons.', 'gelijk met voorwaarden art. 7 v1.2'],
  // Komt alleen voor in voorwaarden.html.
  [/<div class="updated">Versie 1\.0, 4 mei 2026<\/div>/g, '<div class="updated">Versie 1.4, 16 november 2026</div>', 'voorwaarden v1.4 (go Alex 16-11-2026 "Meteen live")'],
  [/\s*[—–]\s*/g, ', ', 'geen em-dashes'],
]
const FIX_LOG = {}
function fix(html, f) {
  for (const [re, nieuw, waarom] of FIXES) {
    const n = (html.match(re) || []).length
    if (n) { FIX_LOG[f] = FIX_LOG[f] || []; FIX_LOG[f].push(`${n}x ${waarom}`) }
    html = html.replace(re, nieuw)
  }
  return html
}
const PAGINA_FIXES = {
  // Voorwaarden versie 1.4 (go Alex 16-11-2026, letterlijk "Meteen live", bewust zonder jurist). Bron: vault
  // Areas/AP Digital/voorwaarden-1.4-concept.md. De hele tekst staat in _bron/voorwaarden-1.4.html en vervangt artikel 1 t/m 14.
  // Dat bestand is ook de bron voor de PDF in apdigital/offerte-sjabloon/.
  'voorwaarden.html': [
    [/<h2>1\. Definities<\/h2>[\s\S]*?<h2>14\. Contact<\/h2>[\s\S]*?<\/ul>/, readFileSync(join(D, 'voorwaarden-1.4.html'), 'utf8').trim(), 'voorwaarden v1.4, artikel 1 t/m 14 (go Alex 16-11-2026)'],
  ],
}
function paginaFix(html, f) {
  for (const [o, nieuw, waarom, aantal = 1] of PAGINA_FIXES[f] || []) {
    const stukken = typeof o === 'string' ? html.split(o) : html.split(o)
    const n = stukken.length - 1
    if (n !== aantal) throw new Error(`${f}: ${n}x gevonden, verwacht ${aantal}: ${String(o).slice(0, 90)}`)
    html = stukken.join(nieuw)
    FIX_LOG[f] = FIX_LOG[f] || []; FIX_LOG[f].push(`${n}x lijn B: ${waarom}`)
  }
  return html
}
// oklch-kleuren uit de oude stijlregels omzetten naar de huisstijl (grijs of geel).
function oklchNaar(css) {
  return css.replace(/oklch\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)\s*(?:\/\s*([\d.]+))?\s*\)/g, (_, L, C, h, a) => {
    const alfa = a === undefined ? 1 : +a
    if (+C > 0.08) return `rgba(255,214,10,${alfa})`
    const y = Math.pow(+L, 3), s = y <= 0.0031308 ? 12.92 * y : 1.055 * Math.pow(y, 1 / 2.4) - 0.055
    const g = Math.max(0, Math.min(255, Math.round(s * 255)))
    return alfa === 1 ? `rgb(${g},${g},${g})` : `rgba(${g},${g},${g},${alfa})`
  })
}
function stijlOmzetten(css) {
  css = oklchNaar(css)
  css = css.replace(/'JetBrains Mono',\s*monospace/g, 'var(--mono)').replace(/'Space Grotesk',\s*[^;]*;/g, 'var(--sans);')
  // De oude kop stond vast bovenin; de nieuwe staat in de stroom. Grote padding-top bovenaan terugbrengen.
  css = css.replace(/padding:\s*(\d{3})px/g, (_, n) => `padding: ${Math.max(40, +n - 84)}px`)
  css = css.replace(/padding-top:\s*(\d{3})px/g, (_, n) => `padding-top: ${Math.max(40, +n - 84)}px`)
  return css
}
// Oude pagina's die blijven: alleen privacy en voorwaarden (inhoud uit _bron/oud/, met de vaste tekstfixes).
const OUDE_PAGINAS = {
  'voorwaarden.html': { pad: '/voorwaarden', actief: '' },
  'privacy.html': { pad: '/privacy', actief: '' },
}

function oudePagina(f, { pad, actief }) {
  let h = paginaFix(fix(oud(f), f), f)
  const pak = re => (h.match(re) || [, ''])[1]
  const titel = pak(/<title>([^<]*)<\/title>/)
  const beschrijving = pak(/<meta name="description" content="([^"]*)"/)
  const ogTitel = pak(/<meta property="og:title" content="([^"]*)"/)
  const ogBeschrijving = pak(/<meta property="og:description" content="([^"]*)"/)
  const ogType = pak(/<meta property="og:type" content="([^"]*)"/)
  const jsonld = h.match(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g) || []
  const kopStijl = (h.slice(0, h.indexOf('</head>')).match(/<style>[\s\S]*?<\/style>/g) || []).map(stijlOmzetten).join('\n')
  // Inhoud: van het begin van de hoofdinhoud tot de oude voet.
  let s = h.indexOf('<a id="main"'); if (s < 0) s = h.indexOf('<main'); if (s < 0) throw new Error('geen begin in ' + f)
  let e = h.indexOf('<!-- SITE FOOTER'); if (e < 0 || e < s) e = h.indexOf('<footer'); if (e < 0 || e < s) e = h.indexOf('<script', s)
  let inhoud = h.slice(s, e)
  inhoud = inhoud.replace(/<a id="main"[^>]*><\/a>/, '')
    .replace(/<\/?main[^>]*>/g, '')
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<div class="loc-sticky-cta"[\s\S]*?<\/div>/g, '')
    .replace(/<div class="(cursor-dot|scroll-prog)[^"]*"[^>]*><\/div>/g, '')
    .replace(/<div[^>]*id="(cursorDot|scrollProg)"[^>]*><\/div>/g, '')
    .replace(/<style>[\s\S]*?<\/style>/g, m => stijlOmzetten(m))
    .replace('<section id="legal">', `<section id="legal" class="met-ruit">${ruit()}`)
  return pagina({ pad, titel, beschrijving, actief, soort: 'inhoud', og: { titel: ogTitel, beschrijving: ogBeschrijving, type: ogType || 'website' }, jsonld, kopExtra: kopStijl, body: `<div class="oud">\n${inhoud.trim()}\n</div>` })
}

// ---------- VERVALLEN PAGINA'S: 301 EN LINKS (besluit Alex 07-12-2026) ----------
// Elke vervallen pagina krijgt een 301 naar de beste van de vijf nieuwe pagina's (.html en slash erachter komen via de 308 van Vercel).
// De bouw schrijft deze lijst zelf in vercel.json (de overige redirects en rewrites blijven staan).
const VERVALLEN = {
  portfolio: '/werk', 'case-casa5': '/werk', 'case-marketing-fit': '/werk', 'bb-websites': '/werk', 'case-rubens': '/werk', 'case-devide': '/werk',
  pakketten: '/prijzen', webshops: '/webshop-laten-maken', 'onderhoud-en-hosting': '/prijzen', 'restaurant-websites': '/prijzen', 'horeca-websites': '/prijzen', 'website-redesign': '/prijzen',
  'software-en-automatisering': '/diensten', websites: '/websites-laten-maken',
  over: '/contact', 'gratis-check': '/contact', 'gratis-concept': '/contact',
  blog: '/',
  'blog-casa5-in-5-dagen-live': '/werk', 'blog-restaurant-website-voorbeelden': '/werk',
  'blog-wat-kost-een-website-laten-maken': '/prijzen', 'blog-moderne-website-vs-oude-website': '/prijzen',
  'blog-waarom-lokale-bedrijven-slechte-websites-hebben': '/diensten', 'blog-waarom-snelheid-belangrijk-is': '/diensten', 'blog-waarom-snelle-websites-meer-aanvragen-opleveren': '/diensten',
  'blog-website-laten-maken-arnhem': '/diensten', 'blog-website-laten-maken-of-zelf-bouwen': '/diensten',
  // 13 stadspagina's doorgestuurd (go Alex 27-12-2026). Hun teksten staan in de git-geschiedenis van steden.json (t/m 15988aa).
  ...Object.fromEntries(['alkmaar', 'almere', 'amersfoort', 'amsterdam', 'breda', 'den-bosch', 'eindhoven', 'groningen', 'hilversum', 'leiden', 'oss', 'utrecht', 'zwolle'].map(x => ['websites-laten-maken-' + x, '/websites-laten-maken'])),
}
// Interne links mogen preciezer dan de 301: naar het juiste blok op de nieuwe pagina.
const LINK_PRECIES = {
  pakketten: '/prijzen#websites', 'onderhoud-en-hosting': '/prijzen#websites', 'website-redesign': '/prijzen#websites',
  'software-en-automatisering': '/apps-laten-maken',
}
const HERLINK_LOG = {}
// Zet links in href en in JSON-LD (url, item, @id) naar vervallen pagina's om naar de nieuwe. Een breadcrumb krijgt nooit een #.
function herlink(html, f) {
  return html.replace(/(href="|"(?:url|item|@id)": ")(https:\/\/apdigital\.nl)?\/([a-z0-9-]+)(?:\.html)?\/?(#[^"]*)?(\?[^"#]*)?"/g, (m, voor, abs, slug, anker = '', vraag = '') => {
    if (!(slug in VERVALLEN)) return m
    let doel = LINK_PRECIES[slug] || VERVALLEN[slug]
    if (voor !== 'href="') doel = doel.replace(/#.*$/, '')
    HERLINK_LOG[f] = (HERLINK_LOG[f] || 0) + 1
    return `${voor}${abs ? SITE : ''}${doel}"`
  })
}

// ---------- CSS ----------
// site.css = lettertypes + basis (kop, voet, bolletje) + ontwerp v2. inhoud.css = lettertypes + basis + de vorige opmaak
// zonder de oude kop, voet, vaste balk en homepage-onderdelen. Twee bestanden, zodat oude en nieuwe klassen (.knop, .wrap,
// .drie) elkaar niet raken.
const OUD_WEG = /(^|[\s>+~(])\.(kop|logo|nav|hamburger|voet|vast-cta|skip-link|machine|m-[\w-]+|tape|hero2|hero-rechts|kies-[\w-]*)(?![\w-])/
function selectorsSplitsen(s) { const uit = []; let d = 0, b = ''; for (const c of s) { if (c === '(') d++; if (c === ')') d--; if (c === ',' && !d) { uit.push(b); b = '' } else b += c } uit.push(b); return uit.map(x => x.trim()).filter(Boolean) }
function cssFilter(css) {
  css = css.replace(/\/\*[\s\S]*?\*\//g, '')
  let uit = '', i = 0
  while (i < css.length) {
    const open = css.indexOf('{', i)
    if (open < 0) break
    const kop = css.slice(i, open).trim()
    let d = 1, j = open + 1
    while (j < css.length && d) { if (css[j] === '{') d++; else if (css[j] === '}') d--; j++ }
    const binnen = css.slice(open + 1, j - 1)
    i = j
    if (/^@font-face/.test(kop)) continue
    if (/^@(media|supports)/.test(kop)) { const r = cssFilter(binnen); if (r.trim()) uit += `${kop}{${r}}\n`; continue }
    if (/^@/.test(kop)) { uit += `${kop}{${binnen}}\n`; continue }
    const houden = selectorsSplitsen(kop).filter(s => !OUD_WEG.test(s))
    if (houden.length) uit += `${houden.join(',')}{${binnen.trim()}}\n`
  }
  return uit
}
const cssLees = f => readFileSync(join(D, f), 'utf8')
writeFileSync(join(ROOT, 'site.css'), `/* AP Digital, ontwerp v2 (07-12-2026). Gegenereerd door _bron/build.mjs, niet met de hand bewerken. */\n${cssLees('css/fonts.css')}\n${cssLees('css/basis.css')}\n${cssLees('css/v2.css')}`)
writeFileSync(join(ROOT, 'inhoud.css'), `/* AP Digital, stadspagina's en juridisch (07-12-2026). Gegenereerd door _bron/build.mjs, niet met de hand bewerken. */\n${cssLees('css/fonts.css')}\n${cssLees('css/basis.css')}\n${cssFilter(cssLees('oud-site.css'))}\n${cssLees('css/inhoud-licht.css')}`)
// De keuzes uit data.mjs gaan bij de bouw in site.js, zodat knop en formulier uit dezelfde lijst komen.
const SITE_JS = cssLees('site.js')
if (SITE_JS.split('/*KEUZES*/{}').length !== 2 || SITE_JS.split('/*ONDERWERPEN*/{}').length !== 2) throw new Error('site.js: plek voor de keuzes niet gevonden')
writeFileSync(join(ROOT, 'site.js'), SITE_JS.replace('/*KEUZES*/{}', JSON.stringify(Object.fromEntries(Object.entries(keuzes).map(([k, v]) => [k, v[0]])))).replace('/*ONDERWERPEN*/{}', JSON.stringify(onderwerpen)))

// ---------- schrijven ----------
const pages = {
  'index.html': home,
  'diensten.html': diensten,
  'prijzen.html': prijzen,
  'werk.html': werk,
  'contact.html': contact,
  'vindbaar-in-google-en-ai.html': vindbaar,
  'websites-laten-maken.html': websitesPagina,
  'apps-laten-maken.html': appsPagina,
  'processen-automatiseren.html': autoPagina,
  'webshop-laten-maken.html': webshopPagina,
  'app-laten-maken-arnhem.html': appArnhem,
  '404.html': nietGevonden,
}
for (const s of steden) pages[s.slug + '.html'] = EIGEN[s.slug] ? stadEigen(s, EIGEN[s.slug]) : fix(s.slug === ARNHEM.slice(1) ? arnhemPagina(s) : stadPagina(s), s.slug + '.html')
for (const [f, o] of Object.entries(OUDE_PAGINAS)) pages[f] = oudePagina(f, o)
for (const f of Object.keys(pages)) pages[f] = ruitOveral(herlink(pages[f], f))

if (!startsite.meer.includes(KEUZE)) throw new Error('startsite.meer (data.mjs) en KEUZE (build.mjs) lopen uit elkaar')
const VERBODEN = [/hal(f|ve) uur/i, /een maandpakket vanaf (€299|299 euro) per maand, of je regelt/, /je neemt een maandpakket voor vindbaarheid, of je regelt/, /Hosting en domein regelen we apart, zie/, /Of: vindbaar in Google en AI/]
// Werk voor Jacobs en Floris mag weer in beeld (feedback Alex 07-12, punt 5, 11, 12, 19). Niet in beeld: PostLeads (volgt na
// brainstorm met Alex), Social Manager, GEO-monitor, SEO-rapportages, Babyapp en PT-app (keuze Alex 07-12: nee).
const GEEN_BEELD = /img\/werk\/(postleads-stroom|social|geo-|seo-rapport|baby|pt-)/
let fouten = 0
for (const [f, html] of Object.entries(pages)) {
  const zichtbaar = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style>[\s\S]*?<\/style>/g, '')
  if (/[—–]/.test(zichtbaar)) { console.warn('LET OP: streepje in', f); fouten++ }
  for (const re of VERBODEN) if (re.test(html)) throw new Error(`${f}: oude tekst over hosting en maandpakket staat er nog: ${re}`)
  if (GEEN_BEELD.test(html)) throw new Error(`${f}: beeld van Jacobs- of Floris-werk: ${html.match(GEEN_BEELD)[0]}`)
  // "excl. btw" nooit over twee regels (09-12-2026, mobiele check): vaste spatie.
  writeFileSync(join(ROOT, f), html.replace(/excl\. btw/g, 'excl. btw'))
}
// Vervallen pagina's weg uit de repo-root (de bron blijft in _bron/oud/).
for (const slug of Object.keys(VERVALLEN)) { const f = join(ROOT, slug + '.html'); if (existsSync(f)) unlinkSync(f) }

// Dode interne links: elke href naar /... moet een pagina of bestand zijn, en een #anker moet op die pagina bestaan.
const BESTAAT_EXTRA = new Set(['/_vercel/insights/script.js', '/_vercel/speed-insights/script.js'])
let dood = 0
for (const [f, html] of Object.entries(pages)) {
  for (const [, href] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    if (href.startsWith('//')) continue
    const [pad, anker] = href.split('?')[0].split('#')
    if (BESTAAT_EXTRA.has(pad)) continue
    const bestand = pad === '/' ? 'index.html' : pages[pad.slice(1) + '.html'] ? pad.slice(1) + '.html' : pad.slice(1)
    const doel = pages[bestand]
    if (!doel && !existsSync(join(ROOT, bestand))) { console.warn(`DOOD: ${f} -> ${href}`); dood++; continue }
    if (anker && doel && !doel.includes(`id="${anker}"`)) { console.warn(`ANKER WEG: ${f} -> ${href}`); dood++ }
  }
  for (const [, anker] of html.matchAll(/href="#([^"]+)"/g)) if (!html.includes(`id="${anker}"`)) { console.warn(`ANKER WEG: ${f} -> #${anker}`); dood++ }
}
// Elke knop met een keuze moet een bekende keuze hebben en uitkomen op een pagina met het formulier.
for (const [f, html] of Object.entries(pages)) for (const [, pad, vraag] of html.matchAll(/href="(\/[^"?#]*)\?([^"#]*)#contactForm"/g)) {
  const q = new URLSearchParams(vraag.replace(/&amp;/g, '&')), pk = q.get('pakket')
  if ((pk && !keuzes[pk]) || !pages[pad.slice(1) + '.html']?.includes('id="contactForm"')) { console.warn(`KEUZE KLOPT NIET: ${f} -> ${pad}?${vraag}`); dood++ }
}
if (dood) throw new Error(`${dood} dode interne links`)

// 301's in vercel.json: de oude lijst behouden, behalve wat hier opnieuw wordt gezet.
const vc = JSON.parse(readFileSync(join(ROOT, 'vercel.json'), 'utf8'))
// Alleen /x: Vercel stuurt /x.html en /x/ zelf eerst met 308 naar /x (cleanUrls, trailingSlash false), daarna volgt deze 301.
// Een eigen regel voor /x.html of /x/ raakt nooit (gemeten op de preview, 07-12-2026). Oude varianten worden wel opgeruimd.
const nieuwBron = new Set(Object.keys(VERVALLEN).flatMap(s => [`/${s}`, `/${s}.html`, `/${s}/`]))
const behouden = vc.redirects.filter(r => !nieuwBron.has(r.source))
vc.redirects = [...behouden, ...Object.entries(VERVALLEN).map(([s, d]) => ({ source: `/${s}`, destination: d, statusCode: 301 }))]
// Elke regel op één regel, ook met een geneste "has" (www-doorsturing, 11-12-2026); de oude regex brak die open.
const kort = v => Array.isArray(v) ? `[${v.map(kort).join(', ')}]` : v && typeof v === 'object' ? `{ ${Object.entries(v).map(([k, x]) => `${JSON.stringify(k)}: ${kort(x)}`).join(', ')} }` : JSON.stringify(v)
writeFileSync(join(ROOT, 'vercel.json'), `{\n${Object.entries(vc).map(([k, v]) => `  ${JSON.stringify(k)}: ${Array.isArray(v) ? `[\n${v.map(r => '    ' + kort(r)).join(',\n')}\n  ]` : JSON.stringify(v)}`).join(',\n')}\n}\n`)

// Sitemap: de vijf pagina's, de vier dienstpagina's, de stadspagina's, app-laten-maken-arnhem, privacy en voorwaarden.
const indexeerbaar = Object.keys(pages).filter(f => f !== '404.html').map(f => f === 'index.html' ? '/' : '/' + f.replace(/\.html$/, ''))
const HOOFD = ['/', '/diensten', '/prijzen', '/werk', '/contact']
const DIENSTEN = [...Object.values(DIENST_PAD).map(d => d[0]), WEBSHOP]
const prio = u => DIENSTEN.includes(u) ? '0.8' : u === '/' ? '1.0' : HOOFD.includes(u) ? '0.9' : /^\/(websites|app)-laten-maken-/.test(u) ? '0.7' : '0.3'
const volgorde = u => DIENSTEN.includes(u) ? 5 + DIENSTEN.indexOf(u) / 10 : HOOFD.includes(u) ? HOOFD.indexOf(u) : /^\/(websites|app)-laten-maken-/.test(u) ? 10 : 20
indexeerbaar.sort((a, b) => volgorde(a) - volgorde(b) || a.localeCompare(b))
// lastmod = de laatste commitdatum van het uitvoerbestand (11-12-2026). Anders dan HEAD, nieuw of geen git: VANDAAG.
// Draait alleen lokaal: Vercel bouwt niet (geen buildCommand, _bron/ staat in .vercelignore) en heeft geen git-historie.
const lastmod = u => {
  const f = u === '/' ? 'index.html' : u.slice(1) + '.html'
  const opt = { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'], encoding: 'utf8' }
  try {
    execFileSync('git', ['cat-file', '-e', `HEAD:${f}`], opt) // nieuw (of eerder verwijderd en nu terug): VANDAAG
    execFileSync('git', ['diff', '--quiet', 'HEAD', '--', f], opt)
    return execFileSync('git', ['log', '-1', '--format=%cs', '--', f], opt).trim() || VANDAAG
  } catch { return VANDAAG }
}
writeFileSync(join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexeerbaar.map(u => `  <url><loc>${SITE}${u}</loc><lastmod>${lastmod(u)}</lastmod><priority>${prio(u)}</priority></url>`).join('\n')}
</urlset>
`)
writeFileSync(join(D, 'fix-log.json'), JSON.stringify({ fixes: FIX_LOG, herlink: HERLINK_LOG }, null, 1))
console.log(`${Object.keys(pages).length} pagina's, ${indexeerbaar.length} in sitemap, ${vc.redirects.length} redirects, ${fouten} met streepje, 0 dode links`)
