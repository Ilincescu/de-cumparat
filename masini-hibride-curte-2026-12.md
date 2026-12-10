# Mașini și case: ce s-a schimbat (sesiunea din 2026-12-01)

Notă ca să poți continua fără să cauți prin conversație. Tot ce scrie aici e comis și
pus pe `main`.

## Mașini

| Ce | Unde | Cum funcționează |
|---|---|---|
| Mașină neînmatriculată în România | `tools/neinmatriculata.js`, `tools/masini-avariate.js`, `calitate.js` (`COST_INM`) | Se caută în descrierea anunțului (Autovit nu are câmp pentru asta). Când se găsește, la preț se adaugă ~300 € (înmatriculare, RAR, certificat, plăcuțe, inspecție). Estimare din playtech.ro; tariful RAR nu e publicat. |
| Anunț Autovit cu id refolosit | `tools/masini-avariate.js`, `tools/scan.js` | Autovit refolosește idul unui anunț șters și redirecționează spre alt anunț. Se compară marca și modelul din URL; dacă diferă, anunțul e marcat `mort`. Comparația e pe primele două cuvinte din slug, nu pe tot slugul, fiindcă vânzătorii își editează titlul. |
| Cutie, tip de hibrid, baterie, autonomie pe electric | `tools/hibride.js` (rulat din `tools/update.js`), `calitate.js` (`hibridInfo`) | Doar pentru mașinile electrice și hibride (~39). Sursa pentru baterie și autonomie: câmpurile Autovit, apoi textul vânzătorului, apoi tabelul `MODEL` din `tools/hibride.js` (cifre WLTP, marcate „după model" pe card). Ford Puma e marcat hibrid ușor chiar dacă anunțul scrie „plug-in". |
| Butoane mai mici pe carduri | `index.html` (`.acts`) | Se aplică la case, apartamente, mașini și biciclete. |

Limite cunoscute: cutia se citește doar pentru electrice și hibride; hibridele fără
„E-TECH 145", „FHEV" sau „MHEV" în titlu rămân „hibrid" fără tip exact; cifrele din
tabelul `MODEL` depind de an și versiune.

## Case

| Ce | Unde | Cum funcționează |
|---|---|---|
| Topul nu se repetă în listă | `index.html` (`TOP_URLS`) | Anunțurile din top 3 (mașini și case) nu mai apar și în lista de jos. |
| Curte liberă calculată | `index.html` (`curteL`, `gmd`) | Când anunțul nu scrie curtea liberă (`gm`), dar scrie terenul (`teren N mp`), pagina folosește terenul minus suprafața casei, ca minim sigur. Apare ca „curte liberă ≥ N mp (teren minus casă)". Filtrul „minim mp curte" și scorul topului îl folosesc. |
| Casă respinsă pe alt portal | `tools/curata.js` | Casa respinsă pe Storia (`tools/respinse.json`) e recunoscută și pe MAAC sau imobiliare.ro când prețul e identic și metrii pătrați (utili sau teren) apar în descrierea din `respinse.json`. Câmpul `resp` din `date.json` o scoate din top; rămâne în listă. |

## De ce erau puține case (4 în loc de ~18)

Filtrul implicit cere curte proprie și minim 100 mp curte liberă. Din 48 de case cu
curte proprie sub 200.000 €, 39 nu aveau curtea liberă trecută, deși 24 aveau terenul.
Nu era o scădere recentă, ci o limită a datelor. Vezi „Curte liberă calculată".

## Deschis

- Casele respinse apar încă în lista de jos (nu doar sunt sărite din top). Decizia: lăsate
  acolo până cere Mihai altfel.
- Casa din Tiglari are în anunț „fără suprafață liberă declarată": curtea ≥164 mp e doar
  minimul calculat din teren, de verificat la vizionare.
