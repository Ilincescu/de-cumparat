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


// ---------------------------------------------------------------- pagina


let zone = '';
for (const [nume, , lamurire] of m.ZONE) zone += m.tabelZona(nume, lamurire);

// Ordinea paginii si meniul, intr-un singur loc: fiecare intrebare are un singur
// grup, iar sectiunile din el vin una dupa alta. Daca adaugi o sectiune, pune-i
// id-ul aici, altfel generatorul se opreste si-ti spune.
const GRUPURI = [
  ['👉 Acum', [['acum','Unde suntem azi'],['plan-pe-scurt','Planul, pe scurt'],['ore-raja','Cele 14 zile']]],
  ['👉 De făcut', [['de-rezervat','Ce mai e de rezervat'],['ce-lipseste','Ce nu știm încă']]],
  ['Drumul', [['vase','Vasele și feribotul'],['misool-maxim','Cât se stă pe Misool']]],
  ['Ce vedeți', [['misool-ce-vezi','Pe Misool'],['sorong','Cele două zile din Sorong'],['ce-vedeti','Sub apă, loc cu loc'],['cele-mai-bune','Cele mai bune locuri'],['locuri-harta','Harta'],['animale','Rechini și crocodili']]],
  ['De știut', [['zone','Ce e Raja Ampat'],['sarbatori','Sărbătorile'],['de-luat','Ce luăm cu noi'],['pranz','Prânzul pe barcă'],['telefon','Telefon și internet'],['pregatit','De acasă'],['bani-taxe','Banii și taxele']]],
];
const ORDINE = GRUPURI.flatMap(([,l]) => l.map(([id]) => id));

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
<p class="warn"><b>Despre ce e pagina asta.</b> Tot ce urmează e despre <b>nordul arhipelagului</b> — strâmtoarea Dampier și împrejurimile: Waigeo, Gam, Kri, Mansuar, Arborek, Batanta, insulele Fam, Friwen. <b>Pe Misool, în sud, mergeți și voi</b> — e una dintre cele patru insule mari care dau arhipelagului numele (Waigeo, Batanta, Salawati, Misool, „cei patru regi"). <b>Asociația pensiunilor nu acoperă sudul:</b> din cele ${m.dir.cazari.length} de cazări din director, <b>zero sunt pe Misool</b>. Deci pentru pensiunile de acolo nu există nici prețuri strînse la un loc, nici păreri numărate în același fel — ce se știe despre ele vine de pe WhatsApp, de la gazde.</p>
<p class="warn"><b>👉 Dacă vreți doar planul, e sus de tot, la <a href="#plan-pe-scurt">Planul, pe scurt</a></b> — patru locuri, paisprezece nopți, și ce costă fiecare bucată.</p>
<p class="stamp"><!--stampila-->Actualizat<!--/stampila--></p>
<nav>
  ${GRUPURI.map(([t,l]) => `<span class="g"><b>${t}</b>${l.map(([id,e]) => `<a href="#${id}">${e}</a>`).join('')}</span>`).join('\n  ')}
</nav>

${detaliiPlan}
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
