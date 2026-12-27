// Scrie raja-ampat.html, pagina cu toate cazarile din Raja Ampat.
// Datele vin din cele doua instantanee; textul e aici, ca sa se refaca pagina
// intreaga dintr-o comanda cind preturile se schimba.
//
// Rulare: node tools/raja-ampat/scrie-pagina.js && node tools/stampila.js raja-ampat.html

const fs = require('fs');
const path = require('path');
const m = require('./pagina.js');

const RAD = path.join(__dirname, '..', '..');
const detaliiPlan = fs.readFileSync(path.join(__dirname,'detalii-plan.html'),'utf8');
const stil = fs
  .readFileSync(path.join(RAD, 'raja-ampat-bali-2027.html'), 'utf8')
  .match(/<style>[\s\S]*?<\/style>/)[0];

const comp = m.tabelComparatie();
const doar = m.tabelDoarBooking();

// ---------------------------------------------------------------- bloguri
const BLOGURI = [
  ['The Best Homestays in Raja Ampat: Our Reviews &amp; Recommendations', 'https://remoteandafloat.com/best-homestays-in-raja-ampat-reviews/', 'Remote + Afloat', '27 octombrie 2020', 'nu vinde nimic', 'Singurul care dă note separate pentru recif, mâncare și curățenie, cazare cu cazare. Beser Bay ia 10 la mâncare și 8 la recif; la Warahnus pe Kri scrie că sunt șobolani, iar reciful de la Marko pe Mansuar e aproape distrus. <b>Vechi</b> — două dintre locuri s-au închis sau s-au mutat.'],
  ['Raja Ampat Itinerary: 7, 10 and 14 Days for Snorkelers and Divers, With Real Costs', 'https://attheedgeofthemap.blog/raja-ampat-itinerary/', 'At the Edge of the Map', '21 decembrie 2026', 'nu vinde tururi, dar are linkuri din care câștigă', '<b>Cel mai apropiat de ce facem noi.</b> Pentru 14 zile de snorkeling dă în jur de 22.450.000 rupii (1.139 €) de persoană, în doi, fără zboruri. Autorul a fost de două ori, noiembrie 2025 și septembrie 2026, și numește Yenros pe Gam și Coco Huts în vestul insulei Waigeo.'],
  ['Best travel route for Island hopping in Raja Ampat', 'https://brunetteatsunset.com/asia/best-travel-route-for-island-hopping-in-raja-ampat/', 'Brunette at Sunset', '28 octombrie 2026, data e doar în codul paginii', 'nu vinde tururi, dar are linkuri din care câștigă', 'Traseu de două săptămâni: o săptămână pe Kri, cinci zile pe Batanta, patru pe Gam, la 30–50 € pe noapte cu trei mese. <b>Autoarea e vegetariană</b> și spune că a fost servită peste tot, dar că mâncarea e puțin variată.'],
  ['Raja Ampat Snorkelling Guide: How to DIY Kri Island, Nab Boat Rides, and Review of 15 World-Class Spots', 'https://maiandchristravel.com/raja-ampat-kri-island-snorkeling-guide/', 'Mai and Chris Travel', '23 iulie 2026', 'nu vinde nimic', 'După patru șederi pe Kri, sfătuiește să alegi o pensiune cu barcă proprie de scufundări, ca să mergi cu ea la snorkeling în loc să plătești barcă de fiecare dată. Spune că la Cape Kri curentul e foarte puternic.'],
  ['Kri Island – Our guide to one of the best Island in Raja Ampat', 'https://www.letsescapetogether.com/kri-island-raja-ampat/', 'Let\u2019s Escape Together', 'fără dată pe pagină', 'nu vinde nimic', 'La Yenbuba plăteau 900.000 rupii (46 €) pe noapte pentru doi, cu trei mese, și spun că pontoanele sunt cele mai bune locuri de intrat în apă — rechini și țestoase. Curentul spre insula vecină e puternic.'],
  ['Budget Guide to Raja Ampat (Top 7 Tips)', 'https://meganthetravelingwriter.com/indonesia/raja-ampat-budget/', 'Megan Gieske', '19 mai 2025, data e doar în codul paginii', 'nu vinde tururi, dar are linkuri din care câștigă', 'A stat la Beser Bay și la Raja Ampat Blue Sea, amândouă pe Gam, și spune că Blue Sea are cel mai bun recif chiar la cazare dintre cele încercate de ea. Dă prețuri de barcă: Waisai–Gam în jur de 700.000 rupii (36 €), Gam–Kri 500.000 (25 €).'],
  ['5 Things to Do on the Piaynemo &amp; Fam Islands in Raja Ampat', 'https://travelrebels.com/raja-ampat/piaynemo-fam-islands/', 'Travel Rebels', '11 iunie 2025, data e doar în codul paginii', 'nu vinde tururi, dar are linkuri din care câștigă', '<b>Important pentru planul nostru.</b> Spun că Fam Wall e printre cele mai bune locuri de snorkeling din zonă și numesc Or Mandira și Meos Ambower ca pensiuni. De pe Gam, Kri sau Mansuar drumul ține 2–3 ore într-un sens, iar <b>Melissa\u2019s Garden e prea adânc pentru snorkeling</b>.'],
  ['OUR FAVORITE Homestays &amp; Resorts in Raja Ampat', 'https://travelrebels.com/homestay-resort-raja-ampat/', 'Travel Rebels', '11 iunie 2025, data e doar în codul paginii', 'nu vinde tururi, dar are linkuri din care câștigă', 'Listă cu prețuri de pornire pe Kri, Mansuar, Fam, Batanta, Gam și Arborek. Nu reiese în care au dormit chiar ei, iar Methos, lăudat aici, are pe alte site-uri plângeri despre mâncare.'],
  ['Snorkeling Trip Report Land Based in Raja Ampat 2023', 'https://www.tropicalsnorkeling.com/snorkeling-trip-report-land-based-in-raja-ampat/', 'Mark Kolsen, Tropical Snorkeling', '25 august 2026, scris întâi în martie 2023', 'articolul nu vinde nimic; site-ul vinde cărți', 'Cinci săptămâni de snorkeling pe Mansuar și Yeben, cu locurile comparate unul câte unul. Pomenește plastic plutitor. <b>A stat în resorturi, nu în pensiuni.</b>'],
  ['Our 2024 Snorkeling Adventure in Indonesia', 'https://www.tropicalsnorkeling.com/our-2024-snorkeling-adventure-in-indonesia/', 'Tropical Snorkeling', '16 aprilie 2025', 'articolul nu vinde nimic', 'Pe Batanta a stat la Snonbepur și Biryei, bungalouri simple de familie, iar la Biryei spune că reciful din față e foarte bun. Curenții pot fi puternici și unele ieșiri n-au adus animalele promise.'],
  ['Batanta Island – Raja Ampat\u2019s Untamed Hidden Gem', 'https://brunetteatsunset.com/asia/indonesia/raja-ampat/batanta-island-raja-ampats-untamed-hidden-gem/', 'Brunette at Sunset', '14 octombrie 2025, data e doar în codul paginii', 'nu vinde tururi, dar are linkuri din care câștigă', 'A stat la Dayan Dive Homestay și laudă recifurile din fața pensiunilor și insula Urun. Vaporul de marfă, varianta ieftină de ajuns, nu circulă zilnic și nu e de încredere.'],
  ['A World Apart in Raja Ampat', 'https://theslowroad.org/a-world-apart-in-raja-ampat/', 'The Slow Road', '30 martie 2024', 'nu vinde nimic', 'Cinci pensiuni pe Gam, Arborek, Pam și Batanta, la vreo 35 $ (33 €) de persoană pe noapte. <b>Partea critică:</b> mâncare monotonă, nopți sufocante, băi rudimentare.'],
  ['We visited the last paradise in Indonesia! Welcome to Raja Ampat', 'https://2troubletravelers.com/en/we-visited-the-last-paradise-in-indonesia-welcome-to-raja-ampat/', '2 Trouble Travelers', 'fără dată pe pagină', 'vinde un ghid, nu tururi', 'Numesc Beser Bay, Nus pe Kri și Lagoon pe Rufas. Barca Rufas–Piaynemo i-a costat 30 € pentru până la patru oameni. Spun că pe unele insule sunt șobolani și că nu există bancomate.'],
  ['Raja Ampat Itinerary: The Perfect Two Weeks in Paradise', 'https://www.laidbacktrip.com/posts/raja-ampat-itinerary', 'Laidback Trip', '10 aprilie 2023, anul e doar în codul paginii', 'nu vinde tururi, dar are linkuri din care câștigă', 'Traseu adevărat: Friwen, Kri, Piaynemo, Arborek. Fără prețuri în text. La întoarcere barca a rămas fără benzină.'],
  ['Raja Ampat homestay food and drink: What to expect at homestays', 'https://www.stayrajaampat.com/ultimate-raja-ampat-guide/information/raja-ampat-homestay-food-and-drink/', 'Stay Raja Ampat', '3 iunie 2023', 'vinde cazări', '<b>Răspunsul la întrebarea cu mâncarea vegetariană:</b> spun că toate pensiunile gătesc vegetarian și vegan dacă anunți la sosire, dar sfătuiesc să-ți aduci proteine cu tine, fiindcă tofu și tempeh se pot termina.'],
  ['Raja Ampat on a budget', 'https://www.stayrajaampat.com/ultimate-raja-ampat-guide/information/raja-ampat-on-a-budget/', 'Stay Raja Ampat', '14 aprilie 2026', 'vinde cazări', 'Estimează vreo 3.500 $ (3.272 €) pentru un cuplu, două săptămâni plecând din Bali, cu zboruri și patru ieșiri cu barca. Ieșirea de pe Kri la Piaynemo o dă la vreo 5.000.000 rupii (254 €) pe barcă.'],
  ['Misool Raja Ampat: Complete Itinerary, How to Get There and Mistakes to Avoid', 'https://attheedgeofthemap.blog/misool-indonesia-raja-ampat-guide/', 'At the Edge of the Map', '21 decembrie 2026', 'nu vinde tururi, dar are linkuri din care câștigă', '<b>De ce Misool nu e în plan.</b> Feribotul i-a ținut 17 ore în loc de 8, iar barca privată Sorong–Misool costă 18.000.000 rupii (913 €) într-un sens.'],
  ['Raja Ampat Travel Guide 2026: Routes, Costs &amp; Reefs', 'https://asiktravel.com/blog/raja-ampat-travel-guide', 'Asik Travel', '5 iunie 2026', '<b>vinde tururi</b>', 'Spune că sunt două taxe de intrare în parc, de câte 1.000.000 de rupii, adică vreo 101 € de persoană. <b>Verificat pe 27 decembrie: are dreptate</b> — paginile asociației dau exact atât pentru fiecare dintre cele două taxe.'],
];

// ---------------------------------------------------------------- video
const VIDEO = [
  ['Cum e de fapt într-o pensiune', [
    ['What the Homestays in Raja Ampat Indonesia are really like', 'ETm_u0O1X14', 'Bill and Jo', '8 august 2026', '21:38', 'Arată camerele de la Korain și Yenbuba, ce e inclus, ce să iei cu tine și cât costă.'],
    ['RAJA AMPAT WHERE WE STAY | AVINSEA HOMESTAY | NO LIVEABOARD | GAM ISLAND', 'Nm3rvf6M3rQ', 'The Travel Junkie', '20 aprilie 2025', '34:50', 'O ședere întreagă la Avinsea, pe Gam — una dintre cele bine notate din tabelul de mai sus.'],
    ['Raja Ampat 2024 @ Methos Homestay! The BEST SNORKELING in Indonesia!', 'rV4TJ4hrGFo', 'Kevin de Boer', '25 august 2025', '17:48', 'Methos ca bază de snorkeling. De citit împreună cu plângerile despre mâncare de pe alte site-uri.'],
    ['Snorkeling autour de Friwen (village) depuis l\u2019Aldejus', 'IlzGCxWZqcQ', 'Tsarabanjina', '23 februarie 2025', '13:34', '<b>Filmat chiar în februarie</b>, de la o pensiune de pe Friwen. Descrierea laudă baia proprie cu apă caldă și mesele.'],
  ]],
  ['Snorkeling în strâmtoarea Dampier', [
    ['Snorkeling Raja Ampat. Pulau Kri. Turtle Homestay HouseReef', 'kveuvFK-ibM', 'Snorkel lovers', '14 februarie 2025', '6:24', 'Reciful din fața unei pensiuni de pe Kri. Descrierea spune curent de la apus până pe la miezul nopții și semnal 4G.'],
    ['VISITING MANSUAR, SNORKELING SAUWANDAREK JETTY', 'Ui5mJzkwslU', 'outcastbehaviour', '31 ianuarie 2026', '30:35', 'Mansuar și pontonul de la Sauwandarek, unul dintre locurile din plan.'],
    ['Snorkeling Raja Ampat. Manta Sandy and Arborek HouseReef', '6u99ZsFQSLs', 'Snorkel lovers', '23 aprilie 2024', '6:17', 'Pisicile de mare uriașe (manta) de la Manta Sandy și reciful de lângă satul Arborek.'],
    ['The Best Snorkeling Spot in Raja Ampat – But We Made a Big Mistake!!', 'KOS1Sc6WDO0', 'PacOrsi', '26 februarie 2025', '5:18', 'Friwen Wall, cu avertismentul că după-amiaza i-a prins furtuna. Dimineața e mai sigur.'],
    ['Raja Ampat snorkel adventures via Nyande homestay Mansuar Island', 'eGrChu2bVf8', 'Robert De Labertauche', '15 decembrie 2025', '61:31', 'O oră de snorkeling din trei săptămâni cu baza pe Mansuar.'],
    ['Snorkeling Mioskon, Raja Ampat', 'ewElwEPrZnw', 'Snorkeling World', '28 februarie 2025', '2:54', 'Mioskon, insula cu lilieci-vulpe de lângă Kri.'],
  ]],
  ['Fam și Piaynemo', [
    ['Snorkeling Raja Ampat. Fam Islands. Sunrise at Fam Wall Homestay', 'wYC1M8cDLc0', 'Snorkel lovers', '3 aprilie 2026', '12:51', '<b>Chiar pensiunea de pe lista noastră scurtă.</b> Arată cum e dimineața acolo.'],
    ['Raja Ampat, Fam Island: Piaynemo, Dolphins, Manta Rays &amp; Freediving', '5Ld7TkJczfA', 'Janine Freuling', '8 iunie 2025', '40:11', 'Zona Fam și Piaynemo, de ansamblu. Are link de afiliat spre cazarea folosită.'],
    ['Snorkeling Raja Ampat. Fam Islands. Beauties of Melissa\u2019s Garden Reef', 'yUrAglkV8L4', 'Snorkel lovers', '1 noiembrie 2024', '10:35', 'Melissa\u2019s Garden sub apă — de văzut, fiindcă un blog spune că e prea adânc pentru snorkeling.'],
    ['RAJA AMPAT PIAYNEMO Snorkeling Trip', 'CSnP_nJTI8s', 'ADonde Next', '5 aprilie 2025', '18:38', 'Excursie de jumătate de zi, dată în descriere la 136 $ (127 €) de persoană cu prânz, cu trei locuri de snorkeling și belvederea.'],
  ]],
  ['Trasee și bugete', [
    ['2 Weeks in Raja Ampat | What to Do, Where to Stay &amp; Where to Snorkel', 'FuTkiSTOVyA', 'Life with Oonz', '24 mai 2026', '18:22', '<b>Exact cât stăm și noi.</b> Waisai, Arborek, Coco Huts, Mansuar, în familie.'],
    ['Raja Ampat: Le Guide voyage complet', 'h3-rLhBv85M', 'Van trotters', '11 septembrie 2026', '29:24', 'În franceză, cu capitole pe buget, pe ce insulă să stai (din minutul 5) și „fața ascunsă a paradisului" (din 23:14).'],
  ]],
  ['Cum se ajunge', [
    ['RAJA AMPAT how do you get here? (part one)', 'abIAizIUG98', 'outcastbehaviour', '10 ianuarie 2026', '28:24', 'Bali, Makassar, Sorong cu o noapte acolo, feribot la Waisai, preluare de pensiune. Drumul nostru.'],
    ['How to travel to Raja Ampat Indonesia', 'QIV04iX1vak', 'PacOrsi', '28 ianuarie 2025', '6:55', 'Zboruri, feribot și bărci. Descrierea dă plecări la 9:00 și 14:00 și vreo 125.000 rupii (6 €) la clasa economic.'],
  ]],
  ['Ce nu ți se spune', [
    ['We Tried to Budget Travel in Raja Ampat Indonesia', 'vgzjcY62RL4', 'Darien &amp; Joanna', '23 octombrie 2024', '16:55', 'Buget mic care n-a ieșit. Are capitole „ce a mers prost", „adevărul despre pensiuni" și „de ce am anulat călătoria".'],
    ['Things to know about Raja Ampat others don\u2019t talk about', 'nwvRflccPKE', 'High On Low Tide', '13 iulie 2024', '5:32', 'Cineva care a fost de două ori, la cinci ani distanță, și crede că zona se schimbă în rău.'],
    ['Is RAJA AMPAT Still Worth It in 2026? (CORAL BLEACHING)', '5r-uNJQ5uOo', 'Aaron and Cassie', '12 noiembrie 2025', '16:05', '<b>Albirea coralilor</b>, plastic și aglomerație, inclusiv la Mioskon. Filmat de scufundători.'],
  ]],
];

function blogTabel() {
  let h = '<table class="t3tab">\n<tr><th>Articolul</th><th>Cine, când</th><th>Ce ajută la hotărâre</th></tr>\n';
  for (const [t, u, cine, data, vinde, ce] of BLOGURI) {
    h += `<tr><td data-l="Articolul"><a href="${u}">${t}</a></td>`;
    h += `<td data-l="Cine, când">${cine}<br><span class="muted">${data}<br>${vinde}</span></td>`;
    h += `<td data-l="Ce ajută">${ce}</td></tr>\n`;
  }
  return h + '</table>\n';
}

function videoTabel() {
  let h = '';
  for (const [grup, lista] of VIDEO) {
    h += `<h3>${grup}</h3>\n<table class="t3tab">\n<tr><th>Videoclipul</th><th>Cine, când</th><th>Ce arată</th></tr>\n`;
    for (const [t, id, canal, data, dur, ce] of lista) {
      h += `<tr><td data-l="Videoclipul"><a href="https://www.youtube.com/watch?v=${id}">${t}</a></td>`;
      h += `<td data-l="Cine, când">${canal}<br><span class="muted">${data} · ${dur}</span></td>`;
      h += `<td data-l="Ce arată">${ce}</td></tr>\n`;
    }
    h += '</table>\n';
  }
  return h;
}

// ---------------------------------------------------------------- pagina
const nav = m.ZONE.map(([n]) => `<a href="#zona-${m.curata(n) || 'x'}">${n}</a>`).join(' · ');

let zone = '';
for (const [nume, , lamurire] of m.ZONE) zone += m.tabelZona(nume, lamurire);

// Ordinea paginii si meniul, intr-un singur loc: fiecare intrebare are un singur
// grup, iar sectiunile din el vin una dupa alta. Daca adaugi o sectiune, pune-i
// id-ul aici, altfel generatorul se opreste si-ti spune.
const GRUPURI = [
  ['👉 De hotărât', [['doua-planuri','Cu Misool sau fără']]],
  ['Planul', [['verdict','Verdictul'],['zone','Ce e Raja Ampat'],['planul','Unde dormim'],['ore-raja','Cele 14 zile'],['aceeasi-iesire','Prețul ieșirilor']]],
  ['Reciful de la mal', [['recif-de-la-mal','Unde chiar e bun']]],
  ['Ce vezi acolo', [['cele-mai-bune','Cele mai bune locuri'],['ce-vedeti','Ce vezi sub apă'],['animale','Rechini și crocodili'],['locuri-harta','Harta']]],
  ['Unde dormi', [['unde-stai','Cum aleg'],['pret-calitate','Cele mai bune, pe zone'],['trei-feluri','Cum rezervi'],['acelasi-loc','Aceeași cazare, alt preț']]],
  ['Toate cazările', [['toate','Din directorul asociației'],['doar-booking','Doar pe Booking']]],
  ['Pe ce mă sprijin', [['ce-spun-sursele','Ce spun sursele'],['ce-spun-cei','Ce spun cei care au fost'],['altii','Cât stau alții'],['de-citit','De citit'],['de-vazut','De văzut']]],
  ['Misool și Wayag', [['misool','Tot ce am găsit']]],
  ['De pregătit', [['de-luat','Ce luăm cu noi'],['pranz','Prânzul pe barcă'],['telefon','Telefon și internet'],['pregatit','De acasă'],['bani-taxe','Banii și taxele']]],
  ['Ce nu știu', [['nestiute','Ce nu știu']]],
];
const ORDINE = GRUPURI.flatMap(([,l]) => l.map(([id]) => id)).filter(id => id !== 'verdict');

// Aseaza sectiunile mari in ordinea de mai sus. Se opreste daca o sectiune
// lipseste din lista sau daca lista cere una care nu exista in pagina.
function aseaza(html) {
  const i0 = html.indexOf('<h2');
  const i1 = html.lastIndexOf('</main>');
  if (i0 < 0 || i1 < 0) throw new Error('nu gasesc corpul paginii');
  const corp = html.slice(i0, i1);
  const bucati = corp.split(/(?=<h2[ >])/).filter(x => x.trim());
  const dupaId = {};
  for (const b of bucati) {
    const id = (b.match(/<h2[^>]*? id="([^"]+)"/) || [])[1];
    if (!id) throw new Error('o sectiune mare nu are id: ' + b.slice(0, 90));
    if (dupaId[id]) throw new Error('doua sectiuni cu acelasi id: ' + id);
    dupaId[id] = b;
  }
  const inPagina = Object.keys(dupaId);
  const lipsaDinLista = inPagina.filter(id => !ORDINE.includes(id));
  const lipsaDinPagina = ORDINE.filter(id => !inPagina.includes(id));
  if (lipsaDinLista.length) throw new Error('sectiuni care nu sint in GRUPURI: ' + lipsaDinLista.join(', '));
  if (lipsaDinPagina.length) throw new Error('GRUPURI cere sectiuni care nu exista: ' + lipsaDinPagina.join(', '));
  return html.slice(0, i0) + ORDINE.map(id => dupaId[id]).join('') + html.slice(i1);
}

const html = `<!doctype html>
<html lang="ro">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Raja Ampat: unde dormi și ce trebuie știut înainte</title>
<meta property="og:title" content="Raja Ampat: unde dormi și ce trebuie știut înainte">
<meta property="og:description" content="Unde dormi în nordul arhipelagului, cât costă pe fiecare canal, cât de bun e reciful de la mal, ce iei cu tine și ce spun sursele. Fără Misool: acolo asociația nu ajunge.">
${stil}
<style>
  /* sariturile pe ancora: meniul e lipit sus, deci titlul ramine sub el */
  h2[id], h3[id], h4[id] { scroll-margin-top: calc(var(--meniu, 0px) + 1rem); }
  /* tabelele lungi stau pliate, ca sa se poata trece peste ele */
  details.pliat { margin: .6rem 0 1.2rem; }
  details.pliat > summary { cursor: pointer; padding: .55rem .9rem; border: 1px solid #d8d4cc;
    border-radius: .5rem; background: #f6f4f0; font-weight: 600; width: fit-content; max-width: 100%; }
  details.pliat > summary:hover { background: #efece6; }
  details.pliat[open] > summary { margin-bottom: .8rem; }
</style>
<script>
  (function () {
    function masoara() {
      var n = document.querySelector("nav");
      if (n) document.documentElement.style.setProperty("--meniu", n.getBoundingClientRect().height + "px");
    }
    addEventListener("load", masoara); addEventListener("resize", masoara);
    // daca se sare pe o ancora dintr-un tabel pliat, se deschide intii tabelul
    function deschide() {
      var t = location.hash && document.querySelector(location.hash);
      while (t) { if (t.tagName === "DETAILS") t.open = true; t = t.parentElement; }
    }
    addEventListener("hashchange", deschide); addEventListener("load", deschide);
  })();
</script>
</head>
<body>
<main>
<h1>Raja Ampat: unde dormi și ce trebuie știut înainte</h1>
<p class="sub">${m.dir.cazari.length} de cazări din directorul asociației locale și ${m.bkg.cazari.length} de pe Booking, citite pe 26 și 27 decembrie 2026 · prețurile de pe Booking sunt pentru <b>11–14 februarie 2027</b>, doi adulți · partea de plan e pe <a href="raja-ampat-bali-2027.html">pagina călătoriei</a></p>
<p class="warn"><b>Despre ce e pagina asta.</b> Tot ce urmează e despre <b>nordul arhipelagului</b> — strâmtoarea Dampier și împrejurimile: Waigeo, Gam, Kri, Mansuar, Arborek, Batanta, insulele Fam, Friwen. <b>Misool, în sud, are secțiunea lui la sfârșit</b> — <b>e una dintre cele patru insule mari care dau arhipelagului numele</b> (Waigeo, Batanta, Salawati, Misool — „cei patru regi") — dar <b>nu intră în niciun tabel și în niciun clasament de aici</b>, fiindcă <b>asociația pensiunilor nu acoperă sudul</b>: din cele ${m.dir.cazari.length} de cazări din director, <b>zero sunt pe Misool</b>. Deci n-am pentru ele nici prețuri comparabile, nici păreri numărate în același fel. Ce am găsit e la <a href="#misool">Wayag și Misool</a>.</p>
<p class="warn"><b>👉 Dacă ați venit să hotărâți dacă mergeți și la Misool, săriți direct la <a href="#doua-planuri">Cu Misool sau fără</a></b> — cele două variante sunt acolo una lângă alta, cu ce câștigați și ce pierdeți la fiecare.</p>
<p class="stamp"><!--stampila-->Actualizat<!--/stampila--></p>
<nav>
  ${GRUPURI.map(([t,l]) => `<span class="g"><b>${t}</b>${l.map(([id,e]) => `<a href="#${id}">${e}</a>`).join('')}</span>`).join('\n  ')}
</nav>

<div class="warn" id="verdict">
  <p><b>Nu există „cel mai bun loc de rezervat". Există cel mai bun loc pentru fiecare cazare în parte.</b> Am pus față în față cele ${comp.n} de cazări care sunt și în directorul asociației, și pe Booking: <b>${comp.maiIeftinBooking} sunt mai ieftine pe Booking</b>, restul la asociație. Diferențele nu sunt mici — merg de la 128 € mai ieftin pe Booking până la 73 € mai ieftin la asociație, pe aceleași trei nopți.</p>
  <p><b>Deci regula e: cauți cazarea pe amândouă și plătești unde e mai ieftin.</b> Nu invers, adică nu alegi întâi canalul și apoi cazarea.</p>
  <p><b>Numărul de păreri de pe pagina asociației nu e numărul de păreri.</b> Lista de cazări arată ceva de felul „4,88 din 8" — acela e numărul de oameni care au apăsat pe stele, și apasă puțini. Păreri scrise sunt mult mai multe: Brar are 8 stele și <b>66 de păreri</b>, din decembrie 2016 încoace; Kri Guesthouse are 36 de stele și <b>135 de păreri</b>. Tabelele de mai jos arată acum amândouă numerele, iar ordinea din fiecare zonă merge după părerile scrise. Pe 27 decembrie am deschis pagina fiecărei cazări ca să le număr.</p>
  <p><b>A doua corectură: pe Booking sunt ${m.bkg.cazari.length} de cazări, nu 60.</b> Prima dată nu apăsasem „Load more results" până la capăt. De aceea unele cazări care păreau „nu sunt pe Booking" sunt de fapt acolo.</p>
  <p><b>A treia, și cea care a schimbat planul: baza principală s-a mutat de pe Kri pe Gam.</b> Pe 27 decembrie am citit întregi toate cele 18 articole de mai jos, apoi am numărat în părerile oaspeților de la 67 de cazări cât de des e lăudat anume reciful din fața casei. <b>Primele patru sunt toate de pe Gam, cu 22–37 %; cea mai bună de pe Kri e la 11,4 %</b>. Dar pe zone se vede că <b>nu insula hotărăște, ci fâșia de recif</b>: sudul aceleiași insule Gam stă mai prost decât Kri, la 6,9 % din 1.135 de păreri. Kri nu pierde fiindcă e rea, ci fiindcă <b>n-are niciun loc care să iasă în evidență</b>, la cele mai mari prețuri din plan. Mihai a hotărât în aceeași zi: „Da, mută pe Gam". <b>Kri rămâne în plan, dar ca excursie de o zi</b>, nu ca loc de dormit. Cifrele sunt la <a href="#recif-de-la-mal">Reciful din fața cazării</a>, taberele din articole la <a href="#ce-spun-sursele">Ce spun sursele</a>.</p>
</div>

${detaliiPlan}
<h2 id="trei-feluri">Trei feluri de a rezerva, și ce înseamnă fiecare</h2>
<table class="t3tab">
  <tr><th>Felul</th><th>Cât costă</th><th>Ce iei pe banii ăia</th><th>Ce te enervează</th></tr>
  <tr>
    <td data-l="Felul"><b>Pensiune, prin asociația locală</b><br><span class="muted">stayrajaampat.com</span></td>
    <td data-l="Cât costă"><b>30–94 € pe noapte</b><br><span class="muted">pentru doi, cu trei mese</span></td>
    <td data-l="Ce iei">Căsuță de lemn pe plajă, de obicei pe piloni. Trei mese pe zi. Banii merg la familia care o ține. Au <b>${m.dir.cazari.length} de cazări</b>, iar pe Kri niciuna dintre ele nu e pe Booking. Comision 15%, din care trăiește asociația</td>
    <td data-l="Ce te enervează">Aștepți până la 48 de ore ca gazda să răspundă prin SMS cu 1 sau 2. Calendarele nu sunt ținute de gazde, deci nu spun nimic. Nota din stele vine de la foarte puțini oameni — <b>la jumătate dintre ele au dat stele cel mult 3 oameni</b>, iar 30 de cazări n-au primit niciuna — deși părerile scrise sunt multe (jumătate au cel puțin 20)</td>
  </tr>
  <tr>
    <td data-l="Felul"><b>Aceleași pensiuni, pe Booking</b></td>
    <td data-l="Cât costă"><b>16–183 € pe noapte</b><br><span class="muted">cele din tabelele de mai jos</span></td>
    <td data-l="Ce iei"><b>Vezi pe loc dacă e liber</b>, fără să aștepți 48 de ore. Plătești și anulezi după regulile Booking, nu prin SMS-uri. Raja Ampat Blue Sea are 184 de păreri aici și nu e deloc în directorul asociației</td>
    <td data-l="Ce te enervează">${m.bkg.cazari.length} de cazări față de ${m.dir.cazari.length}, deci multe lipsesc — pe Kri <b>niciuna</b> dintre cele 17 ale asociației nu e pe Booking. Nu scrie mereu limpede dacă mesele sunt incluse. Booking ia comision de la gazdă, nu de la tine, dar gazda îl pune în preț</td>
  </tr>
  <tr>
    <td data-l="Felul"><b>Resort</b><br><span class="muted">Meridian, Andau, Bakoeria, Korpak, Raflow, Hamueco, Amoryg, Coriana</span></td>
    <td data-l="Cât costă"><b>64–305 € pe noapte</b><br><span class="muted">Meridian 305, Andau 279, Bakoeria 150, Korpak 142, Raflow 112, Hamueco 80, Amoryg 68, Coriana 64</span></td>
    <td data-l="Ce iei">Aer condiționat, baie proprie cu apă caldă, curent toată noaptea, cameră de 28–35 m², restaurant, centru de scufundări cu echipament</td>
    <td data-l="Ce te enervează"><b>De trei până la șapte ori prețul unei pensiuni bune.</b> Pentru snorkeling nu primești nimic în plus în apă: reciful din fața unui resort nu e mai bun decât cel din fața unei pensiuni. Plătești confortul de pe uscat</td>
  </tr>
</table>
<p><b>Ce înseamnă asta pentru noi.</b> Stăm 14 nopți. Diferența dintre o pensiune bună la 50 € și Andau la 279 € este <b>peste 3.200 € pe toată șederea</b> — mai mult decât costă toate biletele de avion. Pentru asta primim aer condiționat și apă caldă, nu corali mai buni. <b>Resortul nu merită, afară de cazul în care una-două nopți de confort la sfârșit contează pentru Raluca.</b></p>

<h2 id="acelasi-loc">Aceeași cazare, alt preț la asociație și pe Booking</h2>
<p>Cele ${comp.n} de cazări care apar și în directorul asociației, și pe Booking. Prețul asociației e cel afișat pe noapte, înmulțit cu trei nopți, plus comisionul de 15% — adică socoteala cea mai scumpă posibilă, fiindcă nu am verificat dacă nu e deja inclus. Prețul de pe Booking e cel real pentru 11–14 februarie, din contul lui Mihai, deci cu reducerile lui.</p>
${comp.html}
<p class="muted"><b>Două lucruri de care să țineți seama.</b> Saubaryam arată 7 € pe trei nopți pe Booking — e o greșeală a anunțului, nu o ofertă. Și prețul asociației e „de la", adică al celei mai ieftine camere, pe când Booking arată camera liberă pe datele cerute; uneori nu e aceeași cameră.</p>

<h2 id="pret-calitate">Cea mai bună alegere preț–calitate, pe zone</h2>
<p>Criteriile, în ordine: <b>recif bun chiar la cazare</b> — singurul snorkeling gratuit, fiindcă fiecare ieșire cu barca e 25–76 €; apoi <b>câte păreri scrise are</b>, fiindcă acolo stăm nopți multe și vrem să știm la ce ne ducem; apoi prețul; abia apoi baia și curentul. Stelele nu le-am pus la socoteală: o cazare cu 279 de păreri scrise poate avea nota dată de numai 9 oameni.</p>
<table class="t3tab">
  <tr><th>Zona</th><th>Alegerea</th><th>De ce</th></tr>
  <tr><td data-l="Zona"><b>Gam</b><br><span class="muted">baza principală, 7 nopți, 4–11 februarie</span></td>
    <td data-l="Alegerea"><a href="https://www.stayrajaampat.com/accommodation/yengkris-homestay/">Yengkris Homestay</a><br><b>59 € pe noapte</b><br><span class="muted">barca de la Waisai 36 €</span></td>
    <td data-l="De ce"><b>Aici s-a mutat baza principală pe 27 decembrie</b>, după ce am numărat cât de des e lăudat reciful la care ajungi fără barcă: Yengkris e a treia din toată Raja Ampat: reciful ei e lăudat în <b>32,8 % din păreri, și în niciuna din 58 nu e o plângere serioasă despre el</b> — „un recif fantastic și sănătos, la câțiva metri de țărm", „reciful casei e excepțional, cu corali sănătoși". <b>Și e bine așezată, ceea ce contează mai mult decât pare:</b> asociația o descrie cu „Kabui Bay, Friwen Wall și satul Yenbeser toate la îndemână", iar barca de la Waisai costă <b>700.000 de rupii (36 €), maximum 6 locuri</b>. <a href="https://www.stayrajaampat.com/accommodation/avinsea-homestay/">Avinsea</a> are reciful cel mai lăudat din toate (36,7 %), dar stă retrasă în vestul insulei și barca de la Waisai costă <b>2.000.000 de rupii (101 €)</b> — de aproape trei ori mai mult, la fiecare drum. <a href="https://www.stayrajaampat.com/accommodation/yenros-homestay/">Yenros</a> e cea mai ieftină dintre bune, 50 € și barcă 25 €, cu de trei ori mai multe păreri (190), dar oaspeții ei spun că partea bună a recifului e la 50 de metri spre stânga, nu chiar în față</td></tr>
  <tr><td data-l="Zona"><b>Kri</b><br><span class="muted">nu mai e loc de dormit</span></td>
    <td data-l="Alegerea">O zi cu barca,<br>din Mansuar</td>
    <td data-l="De ce"><b>Kri nu dispare din plan, doar nu se mai doarme acolo.</b> Se vede într-o zi cu barca din Mansuar, insula de alături: pontonul Yenbuba, peretele de recif și Cape Kri. <a href="https://www.stayrajaampat.com/accommodation/lumba-lumba-guesthouse/">Lumba Lumba</a>, pe care v-o recomandasem pentru 7 nopți, rămâne o pensiune bună — 279 de păreri scrise, cele mai multe din toată Raja Ampat, și niciuna care să spună că reciful ei e mort. <b>Dar reciful din fața casei e lăudat la ea în 10,8 % din păreri, față de 32,8 % la Yengkris</b>, iar asta decide când stai o săptămână în același loc</td></tr>
  <tr><td data-l="Zona"><b>Mansuar</b><br><span class="muted">4 nopți, 14–18 februarie</span></td>
    <td data-l="Alegerea"><a href="https://www.stayrajaampat.com/accommodation/sawedi-homestay/">Sawedi Homestay</a><br><b>70 € pe noapte</b></td>
    <td data-l="De ce"><b>Zona asta n-avea până acum nicio alegere aici, deși în ea dormim cele mai multe nopți.</b> Sawedi are <b>64 de păreri scrise</b> și singura combinație completă de pe Mansuar: recif bun la mal, corali, perete de recif și baie proprie. E și cea mai scumpă dintre ele. Dacă prețul contează mai mult, <a href="https://www.stayrajaampat.com/accommodation/napoleon-sawandarek-homestay/">Napoleon Sawandarek</a> are exact aceleași patru lucruri la <b>30 € pe noapte</b>, dar numai 25 de păreri scrise. <a href="https://www.stayrajaampat.com/accommodation/tanjung-mansuar-homestay/">Tanjung Mansuar</a> are cele mai multe păreri de pe insulă, 83, dar asociația nu-i pune semnul de recif bun</td></tr>
  <tr><td data-l="Zona"><b>Pam (Fam)</b><br><span class="muted">3 nopți, 11–14 februarie</span></td>
    <td data-l="Alegerea"><a href="https://www.stayrajaampat.com/accommodation/gloria-dive-homestay/">Gloria Dive Homestay</a><br><b>56 € pe noapte</b><br><span class="muted">prin asociație</span></td>
    <td data-l="De ce">Am revenit la prima mea alegere, de data asta cu cifrele corecte. <b>89 de păreri scrise</b> față de 23 la <a href="https://www.stayrajaampat.com/accommodation/fam-homestay/">Fam Homestay</a>, pe care ți-o pusesem ieri. Are recif bun și corali. Pe Booking aceeași Gloria costă 80 € pe noapte, deci aici asociația e mai ieftină. Singurele de pe Fam cu mai multe păreri, Rufas și Lagoon, au note proaste: 3,18 și 3,12 din 5</td></tr>
  <tr><td data-l="Zona"><b>Friwen</b><br><span class="muted">de luat în seamă</span></td>
    <td data-l="Alegerea"><a href="https://www.stayrajaampat.com/accommodation/nyandetor-homestay/">Nyandetor Homestay</a><br><b>53 € pe noapte</b></td>
    <td data-l="De ce"><b>79 de păreri scrise, din 2015</b>, față de 25 la <a href="https://www.stayrajaampat.com/accommodation/korain-homestay/">Korain</a>, pe care ți-o pusesem înainte. Recif bun, corali și perete de recif, iar Friwen Wall e chiar acolo — unul dintre locurile la care altfel ați merge cu barca, la 30 € dus-întors. Pe <a href="https://www.booking.com/hotel/id/nyandetor-homestay.en-gb.html?checkin=2027-02-11&amp;checkout=2027-02-14&amp;group_adults=2&amp;no_rooms=1&amp;selected_currency=EUR">Booking</a> e mai scumpă, 66 €</td></tr>
  <tr><td data-l="Zona"><b>Batanta</b><br><span class="muted">nu e în plan</span></td>
    <td data-l="Alegerea"><a href="https://www.stayrajaampat.com/accommodation/dayan-dive-homestay-raja-ampat/">Dayan Dive Homestay</a><br><b>59 € pe noapte</b></td>
    <td data-l="De ce"><b>198 de păreri scrise</b>, recif bun, corali și perete de recif. Pe Booking costă 80 €, deci asociația e mai ieftină. <a href="https://www.booking.com/hotel/id/batanta-panorama-homestay.en-gb.html?checkin=2027-02-11&amp;checkout=2027-02-14&amp;group_adults=2&amp;no_rooms=1&amp;selected_currency=EUR">Batanta Panorama</a>, pe care ți-o pusesem ieri, are 9,3 din 33 pe Booking la 36 € — dar numai 10 păreri scrise la asociație, fiindcă s-a deschis în 2025. Minusul zonei rămâne transferul: Batanta e departe</td></tr>
</table>
<p class="muted"><b>Pe 27 decembrie ai scos baza de lângă Waisai</b> („Scoate Waisai"), așa că nu mai apare aici. <a href="https://www.stayrajaampat.com/accommodation/warimpurem-homestay/">Warimpurem</a>, cea pe care o aveam acolo, rămâne în tabelul mare de mai jos.</p>

<h2 id="recif-de-la-mal"><span id="top-cazari"></span>Reciful la care ajungi fără barcă: unde chiar e bun</h2>
<p>Până acum pagina se bizuia pe semnul „recif bun" pe care asociația îl pune în fișa fiecărei cazări. Semnul ăsta e doar da sau nu, și îl dă gazda despre propria ei plajă. Pe 27 decembrie am citit în schimb <b>textele oaspeților de la toate cele 67 de cazări din zonele planului care au cel puțin 15 păreri scrise</b> și am numărat, pentru fiecare, de câte ori lumea laudă anume apa din fața casei și de câte ori se plânge de ea. <span class="muted">Scriptul e <code>tools/raja-ampat/recif.js</code> și păstrează toate părerile întregi în <code>tools/snapshots/</code>, ca data viitoare să nu mai fie nevoie să deschidă nimeni site-ul.</span></p>
<p><b>Procentul din tabel e: din câte păreri scrise are cazarea, în câte se laudă apa la care se ajunge fără barcă.</b> Asta cuprinde reciful din față, dar și <b>jurul insulei și ce e la câteva minute pe jos</b> — la o insulă mică, „reciful din jurul insulei" chiar e reciful de acasă. Ieșirile cu barca nu se numără. Nu e o notă, e cât de des îi vine lumii să pomenească asta neîntrebată. O cazare cu 20 de păreri și 8 laude stă mai bine decât una cu 200 de păreri și 20.</p>
<table class="t3tab">
  <tr><th>Loc din 45</th><th>Cazarea</th><th>Unde</th><th>Laudă apa de lângă casă</th><th>Pe noapte</th><th>Ce scrie lumea</th></tr>
  <tr><td class="n" data-l="Loc">1</td><td data-l="Cazarea"><a href="https://www.stayrajaampat.com/accommodation/avinsea-homestay/">Avinsea</a></td><td data-l="Unde">vestul insulei Gam</td><td class="n" data-l="Laudă apa de lângă casă">36,7 %<br><span class="muted">18 laude, 0 plângeri, din 49 de păreri</span></td><td class="n" data-l="Pe noapte">73 €</td><td data-l="Ce scrie lumea">„Reciful din față și cel de peste canal, la Citrus Reef, a fost unul dintre cele mai spectaculoase din toate cele două săptămâni ale noastre în Raja Ampat." Și: „Reciful casei era excelent, iar Citrus Reef era aproape"</td></tr>
  <tr><td class="n" data-l="Loc"><b>2</b></td><td data-l="Cazarea"><a href="https://www.stayrajaampat.com/accommodation/yengkris-homestay/"><b>Yengkris</b></a> ← a voastră</td><td data-l="Unde">estul insulei Gam</td><td class="n" data-l="Laudă apa de lângă casă"><b>32,8 %</b><br><span class="muted">19 laude, 1 plângere, din 58 de păreri</span></td><td class="n" data-l="Pe noapte">59 €</td><td data-l="Ce scrie lumea">„Un recif fantastic și sănătos, la câțiva metri de țărm." Și: „Reciful casei e excepțional, cu corali sănătoși și o varietate impresionantă de viață marină." Singura „plângere" e de fapt despre plasticul pe care familia îl strânge zilnic de pe plajă</td></tr>
  <tr><td class="n" data-l="Loc"><b>3</b></td><td data-l="Cazarea"><a href="https://www.stayrajaampat.com/accommodation/gloria-dive-homestay/"><b>Gloria Dive</b></a> ← a voastră</td><td data-l="Unde">Piaynemo, insulele Fam</td><td class="n" data-l="Laudă apa de lângă casă"><b>31,5 %</b><br><span class="muted">28 laude, 0 plângeri, din 89 de păreri</span></td><td class="n" data-l="Pe noapte">56 €</td><td data-l="Ce scrie lumea">„Cel mai neobișnuit recif de casă… în fiecare zi am făcut snorkeling și am văzut rechini, broaște-țestoase și atâtea feluri de pești." <b>E deja alegerea noastră pentru Fam</b>, și iese bine și pe criteriul ăsta</td></tr>
  <tr><td class="n" data-l="Loc">4</td><td data-l="Cazarea"><a href="https://www.stayrajaampat.com/accommodation/snonbepur-homestay/">Snonbepur</a></td><td data-l="Unde">insula Dayan, lângă Batanta</td><td class="n" data-l="Laudă apa de lângă casă">28,0 %<br><span class="muted">30 laude, 0 plângeri, din 107 de păreri</span></td><td class="n" data-l="Pe noapte">64 €</td><td data-l="Ce scrie lumea">„Reciful casei e uimitor și neatins.” Și: <b>„desimea și felurile de pești au fost cele mai bune pe care le-am găsit în Raja”</b></td></tr>
  <tr><td class="n" data-l="Loc">5</td><td data-l="Cazarea"><a href="https://www.stayrajaampat.com/accommodation/biryei-homestay/">Biryei</a></td><td data-l="Unde">insula Birie, lângă Batanta</td><td class="n" data-l="Laudă apa de lângă casă">27,8 %<br><span class="muted">30 laude, 0 plângeri, din 108 de păreri</span></td><td class="n" data-l="Pe noapte">47 €</td><td data-l="Ce scrie lumea">„Reciful casei e frumos, iar lucrurile de făcut sunt multe, bine gândite și ieftine.”</td></tr>
  <tr><td class="n" data-l="Loc">6</td><td data-l="Cazarea"><a href="https://www.stayrajaampat.com/accommodation/yenros-homestay/">Yenros</a></td><td data-l="Unde">estul insulei Gam</td><td class="n" data-l="Laudă apa de lângă casă">24,2 %<br><span class="muted">46 laude, 2 plângeri, din 190 de păreri</span></td><td class="n" data-l="Pe noapte">50 €</td><td data-l="Ce scrie lumea"><b>Singura pe care o laudă și o sursă din afară, nu doar oaspeții ei.</b> Bloggerița de la At the Edge of the Map, cea care spune să nu dormi pe Kri, își începe lista cu: „Cel mai bun recif de casă: Yenros Homestay, Gam. Gratis, chiar în fața căsuțelor" și „cel mai bun snorkeling gratuit pe care l-am găsit la o pensiune, din punctul de vedere al coralilor". Cele două plângeri spun că <b>bunătatea nu e chiar în față, ci la 50 de metri spre stânga</b></td></tr>
  <tr><td class="n" data-l="Loc">7</td><td data-l="Cazarea"><a href="https://www.stayrajaampat.com/accommodation/yenanas-paradise-homestay/">Yenanas Paradise</a></td><td data-l="Unde">insula Gam</td><td class="n" data-l="Laudă apa de lângă casă">24,2 %<br><span class="muted">15 laude, 1 plângere, din 62 de păreri</span></td><td class="n" data-l="Pe noapte">59 €</td><td data-l="Ce scrie lumea">„Snorkelingul chiar din față a fost atât de bun!" Dar un oaspete e mai puțin încântat: <b>„Reciful casei e bun, dar nimic deosebit"</b></td></tr>
  <tr><td class="n" data-l="Loc">8</td><td data-l="Cazarea"><a href="https://www.stayrajaampat.com/accommodation/yenaduak-homestay/">Yenaduak</a></td><td data-l="Unde">insula Birie</td><td class="n" data-l="Laudă apa de lângă casă">22,9 %<br><span class="muted">16 laude, 0 plângeri, din 70 de păreri</span></td><td class="n" data-l="Pe noapte">64 €</td><td data-l="Ce scrie lumea">„Reciful casei a fost grozav — n-am înțeles cât de bune erau condițiile până n-am ieșit cu barca în altă parte și am dat de curenții puternici.”</td></tr>
  <tr><td class="n" data-l="Loc">9</td><td data-l="Cazarea"><a href="https://www.stayrajaampat.com/accommodation/delvin-homestay/">Delvin</a></td><td data-l="Unde">nordul insulei Gam</td><td class="n" data-l="Laudă apa de lângă casă">19,8 %<br><span class="muted">18 laude, 1 plângere, din 91 de păreri</span></td><td class="n" data-l="Pe noapte">47 €</td><td data-l="Ce scrie lumea"><b>„Marea chiar din fața căsuțelor e uluitoare, iar pontonul duce la un recif care e printre cele mai frumoase pe care le-am văzut.”</b> Are și cele mai multe păreri dintre cele de pe coasta de nord a insulei Kri</td></tr>
  <tr><td class="n" data-l="Loc">10</td><td data-l="Cazarea"><a href="https://www.stayrajaampat.com/accommodation/marwes-homestay/">Marwes</a></td><td data-l="Unde">insula Batanta</td><td class="n" data-l="Laudă apa de lângă casă">17,3 %<br><span class="muted">9 laude, 0 plângeri, din 52 de păreri</span></td><td class="n" data-l="Pe noapte">59 €</td><td data-l="Ce scrie lumea">„Ne-a plăcut mult snorkelingul în jurul recifului de acasă.”</td></tr>
  <tr><td class="n" data-l="Loc"><b>11</b></td><td data-l="Cazarea"><a href="https://www.stayrajaampat.com/accommodation/sawedi-homestay/"><b>Sawedi</b></a> ← a voastră</td><td data-l="Unde">insula Mansuar</td><td class="n" data-l="Laudă apa de lângă casă"><b>17,2 %</b><br><span class="muted">11 laude, 0 plângeri, din 64 de păreri</span></td><td class="n" data-l="Pe noapte">70 €</td><td data-l="Ce scrie lumea">Cea mai bună de pe Mansuar, și <b>deja alegerea noastră acolo</b>. „Snorkelingul a fost uimitor; am văzut broaște-țestoase verzi mari și o mulțime de rechini chiar acolo!"</td></tr>
  <tr><td class="n" data-l="Loc">12</td><td data-l="Cazarea"><a href="https://www.stayrajaampat.com/accommodation/jou-suba-homestay/">Jou Suba</a></td><td data-l="Unde">Yef Kabu</td><td class="n" data-l="Laudă apa de lângă casă">16,3 %<br><span class="muted">17 laude, 3 plângeri, din 104 de păreri</span></td><td class="n" data-l="Pe noapte">59 €</td><td data-l="Ce scrie lumea">„Snorkelingul pe recifurile din fața casei e excelent, iar la câteva minute cu barca se deschid recifuri nemaivăzut de dese și de felurite.”</td></tr>
  <tr><td class="n" data-l="Loc">13</td><td data-l="Cazarea"><a href="https://www.stayrajaampat.com/accommodation/warahnus-dive-homestay/">Warahnus Dive</a></td><td data-l="Unde">insula Kri</td><td class="n" data-l="Laudă apa de lângă casă">15,8 %<br><span class="muted">25 laude, 0 plângeri, din 158 de păreri</span></td><td class="n" data-l="Pe noapte">59 €</td><td data-l="Ce scrie lumea">„Reciful casei e frumos.” <b>Cea mai bine văzută de pe Kri</b>, și din 158 de păreri niciuna nu se plânge de recif</td></tr>
  <tr><td class="n" data-l="Loc">14</td><td data-l="Cazarea"><a href="https://www.stayrajaampat.com/accommodation/kayafyof-homestay/">Kayafyof</a></td><td data-l="Unde">Arborek</td><td class="n" data-l="Laudă apa de lângă casă">15,1 %<br><span class="muted">11 laude, 0 plângeri, din 73 de păreri</span></td><td class="n" data-l="Pe noapte">47 €</td><td data-l="Ce scrie lumea">„Snorkeling minunat și ușor, chiar de la pontonul de lângă căsuță.” Cea mai bună de pe Arborek</td></tr>
  <tr><td colspan="6" class="muted"><b>Și cele de pe Kri pe care le aveam în vedere, ca să se vadă diferența:</b></td></tr>
  <tr><td class="n" data-l="Loc">20</td><td data-l="Cazarea"><a href="https://www.stayrajaampat.com/accommodation/turtle-homestay/">Turtle</a></td><td data-l="Unde">insula Kri</td><td class="n" data-l="Laudă apa de lângă casă">11,9 %<br><span class="muted">25 laude, 3 plângeri, din 210 de păreri</span></td><td class="n" data-l="Pe noapte">94 €</td><td data-l="Ce scrie lumea"><b>Cea mai bună de pe Kri, și tot aici sunt cele mai urâte două propoziții din toată căutarea:</b> „Reciful casei e dezamăgitor, albirea coralilor e aici o realitate foarte tristă" și <b>„Reciful din apa mică din fața pensiunii e aproape complet distrus"</b></td></tr>
  <tr><td class="n" data-l="Loc">23</td><td data-l="Cazarea"><a href="https://www.stayrajaampat.com/accommodation/yenbuba-homestay/">Yenbuba</a></td><td data-l="Unde">insula Kri</td><td class="n" data-l="Laudă apa de lângă casă">11,4 %<br><span class="muted">26 laude, 4 plângeri, din 229 de păreri</span></td><td class="n" data-l="Pe noapte">70 €</td><td data-l="Ce scrie lumea">„Reciful casei e frumos, <b>numai că insula Kri trece acum printr-o albire puternică a coralilor și prin gunoaie</b>." Alt oaspete: „M-am simțit puțin dezamăgit de reciful chiar din fața pensiunii"</td></tr>
  <tr><td class="n" data-l="Loc">27</td><td data-l="Cazarea"><a href="https://www.stayrajaampat.com/accommodation/lumba-lumba-guesthouse/">Lumba Lumba</a></td><td data-l="Unde">insula Kri</td><td class="n" data-l="Laudă apa de lângă casă">10,8 %<br><span class="muted">30 laude, 2 plângeri, din 279 de păreri</span></td><td class="n" data-l="Pe noapte">64 €</td><td data-l="Ce scrie lumea"><b>Vestea bună:</b> din 279 de păreri, <b>niciuna nu spune că reciful ei e mort</b> — deci fraza aceea dintr-o ședere din 2018 nu se repetă nicăieri. Singura plângere e din 2019 și e despre plastic, nu despre corali. „Reciful casei avea snorkeling grozav chiar în prag." <b>Vestea proastă: e lăudat de două-trei ori mai rar decât la cele de pe Gam</b></td></tr>
  <tr><td class="n" data-l="Loc">44</td><td data-l="Cazarea"><a href="https://www.stayrajaampat.com/accommodation/brar-homestay/">Brar</a></td><td data-l="Unde">insula Kri</td><td class="n" data-l="Laudă apa de lângă casă">3,0 %<br><span class="muted">2 laude, 0 plângeri, din 66 de păreri</span></td><td class="n" data-l="Pe noapte">47 €</td><td data-l="Ce scrie lumea"><b>Asta e cazarea pe care v-o pusesem prima, la începutul căutării.</b> O singură părere din 66 pomenește reciful din față. Nu înseamnă că e rău — înseamnă că nimeni nu scrie despre el, iar la o cazare unde stai zile întregi tocmai pentru apă, tăcerea asta e un răspuns</td></tr>
</table>
<p><b>Verdictul, pe scurt: Gam și Piaynemo sunt clar mai bune decât Kri.</b> În frunte stau <b>Avinsea 36,7 %, Yengkris 32,8 % și Gloria Dive 31,5 %</b> — primele două de pe Gam, a treia la Piaynemo, adică exact locurile în care dormiți. Dintre cele mari de pe Kri, cea mai bună e la <b>11,9 %</b>. Cele două plângeri care spun pe nume „corali albiți" sunt amândouă de pe Kri.</p>
<p><b>O medie pe toată zona nu ajută la alegere.</b> Pe Mansuar, satele ies la 11,4 %, dar <b>Sawedi, unde dormiți voi, iese la 17,2 %</b> — media zonei e coborâtă de locuri în care nu stați. Așa că am numărat pe fiecare cazare în parte, din 45 care au cel puțin 45 de păreri scrise.</p>
<p><b>Dar nu e insula, e locul.</b> Pe zone, procentele ies așa:</p>
<table class="t3tab">
  <tr><th>Zona</th><th>Cât de des e lăudat reciful la care ajungi fără barcă</th><th>Din câte păreri scrise</th><th>Cazări</th></tr>
  <tr><td data-l="Zona"><b>Fam: Piaynemo</b> <span class="muted">(Gloria Dive, Yenmankankan)</span></td><td class="n" data-l="Lăudat"><b>29,5 %</b></td><td class="n" data-l="Păreri">105</td><td class="n" data-l="Cazări">2</td></tr>
  <tr><td data-l="Zona"><b>Gam de est</b> <span class="muted">(Yenros, Yengkris)</span></td><td class="n" data-l="Lăudat"><b>25,3 %</b></td><td class="n" data-l="Păreri">273</td><td class="n" data-l="Cazări">3</td></tr>
  <tr><td data-l="Zona"><b>Gam, nordul și vestul</b> <span class="muted">(Avinsea, Yenanas)</span></td><td class="n" data-l="Lăudat"><b>23,3 %</b></td><td class="n" data-l="Păreri">287</td><td class="n" data-l="Cazări">8</td></tr>
  <tr><td data-l="Zona">Friwen</td><td class="n" data-l="Lăudat">19,4 %</td><td class="n" data-l="Păreri">124</td><td class="n" data-l="Cazări">3</td></tr>
  <tr><td data-l="Zona">Batanta și insulițele din jur <span class="muted">(Dayan, Birie)</span></td><td class="n" data-l="Lăudat">16,8 %</td><td class="n" data-l="Păreri">790</td><td class="n" data-l="Cazări">9</td></tr>
  <tr><td data-l="Zona">Mansuar <span class="muted">(Sawedi, Erens, Sauwandarek)</span></td><td class="n" data-l="Lăudat">12,7 %</td><td class="n" data-l="Păreri">283</td><td class="n" data-l="Cazări">6</td></tr>
  <tr><td data-l="Zona"><b>Kri</b></td><td class="n" data-l="Lăudat">12,1 %</td><td class="n" data-l="Păreri">1.551</td><td class="n" data-l="Cazări">15</td></tr>
  <tr><td data-l="Zona">Rufas</td><td class="n" data-l="Lăudat">10,2 %</td><td class="n" data-l="Păreri">295</td><td class="n" data-l="Cazări">2</td></tr>
  <tr><td data-l="Zona"><b>Gam de sud</b> <span class="muted">(Corepen, Mandarin, Beser Bay)</span></td><td class="n" data-l="Lăudat"><b>9,0 %</b></td><td class="n" data-l="Păreri">1.135</td><td class="n" data-l="Cazări">9</td></tr>
  <tr><td data-l="Zona">Fam, restul <span class="muted">(Pam, Keruwo, Andau)</span></td><td class="n" data-l="Lăudat">8,9 %</td><td class="n" data-l="Păreri">282</td><td class="n" data-l="Cazări">8</td></tr>
  <tr><td data-l="Zona">Arborek</td><td class="n" data-l="Lăudat">7,4 %</td><td class="n" data-l="Păreri">462</td><td class="n" data-l="Cazări">9</td></tr>
  <tr><td data-l="Zona">Vestul insulei Waigeo</td><td class="n" data-l="Lăudat">6,7 %</td><td class="n" data-l="Păreri">269</td><td class="n" data-l="Cazări">3</td></tr>
</table>
<p><b>Sudul insulei Gam stă mai prost decât Kri</b>, și se sprijină pe multe păreri, 1.135. Deci „du-te pe Gam, nu pe Kri" ar fi o concluzie falsă. Cea adevărată e mai precisă: <b>contează bucata de recif din fața casei, nu insula.</b> Coasta de est a insulei Gam și nordul ei au recifuri pe care oaspeții le laudă de două ori mai des decât oriunde în plan; sudul aceleiași insule, nu.</p>
<p><b>Și atunci de ce nicio noapte pe Kri?</b> Nu fiindcă ar fi rea, ci fiindcă <b>nu are niciun loc care să iasă în evidență</b>. Numărând laudele pentru recif, coasta ei de nord iese chiar bine: <b>Delvin 19,8 % din 91 de păreri</b>, iar Nyandesner urcă la 21,4 % și Bin Meos la 20,0 % — dar acelea sunt din 28, respectiv 25 de păreri, iar când sunt atât de puține păreri, două-trei laude în plus sau în minus mută procentul cu zece puncte. Dar cele pe care le găsiți voi primele, cele mari de pe coasta de sud unde merge toată lumea, stau la <b>11–12 % din două-trei sute de păreri</b>: Turtle 11,9 % la 94 € pe noapte, Yenbuba 11,4 %, Lumba Lumba 10,8 %. Pe Gam, pe Friwen și la Piaynemo sunt locuri care trec de 31 %. Faima insulei Kri vine de la Cape Kri, care e un <b>loc unde te duci cu barca</b>, nu apa din fața pontonului unde dormi — și acolo ajungem oricum, o zi întreagă, de pe Gam.</p>
<p><b>Și de ce se întâmplă asta nu e o părere, ci un lucru măsurat.</b> Albirea mare a coralilor din finalul lui 2024 și începutul lui 2025 a lovit cel mai tare tocmai strâmtoarea Dampier, unde stă Kri. Fundația care urmărește zona scrie, pe 23 decembrie 2024: <b>„recifele cel mai grav afectate sunt în strâmtoarea Dampier"</b>. Un biolog marin care era acolo în august 2026 spune că <b>„estul strâmtorii Dampier a fost lovit rău"</b> și că „a fost moarte de corali", dar adaugă două lucruri care contează: la Cape Kri „se vede moartea coralilor, dar acum se reface încet", iar <b>„coralii de adâncime nu sunt morți"</b>. Pe de altă parte, organizația de conservare care face teste acolo scria pe 4 ianuarie 2026 că <b>recifele din Raja Ampat „au fost cruțate"</b> de albirea gravă. Deci sursele nu sunt de acord între ele, și nu aleg eu în locul lor — dar părerile oaspeților din tabel, care sunt de pe teren și proaspete, se potrivesc cu prima variantă, nu cu a doua.</p>
<p class="warn"><b>Un procent mic poate să însemne că nimeni nu scrie despre apă, nu că apa e slabă.</b> La <b>Rufas</b> sunt 14 laude din 153 de păreri, dar <b>zero plângeri</b>: oamenii scriu acolo despre cum au fost primiți, nu despre recif. Pe <b>Arborek</b>, patru cazări din nouă n-au nicio frază despre apa din față. Un procent mic se citește cu coloana plângerilor alături, nu ca o notă proastă.</p>
<p class="muted">Ce <b>nu</b> spune tabelul ăsta: nu măsoară cât de buni sunt coralii, ci cât de des scrie lumea despre ei. O cazare nouă, cu puține păreri, poate avea un recif grozav și un procent mic. Și numărătoarea e făcută de un script care caută cuvinte, deci greșește uneori în ambele sensuri — de pildă la Yengkris a numărat ca plângere o frază care laudă plaja și pomenește plasticul. De aceea fiecare rând de sus are și citatul, nu doar cifra.</p>
<h3 id="recomandarea-bazelor">Ce vă recomand: păstrați toate cele trei cazări</h3>
<p><b>Două din cele trei cazări ale voastre sunt pe locurile 2 și 3 din 45</b>, la singurul lucru care se potrivește cu ce vreți — să intrați în apă fără barcă. A treia e pe 11. <b>Nu e nimic de mutat.</b> De ce fiecare:</p>
<ul>
  <li><b>Yengkris, 7 nopți.</b> Locul 2 cu 32,8 %, și e baza cea mai lungă — adică nopțile cele mai multe sunt tocmai la apa cea mai lăudată. <b>Gam e și zona în care au dormit cei mai mulți</b>: 13 relatări din 36 și 6 filme din 10. Singura zonă care iese bine în amândouă felurile: și la laude pentru recif, și la câți au dormit acolo.</li>
  <li><b>Gloria Dive, 3 nopți.</b> Locul 3 cu 31,5 %, din 89 de păreri și <b>nicio plângere</b>.</li>
  <li><b>Sawedi, 4 nopți.</b> Locul 11 din 45, cu 17,2 %. <b>Nu e acolo pentru recif</b>, ci pentru raia manta de la Manta Sandy, satul Sauwandarek la câteva minute pe jos, și pentru că e baza cea mai apropiată de Waisai în ziua zborului.</li>
</ul>
<p><b>Ce am cântărit și am lăsat deoparte, ca să știți că n-a fost din lene:</b></p>
<ul>
  <li><b>Avinsea, locul 1 cu 36,7 %.</b> E pe vestul insulei Gam, departe de tot ce aveți în plan, și <b>procentul stă pe 49 de păreri</b>, cel mai subțire din primele zece. Ar însemna să renunțați la nopțile din Fam pentru un procent care se poate schimba mult după numai zece păreri noi.</li>
  <li><b>Insulițele de lângă Batanta</b> — Snonbepur pe locul 4, Biryei pe 5, Yenaduak pe 8. <b>Sunt bune, și șase relatări au dormit pe acolo.</b> Dar se ajunge din Sorong, nu din Waisai: ar rupe tot drumul.</li>
  <li><b>Arborek, unde au dormit șase și care apare în cinci filme din zece.</b> Cea mai bună cazare de acolo, Kayafyof, e abia pe locul 14, iar pe toată insula <b>14 din cele 21 de laude vorbesc despre ponton</b>, nu despre plajă. Plângerile sunt despre mal: „mostly dead but if you swim further out it is very nice" și „full of dead corals making it difficult to walk in the water". <b>Pontonul e bun, plaja nu</b> — deci Arborek e o oprire, nu o bază. Opriți acolo pe 15, cum era.</li>
  <li><b>Kri, unde au dormit unsprezece din 36.</b> E cea mai populară și cea mai testată — 1.234 de păreri — și cea mai bună cazare de acolo, Warahnus, e pe locul 13. <b>Trei relatări noi spun același lucru</b>: albire puternică, una o numește „dezamăgitoare", alta scrie despre gunoi adus de curent. Una pomenește o albire din decembrie 2024 de la care coralii și-au revenit doar în parte. Faima insulei vine de la Cape Kri, un loc de scufundări. O zi cu barca e exact cât trebuie.</li>
</ul>
<h3 id="rufas">Rufas: frumos în poze, dar notele au căzut în 2025 și 2026</h3>
<p><b>Întâi unde e: insulele Fam, lângă Piaynemo.</b> Deci nu e un ocol și nu scoate nimic din plan — <b>ar fi în locul celor 3 nopți de la Gloria Dive</b>, nu pe lângă ele. Sunt două pensiuni pe aceeași insulă, Rufas Homestay și Lagoon Homestay, iar bungalourile pe apă, cele care arată cel mai bine în poze, sunt la Lagoon.</p>
<table class="t3tab">
  <tr><th>Ce</th><th>Rufas sau Lagoon</th><th>Gloria Dive, unde stați</th></tr>
  <tr><td data-l="Ce"><b>Pe noapte</b></td><td data-l="Rufas sau Lagoon"><b>977.500 de rupii (50 €)</b>, amândouă</td><td data-l="Gloria Dive, unde stați">1.103.700 de rupii (56 €)</td></tr>
  <tr><td data-l="Ce"><b>Barca de la Waisai</b></td><td data-l="Rufas sau Lagoon"><b>2.500.000 de rupii (127 €)</b> dus<br><span class="muted">barcă lungă de maximum 4 locuri, costul se împarte</span></td><td data-l="Gloria Dive, unde stați">vine din Gam, nu din Waisai</td></tr>
  <tr><td data-l="Ce"><b>Nota oaspeților</b></td><td data-l="Rufas sau Lagoon"><b>3,18</b> Rufas, <b>3,12</b> Lagoon<br><span class="muted">media directorului e 4,50</span></td><td data-l="Gloria Dive, unde stați"><b>4,10</b></td></tr>
  <tr><td data-l="Ce"><b>Laudă reciful de la mal</b></td><td data-l="Rufas sau Lagoon">9,2 % Rufas <span class="muted">locul 32</span><br>11,3 % Lagoon <span class="muted">locul 24</span><br><b>dar nicio plângere despre recif</b></td><td data-l="Gloria Dive, unde stați"><b>31,5 %</b><br><span class="muted">locul 3 din 45</span></td></tr>
</table>
<p><b>Nota de 3,18 e aproape cea mai mică din tot directorul</b>, la o medie de 4,50, iar Yengkris are 5,00. Am citit toate cele 152 de păreri de la Rufas ca să văd de ce, și <b>nemulțumirile grave se strâng în ultimii doi ani</b>: 4 din 38 de păreri în 2025 și 3 din 14 în 2026, față de aproape niciuna între 2020 și 2024.</p>
<p><b>Ce scriu oaspeții, cuvânt cu cuvânt:</b> în septembrie 2026, un om care era acolo a treia oară — „The worst homestay we have ever stayed at" și <b>„The operator has clearly changed since our first visit"</b>. În aprilie 2026 — „WARNING…WARNING…WARNING DO NOT STAY IN THIS LODGING", cu gunoiul neridicat din baie trei zile și <b>„In 3 days, there was never any water to take a shower"</b>. În noiembrie 2025 — „NIGHTMARE IN PARADISE", iar barca trimisă să-i ia a întârziat peste cinci ore. La Lagoon, cea mai nouă părere, din noiembrie 2026: <b>„Don't trust these people. They will ruin your Raja Ampat trip."</b></p>
<p><b>Ce e corect spus și de partea cealaltă.</b> Asociația a răspuns public sub una dintre ele și a oferit banii înapoi, deci recunoaște că ceva n-a mers. Un om care a stat 5 nopți într-un an și 13 în următorul scrie că <b>toată gama, de la minunat la groaznic, e adevărată</b>, și că rețeta e „manage your expectations, come prepared, don't stay too long". O părere din octombrie 2026 laudă locul și spune că mâncarea a fost bună după ce a vorbit cu gazda. Și insula are două părți: cineva scrie că <b>partea cu scufundări e curată și îngrijită, iar cealaltă nu</b>.</p>
<p><b>Coralii de la Rufas sunt buni</b>, iar oamenii îi laudă vorbind despre <b>reciful din jurul insulei</b>, nu despre apa din fața casei: insula e mică și se înconjoară înot în vreo oră și jumătate. Ce scriu: <b>„amazing and colorful house reef that takes about 1.5 hours to snorkel around the island"</b>, „The coral reef around the island is absolutely incredible", iar la Lagoon <b>„the incredible snorkeling you get right around the island, with loads of fishes in the clearest water"</b> și „some of the best snorkeling we had in Raja Ampat". <b>Coralii din videoclip sunt reali.</b></p>
<p><b>Atunci de ce iese tot jos în clasament?</b> Fiindcă procentul se împarte la toate părerile scrise, iar la Rufas părerile sunt pline de altceva. <b>14 laude din 153 de păreri — dar zero plângeri despre recif.</b> Nimeni nu spune că apa e slabă; oamenii scriu despre cum au fost primiți. <b>Reciful e bun. Problema e pe uscat.</b></p>
<p><b>Un amănunt din părerile lor, care contează pentru voi:</b> <b>laguna însăși e tulbure</b> — „the lagoon itself is murky and not much to do except float" — <b>iar coralii buni sunt în jurul insulei</b>, nu în lagună. Laguna e de privit de sus, de la belvedere.</p>
<p><b>Ce aș face: aș rămâne la Gloria Dive.</b> Rufas e cu 6 € mai ieftin pe noapte, și coralii lui sunt buni — asta e adevărat. <b>Motivul nu e reciful, ci ce se întâmplă pe uscat:</b> o notă de 3,18 față de 4,10, care coboară de doi ani, cu apă de duș care a lipsit trei zile și o barcă de luat care a întârziat peste cinci ore. <b>Frumusețea din poze e reală — laguna și bungalourile pe apă există</b> — dar nu ea e lucrul pentru care mergeți acolo. <b>Dacă vreți totuși să-l vedeți, se vede într-o zi</b>: e în aceleași insule Fam, la o ieșire cu barca din Gloria Dive.</p>
<p class="warn"><b>Ce n-am verificat:</b> n-am întrebat pensiunile dacă prețul de 977.500 de rupii e pe bungalou sau de persoană, și <b>n-am întrebat dacă au locuri libere pe 11–14 februarie</b>. Cursul folosit pentru lei și euro: <b>1 € = 19.709,66 rupii</b>, de la Banca Centrală Europeană, publicat pe 24 decembrie 2026.</p>
<h2 id="toate">Toate cele ${m.dir.cazari.length} de cazări, pe zone</h2>
<p class="muted"><b>Sari la insulă:</b> ${nav}</p>
<p>Din directorul asociației. <b>„Păreri scrise"</b> e câte texte au lăsat oaspeții, cu anul primului și al ultimului — acolo se vede dacă locul e vechi și ținut, sau nou. <b>„Stele"</b> e nota din 5 și, sub ea, de la câți oameni vine; sunt mereu mult mai puțini decât cei care scriu. Prețul e pe noapte, pentru doi, cu trei mese. <b>„Barca de la Waisai"</b> e cât costă drumul cu barca de la portul în care vă lasă feribotul până la cazare, dus: e prețul <b>pe barcă</b>, nu pe om, și se împarte între cei care urcă în ea — dacă sunteți singuri, îl plătiți întreg. Coloana <b>„Pe Booking"</b> arată prețul pe noapte acolo și duce direct la pagina de pe Booking, când cazarea e și acolo.</p>
<p><b>Barca e costul ascuns al acestei vacanțe.</b> Nu intră în prețul pe noapte și nu intră nici în taxe, dar la Fam costă cât trei nopți de cazare. ${m.barca.cu} din cele ${m.dir.cazari.length} de cazări scriu o cifră pe pagina lor; restul de ${m.barca.fara} trimit la o listă de prețuri sau spun să întrebați gazda. Unde scriu, se vede o regulă simplă: <b>cu cât e mai departe de Waisai, cu atât mai scump</b> — ${m.barca.minEuro} € lângă Waisai, ${m.barca.medianaEuro} € la mijloc, ${m.barca.maxEuro} € la Ayau, în nordul îndepărtat, unde drumul ține cinci ore.</p>
${zone}

<h2 id="doar-booking">Cele ${doar.n} care sunt doar pe Booking</h2>
<p>Nu sunt membre ale asociației, deci nu apar în tabelele de mai sus. Prețul e totalul pe trei nopți, 11–14 februarie 2027.</p>
${doar.html}

<h2 id="ce-spun-sursele">Ce spun sursele despre unde să stai — și unde mă contrazic</h2>
<p><b>Până pe 27 decembrie, articolele de mai jos erau pe pagină cu câte o constatare fiecare, dar nu le comparasem cu recomandarea mea.</b> Acum sunt citite întregi, toate 18, și puse cap la cap cu planul. Rezultatul schimbă ceva important: <b>Kri nu e o alegere evidentă, e o alegere contestată.</b> Patru surse spun să nu dormi acolo, cinci spun că e cea mai bună bază. Mai jos sunt amândouă taberele, cu ce au scris, ca să hotărâți voi.</p>

<h3 id="kri-contestat">Kri: cine spune da și cine spune nu</h3>
<table class="t3tab">
  <tr><th>Sursa</th><th>Unde a stat autorul</th><th>Ce spune despre Kri</th><th>Data</th></tr>
  <tr><td data-l="Sursa"><a href="https://attheedgeofthemap.blog/raja-ampat-kri-where-to-stay/">At the Edge of the Map</a>, pagina ei despre Kri</td><td data-l="Unde a stat">Gam. <b>Pe Kri n-a dormit</b> — „m-am așezat în Gam, dar am trecut pe lângă Kri de multe ori cu barca"</td><td data-l="Ce spune"><b>Împotrivă, cel mai apăsat.</b> Verdictul ei într-un cuvânt: <b>„vizitează, nu dormi"</b>. Motivele: e aglomerată („pensiunile sunt înghesuite una într-alta pe mal"), are șobolani, bărcile de scufundări sunt mai pline, iar <b>aceleași excursii se fac din orice insulă vecină</b>. Concluzia ei: „nu trebuie să dormi pe Kri ca să vezi Kri" — se face o ieșire de o zi la Cape Kri din Gam, 900.000 de rupii (46 €) pe barcă, cu bancul de nisip și Mioskon</td><td data-l="Data">21 dec 2026</td></tr>
  <tr><td data-l="Sursa"><a href="https://attheedgeofthemap.blog/raja-ampat-snorkeling/">At the Edge of the Map</a>, pagina ei de snorkeling</td><td data-l="Unde a stat">Gam, la Yenros</td><td data-l="Ce spune"><b>Împotrivă.</b> La capitolul „ce aș sări": <b>snorkelingul din jurul insulei Kri</b>, „probabil reciful cel mai banal pe care l-am văzut în Raja Ampat". Despre Cape Kri: „nimic deosebit pentru mine". În schimb, cel mai bun recif gratuit de la o pensiune i s-a părut cel de la Yenros, pe Gam</td><td data-l="Data">20 nov 2026</td></tr>
  <tr><td data-l="Sursa"><a href="https://remoteandafloat.com/best-homestays-in-raja-ampat-reviews/">Remote + Afloat</a></td><td data-l="Unde a stat">8 nopți pe Kri, apoi Mansuar, Gam, Arborek</td><td data-l="Ce spune"><b>Împotrivă, și lovește exact în recomandarea mea.</b> „Chiar există o problemă cu șobolanii pe Kri." Pensiunea lor de pe Kri li s-a părut „puțin prea aglomerată". Și, cel mai greu: <b>„reciful dinspre pensiunea Lumba Lumba e complet mort"</b>. Pentru următoarea ședere au ales dinadins altă insulă, „fiindcă voiam ceva mai intim"</td><td data-l="Data">șederea 2018, textul 2020</td></tr>
  <tr><td data-l="Sursa"><a href="https://www.tropicalsnorkeling.com/our-2024-snorkeling-adventure-in-indonesia/">Tropical Snorkeling</a></td><td data-l="Unde a stat">Batanta</td><td data-l="Ce spune"><b>Mai degrabă împotrivă.</b> Kri e „insula cea mai dezvoltată din zonă". Tot el spune, într-un răspuns din aprilie 2025, că <b>nu recomandă dormitul în Waisai</b> dacă mergi pentru snorkeling</td><td data-l="Data">apr 2025</td></tr>
  <tr><td data-l="Sursa"><a href="https://maiandchristravel.com/raja-ampat-kri-island-snorkeling-guide/">Mai and Chris Travel</a></td><td data-l="Unde a stat"><b>Patru șederi, toate pe Kri</b></td><td data-l="Ce spune"><b>Pentru, fără rezerve.</b> „Pentru toate cele patru expediții am ales insula Kri ca bază permanentă" — i se pare „cea mai la îndemână, cea mai ieftină și cea mai bine plasată". Singura lor avertizare e despre curent: la Cape Kri „poate fi feroce, intrați în apă cu grijă"</td><td data-l="Data">23 iul 2026</td></tr>
  <tr><td data-l="Sursa"><a href="https://brunetteatsunset.com/asia/best-travel-route-for-island-hopping-in-raja-ampat/">Brunette at Sunset</a></td><td data-l="Unde a stat">O săptămână pe Kri, 5 zile Batanta, 4 pe Gam</td><td data-l="Ce spune"><b>Pentru.</b> „Kri e prima oprire perfectă." <b>Traseul ei e aproape al nostru.</b> E vegetariană și scrie că „toate locurile pe unde am trecut au putut să-mi facă mâncare vegetariană". Despre Fam: a fost doar într-o zi, nu a dormit acolo</td><td data-l="Data">28 oct 2026</td></tr>
  <tr><td data-l="Sursa"><a href="https://2troubletravelers.com/en/we-visited-the-last-paradise-in-indonesia-welcome-to-raja-ampat/">2 Trouble Travelers</a></td><td data-l="Unde a stat">Kri, Rufas, Gam</td><td data-l="Ce spune"><b>Pentru.</b> „Insula noastră preferată a fost Kri." Avertizează însă că în bungalourile pe apă „vor fi, probabil, și alți turiști acolo în timpul șederii", și că apa de la duș e sălcie și curge slab</td><td data-l="Data">2024</td></tr>
  <tr><td data-l="Sursa"><a href="https://www.letsescapetogether.com/kri-island-raja-ampat/">Let's Escape Together</a></td><td data-l="Unde a stat">Yenbuba, pe Kri</td><td data-l="Ce spune"><b>Pentru.</b> „Mulți spun că recifele din Kri sunt cele mai bune din Raja Ampat — și chiar așa e." <span class="muted">Dar e cea mai veche dintre toate: pozele din pagină sunt urcate în 2019</span></td><td data-l="Data">2019</td></tr>
  <tr><td data-l="Sursa"><a href="https://www.laidbacktrip.com/posts/raja-ampat-itinerary">Laidback Trip</a></td><td data-l="Unde a stat">Friwen, apoi Kri</td><td data-l="Ce spune"><b>La mijloc.</b> „Kri e o insulă mai aglomerată și mai mare, dar numai raportat la Raja Ampat." Reciful de pe Kri le-a plăcut. Cel mai mult însă le-a plăcut peretele Friwen: „unul dintre cele mai bune locuri de snorkeling pe care le-am văzut vreodată"</td><td data-l="Data">fără an pe pagină</td></tr>
</table>

<h3 id="unde-ma-contrazic">Cele patru lucruri în care sursele nu sunt de acord cu planul</h3>
<table class="t3tab">
  <tr><th>Ce spun ele</th><th>Ce e în plan</th><th>Ce fac cu asta</th></tr>
  <tr><td data-l="Ce spun ele"><b>„Alegeți o bază, nu săriți din insulă în insulă."</b> Fraza e din articolul cel mai apropiat de planul nostru, At the Edge of the Map: „fiecare schimbare de insulă costă o barcă și o jumătate de zi". Toate itinerariile ei, de 7, 10 și 14 zile, folosesc cel mult trei baze</td><td data-l="Ce e în plan"><b>Acum trei baze în 14 nopți</b>: Gam 7, Fam 3, Mansuar 4</td><td data-l="Ce fac cu asta"><b>Rezolvat pe 27 decembrie.</b> Întâi ai zis „Scoate Waisai", dar baza de lângă Waisai era numai în tabelul de cazări, nu și în planul pe zile, deci aceea n-a scos nicio noapte. <b>Ce a scos o bază a fost mutarea pe Gam:</b> Kri nu mai e loc de dormit, ci excursie de o zi din Mansuar, insula de alături. Au rămas trei baze, cât cere sursa</td></tr>
  <tr><td data-l="Ce spun ele"><b>Fam: mai degrabă într-o zi decât dormit acolo.</b> Autoarea de la At the Edge of the Map zice „aș merge într-o excursie de o zi, nu aș dormi, afară de cazul că faci scufundări și ai zile în plus". Alți doi au fost tot într-o zi. Cei care o recomandă ca bază spun și ei că <b>două nopți ajung</b>, și că drumul de la Kri sau Gam ține <b>două-trei ore cu barca</b></td><td data-l="Ce e în plan"><b>3 nopți pe Fam</b></td><td data-l="Ce fac cu asta">Aici nu sunt de acord cu ele, și spun de ce: din Kri, Fam nu se face într-o zi — e prea departe, exact cum zic chiar ele. Dar <b>a treia noapte e discutabilă</b>, și barca până acolo e cea mai scumpă din tot planul</td></tr>
  <tr><td data-l="Ce spun ele"><b>Duminica nu se fac excursii.</b> „Cele mai multe familii merg la biserică, deci ieșirile sunt limitate, iar centrele de scufundări nu scufundă." Pensiunile tot vă mută dintr-un loc în altul duminica, și tot puteți face ceva după-amiaza</td><td data-l="Ce e în plan">Nimic despre asta. <b>În 4–18 februarie intră două duminici: 7 și 14 februarie</b></td><td data-l="Ce fac cu asta"><b>Lipsea, și contează.</b> Două din cele 14 zile sunt zile fără ieșiri cu barca. Se pun dinadins ca zile de recif la pensiune sau ca zile de mutat, nu se irosesc așteptând o barcă</td></tr>
  <tr><td data-l="Ce spun ele"><b>Mâncarea vegetariană: două răspunsuri opuse.</b> Asociația spune că „mâncare vegană și vegetariană se găsește la toate pensiunile". Una dintre bloggerițe, ea însăși vegetariană, confirmă: „toate locurile pe unde am trecut au putut". Dar alta scrie invers, că o pensiune „nu prea e genul de loc care se descurcă cu cerințe de mâncare" și că pentru asta un resort e mai potrivit</td><td data-l="Ce e în plan">Se cere la rezervare, în scris</td><td data-l="Ce fac cu asta"><b>Rămâne cum e, dar cu o precizare care lipsea:</b> „vegetarian" în Indonezia nu exclude peștele de la sine. În mesajul către gazdă se scrie limpede <b>fără pește și fără creveți</b>, altfel se primește pește și toată lumea crede că s-a înțeles</td></tr>
</table>
<p><b>Cum s-a terminat cearta asta.</b> Pensiunea pe care v-o recomandasem pentru Kri, Lumba Lumba, era singura numită pe nume într-o critică: <b>„reciful dinspre pensiunea Lumba Lumba e complet mort"</b>. Observația e dintr-o ședere din ianuarie 2018, de acum nouă ani, și <b>nu se repetă în niciuna dintre cele 279 de păreri</b> pe care le-a strâns pensiunea de atunci — am numărat. Deci acuzația aceea nu mai stă în picioare. <b>Ce a mutat planul a fost altceva: comparația dintre insule.</b> Reciful din fața casei e lăudat de două-trei ori mai des pe Gam decât pe Kri, și tocmai pe Kri sunt plângerile despre albire. Baza principală s-a mutat pe Gam pe 27 decembrie, cu 7 nopți, iar Kri se vede într-o zi cu barca.</p>
<p class="muted">Toate cele 18 articole au fost citite întregi pe 27 decembrie 2026 și verificate față de planul nostru. Cele care sunt mai vechi de doi ani sunt marcate cu data lor: prețurile din ele nu mai sunt bune, dar observațiile despre locuri rămân utile. Lista întreagă, cu ce vinde fiecare, e mai jos la <a href="#de-citit">De citit</a>.</p>

<h3 id="ce-spun-filmele">Și ce spun filmele, nu doar titlurile lor</h3>
<p>Până acum, din cele 20 de videoclipuri luasem doar titlul, descrierea și capitolele. Pe 27 decembrie am scos <b>transcrierea vorbită</b> din ele — adică ce se spune efectiv, cuvânt cu cuvânt. <b>Au ieșit cinci cu vorbă adevărată în ele</b>; celelalte sunt filmări de sub apă, fără comentariu, așa că nu au nici transcriere. <span class="muted">Transcrierile sunt făcute automat de YouTube, deci cuvintele sunt uneori stâlcite („Raja aath" în loc de Raja Ampat); le-am citit cu asta în minte și n-am luat de bun niciun număr care suna dubios.</span></p>
<table class="t3tab">
  <tr><th>Filmul</th><th>Ce spune, din ce se aude în el</th></tr>
  <tr><td data-l="Filmul"><a href="https://www.youtube.com/watch?v=ETm_u0O1X14">Cum sunt de fapt pensiunile din Raja Ampat</a><br><span class="muted">Bill and Jo, 8 august 2026</span></td><td data-l="Ce spune"><b>Cel mai folositor dintre toate, fiindcă spun pe față cât au cheltuit.</b> Au stat 5 nopți la Korain, pe Friwen, și 5 la Yenbuba, pe Kri. <b>Korain: 272 € cazarea cu toate mesele, plus 47 € transferuri și ieșiri — 367 € pentru doi. Yenbuba: 359 € cazarea, 38 € barca înapoi la Waisai, 48 € ieșirile — 447 €.</b> Zece nopți în doi, cu tot cu mese: <b>814 €</b>. Despre țânțari: „sunt o grămadă de țânțari și o droaie de gângănii", plasă de țânțari aveau la amândouă, „unele nopți n-a mers prea bine, alte nopți a mers — vina noastră", iar un spray „de putere tropicală" „a mers grozav și a ținut toți țânțarii la distanță". Au luat cu ei <b>peste 8 milioane de rupii (406 €) numerar</b> pentru zece nopți și s-au întors cu ceva. Korain are numai două căsuțe</td></tr>
  <tr><td data-l="Filmul"><a href="https://www.youtube.com/watch?v=5r-uNJQ5uOo">Mai merită Raja Ampat în 2026? (albirea coralilor)</a><br><span class="muted">Aaron and Cassie, 12 noiembrie 2025</span></td><td data-l="Ce spune"><b>Ăsta e cel care ar trebui să vă dea de gândit, fiindcă vorbește despre fix apa în care intrăm noi.</b> Albirea coralilor „în strâmtoarea Dampier" — strâmtoarea în care stă Kri — „și, odată ce o vezi, începi s-o vezi peste tot". Cel mai rău lovite sunt coralii-masă: „un semn vizibil și crud că criza globală a ajuns până în apele astea îndepărtate". Dar nu e totul pierdut: „movilele de corali de aici, unde sunt încă sănătoase, explodează de diversitate". Verdictul lor la întrebarea din titlu e <b>da</b>, cu două rezerve spuse pe șleau: „cazarea e incredibil de simplă pentru banii ceruți" și „drumul e cu adevărat greu"</td></tr>
  <tr><td data-l="Filmul"><a href="https://www.youtube.com/watch?v=nwvRflccPKE">Lucruri despre Raja Ampat despre care alții nu vorbesc</a><br><span class="muted">High On Low Tide, 13 iulie 2024</span></td><td data-l="Ce spune"><b>Despre aglomerație, și e o avertizare care se leagă direct de ce zic sursele despre Kri.</b> „Se construiesc pensiuni peste tot, sunt tot mai multe bărci" și grupuri de „15–20 de oameni plutind în apă mică în veste de salvare și călcând pe corali". Despre taxe: „sunt scumpe după măsura Indoneziei, banii ar trebui să meargă spre conservare, dar nu prea se simte". Și o lămurire de nume: „pensiunile" nu înseamnă că stai în casă cu familia. Sfatul lui: alege ceva mai retras</td></tr>
  <tr><td data-l="Filmul"><a href="https://www.youtube.com/watch?v=vgzjcY62RL4">Am încercat să călătorim ieftin în Raja Ampat</a><br><span class="muted">Darien &amp; Joanna, 23 octombrie 2024</span></td><td data-l="Ce spune">De aici vine un amănunt care ne scutește bani la sosire: de la aeroportul din Sorong până în port <b>merge și un autobuz galben, cu 15.000 de rupii (0,76 €)</b> în loc de 100.000 cu taxiul. Spun și că au plătit undeva „cam 80 de dolari singaporezi de persoană pe zi" (58 €), <b>„un preț destul de mare pentru zona asta"</b>, față de celelalte pensiuni ale lor. Biletul de turist îl dau la 300.000 de rupii — <b>prețul vechi</b>, azi e 1.000.000</td></tr>
  <tr><td data-l="Filmul"><a href="https://www.youtube.com/watch?v=FuTkiSTOVyA">Două săptămâni în Raja Ampat</a><br><span class="muted">Life with Oonz, 24 mai 2026</span></td><td data-l="Ce spune">Exact durata noastră, în familie: Waisai, Arborek, Coco Huts, Mansuar. <b>Nici ei nu dorm pe Kri.</b> Despre pontonul din Mansuar: „cel mai lung ponton pe care l-am văzut în viața mea — când mergi pe el la reflux, vezi coralii de jur împrejur". Despre lilieci, la Coco Huts: „ar trebui să fie animale de noapte, dar făceau o gălăgie îngrozitoare"</td></tr>
</table>
<p class="muted">Celelalte filme din listă sunt de la „Snorkel lovers", „Snorkeling World" și alții care filmează sub apă fără să vorbească — YouTube nu are ce transcrie acolo. Pentru ele rămâne ce scrie în descriere și în capitole, așa cum era și până acum.</p>

<h3 id="top-baze">Unde au dormit de fapt cei care au scris</h3>
<p><b>Am citit 36 de relatări</b> — cele 18 de pe pagină plus 18 găsite pe 27 decembrie — și am căutat în fiecare un singur lucru: unde a dormit omul. Nu ce a vizitat, unde și-a petrecut nopțile. <b>Plus 10 filme</b> în care se vede baza. <b>Și, separat, am numărat laudele la reciful de la mal</b> din părerile scrise ale oaspeților.</p>
<p><b>Cele două numărători nu spun același lucru, de aceea ies atât de diferit:</b> cine scrie e mai ales scafandru sau om care sare din insulă în insulă. Procentul măsoară altceva — cât de des laudă cineva apa din fața casei.</p>
<table class="t3tab">
  <tr><th>Zona</th><th>Articole</th><th>Filme</th><th>Din 100 de păreri, câte laudă reciful de la mal</th><th>În planul vostru</th></tr>
  <tr><td data-l="Zona"><b>Gam</b></td><td class="n" data-l="Articole"><b>13</b></td><td class="n" data-l="Filme"><b>6</b></td><td data-l="Laude la recif"><b>25,3 %</b> estul<br><b>23,3 %</b> nordul și vestul</td><td data-l="În planul vostru"><b>7 nopți</b> — Yengkris, pe coasta de est</td></tr>
  <tr><td data-l="Zona"><b>Kri</b></td><td class="n" data-l="Articole"><b>11</b></td><td class="n" data-l="Filme">4</td><td data-l="Laude la recif">12,1 %<br><span class="muted">1.551 de păreri, cele mai multe din tot</span></td><td data-l="În planul vostru"><b>0 nopți</b>, o zi cu barca</td></tr>
  <tr><td data-l="Zona"><b>Mansuar</b></td><td class="n" data-l="Articole">6</td><td class="n" data-l="Filme">3</td><td data-l="Laude la recif">11,4 % satele<br><b>17,2 % la Sawedi</b></td><td data-l="În planul vostru"><b>4 nopți</b> — Sawedi</td></tr>
  <tr><td data-l="Zona"><b>Arborek</b></td><td class="n" data-l="Articole">6</td><td class="n" data-l="Filme"><b>5</b></td><td data-l="Laude la recif"><b>7,4 %</b><br><span class="muted">462 de păreri</span></td><td data-l="În planul vostru">o oprire cu barca pe 15</td></tr>
  <tr><td data-l="Zona"><b>Batanta <span class="muted">cu insulițele din jur</span></b></td><td class="n" data-l="Articole">6</td><td class="n" data-l="Filme">3</td><td data-l="Laude la recif"><b>16,8 %</b><br><span class="muted">790 de păreri</span></td><td data-l="În planul vostru"><b>0 nopți</b></td></tr>
  <tr><td data-l="Zona"><b>Insulele Fam</b></td><td class="n" data-l="Articole">4</td><td class="n" data-l="Filme">4</td><td data-l="Laude la recif"><b>29,5 %</b> la Piaynemo<br>8,9 % restul, 10,2 % Rufas</td><td data-l="În planul vostru"><b>3 nopți</b> — Gloria Dive, la Piaynemo</td></tr>
  <tr><td data-l="Zona"><b>Misool</b></td><td class="n" data-l="Articole">4<br><span class="muted">unul pe vas</span></td><td class="n" data-l="Filme">—</td><td data-l="Laude la recif"><b>n-am date</b><br><span class="muted">asociația nu acoperă sudul</span></td><td data-l="În planul vostru">—</td></tr>
  <tr><td data-l="Zona"><b>Friwen</b></td><td class="n" data-l="Articole">2</td><td class="n" data-l="Filme">—</td><td data-l="Laude la recif">19,4 %</td><td data-l="În planul vostru">o ieșire de o zi</td></tr>
  <tr><td data-l="Zona"><b>Vestul insulei Waigeo</b></td><td class="n" data-l="Articole"><b>0</b></td><td class="n" data-l="Filme">—</td><td data-l="Laude la recif">6,7 %</td><td data-l="În planul vostru">—</td></tr>
</table>

<h2 id="de-luat">Ce luăm cu noi, din cauza șobolanilor și a țânțarilor</h2>
<p>Totul de aici e citit pe 27 decembrie 2026 în părerile oaspeților de pe paginile pensiunilor și pe paginile de informații ale asociației, nu din amintire.</p>

<h3 id="de-luat-sobolani">Șobolanii: pensiunea dă o cutie, dar trebuie cerută</h3>
<p><b>Da, cele mai multe pensiuni de pe Kri dau o cutie de plastic</b> pentru mâncare și cosmetice. Problema e alta: nu toți oaspeții află de ea. La Yenbuba, cineva scrie că a descoperit cutia abia în ultima zi și că gazda și-a cerut scuze fiindcă lipsea din bungalou. La Lumba Lumba, gazda răspunde unei păreri din decembrie 2026 cu „nu ne-ați spus nimic despre șobolani, noi vă punem la dispoziție cutia — am uitat să vă spun, îmi cer scuze". <b>Deci se cere din prima zi, nu se așteaptă.</b></p>
<table class="t3tab">
  <tr><th>Pensiunea</th><th>Dă cutie?</th><th>Din ce părere</th></tr>
  <tr><td data-l="Pensiunea"><a href="https://www.stayrajaampat.com/accommodation/kri-guesthouse/">Kri Guesthouse</a></td><td data-l="Dă cutie?"><b>Da</b></td><td data-l="Din ce părere">„În fiecare seară puneam mâncarea, săpunul și crema într-o cutie de plastic dată de Alex". Altcineva: „cereți-i lui Alex o cutie și țineți mâncarea în sala de mese"</td></tr>
  <tr><td data-l="Pensiunea"><a href="https://www.stayrajaampat.com/accommodation/yenbuba-homestay/">Yenbuba</a></td><td data-l="Dă cutie?"><b>Da</b>, dar poate lipsi</td><td data-l="Din ce părere">„o cutie ermetică e pusă la dispoziție". Alt oaspete: „am aflat de ea din întâmplare în ultima zi, iar Roky și-a cerut scuze că lipsea din bungalou"</td></tr>
  <tr><td data-l="Pensiunea"><a href="https://www.stayrajaampat.com/accommodation/turtle-homestay/">Turtle</a></td><td data-l="Dă cutie?"><b>Da</b>, cu încuietoare</td><td data-l="Din ce părere">„camera avea o cutie care se încuie, pentru mâncare și lucruri de valoare"</td></tr>
  <tr><td data-l="Pensiunea"><a href="https://www.stayrajaampat.com/accommodation/lumba-lumba-guesthouse/">Lumba Lumba</a></td><td data-l="Dă cutie?"><b>Da</b>, dacă întrebi</td><td data-l="Din ce părere">Gazda, pe 19 decembrie 2026: „noi vă punem la dispoziție cutia, am uitat să vă spun"</td></tr>
  <tr><td data-l="Pensiunea"><a href="https://www.stayrajaampat.com/accommodation/gloria-dive-homestay/">Gloria Dive</a>, pe Fam</td><td data-l="Dă cutie?"><b>Da</b>, la cerere</td><td data-l="Din ce părere">„am cerut gazdelor o cutie de plastic pentru mâncare și mi-au dat una; n-am văzut niciun semn de șobolani"</td></tr>
  <tr><td data-l="Pensiunea"><a href="https://www.stayrajaampat.com/accommodation/warimpurem-homestay/">Warimpurem</a>, lângă Waisai</td><td data-l="Dă cutie?">Dulap, nu cutie</td><td data-l="Din ce părere">„un dulap, în care trebuie ținute toate lichidele și gelurile, altfel sunt roase de șobolanii care încearcă tot ce lași la vedere"</td></tr>
  <tr><td data-l="Pensiunea"><a href="https://www.stayrajaampat.com/accommodation/brar-homestay/">Brar</a></td><td data-l="Dă cutie?">Nu scrie nimeni</td><td data-l="Din ce părere">În schimb mai multe păreri spun că e cea mai curată de pe Kri și că n-au văzut niciun șobolan</td></tr>
</table>
<p><b>De ce nu e de ajuns cutia lor.</b> Șobolanii nu umblă numai după mâncare. Oaspeții scriu că le-au mâncat <b>săpunul</b>, <b>crema</b>, <b>pasta de dinți</b>, <b>șamponul solid</b>, ba chiar și țigările. La Kri Guesthouse, cuiva i-au ros un rucsac Osprey în jurul fermoarelor până a trebuit să cumpere altul, <b>fără să aibă mâncare în cameră</b>. La Lumba Lumba au ros sacul impermeabil al unui cuplu. Asociația spune limpede: <i>cutiile etanșe și rezistente sunt singurul lucru care îi oprește</i>, iar la ideea de a atârna mâncarea de o sfoară răspunde că <i>grinzile și frânghiile sunt autostrăzi pentru cei mai mulți dintre ei</i>.</p>
<table class="t3tab">
  <tr><th>De luat</th><th>Pentru ce</th></tr>
  <tr><td data-l="De luat"><b>Două cutii etanșe tari</b>, de plastic rigid cu clipsuri</td><td data-l="Pentru ce">Una pentru mâncare, una pentru săpun, pastă de dinți, cremă și tot ce miroase. Cea de la pensiune e pentru mâncare; restul rămâne descoperit</td></tr>
  <tr><td data-l="De luat"><b>Lanternă frontală</b></td><td data-l="Pentru ce">Curentul se oprește pe la miezul nopții. Un oaspete scrie direct: „luați lanternă și nu lăsați niciodată mâncare în cameră"</td></tr>
  <tr><td data-l="De luat"><b>Pungi cu fermoar</b></td><td data-l="Pentru ce">Pentru ce nu încape în cutii. Cineva de la Kri Guesthouse scrie că a ținut mâncarea și cosmeticele în pungi cu fermoar, în rucsacul închis, și n-a avut vizitatori</td></tr>
</table>
<p class="muted"><b>Regula care apare în zeci de păreri:</b> nimic cu miros în bungalou. Mâncarea proprie se lasă în sala de mese, în cutie. Pensiunea dă oricum trei mese pe zi, deci nu e nevoie să ținem provizii la noi — afară de proteina pentru Raluca.</p>

<h3 id="de-luat-tantari">Țânțarii: plasa există, dar nu peste tot e întreagă</h3>
<p><b>Plasă de țânțari peste pat au aproape toate pensiunile</b> — la Lumba Lumba scrie în descriere „paturi înălțate cu așternuturi, perne și plase de țânțari; ventilatoare electrice și prosoape". Dar nu toate sunt întregi: la Lumba Lumba cineva scrie că plasele au găuri și atârnă atât de jos încât o ai în față când dormi, iar la Kri Guesthouse că plasa avea găuri. La Turtle, dimpotrivă: „plasele sunt de bună calitate, dormi liniștit". <b>La sosire se verifică plasa și, dacă are găuri, se cere alt bungalou.</b> Un oaspete de la Yenbuba dă un sfat care ajută de două ori: <i>bagă marginea plasei sub saltea</i> — ține afară și țânțarii, și șobolanii care sar pe pat.</p>
<p><b>Cât de mulți sunt.</b> Depinde de loc și de lună. Cineva care a fost în <b>noiembrie 2026</b> scrie pe pagina medicală a asociației că erau mulți țânțari Aedes <b>ziua</b> — cei care transmit febra dengue, nu malaria — <b>mai ales pe Gam</b>, dimineața și după-amiaza, sub masa de la micul dejun, în baie și pe terasa bungaloului. Răspunsul asociației: <i>spray-ul de insecte e întotdeauna recomandat</i>. Pe Kri, mai multe păreri spun că țânțari aproape nu sunt.</p>
<table class="t3tab">
  <tr><th>De luat</th><th>Pentru ce</th></tr>
  <tr><td data-l="De luat"><b>Spray cu DEET</b>, pentru amândoi</td><td data-l="Pentru ce">Pentru zi, nu doar pentru seară: țânțarii de dengue înțeapă ziua. Pe insule nu se găsește</td></tr>
  <tr><td data-l="De luat"><b>Cremă pentru după înțepături</b></td><td data-l="Pentru ce">Pagina medicală a asociației spune că insectele care mușcă, ustură sau lasă erupții sunt multe, și că merită luat ceva pentru simptome</td></tr>
  <tr><td data-l="De luat"><b>Bandă adezivă lată</b></td><td data-l="Pentru ce">Pentru o gaură în plasă, dacă nu se poate schimba bungaloul</td></tr>
</table>
<p class="muted"><b>Ce scrie asociația despre boli, pe pagina lor medicală.</b> Malaria există în insule, dar riscul la pensiunile de pe <b>Mansuar, Kri, Gam și Arborek e relativ mic</b>, fiindcă nu sunt mulți purtători și sunt surprinzător de puțini țânțari. <b>Dengue și encefalita japoneză</b> au fost raportate; împotriva dengue nu există decât evitarea înțepăturilor, pentru encefalită există vaccin. Despre tratamentul preventiv de malarie ei spun doar că mulți care stau puțin aleg să nu-l ia și n-au pățit nimic — <b>asta e o întrebare pentru un medic de medicina călătoriei, nu pentru pagina asta.</b></p>

<h2 id="pranz">Prânzul când ieși cu barca toată ziua</h2>
<p><b>Gazdele dau prânz la pachet, și e un lucru obișnuit — dar trebuie cerut din ziua dinainte.</b> Nu scrie nicăieri pe paginile de informații ale asociației; se vede numai din părerile oaspeților, citite pe 27 decembrie 2026. Cineva de la Kri Guesthouse scrie chiar că i-ar fi prins bine o lămurire de două minute la sosire, despre orele meselor și despre cum se cere pachetul.</p>
<table class="t3tab">
  <tr><th>Pensiunea</th><th>Ce scriu oaspeții</th></tr>
  <tr><td data-l="Pensiunea"><a href="https://www.stayrajaampat.com/accommodation/brar-homestay/">Brar</a>, Kri</td><td data-l="Ce scriu oaspeții">„niciun fel de problemă cu pregătirea pachetelor de prânz"</td></tr>
  <tr><td data-l="Pensiunea"><a href="https://www.stayrajaampat.com/accommodation/kri-guesthouse/">Kri Guesthouse</a>, Kri</td><td data-l="Ce scriu oaspeții">„ne-au pregătit pachete de prânz când am mers în excursie de o zi". Altcineva: „pachetele erau întotdeauna foarte bune când eram plecați toată ziua"</td></tr>
  <tr><td data-l="Pensiunea"><a href="https://www.stayrajaampat.com/accommodation/yenbuba-homestay/">Yenbuba</a>, Kri</td><td data-l="Ce scriu oaspeții">„îți pregătesc un pachet bun dacă pleci în excursie de o zi". Altcineva: „niciodată n-a fost o problemă să primim micul dejun mai devreme sau un pachet de prânz"</td></tr>
  <tr><td data-l="Pensiunea"><a href="https://www.stayrajaampat.com/accommodation/turtle-homestay/">Turtle</a>, Kri</td><td data-l="Ce scriu oaspeții">„se putea cere un pachet de prânz dacă erai plecat toată ziua". Altcineva: „eu n-am apucat să-l mănânc, dar i-am văzut pe ceilalți — era un ospăț, mai variat și mai sănătos decât la alte pensiuni"</td></tr>
  <tr><td data-l="Pensiunea"><a href="https://www.stayrajaampat.com/accommodation/nyandetor-homestay/">Nyandetor</a>, Friwen</td><td data-l="Ce scriu oaspeții">„Ekis și familia lui ne-au gătit mâncare vegetariană grozavă și ne-au pregătit și pachete de prânz" — <b>singura părere care leagă pachetul de mâncarea vegetariană</b></td></tr>
  <tr><td data-l="Pensiunea"><a href="https://www.stayrajaampat.com/accommodation/corepen-dive-homestay/">Corepen</a>, Gam</td><td data-l="Ce scriu oaspeții">„ieșeam în fiecare zi, cu ghizi foarte buni și cu pachete de prânz bune"</td></tr>
  <tr><td data-l="Pensiunea"><a href="https://www.stayrajaampat.com/accommodation/lumba-lumba-guesthouse/">Lumba Lumba</a>, Kri</td><td data-l="Ce scriu oaspeții"><b>Niciunul dintre cele 279 de texte de pe pagina ei nu pomenește pachetul de prânz</b> (păreri plus răspunsurile gazdei). Nu înseamnă că nu se face — înseamnă că la ea nu am dovadă, deci se întreabă</td></tr>
</table>
<p class="muted">Ce nu se vede din păreri: dacă pachetul se plătește separat sau intră în cele trei mese pe zi care sunt oricum incluse în preț. Nimeni nu scrie că a plătit în plus, dar nici invers.</p>

<h2 id="de-citit">De citit înainte de hotărâre</h2>
<p>${BLOGURI.length} de articole, deschise și verificate pe 26 decembrie 2026. Unde data nu se vede pe pagină, am scris de unde am luat-o. „Are linkuri din care câștigă" înseamnă că site-ul ia un comision dacă rezervi prin el, fără să vândă el însuși excursii.</p>
${blogTabel()}

<h2 id="de-vazut">De văzut</h2>
<p>20 de videoclipuri, toate verificate pe 26 decembrie 2026 — titlul și data sunt citite de pe pagina fiecăruia, nu din rezultatul căutării. <b>Nu le-am urmărit</b>: ce scrie în coloana din dreapta vine din titlu, descriere și capitole.</p>
${videoTabel()}

<h3 id="video">Filme de văzut înainte de plecare</h3>
<p>Alese pe locurile din plan. Fiecare link a fost deschis pe 26 decembrie 2026, ca să-i verific titlul și data; titlurile sunt în engleză sau franceză, coloana din mijloc spune în română ce se vede.</p>
<table class="t3tab">
  <tr><th>Unde</th><th>Ce se vede</th><th>Pus online</th><th>Link</th></tr>
  <tr><td data-l="Unde">Insula Kri</td><td data-l="Ce se vede">Reciful din fața pensiunii Yenkoranu, chiar pe Kri</td><td data-l="Pus online">mart. 2024</td><td data-l="Link"><a href="https://www.youtube.com/watch?v=_Wa32o_gIWc">vezi</a></td></tr>
  <tr><td data-l="Unde">Insula Kri</td><td data-l="Ce se vede">Înot de pe Kri până la pontonul Yenbuba</td><td data-l="Pus online">ian. 2025</td><td data-l="Link"><a href="https://www.youtube.com/watch?v=ovnKKYHKYQg">vezi</a></td></tr>
  <tr><td data-l="Unde">Insula Kri</td><td data-l="Ce se vede">Același recif noaptea</td><td data-l="Pus online">oct. 2024</td><td data-l="Link"><a href="https://www.youtube.com/watch?v=035yxgLpWng">vezi</a></td></tr>
  <tr><td data-l="Unde">Insula Kri</td><td data-l="Ce se vede">Coasta de nord a insulei Kri</td><td data-l="Pus online">mai 2025</td><td data-l="Link"><a href="https://www.youtube.com/watch?v=GXSdfQ-OBz4">vezi</a></td></tr>
  <tr><td data-l="Unde">Insula Kri</td><td data-l="Ce se vede">Bancuri uriașe de pește și corali, filmat în 2025</td><td data-l="Pus online">mai 2025</td><td data-l="Link"><a href="https://www.youtube.com/watch?v=ZNdTdr17_l4">vezi</a></td></tr>
  <tr><td data-l="Unde">Mansuar</td><td data-l="Ce se vede">Manta Sandy și reciful de la Arborek, cele două locuri de luni 15</td><td data-l="Pus online">apr. 2024</td><td data-l="Link"><a href="https://www.youtube.com/watch?v=6u99ZsFQSLs">vezi</a></td></tr>
  <tr><td data-l="Unde">Mansuar</td><td data-l="Ce se vede">Manta Sandy, Sauwandarek și Arborek, toate trei într-un film</td><td data-l="Pus online">mart. 2026</td><td data-l="Link"><a href="https://www.youtube.com/watch?v=Si5AQhy0jFA">vezi</a></td></tr>
  <tr><td data-l="Unde">Mansuar</td><td data-l="Ce se vede">Mantele dansând lângă Arborek</td><td data-l="Pus online">febr. 2023</td><td data-l="Link"><a href="https://www.youtube.com/watch?v=3UEcHMuxdzQ">vezi</a></td></tr>
  <tr><td data-l="Unde">Mansuar</td><td data-l="Ce se vede">Insula Arborek văzută cu drona, cu prețuri, cazare și mâncare</td><td data-l="Pus online">mart. 2021</td><td data-l="Link"><a href="https://www.youtube.com/watch?v=Th-sDG8opWo">vezi</a></td></tr>
  <tr><td data-l="Unde">Insulele Fam</td><td data-l="Ce se vede">Reciful de la Piaynemo, exact unde mergeți pe 12</td><td data-l="Pus online">apr. 2026</td><td data-l="Link"><a href="https://www.youtube.com/watch?v=9gwIRmuYJq8">vezi</a></td></tr>
  <tr><td data-l="Unde">Insula Gam</td><td data-l="Ce se vede">Șase zile petrecute pe Gam, filmate ca jurnal</td><td data-l="Pus online">mai 2023</td><td data-l="Link"><a href="https://www.youtube.com/watch?v=nFUN2KjvHvY">vezi</a></td></tr>
  <tr><td data-l="Unde">Insula Gam</td><td data-l="Ce se vede">Reciful pensiunii Avinsea de pe Gam</td><td data-l="Pus online">iun. 2025</td><td data-l="Link"><a href="https://www.youtube.com/watch?v=UsPRUBPiapM">vezi</a></td></tr>
  <tr><td data-l="Unde">Insula Gam</td><td data-l="Ce se vede">Reciful pensiunii Methos, tot pe Gam</td><td data-l="Pus online">apr. 2025</td><td data-l="Link"><a href="https://www.youtube.com/watch?v=kUOTcvGNuQ0">vezi</a></td></tr>
  <tr><td data-l="Unde">Pe uscat</td><td data-l="Ce se vede">Pasărea paradisului roșie, cea pe care o vedeți pe 16</td><td data-l="Pus online">mart. 2011</td><td data-l="Link"><a href="https://www.youtube.com/watch?v=yYYQ2ZALgnk">vezi</a></td></tr>
  <tr><td data-l="Unde">Pe uscat</td><td data-l="Ce se vede">Pasărea lui Wilson, filmată pe Waigeo</td><td data-l="Pus online">dec. 2017</td><td data-l="Link"><a href="https://www.youtube.com/watch?v=C9mi9GKxgk4">vezi</a></td></tr>
  <tr><td data-l="Unde">Pe uscat</td><td data-l="Ce se vede">Amândouă păsările, într-o prezentare mai lungă</td><td data-l="Pus online">sept. 2025</td><td data-l="Link"><a href="https://www.youtube.com/watch?v=g5yK_iyiapk">vezi</a></td></tr>
  <tr><td data-l="Unde">Orașul Waisai</td><td data-l="Ce se vede">Waisai văzut cu drona, filmat în 2026</td><td data-l="Pus online">mart. 2026</td><td data-l="Link"><a href="https://www.youtube.com/watch?v=mO5T1bueEsE">vezi</a></td></tr>
  <tr><td data-l="Unde">De toate</td><td data-l="Ce se vede">Kali Biru, Piaynemo și o broască țestoasă, într-un singur film</td><td data-l="Pus online">sept. 2018</td><td data-l="Link"><a href="https://www.youtube.com/watch?v=-jh_REkxNIg">vezi</a></td></tr>
  <tr><td data-l="Unde">De toate</td><td data-l="Ce se vede">Raja Ampat, filmat în 2026</td><td data-l="Pus online">febr. 2026</td><td data-l="Link"><a href="https://www.youtube.com/watch?v=X6RuI7o_10o">vezi</a></td></tr>
</table>
<p class="muted">De pe Instagram sunt cele trei postări din tabelul „Ce spun cei care au fost acolo" de mai sus — șobolanii, insula Rufas și bătaia de pe Fam. N-am căutat sistematic pe Instagram, fiindcă acolo căutarea nu merge fără cont.</p>

<h2 id="nestiute">Ce nu știu</h2>
<ul>
  <li><b>Dacă cei 15% comision ai asociației sunt deja în prețul afișat.</b> Peste tot am adăugat comisionul la preț, deci am luat varianta mai scumpă. Dacă sunt incluși, cazările asociației ies mai ieftine în tabelul comparativ decât arată acum.</li>
  <li><b>Dacă prețurile de pe Booking includ mesele.</b> La asociație scrie limpede că da, trei pe zi. Pe Booking, nu peste tot.</li>
  <li><b>Taxele de intrare: le-am lămurit, și sunt duble față de cât scrisesem.</b> Sunt două taxe, fiecare de <b>1.000.000 de rupii de persoană</b>, amândouă scrise așa pe paginile asociației din 27 decembrie: <a href="https://www.stayrajaampat.com/ultimate-raja-ampat-guide/information/raja-ampat-marine-park-entry-permit/">cardul parcului marin</a> (tarif nou de la 3 august 2026, valabil 12 luni) și <a href="https://www.stayrajaampat.com/ultimate-raja-ampat-guide/information/raja-ampat-tourist-entry-pass-2/">biletul de turist al regiunii</a> (pe vizită). Adică <b>2.000.000 de rupii, 101 €, de persoană</b>, și <b>203 € pentru amândoi</b>. Site-ul care vinde tururi avea dreptate; cele 700.000 + 300.000 rupii pe care le scrisesem erau tarifele vechi. <span class="muted">Curs: 1 € = 19.709,66 rupii, Banca Centrală Europeană, 24 decembrie 2026.</span></li>
  <li><b>Dacă Melissa\u2019s Garden merită.</b> Un blog spune că e prea adânc pentru snorkeling. Pe pagina călătoriei apare în patru liste din treisprezece ca loc bun. Videoclipul de mai sus arată cum e.</li>
  <li><b>Cum e în februarie.</b> Niciunul dintre cele ${BLOGURI.length} de articole nu e scris despre februarie. Un videoclip e filmat atunci.</li>
  <li><b>Cât de mult să credeți nota în stele.</b> Korbekwan avea 2,5 din 5 la asociație și 8,7 din 10 pe Booking — părea o contrazicere, dar acum se vede de ce: la asociație nota aceea vine de la <b>doi oameni</b>, pe când pe Booking sunt 79 de păreri. Aceeași problemă e peste tot în coloana „Stele".</li>
</ul>

</main>
</body>
</html>
`;

function plieaza(s) {
  // Orice tabel de la 12 rinduri in sus se inchide sub un rind pe care se da click,
  // ca sa se poata trece peste el. Textul din jur ramine mereu la vedere, deci
  // verdictul si motivele se citesc fara niciun click; numai dovada se pliaza.
  // Tabelul hotaririi face exceptie: el e lucrul pentru care se deschide pagina.
  var PRAG = 12, NEPLIAT = ["doua-planuri"];
  var sectiuni = s.split(/(?=<h2[ >])/);
  return sectiuni.map(function (sec) {
    var id = (sec.match(/^<h2[^>]* id="([^"]+)"/) || [])[1];
    if (NEPLIAT.indexOf(id) >= 0) return sec;
    return sec.replace(/<table[^>]*>[\s\S]*?<\/table>/g, function (b) {
      var n = (b.match(/<tr/g) || []).length - 1;
      if (n < PRAG) return b;
      return "<details class=\"pliat\"><summary>Arată cele " + n + " rânduri</summary>" + b + "</details>";
    });
  }).join("");
}
// Acordul la singular: "1 păreri" / "1 stele" ies din numere, nu din text.
function acord(s) {
  return s.replace(/\b1 păreri\b/g, "1 părere").replace(/\b1 stele\b/g, "1 stea")
          .replace(/\b1 articole\b/g, "1 articol").replace(/\b1 filme\b/g, "1 film")
          .replace(/\b1 cazări\b/g, "1 cazare").replace(/\b1 liste\b/g, "1 listă")
          .replace(/\b1 rânduri\b/g, "1 rând").replace(/\b1 nopți\b/g, "1 noapte");
}
const pagina = acord(plieaza(aseaza(html)));
fs.writeFileSync(path.join(RAD, 'raja-ampat.html'), pagina);
console.log('scris raja-ampat.html,', pagina.length, 'de octeti');
console.log('tr', (pagina.match(/<tr/g) || []).length, (pagina.match(/<\/tr>/g) || []).length);
console.log('td', (pagina.match(/<td/g) || []).length, (pagina.match(/<\/td>/g) || []).length);
console.log('a ', (pagina.match(/<a /g) || []).length, (pagina.match(/<\/a>/g) || []).length);
