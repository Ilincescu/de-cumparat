# Regulile proiectului

Fiecare regulă de aici vine dintr-o greșeală pe care am făcut-o și pe care Mihai a
prins-o. În paranteză, de câte ori am repetat-o înainte să fie scrisă.

---

## Regula 0: repar mecanismul, nu doar instanța

**Când ceva se repetă greșit sau merge ineficient, îl repar în aceeași tură, fără să
întreb, și spun într-un rând ce am schimbat.**

Patru declanșatoare, fiecare cu locul unde se duce reparația:

| Ce observ | Ce fac |
|---|---|
| **Mihai mă corectează a doua oară pe același lucru** | Nu e o scăpare, e o barieră care lipsește. Adaug afirmația în `tools/afirmatii-interzise.json` și regula aici. |
| **Un filtru a lăsat ceva să treacă** | Îl repar **peste tot unde e duplicat**, nu doar unde l-a prins. Regexul de curte comună era în trei fișiere. |
| **Am tastat aceeași secvență de comenzi a treia oară** | Devine tool în `tools/`, cu un comentariu care spune din ce problemă s-a născut. |
| **O afirmație s-a dovedit nesusținută** | Intră în `afirmatii-interzise.json` cu data și greșeala din care vine, ca `verifica.js` s-o scoată data viitoare. |

**Contorul de mai jos e partea care contează.** O greșeală cu un singur rând e o scăpare.
Una cu doi, trei sau șapte e un defect de proces, și atunci repararea instanței nu e
suficientă — trebuie construit ceva care s-o facă imposibilă.

| Greșeală | De câte ori | Ce am construit |
|---|---|---|
| Am spus că ceva e gata când exista doar în chat | 7 | `tools/update.js`, regula de livrare |
| Am clasat dintr-o listă veche sau cu filtre nespuse | 6 | plafon ridicat în `scan.js`, regula „din ce populație" |
| Cifre default pe categorie, nu pe casa aia | 4 | regula de recalculare pe linii |
| Verdicte despre structură din poze | 3 | `tools/verifica.js` + afirmații interzise |
| Clasament pe €/mp | 3 | regula de cost total |
| Text de agenție repetat ca fapt | 4 | regula de citare a sursei; verificarea camerelor și a suprafeței în poze la top (prompt-zilnic.txt) |
| I-am propus case pe care le respinsese | 4 | lista din `tools/respinse.json` (memoria `case-respinse-de-mihai` doar trimite la ea), verificată de `verifica.js`; `azi.js` respinge și pe proprietate (cartier + mp + preț), fiindcă aceeași casă revine cu alt ID; `verifica-text.js` semnalează o casă scrisă „ai zis deja” pe o pagină care lipsește din `tools/respinse.json` (Terezian IDBsmy a stat pe locul 2 în top, 2026-12-11) |
| Potrivire pe titlu, nu pe ID | 2 | regula de ID |
| Casa de pe Celibidache a luat prețul altei case: anunțul imobiliare.ro al casei din Terezian (219.000 €) scria teren 300 mp, cât curtea liberă, și era unit cu ea; când comisionul a intrat în punctaj, casa a primit prețul cel mai mic din grupul ei, adică 219.000 € (2026-12-11) | 1 | terenul de 428 mp pentru cele două anunțuri imobiliare.ro în `tools/corectii.json`; raportul `azi.js` scrie la fiecare casă din top din ce anunț vine prețul cu comision, ca un anunț străin să se vadă |
| Am scos o casă din top pentru cifrele greșite ale altui anunț al ei: casa din Terezian de 219.000 € avea într-un anunț terenul 96 mp (cât mp utili), deci o curte de 16 mp; casa de pe Celibidache, cu toate anunțurile unite, cădea pe „nu scrie terenul” și „peste buget” din anunțurile altora (2026-12-11) | 1 | `tools/azi.js`: terenul casei e cel scris de cele mai multe anunțuri, lipsa unei cifre sau prețul altei agenții nu mai scot casa, iar casa ia punctajul anunțului care o descrie cel mai bine |
| Casa de pe Celibidache a ieșit din top ca „respinsă”: după corecția la 117 mp, anunțul ei pus de Storia la Terezian semăna (cartier + mp + preț) cu o casă respinsă din Terezian de 117 mp (2026-12-11) | 1 | `tools/azi.js`: potrivirea pe proprietate cu o casă respinsă nu se aplică anunțurilor dovedite pe poze în `tools/aceeasi-casa.json`; după orice corecție compar punctajele tuturor caselor cu cele de dinainte |
| Casa de 129.000 € din Gușterița, vizitată și respinsă pe 2026-12-01, a revenit pe locul 3 cu alt anunț (I-Imob în loc de MAAC). Potrivirea pe proprietate (cartier + mp utili + preț) exista, dar 26 din 36 de case respinse n-aveau zona și mpu scrise, deci nu prindea nimic. Mihai, 2026-12-11: „ti-am mai tot zis si tot nu salvezi” | 1 | `tools/respinse.json`: zona și mpu completate la toate; `tools/azi.js` scrie „ATENTIE” la orice casă respinsă fără ele |
| Aceeași casă de două ori în top și un duplex trecut drept casă: al doilea anunț TABOO al casei de pe Celibidache (cartier „Sibiu”, teren 117) a stat pe locul 9, iar duplexul din Gușterița de pe imobiliare.ro pe locul 5, deși linkul scria „duplex” (2026-12-11: „Sigur ai comparat bine pe acelea”) | 2 | `tools/azi.js` unește anunțurile cu aceeași descriere cuvânt cu cuvânt și același preț sau aceiași mp; regula de două corpuri citește și linkul și semnul de duplex pus de `tools/surse-case.js` |
| Am lăsat în top cifrele din anunț după ce aflasem altele: casa de 77 mp din Gușterița a stat pe locul 1 cu „curte 200 mp”, deși contractul și agentul dădeau ~100 mp, iar eu tocmai calculasem ~66 mp utili (2026-12-11: „de ce nu ai făcut asta din prima… știai că nu sunt reale”) | 1 | `tools/corectii.json`, citit de `azi.js` și arătat de `verifica.js`; câmpul „Corecții pentru top” din fișa casei; `tools/case/index.js` semnalează o fișă cu corecții care lipsesc din `corectii.json` |
| Am scos în evidență („⚡ ofertă rară”) un apartament pe care Mihai îl exclusese deja: mansardă, 2 niveluri, etaj 5 (2026-12-01) | 1 | `oferte-tari.js` aplică aceleași excluderi ca secțiunea 8; înainte de a scoate ceva în evidență, trec oferta prin regulile lui |

---

## Poarta: `node tools/verifica.js <ID>`

**Nu scriu nicio propoziție despre o casă înainte să fi rulat asta.** Scriptul descarcă
pozele, scoate fișa tehnică, citește descrierea, verifică istoricul de preț, caută
duplicate, verifică dacă Mihai a respins-o deja — și scoate la final lista
**AFIRMAȚII INTERZISE**: lucrurile pe care datele nu le susțin.

Dacă o afirmație e pe lista aia, nu o scriu. Oricât de probabilă ar părea.

După ce rulez scriptul, **deschid `index.html` și mă uit la toate pozele.** Nu la
miniaturi — la poze. „Te muți mâine" a ieșit dintr-un contact sheet privit în treacăt.

---

## 1. Dovada înainte de afirmație

**Nicio afirmație fără sursa ei, numită în momentul în care o scriu.** (de 3 ori)

- Din **poze** se citesc doar lucruri vizibile, și se spune că sunt din poze. Starea structurii, igrasia sub tencuială și actele cer expertiză și extras CF. Am zis „structura e sănătoasă" uitându-mă la camere proaspăt văruite.
- O propoziție din **anunț** se citează ca afirmația agenției, nu se repetă ca fapt. „Actele sunt curate" venea din textul unui agent.
- **Câmpurile completate de agenție mint.** `construction_status: ready_to_use` l-am prins mințind de trei ori: Gușterița cu sobe de teracotă, Lazaret cu baie de fontă și boiler pe perete, Țiglari fără nicio mențiune de încălzire. Nu îl folosesc ca dovadă pentru nimic.
- **Absența unui câmp e informație.** Dacă fișa n-are `heating` și descrierea nu pomenește încălzirea, nu scriu nimic despre încălzire — scriu că lipsește și că trebuie întrebat.
- Nu dau un **link** fără să-l fi verificat. Am dat `izolatiicutablainox.ro`, domeniu care nu mai există.
- **Nu propun ca pas următor o casă pe care tocmai am exclus-o** (2026-12-26: „ce casa la 150 sa cauti si de ce ?”). Scrisesem că cea de 150.000 € din Gușterița cade la „două corpuri”, și tot eu am pus ca prim buton „caut anunțul ei viu”. O casă care a picat un filtru nu se mai caută, nu se mai verifică și nu mai apare ca opțiune — decât dacă Mihai cere el asta. Înainte să ofer un pas următor, îl trec prin verdictele pe care le-am dat în același răspuns.

## 2. Clasamente și comparabile

**Spun din ce populație am clasat, cu ce filtre, scanate când.** (de 6 ori) Un clasament
pe cache e clasamentul cache-ului. Dacă datele au peste o zi, rescanez întâi.

**Filtrele lui se aplică pe tabel, nu doar pe lista mare.** Comparabilele din
`berzelor.html` le construisem de mână și au intrat trei case cu curte comună.

**Potrivirea se face pe ID-ul de la capătul linkului**, niciodată pe titlu. Am prezentat
Calea Surii Mici ca descoperire nouă — era același anunț cu alt titlu. Și am pus în
tabelul de comparabile linkul casei însăși.

**Verific lista de respinse înainte de orice tabel de alternative.** I-am repropus de
patru ori case pe care le refuzase. Lista e în `tools/respinse.json`, singurul loc din care o citește `azi.js`. Ce îmi spune Mihai se salvează după tabelul „Cand Mihai imi spune ceva” din `CLAUDE.md`.

## 3. Prețuri și estimări

**Clasez pe cost total până e folosibil, niciodată pe €/mp.** (de 3 ori) €/mp premiază
casa mare și dărâmată și pedepsește casa mică și terminată.

**Nicio cifră default pe categorie.** (de 4 ori) Cei 55.000 € puși pe Turnișor erau o
regulă generală pentru „de renovat", nu un calcul. Fiecare linie se recalculează pe casa
aia, pe cantitatea ei, și se scade ce există deja.

**Estimez doar partea pe care o folosește acum**, nu toată clădirea. Și dau varianta
ieftină prima. A trebuit să-mi ceară de trei ori să cobor de la 90.000 la 30.000.

**Spun pe ce suprafață calculez și cum am obținut-o.** Am rotunjit „60 mp" luni de zile
fără să adun vreodată cifrele din releveu. Adunate, dau 66,6.

**Desfac mediana înainte s-o citez:** `n`, interval min–max, câte intrări au date
stricate. Mediana „180.000 €" s-a dovedit a fi 20 de case între 59.999 și 249.000, și
s-a mutat cu 10.000 peste noapte.

**Prețul cerut nu e prețul pieței, iar un preț nou nu a fost testat de piață.** Am scris
„piața a refuzat 163.000" despre un preț care avea cinci zile.

**Nu inventez proporții.** „Jumătate din teren e înfundat" — nu știam cât.

## 4. Ce nu se amână și ce se poate

La casă veche, singura lucrare care nu se face pe bucăți e **acoperișul**. Restul se
etapizează. Când o estimare nu intră în buget, tai din etapizabile și spun care e piesa
care nu se mișcă.

**Nu spun „fără hârtii" global.** Injectarea din interior chiar nu cere nimic. Plăcile de
inox bătute în rost sunt intervenție în structura de rezistență. Săpătura lângă fundație
cere opinia unui structurist. Iar în zonă protejată, până și fațada cere aviz.

## 5. Context care schimbă citirea

**O casă nelocuită nu e aceeași casă cu una locuită.** 14 ani fără încălzire și aerisire
amplifică umezeala masiv. Ce se vede în poze e scenariul cel mai rău, nu starea de după
ce o încălzești.

**Verific premisa înainte s-o folosesc ca argument.** Am spus „mucegaiul a revenit în doi
ani" — demisolul nu intrase în renovarea aia.

## 6. Livrare

**Nimic nu e gata până nu se vede publicat.** (de 7 ori) Nu spun că ceva e live până
n-am rulat o comandă care recitește pagina publicată și arată valoarea nouă în ea.

**Fiecare rând de tabel poartă linkul lui.** Un rând fără URL îl costă o căutare.

**Linkul duce la produsul sau anunțul găsit, niciodată la o căutare sau la o pagină de categorie.** (de 2 ori: 2026-11-22 „linkurile sunt de la căutări, nu de la produsele găsite”; 2026-11-26 „nu mi-ai pus linkurile la produse”, când am dat pagina de căutare eMAG pentru Goxawee G5319, categoria Flanco pentru Baseus A3 și prima pagină Dedeman pentru Paxton A-081.) Aplicația și site-ul se citesc pe telefon: un link de căutare îl pune să caute din nou ce am găsit deja eu. Dacă nu am un link direct, scriu „fără link direct” lângă produs și spun ce am în loc (de exemplu pagina mărcii), nu pun o căutare ca și cum ar fi produsul. Linkul direct îl iau din rezultatul căutării sau al paginii, nu îl construiesc din titlu.

**Paginile de excursie poartă sus ora ultimei actualizări** (2026-11-24, Mihai: „pune sus ora și data când ai updatat ultima oară”). După fiecare modificare a `weekend-nasi.html`, înainte de commit: `node tools/stampila.js weekend-nasi.html`. Stampila e în HTML-ul publicat, deci arată versiunea pe care o vede el, nu doar ce e în repo.

**Răspuns scurt, verdictul primul.** Dacă întreabă a doua oară același lucru, prima
explicație a fost prea lungă — o tai, nu o reformulez mai pe larg.

**Nu las cod mort în commit** și nu las o secțiune greșită deasupra celei corecte.

---

## 7. Apartamentul de investiție, Sibiu — reguli de căutare

Apartamentul e pentru închiriat: vrea banii înapoi cât mai repede, într-o zonă
căutată, cu chirie mare (2026-10-26). Regulile vin din ghiduri de investiții
citite pe 2026-10-26; sursa e la fiecare. Ce scrie „presupunere" nu e din sursă.

1. **Clasez pe ani de recuperare NETI, nu pe preț.** Ani = (preț + renovare) ÷ chiria netă pe an. Net = chirie × 12 − impozit − luni goale − întreținere. În Sibiu, randamentul brut e ~4,5–7%, iar cel net ~3–4% ([capital.ro](https://www.capital.ro/mitul-chiriei-sigure-cat-ramane-in-mana-dupa-toate-costurile-in-2026.html)). Formula: [playtech.ro](https://playtech.ro/2025/cum-se-calculeaza-randamentul-investitiei-intr-un-apartament-in-cati-ani-trebuie-amortizata-cheltuiala-din-chirie/).
2. **Impozitul pe chirie:** 10% din venitul net, după o deducere forfetară de 20%, adică ~8% din chirie ([ANAF](https://static.anaf.ro/static/10/Galati/cedarea_folosintei.pdf)). Pentru 2026 sursele se contrazic: un proiect de lege duce deducerea la 30% ([capital.ro](https://www.capital.ro/obligatii-noi-din-2026-pentru-proprietarii-de-locuinte-impozit-marit-si-reguli-la-chirii-se-cere-inclusiv-bon-fiscal.html), [newsweek.ro](https://newsweek.ro/economie/impozit-chirii-2026-dispar-norme-venit-proprietari)). Neverificat în Codul fiscal.
3. **Lunile goale sunt un cost, nu o excepție.** Câteva luni goale pe an pot inversa clasamentul ([capital.ro](https://www.capital.ro/mitul-chiriei-sigure-cat-ramane-in-mana-dupa-toate-costurile-in-2026.html)). Presupunere implicită: 1 lună goală pe an. Test de stres: mai merge cu 3 luni goale sau cu chiria −10%?
4. **Chiria se compară cu apartamente de aceeași mărime din aceeași zonă,** nu cu mediana cartierului. Unitățile mici au randament mai mare, dar chiriașii se schimbă mai des, deci mai multe luni goale ([propertyinvestmentsuk](https://www.propertyinvestmentsuk.co.uk/perfect-buy-to-let/)). Un 2 camere de 30 mp nu ia mediana unui 2 camere de 50 mp.
5. **Chiria cerută nu e chiria încasată.** Cererea se vede în cât de repede dispar anunțurile de închiriat din cartier, nu în câte sunt. Multe anunțuri de închiriat înseamnă concurență.
6. **2 camere e tipul cel mai lichid în Sibiu.** Cerere tot anul, vârf la începutul anului universitar ([antena3.ro](https://www.antena3.ro/continut-platit/piata-chiriilor-din-sibiu-in-2026-cerere-sustinuta-in-timp-ce-cresterea-preturilor-de-vanzare-pierde-ritm-798253.html), conținut plătit de o agenție). ULBS a ocupat ~4.000 de locuri la admiterea din iulie 2026, cu 14% mai mult ca anul trecut ([agerpres](https://agerpres.ro/comunicate/2026/08/05/comunicat-de-presa---universitatea-lucian-blaga-din-sibiu--1582380)). Ce cartiere sunt aproape de facultăți: neverificat, de stabilit pe hartă, nu din memorie.

**Casele noi intra inaintea celorlalte doar cu punctaj bun (2026-12-20).** Mihai, la intrebarea daca regula "casele postate de curand intra primele" sa tina doar de cele cu punctaj bun: "Da, schimb regula". Pragul e `PRAG_NOU = 60` in `tools/azi.js` (peste 100 de case il trec). O casa noua sub prag nu mai ia locul 1 doar pentru ca e noua; ia locul dupa punctaj. Motiv: casa de 210.000 € din Cartierul Arhitectilor, 32 de puncte, ramanea prima.
7. **Locația pe care o plătește un chiriaș:** pe jos până la magazine, transport și centru. Zonele degradate aduc chiriași slabi ([saga.co.uk](https://www.saga.co.uk/magazine/money/property/letting/five-things-that-make-a-good-buy-to-let-property)).
8. **Gata de închiriat sau de renovat:** renovarea intră în preț înainte de calculul anilor ([moneytothemasses](https://moneytothemasses.com/owning-a-home/the-buy-to-let-guide/amp)). Igrasia e blocker (regula de mai sus), nu cost de renovare.
9. **„Ideal investiție” și „randament garantat” din anunț nu sunt argumente** ([wall-street.ro](https://www.wall-street.ro/articol/Real-Estate/248223/de-ce-sa-fugi-de-ideal-investitie-si-randament-garantat-la-anunturi-imobiliare.html)). Cifrele de randament de la dezvoltatori vin de la vânzători ([bursa.ro](https://www.bursa.ro/dezvoltatorii-imobiliari-peste-30-procente-din-vanzarile-apartamentelor-noi-sunt-cu-scop-de-investitie-41988837)).
10. **Înainte de ofertă:** extras CF, datoriile și costurile asociației de proprietari, starea blocului, apoi vizionare în persoană ([op.fi](https://www.op.fi/en/private-customers/themes/housing/dreaming-of-getting-a-buy-to-let-home)). Administrarea (plăți întârziate, chiriași dificili) e un cost real ([wall-street.ro](https://www.wall-street.ro/articol/Money/213998/sfaturi-imobiliare-ce-trebuie-sa-ai-in-vedere-inainte-de-a-investi-in-locuinte.html)).

**Ce face azi `azi.js` din regulile astea:** 1 (net, pe cost total), 2 (8%), 3 (1 lună goală, +1 sub 40 mp — presupunere) și 4. Chiria estimată = mediana chiriilor Storia din același cartier cu ±20% mp, bloc nou cu bloc nou; sub 3 asemănătoare, orașul cu ±15% mp (`tools/chirii.js` salvează fiecare chirie cu data postării, de la 2026-10-26). Regula 5: `tools/urmarire-chirii.js` urmărește în fiecare zi cât stau anunțurile.

## 8. Ce a hotărât Mihai pe 2026-10-26, la apartamente

Fiecare are un filtru sau un pas în cod; aici e motivul.

**Ce scoate un apartament din listă**
- **Igrasie** în text sau în poze (IDI30T, IDGWxw). Pozele se verifică la toate trei din top.
- **Subsol sau demisol.** „Beci, demisol, nu e ceva okay” (IDF6SF).
- **Două niveluri / scară interioară**, ca mansarda. Se vede doar în poze: IDIZWp apărea „parter”, IDHj86 „la casă”.
- **Etajul 4 sau mai sus.** „Soția mea nu vrea la etajul 4.” Etajul se ia din fișa Storia, nu din text (IDIXZT scria „parter” și era la 4).
- **La roșu** nu e locuibil (IDHjZt).
- **Sub 4 poze.** „Dubios rău, nu văd poze” (IDIDTY: 3 poze, una schița). Fără poze nu se poate face verificarea.
- **Sub 30 mp pe releveu sau o singură cameră în poze**, chiar dacă fișa scrie „2 camere, 30 mp”. Releveul bate fișa (IDIvVP, 2026-11-22: 29,9 mp, camera mică de trecere, bucătărie de 3,2 mp — „e garsonieră, nu apartament”).
- **Servitute / trecere prin curtea altuia** (Turnișor 98.000 €, la case).

**Cum se calculează**
- **Cost total, nu prețul:** + 2% comision la agenție, + ~1,6% notar și intabulare. Fără comision când anunțul scrie „comision 0” sau vinde proprietarul.
- **Chiria:** doar din chirii asemănătoare (cartier, mp, bloc nou/vechi). „Lux”, „premium” spun finisajul, nu anul: cu ele, IDIZcb lua 550 € de la penthouse-uri, când în Tilișca se cer 460 €.
- **Cartierul din titlu sau din „zona X” bate pinul de pe hartă.** IDEAhs scrie Țiglari, pinul agentului era în Ștrand.
- **Topul are mereu 3**, din ce rămâne după filtre.

**Același apartament, mai multe anunțuri**
- Se grupează înainte de clasament: același etaj, mp la ±1, același cartier, preț la ±5%. Țiglari 37 mp era în 6 anunțuri (proprietar, Blitz, OLX, I-Imob, MAAC), între 49.900 și 53.000 €.
- **Se compară toate descrierile**, nu se ia una: suprafața era 34 / 36 / 37 / 41 mp, anul 1980 / 1986 / 1997. Cifra adevărată e în extrasul CF, nu în anunț.
- **Se compară și pozele din top.** Același apartament a ieșit pe locurile 1 și 3 (IDJejJ 30 mp, IDEAhs 37 mp, 2026-11-22): gruparea pe mp la ±1 nu l-a prins. Legătura se pune în date.json cu `dup`.

**Proprietarul direct**
- Pentru fiecare din top 3 se caută anunțul proprietarului: Publi24 (`?commercial=false`), OLX (persoane fizice), Facebook Marketplace.
- **Mesajul către proprietar:** scurt, nu pomenește celelalte anunțuri, nu afirmă ce scrie în CF — întreabă.
- **Mesajul către agent sau proprietar: două-trei propoziții, doar ce lipsește încă.** Fără listă numerotată, fără explicații despre cum să măsoare, fără întrebări la care Mihai știe deja răspunsul (2026-12-11, după o ciornă cu 5 puncte: „vreai ceva mult mai scurt”). **Înainte de ciornă citesc „Ce știm sigur” și „Hotărârile lui Mihai” din fișa casei** și scot ce e deja acolo: „e liberă acum?” (goală de ~8 luni) și „dacă e intabulat garajul” (nu e) erau în fișă sau în ce-mi spusese, iar Mihai: „garajul nu e intabulat ti-am mai zis de multe ori, salveaza” (2026-12-11).
- **Primul mesaj către o agenție nu începe cu comisionul.** Întâi interesul pentru casă și o întrebare despre ea (vizionare, ce lipsește din fișă); comisionul vine la urmă, ca „ce costuri ar fi pentru cumpărător”. Politicos, cu „scuzați deranjul” (Mihai, 2026-12-11: „nu as intreba direct asa din prima legat de comision, oare se poate face altfel , si cu scuzati de deranj”).
- **Mesajul trimis din pagina anunțului nu repetă anunțul:** fără link, preț sau descrierea casei, agentul le vede deja (Mihai, 2026-12-11: „eu intreb direct pe pagina casei deci nu e nevoie sa dau link si altele”).
- **Înainte să-i reproșez ceva unui agent dintr-un anunț, verific că anunțul e al lui.** Casele apar la 15 agenții, fiecare cu alte cifre, iar „în anunțul dumneavoastră scrie…” pus pe anunțul altcuiva mă face să par neatent și îmi strică punctul. Caut agenția anunțului în instantaneu, nu din memorie. Dacă cifra vine de la altă agenție, întrebarea se pune neutru: „cât e curtea liberă?”, nu „de ce scrieți 230 mp?” (Mihai, 2026-12-11: „e anuntul lui ?” — cei 230 mp de curte erau ai TABOO, iar agentul lui e VivoImob).
- **Un fapt pe care Mihai mi l-a spus nu se mai întoarce ca ipoteză.** „Garajul nu apare în acte” i-a fost spus de trei ori și tot reapărea în socoteli, fiindcă în fișă rămăsese o estimare care îl folosea („cei 108 mp ar putea include și garajul”). Nu e de ajuns să scriu faptul în „Hotărâri”: trebuie scoasă și orice presupunere din fișă care îl contrazice, altfel sesiunea următoare o citește și o repetă. Înainte să închid turnul, caut faptul proaspăt salvat în tot fișierul și curăț ce îl bate (Mihai, 2026-12-11: „ti-am tot zis ca a zis ca garajul nu apare in acte”).
- **Mai bine întreb decât să afirm.** Când două surse ale vânzătorului se contrazic (certificat 103,64 mp față de plan 117,2), mesajul nu alege una și nu o folosește ca argument de preț: pune diferența pe masă și cere explicația. Dacă afirm, agentul îmi arată hârtia cealaltă și pierd punctul; dacă întreb, el trebuie să explice, iar orice răspuns îmi dă ceva (Mihai, 2026-12-11: „decat sa afirm ceva, mai degraba sa intreb de ce este diferenta intre certificatul energetic si ce este cu acel document ca nu am vazut nici o semnataura”).
- **Întrebarea se trimite înaintea ofertei, în mesaj separat.** Odată ce numești un preț, agentul răspunde la preț și restul mesajului se pierde; iar răspunsul la întrebare poate schimba oferta (2026-12-11).
- **Pozele se cer pe numele lucrului care mă interesează, nu „din exterior”:** „niste poze cu curtea”. Dar fără partea pe care o știu din alt anunț sau din acte („curtea din fața”), ca să nu se mire agentul de unde știu (Mihai, 2026-12-11: „din exterior ? mai degraba legat de curte, cu curtea”).

**Locația**
- Când anunțul nu dă numărul, se caută din poze (firme, plăcuțe, case vecine) și harta OSM, cu „probabil” până se confirmă la fața locului. Ce se află se salvează ca notă în `favorite.json` la anunț, ca să o vadă și Raluca.

## Ce caută Mihai

Criteriile complete sunt în memoria `de-cumparat-criterii-cumparare`. Pe scurt:
casă mică cu **grădină verde** în orașul Sibiu, minim 100 mp curte **proprie confirmată**,
fără două corpuri, bucătăria accesibilă din interior. Buget 250.000 € pentru tot.
**Singur în clădire și în curte** (2026-11-22): fără apartament la casă, fără etajul
sau parterul unei vile, chiar cu intrare separată și curte „delimitată” — „la prețul
ăsta vreau să fiu singur în curte”. Regula e în `tools/cladire-comuna.js`.
**Demisolul e de evitat** (frig, lumină puțină, risc de mucegai — 2026-11-22). Din
2026-12-09 („scoate demisol”) casa cu demisol nu mai intră deloc în top, la niciun preț.
**Paginile noi sunt pe toată lățimea ecranului, fără coloană îngustă la mijloc** (2026-12-14: „vreau sa nu fie totul asa ingust pe mijloc nu stiu de ce tot faci asa, vreau pe tot ecranul”). Pagina nu are `max-width` pe conținut și are padding lateral mic; tabelele iau 100%. Mesajele de copiat pe WhatsApp se dau în chat, nu ca butoane pe pagină, decât dacă le cere el pe pagină.

**Șelimbărul intră în top** (2026-12-14: „include si Selimbar in top”). Până atunci comuna era scoasă ca „în afara orașului”; acum casele din Șelimbăr trec prin aceleași filtre ca cele din Sibiu (curte proprie de minim 100 mp, singur în clădire, fără demisol, plafon). Scoasă din `IN_AFARA` / `AFARA` în `tools/scan.js`, `tools/azi.js`, `tools/curata.js`, `tools/surse-case.js`. Scanerul Storia caută încă doar „Sibiu”, deci Șelimbărul vine din `node tools/selimbar.js` și din anunțurile adăugate de mână în `date.json`; celelalte comune rămân în afară.
**Plafonul casei e 230.000 €** (2026-12-09, înainte 200.000). Casa cu mansardă e ok;
nu vrea doar apartament la mansardă (filtrul de la apartamente rămâne).
**Punctajul caselor** (2026-12-10): casele de 70–160 mp primesc punctaj întreg (înainte doar
70–100); prețul contează pe metru (reper 2.600 €/mp), nu doar ca sumă. Topul de case de pe
pagină e același cu cel din raport (`azi.json`), filtrat doar după preț și zonă.
**Comisionul intră în prețul din punctaj** (2026-12-11: „pune comisionul în punctaj, sau
calculează prețul ținând cont și de asta”). Prețul pe metru și prețul din punctaj sunt
prețul plus 2% comision, fără comision când vinde proprietarul sau anunțul scrie „comision 0”.
Casa ia cel mai mic preț cu comision dintre anunțurile ei. Plafonul de 230.000 € rămâne pe
prețul din anunț. Regula e în `tools/azi.js` (`pretCuComision`).
**Curtea pavată nu mai scoate casa din top** (2026-12-11: „daca e doar o curte pavata nu iese
din top dar as prefera si cu pavata si cu gradina mica, cat de cat cu iarba un pic”). Casa
cu curte pavată fără grădină sau iarbă în anunț pierde doar cele 10 puncte de grădină. Casa
din Petru Maior rămâne respinsă prin `tools/respinse.json`.
**La egalitate de punctaj nu rup egalitatea cu un criteriu: pun alături ce are fiecare casă**
(2026-12-11, când casa de 223.700 € și cea de 199.000 € au ieșit amândouă cu 82 de puncte și
i-am propus s-o rup după preț: „vreau mai degraba cand sunt la egalitate sa compar sa vad, ce
avantaje are una si alta. Din ce vad. Casa din gusterita are multi mai mult spatiu”).
Răspunsul la „de ce e una înaintea celeilalte” la punctaj egal e o comparație: pe fiecare
bucată din punctaj cifrele, apoi ce are una și n-are cealaltă (spațiu, curte, stare, preț,
ce nu se știe), cu sursă. `azi.js` nu are departajare la egalitate, deci ordinea dintre
două case cu același punctaj nu înseamnă nimic și nu o prezint ca pe o alegere.

**Mașina trebuie să fie cam cât un Duster** (2026-12-11, „nu îmi place Suzuki Vitara că e prea mică”; „aș vrea să fie cam cât un Duster ca dimensiuni”): lungime de cel puțin ~4,30 m
(Duster 4,341 m; Vitara 4,175 m e prea mică). Topul de 3 din „În dimineața asta” și
`top-masini.html` nu arată modelele mai scurte, iar ⚡ nu se pune pe ele. Lungimile, cu sursă și dată, sunt în
`docs/masini-modele.md`. Peste 20% sub piață nu intră în top (suspect: momeală sau avarie);
semnul ⚡ cere cel puțin 20% sub mediana anunțurilor asemănătoare, deci cele două praguri
nu sunt la fel. Înainte să propun o mașină, o trec prin aceste reguli.
**„Cât e sub piață” se calculează într-un singur loc, `valori-piata.js`, și spune din câte anunțuri**
(2027-01-02, „cum calculezi cat este sub piata”). Prețul normal al unei mașini iese dintr-o dreaptă prin
prețurile cerute pentru același model, cu vârsta și kilometrii ei; `res` e cât e sub sau peste. Trei lucruri
hotărâte atunci, după ce le-am verificat pe date:

- **Referința ține și anunțurile șterse.** Sunt tot prețuri cerute, din ultimele luni. Cu ele, lista de
  comparație urcă de la 620 la 1.595 de mașini, iar un Kia Sportage are 42 de anunțuri în spate, nu 13.
- **Ies preluările de leasing și licitațiile ANAF**, unde prețul afișat e doar avansul. Un Ford Puma din
  2025 stătea la 6.000 € și trăgea în jos tot modelul. Nu intră nici în referință, nici în top.
- **Procentul se scrie cu numărul de anunțuri lângă el** — „din 42 de anunțuri de Kia Sportage”. Un
  procent singur nu se poate cântări: 42 de mașini e o cifră, 3 mașini rare e o părere. Când modelul are
  sub 8 anunțuri, cardul spune că se amestecă cu media tuturor mașinilor.

Calculul stătea scris de două ori, la fel, în `index.html` și `top-masini.html`, iar anul era scris 2026
în cod — din 1 ianuarie 2027 toate mașinile ieșeau cu un an mai tinere. Acum e un singur fișier, citit de
amândouă paginile, și anul se ia din ceas.

**La un anunț de mașină cer întâi VIN-ul și proveniența, apoi merg** (2026-12-11, Sportage din Lugoj): „dacă e înmatriculată în România” și „de când o are”; o diferență mică de kilometraj între poză și anunț nu se ridică („diferența mare de km nu merită asta”). Detalii în `docs/masini-modele.md`, secțiunea 6.

**Localitatea scrisă în titlu bate pinul de pe hartă** (2026-12-12: „ce e cu casa de
79.000 € din Zona Industriala Est, e din chirpar nu din sibiu !”). Storia dăduse zona
„Zona Industriala Est, Sibiu”, fiindcă agenția pusese pinul în oraș, iar titlul spunea
„Chirpăr, jud. Sibiu”. De aceea `inOras()` din `tools/scan.js`, care se uită doar la
`county_capital`, a lăsat-o să intre. Un titlu care numește altă localitate decât Sibiu
înainte de „jud.” / „județul Sibiu” scoate anunțul, oricât de bine arată pinul: regula
e `ALTA_LOCALITATE` în `tools/scan.js`, `tools/curata.js`, `tools/surse-case.js` și
`tools/azi.js`. Chirpăr și Ludoș au intrat și în lista de localități din afara orașului,
pentru anunțurile care nu scriu județul.

**Când vinde proprietarul nu pun comision** (2026-12-12, casa din Arhitecților: „de ce ai pus
comision 2 ... unde scrie ? eu am vazut ca e direct proprietar deci fara comision si
negociabil”). Nu scria nicăieri: `tools/azi.js` știa de la Storia că vinde proprietarul
(`isPrivateOwner`, salvat ca `privat`), dar `tools/piata-case.js`, care scrie costul total pe
cardul de pe pagină, nu citea câmpul și adăuga 2% din oficiu. Acum îl citește, iar cardul
spune „vinde proprietarul, fără comision”. Când pun un comision pe un preț, pot arăta de unde
știu că există; dacă nu pot, nu îl pun.

**Curtea liberă e cifra de după „din care”** (2026-12-12, aceeași casă: „nu are gradina, te vad
altii in curte”). Anunțul scria „o curte de 133 mp din care aproximativ 90 mp reprezintă curtea
liberă”; scriptul lua 133, lotul întreg cu casa pe el, și casa trecea de minimul de 100 mp de
curte cu 90 reali. `curteLibera` din `tools/azi.js` și `curteDinDescriere` din
`tools/publica.js` iau acum cifra de după „din care”. Ce e deja în `date.json` nu se
recitește singur, deci casa a primit o corecție cu sursă în `tools/corectii.json`.
**Cartierul Arhitecților nu îi place Ralucăi** (2026-12-12: „in arhitectilor nu ai place lui
ralu”). Nu e filtru, e un dezavantaj pe care îl scriu lângă orice casă de acolo.
2026-12-20, la casa de 210.000 € (Storia IDJyVW, pusă la „Valea Aurie” de pinul Storia deși
titlul zice Arhitecților): „nu e in valea aurie este in arhitectilor ... scrie in titlu” și
„si noi nu prea vrem acolo”. Zona din titlu bate pinul; zona celor două anunțuri ale casei
(IDJyVW, IDJyDD) e acum „Cartierul Arhitectilor” în `date.json`.
La „cu nota de dezavantaj” și „sau sa reduci sa pui ceva minus la cele din arhitectilor pentru
trafic, aglomeratie” (2026-12-20): casele din Arhitecți primesc nota „Dezavantaj” pe card și −15 puncte
în `componenteCasa` din `tools/azi.js`. Minusul schimbă punctajul, nu locul din top: casele postate de
curând intră în top înaintea celorlalte, oricât ar avea punctaj.

**Lista de sub top arată o singură dată fiecare casă** (2026-12-12: „in lista de sub cele cu
top 3 primele sunt ptr aceasi casa de pe sergiu celibidache, de ce sa le vad asa duplicat ce
lista e asta ?”). Casa de pe Celibidache 4 avea 11 anunțuri în `date.json` și apărea de cinci
ori: gruparea automată din `tools/marcheaza-dubluri.js` cheie pe cartier, iar agențiile îi dau
cartiere diferite — „Gușterița”, „Sibiu”, „Centrul Istoric”, „Strand I”. Grupurile dovedite pe
poze din `tools/aceeasi-casa.json` le citea doar `tools/azi.js`, pentru top. Acum le citește și
`marcheaza-dubluri.js`, deci ce e dovedit o dată ține și în listă, nu doar în top.

**Ce primesc ca regulă sau feedback se salvează în aceeași sesiune** (2026-12-11, „și
regulile și feedbackul ce îți dau”): regula în acest fișier, cu data și greșeala din care
a ieșit; ce am investigat, în `docs/`; nu rămâne doar în conversație, fiindcă nu am istoric
între sesiuni.

**Mâncare, la excursii și restaurante** (2026-11-24): **Raluca e vegetariană**, iar Mihai mănâncă orice („ține minte asta”). La orice restaurant sau cazare propus scriu ce opțiuni vegetariene are sau că n-am găsit meniul; nu presupun. Vezi `weekend-nasi.html`.

**Nu vrea chiriaș în curte.** A spus-o pe 3 octombrie 2026. Garsoniera din Berzelor nu
mai e un argument.

**Grupul de case de pe Facebook e sursă de căutat** (2026-12-26: „salveaza si locul asta
de cautat”). Grupul este [673147667311690](https://www.facebook.com/groups/673147667311690/);
în el postează pagina [Listari case Sibiu](https://www.facebook.com/groups/673147667311690/user/61565829146479/),
care reia anunțurile de pe listari.ro, plus agenții care nu sunt pe Storia sau
imobiliare.ro. Cum se citește — postările paginii și căutarea în grup, cartier cu
cartier — e pasul `g)` din `tools/prompt-zilnic.txt`. Cere cont, deci îl aduce laptopul,
nu rularea din cloud. În raportul zilnic apare ca sursă separată de Marketplace, ca să
se vadă când grupul n-a fost citit deși Marketplace a fost.
Prima citire, 2026-12-26: paginile din ultimele două săptămâni n-aveau nicio casă din
Gușterița. Căutarea în grup, cartier cu cartier (Gușterița, Turnișor, Țiglari, Lupeni,
Terezian, Lazaret, Arhitecților — 376 de postări), a scos **o singură casă pe care n-o
avea nicio altă sursă**: Gușterița, 150.000 €, 112 mp, curte 502 mp, „la 2 străzi”. Ea
cade la filtrul „două corpuri” — în curte mai e o casă semifinisată. Restul erau fie case
pe care le aveam deja, fie peste plafon, fie cu curtea sub 100 mp, fie cu două corpuri.
Datele sunt în `tools/snapshots/facebook-grup-2026-12-26.json`.

**Potrivirea unei postări de Facebook cu o casă se face pe cifre, nu pe poze**
(2026-12-26). Prima citire a grupului a dat o postare de 229.000 € din 26 noiembrie, pe
care am declarat-o altă casă decât Celibidache 4 fiindcă pozele arătau o bucătărie roșie
și parchet gălbui, iar anunțurile casei aveau podea gri. Era greșit: comparasem 4 poze
din peste 20, iar bucătăria nu era printre ele. Textul postării e cuvânt cu cuvânt
anunțul casei — 110 mp utili, teren 300 mp, parter + mansardă, 3 dormitoare, 2 băi, garaj,
poartă electrică, comision 0% — iar prețul din grup a urmat prețul de pe site-uri:
229.000 € pe 1 decembrie, 223.700 € de pe 15 decembrie. Deci: compar întâi mp utili,
teren, compartimentare și evoluția prețului; pozele pot despărți două case doar când le-am
văzut pe toate, de ambele părți.

## Excursia în Asia, primăvara 2027 (primavara-2027.html)

Ce a hotărât Mihai pe 2026-11-22. Pagina și sarcina de prețuri la două zile pornesc de aici.

- **Doar Asia.** Fără Egipt și fără Canare: le-am pus fiindcă cererea zicea „sau undeva cald”, iar Mihai le-a scos („de ce îmi dai Egipt?”; Canarele, 4 săptămâni, „nu e o idee bună”).
- **Merg Mihai și Raluca, cam 4 săptămâni,** oricând între 7 februarie și începutul lui aprilie 2027. Aprobările de la muncă din februarie nu sunt o piedică.
- **Prețul se arată de persoană, dus-întors,** nu pentru doi.
- **Zborurile:** sosire într-un oraș și întoarcere din altul, o escală, fără Qatar și fără escală în Orientul Mijlociu; Istanbulul e acceptat (31 octombrie, pagina Black Friday).
- **Aeroporturile de plecare:** nu doar București. Merg și Sibiu, Târgu Mureș, Cluj, Timișoara și Budapesta, adică aeroporturi cam la distanța Bucureștiului de Sibiu (2026-11-22).
- **Înainte de o pagină nouă, caut în repo ce s-a mai căutat pe subiect.** Pagina asta a pornit de la zero, deși zborurile erau deja căutate pe black-friday.html.

- **Cum se citește un rând de zbor (2026-11-24).** Plecarea și întoarcerea sunt din și la București (OTP), dacă nu scrie altceva pe rând (Budapesta, Cluj). Fiecare rând arată, pentru ambele sensuri, escala și durata totală („escală de 16 h 25 min, 28 h 40 min în total”), nu doar escala când e lungă: Mihai s-a uitat la 16 h 25 min în total, a citit „escală de 16 h” și nu s-a regăsit. Când escala celui mai ieftin zbor trece de 6 ore și există același zbor cu escală de cel mult 6 ore, rândul arată și acel preț. Un număr fără „în total” sau „escală” lângă el nu intră pe pagină.
- **Lista de dorințe, greu accesibile (2026-11-24).** Fiji, Raja Ampat, Bora Bora și Noua Caledonie nu intră în clasamentul Asiei, ci într-o secțiune separată („Pe lista de dorințe, greu de ajuns”), cu estimare aproximativă. Sunt o excepție de la „doar Asia”, cerută de Mihai. Cifrele de acolo sunt estimări din agregatoare, nu citiri din Google Flights, până când sunt înlocuite cu citiri.
- **Orice zbor se caută pentru o lună (4 săptămâni), nu mai puțin (2026-12-04).** Dusul și întoarcerea sunt la 26–31 de zile distanță (de exemplu 20 februarie → 20 martie, nu 20 februarie → 14 martie). Asta ține și pentru zborurile spre locuri unde ai sta doar 10–12 nopți (Raja Ampat): se citesc datele întregii excursii, iar zborurile interne se așază în interiorul lunii. Înainte să pornesc o căutare, verific că perechea de date are 26–31 de zile.
- **Raja Ampat, Sabah și traseul pe martie (2026-12-09).** Raja Ampat se face 6–7 nopți, nu o lună. Tawau cu Semporna și Kota Kinabalu, câte o săptămână. Între Raja Ampat și Tawau Mihai vrea să stea la Kuala Lumpur, nu la Bali. Excursia poate fi oricând în martie 2027, nu doar din februarie. Pentru snorkeling la Semporna martie–octombrie e perioada bună, deci Sabah vine în a doua jumătate a lunii. Eid al-Fitr cade în jur de 9–10 martie 2027: nu se planifică zboruri interne în Indonezia și Malaysia între 5 și 14 martie fără să se verifice prețul pe data exactă. Mihai vrea linkuri Google Flights la fiecare zbor găsit. Kayak cere verificarea „sunteți om” sesiunilor din cloud: prețurile de acolo se iau din browserul lui. Singapore ca hub nu a fost citit (Google a blocat sesiunea).
- **Criteriile de ales destinația (2026-12-12).** Mihai a răspuns la trei întrebări, ca să iasă un top 3 pe care să-l poată alege:
  - **Tipul excursiei: „Jumătate plajă, jumătate orașe”** — două-trei opriri, un oraș sau temple la început, apoi vreo două săptămâni de mare. Nu traseu cu 5–6 opriri și zboruri interne dese.
  - **Bugetul: „Până în 9.000 €, dacă merită”** — pentru doi, 28 de zile, tot inclus (zbor, cazare, mâncare, transport local, vizite). Un traseu mai scump decât atât iese din top; unul mai scump decât altul nu e respins doar pentru asta, dacă aduce ceva în plus.
  - **Riscul: „Vreau ceva deosebit, accept riscuri”** — locuri mai greu de ajuns (Palawan, Sabah, Raja Ampat, Sulawesi) bat destinația sigură și banală, chiar cu ploaie posibilă sau un zbor intern în plus. Thailanda clasică nu mai e în capul listei doar fiindcă e sigură.
  - Topul se ordonează după aceste trei, nu după prețul total.
- **Destinația aleasă: Kuala Lumpur, Raja Ampat și Sabah (2026-12-12).** Mihai: „vreau Kuala Lumpur, Raja Ampat și Sabah”, după topul de 3. Nu mai e o comparație de destinații: pagina `primavara-2027.html` devine plan pe zile pentru traseul ăsta, iar celelalte destinații rămân pe pagină ca istoric al căutării, nu ca variante deschise. Cadrul traseului e cel salvat pe 9 decembrie (Raja Ampat 6–7 nopți, Kuala Lumpur între, Semporna și Kota Kinabalu câte o săptămână).
- **Datele: 14 martie – 11 aprilie 2027 (2026-12-12).** Mihai a ales varianta „tot traseul după sărbătoare”, ca să nu pice niciun zbor intern în 6–15 martie, când Indonezia are liber de Eid al-Fitr (10–11 martie) și lumea se întoarce acasă în masă. Întoarcerea pe 11 aprilie, nu la începutul lui aprilie, e acceptată în schimbul ăsta. Semporna prinde astfel sfârșitul lui martie și începutul lui aprilie, când marea e mai bună.
- **Fără urcări grele pe munte (2026-12-12).** Mihai: „fara munte de urcat prea mult”. Deci urcarea pe vârful Kinabalu (două zile, pachet oficial, cazare la Panalaban) nu intră în plan; parcul Kinabalu rămâne ca excursie de o zi, cu poteci ușoare și grădina botanică. Aceeași regulă la orice traseu propus: nu se pune o zi întreagă de urcat ca punct principal fără să întreb.
- **Zilele sunt flexibile, se caută cel mai ieftin din interval (2026-12-14).** Mihai: „acele data zile sunt flezibile vreau in rangejul acela sa gasesc cel mai ieftin zbor dar si sa fie optim pentru cum va fi pe acolo”. Deci 14 martie – 11 aprilie nu mai e fix: traseul se poate muta, atât timp cât rămâne pe la fel de bun sau mai bun pe teren (sărbători, duminicile fără bărci în Raja Ampat, marea la Semporna). Prețul singur nu decide.
- **Întoarcerea cel târziu 10–11 aprilie 2027, din cauza ciclului de salarii de la serviciu (2026-12-14).** Planul de la HR pentru centrele de competență (emailul „Upcoming 2026 - 2027 Competence Centers Performance & Salary Cycle”, 8 octombrie 2026, calendarul e o imagine în email) pune **comunicarea rezultatului către angajați pe 22 martie – 14 aprilie 2027**, și Mihai trebuie să le-o facă el. Calibrările sunt 1–19 februarie, aprobările finale 22 februarie – 5 martie și 6–21 martie. Mihai: „nu e nevoie sa fiu in Aprobări finale”, deci aprobările nu limitează plecarea; calendarul s-a citit doar din email, zilele lui libere din aplicația de concedii nu s-au văzut. Despre comunicare: „ma gandeam ca pot sa vin cu 1 saptamana inainte, adica cel tarziu sa ma intorc pe 10, 11 ca sa le zic in acelea 3 zile ramase”. Cele 3 zile sunt luni 12, marți 13 și miercuri 14 aprilie. **Deci datele de 17 martie – 14 aprilie (ajungere în București 15 aprilie) nu mai sunt valide:** excursia se termină sâmbătă 10 sau duminică 11 aprilie, cu 28 de nopți (plecare 13 sau 14 martie). Costul: Sabah cade peste Vinerea Mare (26 martie), Paște și ziua guvernatorului (30 martie), motivul pentru care datele fuseseră mutate pe 17 martie; ordinea traseului se poate schimba. Nu mai propune date care se termină după 11 aprilie.
- **Intervalul de căutat e sfârșit de februarie – sfârșit de martie (2026-12-21).** Mihai: „in pagina ai cautat in martie dar mai bine sfarsit de februarie sfarsit de martie de cautat”. Înlocuiește 13 martie – 10 aprilie. Intră lejer în termenul salariilor de mai sus (întoarcere 26 martie îl lasă acasă aproape toată fereastra de comunicare) și scoate complet sărbătorile din Sabah de la sfârșitul lui martie din mijlocul traseului. Atenție la capătul de jos: în Raja Ampat ianuarie–februarie e sezonul ploios, cu mare agitată, iar sursele recomandă începutul lui martie; deci sfârșitul lui februarie e marginea de jos acceptabilă, nu începutul lui februarie.
- **Traseul ales: Raja Ampat și Bali, cu bilet deschis, de preferat 4 februarie – 4 martie (2026-12-22).** Mihai: „mai degraba din 4 februarie 4 martie o sa mergem cel cu Bali sau in perioada aceea intre inceput si sfarsit de februarie / martie gasesti alt pret mai bun pentru bucuresti jakarta denpesar bucuresti ?”. Deci intrarea e prin Jakarta, ieșirea prin Denpasar, iar traseul prin Kuala Lumpur și Sabah nu mai e cel ales. Data de 4 februarie e preferința lui și bate marginea de jos din regula de mai sus; ce s-a scris acolo despre vremea din februarie rămâne de spus, nu de impus.
- **Data hotărâtă: 4 februarie – 4 martie 2027 (2026-12-22).** Mihai a ales butonul „4 feb – 4 mar” după tabelul de prețuri de mai jos, deci 819 € de persoană pe biletul deschis Turkish, nu 808 € pe 22 februarie. Planul pe zile, cazarea și bugetul se fac pe datele astea.
- **Data finală: plecare duminică 31 ianuarie, întoarcere sâmbătă 6 martie 2027, cu aterizarea la Otopeni duminică 7 martie dimineața (2026-12-22).** Mihai: „pana la urma am gasit din 31 jan (duminica) - 6 martie (sambata) aterizare in Otopeni duminica dimineata (7Mar)”. Înlocuiește 4 februarie – 4 martie din rândul de mai sus. Sunt 35 de nopți departe de casă, cu șase mai multe decât varianta veche. Prețul, compania și orele nu mi le-a spus, deci nu le scriu nicăieri ca verificate. Două lucruri rămân de refăcut pe datele noi: planul pe zile, cazările și bugetul din `raja-ampat-bali-2027.html`, scrise încă pe 4 februarie – 4 martie, și viza — șederea în Indonezia iese de 34 de zile dacă aterizezi la Jakarta pe 1 februarie, peste cele 30 ale vizei la sosire, deci e nevoie de prelungire.
- **Planul refăcut pe 31 ianuarie – 6 martie (2026-12-22).** Mihai: „Da, refa planul”, după ce a întrebat „vreau sa vad cum facem cum viza sa verifici, mai bine”. Ce s-a citit în ziua aceea, pe datele noi: biletul deschis Turkish **809 €** de persoană (OTP 31 ian 21:35 → Jakarta 1 feb 18:00; Denpasar 6 mar 21:10 → București 7 mar 08:40); Jakarta → Sorong marți 2 februarie **doar zboruri de noapte**, Lion 21:30 → 06:00, 229 € (zborul Garuda de zi din planul vechi nu zboară în ziua aia); Sorong → Denpasar miercuri 10 februarie, Lion 15:30 → 19:55, 202 €. Deci Raja Ampat 3–10 februarie, cu zilele de transfer miercurea, nu duminica. Cele 6 nopți în plus: Munduk 3 (oprire nouă, rupe drumul Ubud → Pemuteran), Pemuteran +2, Amed +1. Gili și Lombok respinse: traversare lungă, mare agitată în februarie.
- **Biletul lung e cumpărat pe 22 decembrie 2026 (2026-12-22).** Mihai: „am cumparat deja biletul gata, acum de vazut de biletul spre Ramja ampat din Jakarta si apoi de acolo spre Denpasar sau altundeva unde e ieftin dar ideea e si de ajuns in Denpasar ca de acolo ne intoarcem in Romania". Nu mi-a spus prețul plătit și nici dacă orele sunt exact cele din plan, deci pe pagină a rămas 809 € de persoană, marcat ca prețul văzut înainte de cumpărare. Datele sunt acum fixe: nimic din plan nu mai poate ieși din 31 ianuarie – 6 martie.
- **Zborurile interne, citite pe tiket.com și Google Flights pe 22 decembrie 2026.** Jakarta → Sorong, noaptea de 4 spre 5 februarie: Sriwijaya 22:15 → 07:00, 219 €, 15 kg bagaj, sau Lion 21:30 → 06:00, 229 €, 10 kg. **Niciunul nu e direct** — tiket.com le arată pe amândouă prin Makassar, deși Google le trece ca fără escală; singurele directe (Garuda 4 h 10, Batik 4 h) zboară în noaptea de 3 spre 4, nu în cea de 4 spre 5. Prețul e același în fiecare zi între 1 și 8 februarie. Sorong → Denpasar, vineri 12 februarie: **Garuda 13:30 → 15:35, direct, 3 h 05, 174–178 €, 23 kg** — înlocuiește Lion-ul din planul vechi, care e mai scump (203 €), mai lung și cu 10 kg. Joi 11 februarie același Garuda costă 138 €, cu 40 € mai puțin de persoană.
- **Fiecare preț de zbor are și linkul de unde l-am luat, iar dacă e luat de pe un intermediar, îl verific și pe site-ul companiei (2026-12-24).** Mihai: „Garuda vreeau un link direct spre acel zbor nu exista site-ul companiei sau de ce pe ticket.com ?". Luasem toate prețurile de pe tiket.com fiindcă el arată toate companiile într-o pagină și calendarul pe zile, dar nu scrisesem asta nicăieri. Verificat pe garuda-indonesia.com: GA682, 00:10 → 06:20, direct, 5.351.720 de rupii cu taxe, adică <b>272 € față de 265 € pe tiket.com</b>. <b>Site-ul Garuda nu are link către un zbor anume</b> — adresa de după căutare e un șir cifrat legat de sesiune, care la altcineva nu se deschide; deci dau pagina principală plus ce trebuie completat. De pe calendarul Garuda am mai aflat ceva ce tiket.com nu arăta: <b>nu zboară vineri 5 și duminică 7 februarie</b>. Tot atunci: „in afara de acel zbor direct vreau sa vad si ce alte optiuni mai aveam din jakarta spre sorong" — tabelul de comparație nu are voie să arate doar variantele pe care le recomand eu, ci <b>toate</b>, inclusiv cele respinse, cu motivul respingerii.
- **Videoclipurile și postările celor care au fost acolo intră în cercetare (2026-12-22).** Mihai: „legat de ramja ampat cauta si top video-uri de pe youtube sau insta pentru recomandari de insule, cazari", cu trei linkuri de Instagram. Instagram s-a citit în Chrome-ul lui, cu comentarii cu tot; <b>paginile de YouTube nu s-au putut citi</b>, deci recomandările video s-au luat din postări și din blogurile creatorilor. Ce a ieșit și a schimbat planul: <b>insula Rufas</b>, la 5–10 minute de Piaynemo, se înconjoară înot în ~1,5 h — intră ca ieșire de pe Fam, nu ca bază (pensiunile ei au note 3,18 și 3,12); <b>șobolanii sunt peste tot în Raja Ampat</b>, nu doar pe Kri, îi atrage și pasta de dinți, iar cutia de plastic nu-i descurajează mult (la Iko, pe Kri, oaspeții spun că n-au avut deloc); <b>Lagoon Homestay de pe Fam se evită</b> (recenzii cu un incident violent al personalului). Despre feribot: o postare din iulie 2026 spune că joia e doar cursa de 14:00 — <b>era adevărat atunci</b> (orar redus 1 iunie – 31 august 2026), dar din 1 septembrie 2026 merge zilnic la 09:00 și 14:00. Operatorul l-a schimbat de două ori într-un an, deci se reconfirmă pe WhatsApp înainte de plecare și pe 17 februarie seara; rezerva e mutarea zborului pe vineri 19, care e oricum mai ieftin. Biletul VIP de feribot, 300.000 rupii față de 200.000, e singurul cu aer condiționat sigur.
- **Ziua zborului Jakarta → Sorong e flexibilă, dacă se câștigă ceva (2026-12-22).** Mihai: „legat de zborurile spre sorong, nu vreau neaparat in ziua de 4 snt flexibil daca pretul e mult mai ieftin sau optiune mult mai buna un pic mai incolo sau inainte". Citit pe tiket.com pe 22 decembrie: prețul e aproape plat, 219–229 € minimul în fiecare zi din 1 până în 10 februarie, deci <b>nu se câștigă nimic din preț</b>. Se câștigă însă din orar: <b>zborurile cu adevărat directe (Garuda 4 h 10 min, Batik 4 h) pleacă imediat după miezul nopții, iar ultima noapte în care există e cea de miercuri 3 spre joi 4</b>; în noaptea de joi spre vineri rămân doar variantele prin Makassar, 6–7 ore. Deci zborul se mută pe <b>Garuda 4 februarie 00:10, 265 € de persoană, 23 kg</b> (față de 219 € și 15 kg prin Makassar). Jakarta scade la 2 nopți, dar păstrează cele două zile pline de vizitat; Raja Ampat crește la <b>14 nopți, 4–18 februarie</b>, iar miercuri 10 rămâne zi de rezervă. Pe 6 februarie e un Garuda direct de zi (09:00–15:10, tot 265 €), dar ajunge după ultimul feribot spre Waisai.
- **Raja Ampat e prioritatea, nu Bali (2026-12-22).** Mihai: „dar de fapt prioritar este ramja ampat acolo este greu de ajuns si vrem sa vedem aproape tot, si acolo vreau sa fie planuit totul in detaliu, am inteles ca sunt niste insule mai apropiate intre ele si unele mai indepartate pentru sightseeing vreau sa faci un plan, ca acolo poate mergem chiar doar odata in viata". Și, despre cât să țină: „ce ar fi bine este ca sa terminam cu ramja ampat pana pe 18, 19 februarie", apoi „nu trebuie sa fie pana pe 18, ziceam doar ca maxim sa fie pana pe 18". Deci Raja Ampat crește de la 7 la <b>13 nopți, 5–18 februarie</b>, iar Bali scade de la 22 la 16, fiecare oprire pierzând câte o noapte. <b>Ultima zi în apă e miercuri 17 februarie</b>, iar în Bali opririle cu snorkeling (Pemuteran, Amed, Sanur) sunt toate după 25 februarie — motivul nu se scrie pe site, stă în memoria proiectului. Planul: 10 nopți pe Kri și 3 pe insulele Fam, ca Piaynemo să se vadă în zori, nu dintr-o zi de barcă. <b>Wayag e închis</b> din 2025 (blocaj al comunității Kawei, confirmat în septembrie 2026) și <b>Misool se lasă</b>: se ajunge doar din Sorong, cu un vas săptămânal al cărui orar pe februarie 2027 nu l-a confirmat nicio sursă, iar barca rapidă de rezervă costă 760–1.520 €. Zborul Sorong → Bali: Garuda joi 18 februarie 13:30, 178 € de persoană (vineri 19 ar fi 166 €, dar ar costa încă o noapte de pensiune).
- **Jakarta se scrie pe ore, nu pe zile (2026-12-22).** Mihai: „legat de jakarta, vreau sa fie asa, mai pe ore, aterizez la ora x, ce fac, ziua 1 ce vizitez, sa fie pauza de pranz de breakfast de cautat". Deci fiecare zi are tabel cu ora, ce se întâmplă și ce e de știut, cu cele trei mese căutate pe nume (local, stradă, program, preț) și cu drumurile între obiective. Ce a ieșit la cercetare și schimbă programul: muzeele și Monas sunt <b>închise lunea</b>; casa de bilete de la Muzeul Bank Indonesia intră în pauză 11:30–13:00, deci el e primul; templul din Glodok închide la 16:00; turnul Monas e închis din 9 septembrie 2026; muzeele orașului au trecut pe plată fără numerar din 1 octombrie 2026 și nu se știe dacă merge un card european; joi se pleacă spre aeroport la 16:30, nu la 19:00. La final de secțiune stă un bloc „ce poate strica programul", cerut de regula pasului sceptic.
- **Jakarta: trei nopți, nu una; cele două zile în plus vin din Bali (2026-12-22).** Mihai: „as vrea sa stau un pic mai mult in Jakarta sa mai vizitez, pe acolo un pic, ce imi recomanzi sa vad in Jakarta ?". Deci 1–4 februarie în cartierul Menteng, cu două zile pline, marți 2 și miercuri 3 (lunea muzeele sunt închise), și zborul spre Sorong joi 4 seara — pe 4 februarie zborurile Jakarta → Sorong sunt aceleași ca pe 2: numai de noapte, Lion 21:30, 229 €. Raja Ampat se mută pe 5–12 februarie (Sorong → Bali vineri 12, Lion 202 €; mai e un Garuda la 13:30, 178 €, dar lasă doar două ore și jumătate după feribot). Bali scade de la 24 la 22 de nopți: Pemuteran și Amed rămân cu câte cinci, nu șase. De văzut în Jakarta: Kota Tua și Glodok într-o zi, Muzeul Național, Monas, moscheea Istiqlal și catedrala în a doua. Turnul Monas era închis din septembrie 2026. Insulele Kepulauan Seribu nu intră în plan: în ianuarie 2026 bărcile rapide au stat din cauza valurilor.
- **Viza: 34 de zile nu încap în viza la sosire; se cere C1 înainte de plecare (2026-12-22).** Citit pe paginile oficiale ale imigrației indoneziene: B1 (viza la sosire) dă 30 de zile, prelungibilă o singură dată, 500.000 Rp; C1 dă 60 de zile, 1.000.000 Rp, cerere online pe evisa.imigrasi.go.id, cinci zile lucrătoare de la plată, valabilă 90 de zile de la emitere, cu extras de cont pe 3 luni de minimum 2.000 $. Amenda de depășire e 1.000.000 Rp pe zi de persoană. Taxa de stat e aceeași în ambele variante, deci C1 e răspunsul. Nu scrie nicăieri că viza la sosire ajunge.
- **Excursia hotărâtă are pagina ei, separată de căutare (2026-12-22).** Mihai: „fa o pagina diferita pentru asta, ca e cam luata decizia si sa vedem ce facem in concediu, legat de traseu, cazari”. Pagina e `raja-ampat-bali-2027.html`: traseul pe zile, zborurile, cazările, bugetul, ce e de rezervat. `primavara-2027.html` rămâne istoricul căutării și trimite la ea din capul paginii; nu se mai scrie planul acolo.
- **Biletul deschis costă aproape la fel în toată fereastra februarie–martie (2026-12-22).** Citit pe Google Flights, căutare „Multi-city”, București → Jakarta și Denpasar → București, 28 de nopți, de persoană, doar Turkish (escală la Istanbul, 2 h 15 min): 1 feb – 1 mar **904 €**; 4 feb – 4 mar **819 €**; 8 feb – 8 mar Turkish direct nu apare; 11 feb – 11 mar **924 €**; 15 feb – 15 mar **1.083 €**; 18 feb – 18 mar **1.004 €** (924 € cu 8 h 15 min la Istanbul); 22 feb – 22 mar **808 €**; 25 feb – 25 mar **818 €**; 1 mar – 29 mar **808 €**. Cel mai ieftin e cu 11 € sub 4 februarie, deci banii nu aleg data. Mai ieftin apare doar Etihad (803 €, prin Abu Dhabi), care e scos fiindcă trece prin Golf. Mijlocul lui februarie e cel mai scump. Datele brute: `tools/snapshots/primavara-2027-bilet-deschis-2026-12-22.json`.
- **Nyepi în Bali: 8 martie 2027 (unele surse dau 9), aeroportul din Denpasar închis 24 de ore (2026-12-22).** De la 06:00 la 06:00 a doua zi, nimeni nu iese din hotel, nu zboară nimic. Contează doar pentru datele cu Bali în martie: zborul Sorong → Denpasar și întoarcerea nu pot cădea pe 8 sau 9 martie. Data e din ghiduri de călătorie, nu din anunțul oficial al aeroportului pentru 2027.
- **Cazarea din Pemuteran e hotărâtă: Tirtasari Bungalows and Spa, plus o excursie de snorkeling în nord (2026-12-24).** Mihai: „legat de excursia de aici in bali o sa vreau in Tirtasari Bungalows and Spa sa stau macar 2 nopti acolo si sa fac o excursie de snorkeling pe acolo in nord”. Pe Booking hotelul se numește **Tirta Sari Bungalow** (Banjar Loka Segara, Pemuteran) și e exact în oprirea din plan, **25 februarie – 1 martie, 4 nopți**, deci cele 2 nopți cerute sunt acoperite. Taruna Homestay și Taman Sari rămân doar variante de rezervă dacă se umple; nu se mai propun alte hoteluri pentru Pemuteran. Citit pe 24 decembrie pe datele exacte: camera de 16 m² cu grădină **146 €** pe 4 nopți fără drept de anulare (mic dejun 3 €) sau **174 €** cu mic dejun și anulare gratuită până pe 24 februarie 2027; camera de 20 m² 222 €, cea de 18 m² cu bucătărie 193 €. Nota 9,0 din 682 de păreri. Micul dejun și restaurantul au variantă vegetariană — contează pentru Raluca. **Excursia de snorkeling din nord e insula Menjangan, pusă vineri 26 februarie**, singura zi lucrătoare din cele trei zile pline, fiindcă taxa parcului e mai mare în weekend; barcă de grup 600.000–990.000 rupii de persoană, cu taxa inclusă la aproape toți operatorii. Rezerva e sâmbătă 27, cu 100.000 în plus de persoană.
- **Prețurile de pe Booking se citesc din contul lui Mihai, nu ca vizitator (2026-12-24).** Contul lui are **Genius nivel 3, reducere 20%**, și micul dejun gratuit la unele tarife. La Tirtasari, aceeași cameră: **122 € pe 4 nopți din contul lui**, cu mic dejun și anulare gratuită, față de **146 € fără drept de anulare și 174 € cu anulare** ca vizitator. Deci o citire fără cont umflă prețul cu 20–30% și poate schimba și recomandarea (din contul lui, tariful flexibil era mai ieftin decât cel nerambursabil). Citirea din cont se face în Chrome-ul lui; restul rândurilor din tabelul de cazare sunt încă prețuri de vizitator și se recitesc la fel.
- **Cazările din Bali, recitite în contul lui pe 24 decembrie 2026.** Mihai a cerut: „Ubud, Munduk, Amed, Sanur pe Booking logat; refac tabelul și bugetul”. Ce s-a schimbat față de estimările scăzute proporțional: **Ubud 145 → 174 €** (Sweet Orange Pondok, suită 45 m², mic dejun, anulare gratuită; **Puri Andong Villa a ieșit din rolul de variantă ieftină** — pe datele lor i-au rămas numai vile cu jacuzzi, de la 438 €); **Munduk 114 → 115 €** (Bali De Pardis, Deluxe 24 m²; Mayura 167 €); **Amed 162 → 108 €** (Amed Paradise Beach Club, 50 m², mic dejun, anulare gratuită; Solaluna 168 €, nota 9,5 din 928); **Sanur 106 → 154 €** (Akaya Bali; Sanur House 167 €) — pentru Sanur nu era niciun hotel ales, cele patru vin dintr-o căutare pe hoteluri cu nota 9+ la sub 1 km de centru. Total cazare **1.544–1.823 €**, buget **6.438–7.217 €**. **Suma pe Bali aproape nu s-a mișcat, dar opririle s-au mișcat mult una față de alta** — deci estimarea proporțională nu mai e bună nici când totalul pare corect. **Sanur e acum cea mai scumpă oprire pe noapte, 77 € în doi, de patru ori cât Pemuteran.** Jakarta a rămas necitit, el n-a cerut-o. Aproape toate ofertele erau marcate „ofertă de început de an 2027", deci se recitesc în ziua rezervării.
- **Ce spun părerile despre Tirtasari (2026-12-24).** Bune: personal 9,6, grădina, piscina, restaurantul, apă caldă, 2 minute până la plajă. De ținut minte: **țânțari** (băile sunt deschise spre cer), **zgomot** la camerele dinspre plajă (muzică după 22:00) și lângă drum, pereți subțiri la camerele standard, mic dejun spus „cam puțin" de câțiva. **Excursiile vândute la recepție sunt problema cea mai serioasă**: o părere din noiembrie 2026 descrie un angajat care a vândut o ieșire pe cont propriu, cu echipament stricat și fără calificare arătată (hotelul a zis că verifică intern), iar una din august 2026, că hotelul a cerut 200 de dolari australieni pentru o ieșire făcută de un pescar local cu 40. Deci excursia se ia de la un centru de scufundări cu nume, cu preț scris. Numele angajatului nu se scrie pe site: repo-ul e public.
- **Totalul cazării din `raja-ampat-bali-2027.html` nu mai era suma rândurilor (2026-12-24).** Scria 1.375–1.820 €, pe când rândurile dădeau 1.508–2.044 €; la fel, media pe noapte din Bali scria 33–49 € în loc de 42–58 €. Rămăseseră de la prețurile dinainte de mutarea nopților. Corectate, și odată cu ele bugetul total (6.402–7.438 €). **Când se schimbă un preț din tabelul de cazare, se readună totalul, media pe noapte și rândul din buget**, nu doar celula atinsă.
- **Jakarta rămâne la două nopți: miercuri bagajele stau la recepție (2026-12-24).** Mihai: „pai nu se merita
  sa platim cazare in jakarta si ptr miercuri noapte , doar asa se poate, doar de luat 2 nopti si lasat bagajul
  miercuri la ei, de plimbat si intors seara de luat bagajul si mers la aeroport”. Deci **nu se cere plecare
  târzie și nu se plătește a treia noapte**: camera se predă miercuri dimineața, bagajele rămân la recepție toată
  ziua, se iau pe la 20:00 după cină și de acolo direct la aeroport. Se spune hotelului de la rezervare. Ce se
  pierde: dușul dinainte de zborul de noapte — de întrebat hotelul dacă lasă să se folosească unul după predarea
  camerei. Pe pagină, plecarea spre aeroport e **miercuri seara**, nu joi: scria încă „joi” în două locuri, de pe
  vremea când zborul era cu o zi mai târziu.
- **Biletul „multicity” (deschis) e marea economie pe zborul lung (2026-12-21).** Mihai a găsit pe Kayak un Turkish București → Jakarta la dus și Bali → București la întoarcere, 4 februarie – 4 martie, **875 $ (817 €) de persoană**. Aceleași două picioare cumpărate separat pe 26 februarie – 26 martie costă 621 € + 703 € = **1.324 €**. Deci întotdeauna caută biletul deschis, nu două bilete simple. Varianta cu întoarcere din Manila: 902 $ (842 €). Curs din 21 decembrie 2026: 1 € = 1,0707 $.
- **Din Sorong se iese spre Bali, nu spre Manila (2026-12-21).** Mihai: „cum e mai bine sa ajung in manila, ca pare pe aceeasi line sau in Bali ?”. Citit pe 21 decembrie: **Sorong → Denpasar e nonstop, 3 h 05, 178 €** (Garuda 13:30→15:35; Lion 203 € în 5 h 25). **Sorong → Manila costă 566 € și ține 22–23 de ore**, fiindcă se întoarce prin Jakarta cu 15 h 10 de așteptat acolo. Nu există legătură aeriană între estul Indoneziei și Filipine: nici din Manado, cel mai apropiat oraș indonezian, nu e zbor direct — Manila e la 14–20 de ore prin Singapore sau Guangzhou. Rupt în două bilete, Sorong → Jakarta (cam 230 €) plus Jakarta → Manila (113–216 €, Cebu Pacific nonstop 4 h 35) dă 343–446 €, tot dublu față de Bali. Pe hartă par pe aceeași linie, în orar nu sunt.
- **Jakarta → Sorong are un singur răspuns bun (2026-12-21).** Lion Air nonstop, 21:30 → 06:00, 230 € pe 5 februarie (227–228 € în martie). Tot ce trece prin Makassar sau Ambon costă mai mult (249–310 €) și ține mai mult. Nu mai căuta alternative la piciorul ăsta.
- **Prețurile zborurilor lungi nu depind de zi, odată ce scoatem Golful (2026-12-14).** Citit pe 14 decembrie: Turkish cere 611 € București → Jakarta pe 14, 17 și 22 martie (621 € pe 25), iar Lufthansa cere 464–468 € Kuala Lumpur → București pe 6, 11, 13 și 14 aprilie. Ce arată grila de date mai ieftin (503, 341, 362 €) sunt Qatar, Etihad și Emirates prin Doha, Abu Dhabi și Dubai. Deci nu mai căuta „ziua ieftină” pe zborul lung: verifică direct compania fără escală în Golf.
- **Zborurile interne din Indonezia au preț fix (2026-12-14).** Jakarta → Sorong 228 € în fiecare zi din 15–22 martie, Sorong → Makassar 123 € în 21–28 martie, Kota Kinabalu → Tawau 23 € în 2–9 aprilie. Doar cele malaysiene variază, și puțin.
- **Budapesta și Belgradul: verificate, nu aduc nimic (2026-12-14).** Mihai: „am inteles de la cineva ca sunt zboruri ieftine si din Budapesta sau Serbia”. Citit pe 17 martie și 14 aprilie: Turkish cere 611 € din București, 679 € din Budapesta și 905 € din Belgrad; Lufthansa cere același preț la întoarcere spre toate trei (468 € spre București și Belgrad, 459–468 € spre Budapesta). Ce e într-adevăr mai ieftin de acolo sunt Emirates și Etihad, prin Dubai și Abu Dhabi, pe care le-a scos. Plus 6–8 ore de condus dus-întors și parcarea. De nu mai verificat până nu cere el din nou.
- **Scufundările la Sipadan: nehotărât (2026-12-12).** Mihai: „nu stiu”. Nu sunt scafandri brevetați, deci ar cere un curs pe loc. Planul se scrie pe varianta cu snorkeling, iar Sipadan rămâne o opțiune cu termenul ei de rezervare scris lângă ea. Nu i-o propun a doua oară până nu întreabă el sau nu se apropie termenul.

## Preț pe metru pătrat: măsurat la fel pe ambele părți

Când compar prețul unei case cu piața, numărătorul și numitorul trebuie măsurate la fel.
Mediana din Gușterița e făcută din metrii **scriși în anunțuri**, care peste tot sunt mai
mari decât cei din acte. Deci:

- **Cât plătesc pe metru adevărat** se socotește pe metrii din actul oficial (certificat
  energetic, releveu). Ăla e răspunsul la „ce iau pe banii mei”.
- **Scumpă sau ieftină față de piață** se socotește măsurând la fel pe ambele părți: sau
  metri de anunț la amândouă, sau metri oficiali la amândouă, umflând mediana cu același
  raport. Nu pun metrii oficiali ai unei case față de mediana făcută din metri de anunț:
  casa pare cu 13% peste piață fără să fie.
- Scriu amândouă cifrele, nu una singură, și spun care la ce răspunde.

Mihai, 2026-12-12: „comparatia corecta nu e cu cei din actul oficial cu cei 103 /104 m ?”
Scrisesem pe pagina casei că „comparația corectă e pe 117,2”, ceea ce era greșit:
e corectă doar pentru întrebarea despre poziția față de piață, nu pentru cât plătește el.

## Comparația între case e pe costul până te muți, nu pe prețul cerut

Mihai, 2026-12-12: „sa pui si casele noi si tva-ul sau sa pui tot cat ar cosa cu
mobila si alte sa compari tot nu e doar asa per metru util”.

Orice tabel de case are o coloană **Cost până te muți**: preț + notar și intabulare
(1,6%) + comision (2%, sau 0 unde scrie în anunț) + TVA unde chiar vine peste +
finisaje la cele „la gri” + mobilă și electrocasnice la cele nemobilate.
Măsuratul și estimatul se despart pe pagină, cu banda și sursa fiecărei estimări.

**TVA-ul nu se citește din cuvinte, se verifică din aritmetică.** „220.000 euro +
TVA” într-un anunț cu prețul afișat 266.200 € înseamnă că afișatul e deja cu TVA
(220.000 × 1,21 = 266.200), nu că mai vine 21% peste. Compar afișatul cu suma
citată: raport ~1,21 → inclus; raport ~1 → vine peste. Fără verificarea asta
adăugasem 56.000 € inexistenți la o casă.

Estimările curente, cu sursele lor:
- finisare „la gri” → la cheie: **650 €/mp utili** (banda publicată 450–800 €/mp)
- mobilare și electrocasnice: **10.000 €** pe casă (20.000–50.000 lei mobilă de
  apartament + ~8.500 lei electrocasnice de bază → ~7.500–13.000 € pe o casă)

## Metri utili la mansardă: legea nu scade fâșiile joase

Mihai, 2026-12-12: „acei metri utili daca sunt legali sau nu, si unde scrie asta”.

- **Suprafața utilă** se definește în **Legea locuinței 114/1996, anexa 1**: suma
  suprafețelor utile ale încăperilor. Lista excluderilor e închisă — logii,
  balcoane, praguri de uși, treceri până la 1,00 m, nișe de radiatoare, sobe —
  și **nu conține niciun prag de înălțime**. Podeaua de sub pantă e suprafață utilă.
- **Pragul de 1,80 m** e din **STAS 4908-85**, pentru **aria nivelului**, de unde
  ies suprafața construită desfășurată și coeficientul de utilizare a terenului.
  Altă mărime, alt scop. Textul zice „încăperi cu înălțime liberă mai mare de
  1,80 m”, deci o cameră cu coama peste 1,80 m intră întreagă; se taie camerele
  joase de tot și lucarnele sub 1,80 m.
- Nu confund cele două când compar prețuri pe metru.
- Ce rămâne nelămurit: cum tratează un evaluator ANEVAR mansarda joasă la o
  evaluare pentru bancă. N-am găsit nicio regulă publică. Se întreabă un
  evaluator, nu se presupune.

## Itinerariul pentru prieteni: Ho Chi Minh și Phu Quoc (ho-chi-minh-phu-quoc.html)

- **Cererea (2026-12-22).** Mihai: „ptr niste prieteni cauta ce sa faca 5 zile in ho chi
  min in vietnam si apoi 4 zile in phu qoc, ei aung pe 29 in ho chi min”. Deci nu merge
  el, ci niște prieteni: pagina e scrisă pentru ei, la persoana a doua plural, și nu
  conține nimic din planurile lui Mihai și ale Ralucăi.
- **Mihai a fost deja în Ho Chi Minh și recomandă trei lucruri (2026-12-22):** „stiu ca
  am fost la tuneluri in ho chi min, la ceva piata faina care noapte se transforma, in
  mekong delta”. Tunelurile de la Cu Chi, piața Ben Thanh cu piața de noapte care se
  deschide în jurul ei seara, și o zi în Delta Mekong. Toate trei intră în plan și sunt
  marcate pe pagină ca încercate de el, nu ca recomandări din ghiduri.
- **Datele sunt confirmate: 29 decembrie 2026 – 7 ianuarie 2027 (2026-12-22).** Mihai:
  „datele sunt confirmate”. Saigon 29 decembrie – 3 ianuarie, Phu Quoc 3–7 ianuarie. Nu
  se mai scrie nicăieri pe pagină că datele ar fi presupuse.
- **Toate biletele de avion sunt deja cumpărate (2026-12-22).** Mihai: „avioanele sunt
  luate eu vreau doar recomandari de cazare si ce sa fac atunci”. Deci de pe pagină ies
  compararea prețurilor de zbor, îndemnul „rezervați zborul intern acum” și bugetul lui;
  rămân doar lucrurile care le folosesc la aeroport (din ce terminal pleacă fiecare
  companie, regula de bagaj la Vietjet). Ce vrea el de la pagină de acum încolo e
  **cazarea și ce e de făcut**, nu logistica de cumpărat.
- **Revelionul cade în mijlocul șederii din Saigon**, deci 31 decembrie se planifică
  altfel (mulțime pe Nguyễn Huệ, trafic, Grab greu de prins), iar 1 ianuarie e sărbătoare
  legală în Vietnam și unele obiective sunt închise.
- **Sunt doi prieteni și de Revelion vor distracție (2026-12-22).** Mihai: „de revelion
  vor la distractie sunt 2 prieteni”. Deci ziua de 31 decembrie se scrie în jurul
  petrecerii — baruri de pe acoperiș cu countdown, cluburi, Bùi Viện, unde se merge după
  artificii și cum se ajunge acasă când zona e închisă — nu în jurul unei cine liniștite.
  Prețurile se dau și pentru amândoi, nu doar de persoană.
- **Nu vor masă de Revelion la restaurant (2026-12-22).** Mihai: „nu la restaurant”. Deci
  tabelul cu meniurile fixe de Revelion (Social Club, Propeller, The Reverie, Hilton) iese
  de pe pagină. Rămâne o cină scurtă și ieftină devreme, cât să nu plece pe stomacul gol,
  și restul serii e petrecere.

## Cadoul Ralucăi: echipamentul nu se publică (2026-12-23)

Mihai: „si scoate din pagina aceasta investigatie ca vreau sa fie cadou sa nu o vada raluca,
pune altundeva”. Rucsacul, carcasa de GoPro și restul echipamentului sunt cadou, iar Raluca
citește paginile publicate.

- **Nimic despre echipament pe `raja-ampat-bali-2027.html` sau pe orice altă pagină publicată.**
  Secțiunea „Echipament” și linkul ei din meniu au fost scoase pe 23 decembrie 2026.
- **Cercetarea stă doar pe laptop,** în `docs/rucsac-si-echipament-excursie.md`, cu datele în
  `tools/snapshots/echipament-excursie-*.json` și secțiunea tăiată din pagină în
  `docs/rucsac-si-echipament-sectiune-pagina.html`. Toate patru sunt în `.gitignore`, deci nu
  ajung în repo-ul public și nu le vede o sesiune din cloud.
- **După ce primește cadoul**, secțiunea se poate lipi la loc din fișierul de mai sus, înainte
  de `<h2 id="de-rezervat">`, împreună cu linkul din meniu.
- **Dacă fișierele lipsesc de pe disc, se scot din commit-ul `b50ae70`** (ultimul care le mai avea în
  git): `git show b50ae70:docs/rucsac-si-echipament-excursie.md > docs/rucsac-si-echipament-excursie.md`,
  la fel pentru cele două snapshot-uri. Un `git rebase` sau `git checkout` le șterge de pe disc, fiindcă
  un commit le scoate din git, iar `.gitignore` nu le mai aduce înapoi. S-a întâmplat pe 23 decembrie 2026.
- Versiunile vechi ale paginii rămân în istoricul commit-urilor de pe GitHub. Nu se rescrie
  istoria pentru asta; pe site nu se mai vede.


## Fiecare rând de tabel își poartă linkul: zboruri, cazări, orice (2026-12-24)

Mihai, despre tabelul „Toate variantele Jakarta → Sorong": „unde sunt linkurile sa pot da click
sa verific sa cumpar ?" Apoi: „sa salvezi regula asta si pentru cazari si alte zboruri".

- **Un tabel cu care el poate face ceva — zboruri, cazări, excursii, bilete, anunțuri — are linkul
  în rând**, pe numele lucrului, nu într-un paragraf de deasupra sau de dedesubt. Un rând fără link
  îl costă o căutare ca să-l folosească.
- **Linkul duce cât se poate de aproape de lucrul din rând.** La zboruri, lista zilei cu filtrul
  „zbor direct" pus, nu pagina principală a site-ului.
- **Dacă într-adevăr nu există link, scriu în rând de ce** („aici nu e ales încă niciun hotel"),
  ca să se vadă că lipsa lui e o hotărâre, nu o scăpare.
- Pe tiket.com **adresa cu rezultate se poate da mai departe** și ține și filtrul:
  `…/id-id/flights/search?d=CGK&dType=AIRPORT&a=SOQ&aType=AIRPORT&class=economy&adult=2&child=0&infant=0&type=depart&date=2027-02-04&others=DIRECT&sort=recommended`.
  Site-ul Garuda nu are așa ceva: după căutare adresa devine un șir cifrat legat de sesiune.
- **Zborurile directe nu se văd în lista nefiltrată.** Pe 6 februarie prima pagină de rezultate
  arăta numai zboruri cu escală și crezusem că directul de zi nu există; cu filtrul „Penerbangan
  Langsung" pus, Garuda 09:00 → 15:10 era acolo. Deci înainte să scriu că un zbor direct nu există,
  pun filtrul.
- **Prețul de pe tiket.com se ia cel pe care îl plătești la casă, nu cel „setelah cashback".**
  Cashback-ul vine înapoi mai târziu și numai cu cont la ei. Din cauza asta pagina a scris o zi
  că Garuda Jakarta → Sorong costă 265 € și că e mai ieftin decât la companie; prețul real e
  5.351.720 de rupii, 272 €, exact cât cere și Garuda pe site-ul ei. Corectat pe 24 decembrie 2026.

- **Când Mihai spune că un orar sau un preț nu e cum scrie pe pagină, întâi caut de unde vine
  ce știe el, nu doar dacă pagina are dreptate (2026-12-24).** „in anumite zile nu e ferry de
  ora 9 in sorong". Orarul de pe pagină era corect — din 1 septembrie 2026 feribotul merge
  zilnic la 09:00 și 14:00 — dar el avea dreptate pe fond: în 2026 au existat două perioade
  fără cursă de dimineață joia (de la 26 ianuarie doar miercuri, vineri, duminică; de la 1 iunie
  la 31 august doar duminica), iar ghidurile cu orarul ăla vechi circulă și acum. Răspunsul bun
  nu e „pagina are dreptate", ci istoricul scris pe pagină, ca să se vadă de ce sursele se bat cap
  în cap.

- **Verificat pe 24 decembrie 2026: vineri 5 februarie 2027 nu există niciun zbor direct
  Jakarta → Sorong.** Întrebarea lui: „si ca idee nu era nici un zbor vineri dimineata /
  noaptea nu ?". Pe tiket.com, cu filtrul de zbor direct pus pe 5 februarie, răspunsul e
  „niciun rezultat"; tot ce zboară în ziua aia trece prin Makassar, 6–10 ore, și ajunge sâmbătă
  dimineața. Deci dacă pică feribotul de dimineață pe 4 februarie, planul de rezervă e feribotul
  de 14:00 (Waisai pe la 16:00), nu mutarea zborului.

- **Sărbătorile indoneziene din februarie 2027, din lista oficială publicată pe 22 decembrie
  2026:** vineri 5 februarie e zi liberă legată și sâmbătă 6 februarie e sărbătoare, pentru Anul
  Nou Chinezesc. Pe sărbători feribotul merge de obicei doar la 14:00. 18 februarie cade în
  Ramadan (sărbătoarea de la capăt e pe 10–11 martie); nu am găsit niciun anunț că ruta își taie
  curse în Ramadan.

- **Nu dorm 11 nopți în același loc; șederea se împarte pe zone (2026-12-24).** „nu vreau sa
  stau 11 nopti intr-un singur loc", „o sa vreau sa combin sa ma duc dintr-o zona in alta", și
  despre mesajele către pensiuni: „nu vreau sa le scriu asa ca vreau 11 nopti asta ziceam".
  Planul din Raja Ampat devine 7 nopți pe Kri sau Mansuar, 3 pe Fam, 4 pe Gam. Se potrivește și
  cu excursiile: bancul de nisip, Manta Sandy, Arborek, Yenbuba și Sauwandarek sunt lângă Kri și
  Mansuar, iar golful Kabui și pasărea paradisului de la Sawinggrai sunt lângă Gam. Regula
  generală: când cer ceva de la un furnizor în numele lui, cer exact ce vrea el să rezerve, nu
  ce scrie în plan.

- **Nici 7 nopți într-un loc; prima parte se rupe în 3 + 4 (2026-12-24).** „si asa mi se pare
  mult 7 nopti intr-un loc, de ce e mai bine asa ?", apoi „Da, rupe-o". Planul devine 3 nopți
  pe Kri, 4 pe Mansuar, 3 pe Fam, 4 pe Gam. Mutarea Kri → Mansuar e pusă duminică 7 februarie,
  ziua în care bărcile de excursie oricum nu ies, deci nu costă nicio ieșire — rămâne de
  întrebat pensiunile dacă transferul lor se face duminica, fiindcă nu e scris nicăieri.
  Excursiile s-au reordonat după zone: Mioskon și peretele Friwen de pe Kri, Manta Sandy și
  Arborek de pe Mansuar.

- **Coasta de sud a insulei Gam intră în plan, marți 16 februarie (2026-12-26).** Mihai:
  „vreau sa stiu ca ma duc in ramja ampat si ca ma duc in locurile cele mai bune pentru
  snorkeling, si vreau sa cauti si sa imi spui tu care sunt", apoi „Da, pune-o". Din cele
  zece locuri pe care sursele de snorkeling le dau drept cele mai bune și la care se ajunge
  de unde dorm, planul avea opt; lipseau coasta de sud a insulei Gam (Kapisawar –
  Sawinggrai, pe care asociația pensiunilor o numește „cu adevărat excelentă") și Batu Lima.
  Amândouă intră marți 16 după-amiaza, după păsări. Curentul de pe coasta de sud e foarte
  puternic când curge mareea: se stă lângă marginea recifului, nu se înoată singur.
  Ce s-a verificat și rămâne în afara planului fiindcă e adânc sau cu curent prea mare:
  Sardine Reef, Blue Magic, Chicken Reef, Mike's Point. Pulau Dayan e pe altă insulă
  (Batanta), deci nu se ajunge.

## „Ce prinzi cu o ieșire scurtă" nu înseamnă nimic (2026-12-26)

Mihai: „cum adica ce prinzi cu o ieșire scurtă ?"

Era capul unei coloane dintr-un tabel de pe pagina Raja Ampat. Eu știam ce vreau
să spun — locurile la care ajungi cu o barcă de o jumătate de zi, plătită pe
cursă — dar el a trebuit să se oprească și să întrebe. O coloană de tabel se
citește singură, fără context din jur.

Regula: scriu ce face lucrul, nu o prescurtare a mea. Coloana se numește acum
„Unde te duce barca de acolo, și cât costă". La fel peste tot: niciun cap de
coloană, titlu sau etichetă nu folosește o formulare inventată de mine care are
nevoie de explicație. Dacă nu încape pe un rând, tabelul e greșit împărțit, nu
cititorul prea grăbit.

## „Se plătesc singure nopțile" nu înseamnă nimic (2026-12-26)

Mihai: „Si la fam cum adica Aici se plătesc singure nopțile ?"

A doua formulare inventată de mine prinsă în aceeași zi, după „ce prinzi cu o
ieșire scurtă". Voiam să spun că barca până la Piaynemo e atât de scumpă din
alte locuri încât cele trei nopți pe Fam plus excursia de acolo ies cam cât
costă numai excursia, făcută din altă parte.

Regula, din nou: scriu cifra și comparația, nu o imagine. „Dormind aici, ziua la
Piaynemo costă 51–76 €; de pe Kri 152 €, de pe Gam 254 €." Nicio propoziție în
care un lucru „se plătește singur", „se scoate", „merită banii" fără cifrele
care arată asta, una lângă alta.

Tot atunci am găsit și două cifre care nu se potriveau între ele pe aceeași
pagină — Piaynemo de pe Fam scris o dată 25–76 € și o dată 51–76 €, și „254–305 €
de pe Kri" când de pe Kri costă 152 €. Când aceeași cifră apare în două locuri,
le verific pe amândouă odată cu sursa, nu doar pe cea la care mă uit.

## Nicio rezervare pe o singură bază pentru toată vacanța (2026-12-26)

Mihai, despre o cazare pe care i-o propusesem pentru toate cele 14 nopți din Raja Ampat:
„de ce sa blochez blue sea ptr 14 nopti cand ti-am tot zis ca nu vreau sa stau intr-un singur loc".

Spusese de mai multe ori că vrea să vadă mai multe zone. O rezervare pe toată perioada
într-un singur loc o contrazice, oricât de ieftină sau de anulabilă ar fi, și faptul că
era „doar o plasă de siguranță" nu se vede din recomandare — se vede doar locul și numărul
de nopți. Regula: nicio variantă, niciun tabel și nicio recomandare nu propune o singură
bază pentru toată șederea. O cazare liberă în orice zi se propune pentru nopțile ei din plan,
nu pentru tot intervalul.

## Un mesaj de cerere nu spune că s-a rezervat (2026-12-26)

Mihai, despre textul pe care i-l dădusem pentru pensiunile din Raja Ampat:
„legat de mesaj pe whatsapp nu vreau sa spun ca am rezervat, eu acum vreau sa sa ma asigur
ca sunt disponibile si sa aflu mai multe informatii".

Îi scrisesem mesajul ca și cum formularul de rezervare fusese deja trimis. Nu era, și nici
nu voia să fie: întâi întreabă dacă e liber și cât costă, abia apoi rezervă. Un mesaj care
spune „am trimis cererea" îl pune într-o poziție în care nu e, iar gazda poate bloca o
cameră pe care el n-a cerut-o.

Regula: orice mesaj pe care i-l scriu către un vânzător, gazdă sau agent **întreabă, nu
anunță**, până când el îmi spune că a trimis sau a plătit ceva. Fără „am rezervat",
„am trimis cererea", „am cumpărat". Întrebările se pun direct, iar mesajul spune limpede
că e vorba despre un plan, nu despre o rezervare.


## Un număr pe care îl pun într-un clasament se citește din pagina lui, nu din listă (2026-12-27)

Mihai, despre pensiunea pe care i-o pusesem prima pe Kri:
„sunt cam putine 8 pareri sa stau 7 nopti .. de ce sunt doar 8 pareri este noua ?"

Nu era nouă. „8" era numărul de oameni care apăsaseră pe stele în lista de cazări a
asociației; păreri scrise avea 66, din decembrie 2016. La fel peste tot: Kri Guesthouse
36 de stele și 135 de păreri, Lumba Lumba 9 stele și 279 de păreri. Clasamentul pe care
i-l dădusem era făcut pe numărul greșit, deci cazările vechi și bine cunoscute apăreau
ca „aproape necitite". Tot atunci s-a văzut că instantaneul de pe Booking avea 60 de
proprietăți în loc de 133, fiindcă nu apăsasem „Load more results" până la capăt.

Regula: înainte să public un clasament, deschid pagina fiecărui lucru clasat și citesc
de acolo numărul pe care mă sprijin. O listă, un card de căutare sau un rezumat dau
adesea alt număr decât pagina, și nu spun care e care. La fel, o listă care se încarcă
pe bucăți se încarcă până la capăt, și scriu în instantaneu câte bucăți am luat.

## Prețul citat duce la locul de unde e citat (2026-12-27)

Mihai, despre rândul cu pensiunea de pe Fam:
„52 € pe noapte pe Booking aici vreau linkul de pe booking daca acolo e mai ieftina",
și apoi, despre altul: „si aici nu ai pus linkul de pe booking".

Rândul arăta prețul de pe Booking, dar linkul ducea la pagina asociației, unde prețul
era altul. Un rând de pe care nu pot cumpăra la prețul scris nu e folositor.

Regula: linkul din rând duce exact acolo de unde vine prețul scris în el. Când aceeași
cazare e pe două canale, rândul are amândouă linkurile, fiecare pe prețul lui.

**Baza de lângă Waisai e scoasă (2026-12-27).** Mihai: „Scoate Waisai", ca răspuns la
întrebarea dacă taie o bază din cele patru. Atenție la ce a tăiat de fapt: baza de lângă
Waisai exista numai în tabelul „Cea mai bună alegere preț–calitate" din
`raja-ampat.html`, nu și în planul pe zile din `raja-ampat-bali-2027.html`. Deci
hotărârea n-a scos nicio noapte din traseu. **Planul pe zile rămâne cel adevărat: Kri 3
nopți (4–7 februarie), Mansuar 4 (7–11), Fam 3 (11–14), Gam 4 (14–18).** Tot atunci s-a
îndreptat tabelul de cazări, care scria altă împărțire („Kri, baza principală, 7 nopți"
și „Gam, 2 nopți") și n-avea nicio alegere pentru Mansuar, unde se dorm cele mai multe
nopți. Regula care iese din asta: **împărțirea pe nopți se citește din planul pe zile,
nicio altă pagină nu inventează alta.** Rămâne deschis că sunt tot patru baze, iar sursele
cer cel mult trei.

**Reciful de la mal e criteriul principal pentru o bază de mai multe nopți (2026-12-27).**
Mihai: „ce ma intereseaza este sa pot face snorkeling chiar din cazare mai ales daca
stau mai multe zile la aceea cazare, deci nu mi-ar placea sa fie banal cum a zis cineva",
apoi „mai bine dau un pic in plus la cazare si stiu ca am corali, apa faina". Deci
**prețul nu mai e plafon** acolo unde dormim mai multe nopți, iar semnul „recif bun" pus
de asociație nu e dovadă: el vine de la gazdă și e doar da/nu. Dovada se ia din textele
oaspeților, cu `node tools/raja-ampat/recif.js`, care numără pentru fiecare cazare de
câte ori e lăudat anume reciful din față și de câte ori e plâns, și salvează părerile
întregi în `tools/snapshots/raja-ampat-recif-<data>.json` („salveaza asta undeva la tine
in fisiere sa nu trebuieasca sa tot citeste comentarii de pe site-uri").

Ce a ieșit pe 27 decembrie, din 67 de cazări cu cel puțin 15 păreri scrise: **primele
patru sunt toate de pe Gam** (Avinsea 36,7 %, Yengkris 29,3 %, Yenanas 24,2 %, Yenros
21,6 %), cea mai bună de pe Kri e Turtle cu 11,4 %, iar Lumba Lumba, Yenbuba și Kri
Guesthouse stau la 10 %. **Brar, prima pe care i-o propusesem, are o singură laudă din
66 de păreri.** Toate plângerile despre corali albiți sau distruși în fața casei sunt de
pe Kri. Se potrivește cu albirea din 2024–2025, care a lovit cel mai tare strâmtoarea
Dampier (Birds Head Seascape, 23 decembrie 2024, citat verificat în pagină).

**Baza principală s-a mutat de pe Kri pe Gam, 7 nopți (2026-12-27).** Mihai: „Da, mută pe
Gam", după clasamentul reciful-de-la-mal de mai sus. **Planul pe zile e acum: Gam 7 nopți
(4–11 februarie), Fam 3 (11–14), Mansuar 4 (14–18).** Trei baze în loc de patru, deci două
mutări în loc de trei. **Kri nu mai e loc de dormit, ci excursie de o zi din Mansuar**
(marți 16): pontonul Yenbuba, peretele de recif, Cape Kri.

Cazarea aleasă pe Gam e **Yengkris** (59 €, barca de la Waisai 700.000 de rupii = 36 €,
longboat de 6 locuri), nu Avinsea, deși Avinsea are reciful cel mai lăudat din toată Raja
Ampat (36,7 %): Avinsea stă retrasă în vestul insulei și barca ei costă 2.000.000 (101 €)
la fiecare drum. Yengkris e a doua la recif (29,3 %, nicio plângere adevărată din 58 de
păreri) și e așezată lângă Friwen Wall și golful Kabui.

Costul schimbării, de spus pe față: **duminica 7 februarie cade acum în mijlocul șederii
pe Gam**, nu într-o zi de mutare, iar duminica bărcile de excursie nu ies. E o zi întreagă
pe loc. Prețurile de barcă pentru ieșirile care pleacă acum din altă insulă (Friwen,
Mioskon, Pasir Timbul, Cape Kri) **nu se mai scriu cu cifra veche de pe Kri**: stau ca „de
cerut" până le spune gazda.

**Prețurile de excursii se caută în lista publicată a pensiunii, nu se presupun (2026-12-27).**
Mihai: „si ai calculat si cu excursiile cu barca?". Întâi am răspuns că nu se poate ști,
fiindcă nici Yengkris, nici Lumba Lumba nu publică o listă — **și asta a fost o căutare
prea scurtă.** Unele pensiuni leagă un PDF cu prețurile lor în blocul „Activities" de pe
pagina de la asociație. Yenros, de pe aceeași coastă de est a insulei Gam, are una:
`Yenros-Homestay-Trip-Pricelist-October-2026.pdf` (textul dinăuntru e datat august 2026).
Deci **înainte să scriu „nu se poate ști", caut linkurile de PDF din pagina cazării și din
cele vecine de pe aceeași insulă.** Pe 27 decembrie am scris `tools/raja-ampat/preturi-excursii.js`,
care caută în toate cele 155 de pagini: **47 de liste**, datele în
`tools/snapshots/raja-ampat-preturi-excursii-2026-12-27.json`, fișierele în
`tools/snapshots/preturi-excursii/`. **Lumba Lumba publică una** — afirmasem pe pagină că nu,
și era greșit. Yengkris, Gloria Dive și Sawedi chiar nu publică.

Ce a ieșit, prețuri pe barcă de maximum 4 locuri, plecare de pe Gam: Cape Kri + bancul de
nisip + pontonul Yenbuba **1.300.000 (66 €)**; Arborek Manta Point **1.500.000 (76 €)**;
pasajul Kabui + belvedere Wauyai **1.700.000 (86 €)**; Piaynemo + laguna-stea + Melissa's
Garden + Rufas, cu taxă și prânz, **5.000.000 (254 €)**; echipament închiriat 50.000 pe zi.
Două urmări: cifra de 2.000.000–3.500.000 pentru Kabui care era pe pagină **era greșită**
(venea din lista unei pensiuni de pe altă insulă), iar **Piaynemo într-o zi de pe Gam costă
254 €, ceea ce plătește singur cele trei nopți de pe Fam**.

**Nu insula, ci fâșia de recif din fața casei (2026-12-27).**
Mihai: „deci se pare ca gam e mai bun loc de baza mai mare decat kri dar nu se merita de
stat deloc in kri ? asta din cauza ca celelalte regiuni sunt mai faine ?". Adunând pe zone
procentele din `raja-ampat-recif-2026-12-27.json`: Gam de est 22,3 % (273 păreri), Gam nord
și vest 21,6 % (287), Friwen 14,5 % (124), Fam 12,1 % (387), Mansuar 10,6 % (199),
**Kri 10,1 % (1.234)**, **Gam de sud 6,9 % (1.135)**.

**Deci „Gam bate Kri" e o concluzie falsă** — sudul aceleiași insule stă mai prost decât Kri,
cu un eșantion la fel de mare. Cea adevărată: contează fâșia de recif, nu insula. Iar Kri nu
pierde fiindcă ar fi rea, ci fiindcă **n-are niciun loc care să iasă în evidență**: cele nouă
cazări stau toate între 1,5 % și 11,4 %, la cele mai mari prețuri din plan (Turtle 94 €),
în timp ce pe fiecare altă insulă există măcar una peste 28 %.

**Îndreptată tot atunci o afirmație falsă de pe pagină:** scria „toate plângerile despre
corali albiți sau distruși din fața casei vin de pe Kri, niciuna de pe Gam". Plângeri despre
reciful din față sunt și pe Gam de sud (Mandarin, Binn Betew, Beser Bay), pe Fam și pe
Mansuar. Numai cele două care zic pe nume „bleaching" sunt de pe Kri. **Regula: o afirmație
de felul „toate / niciuna" se numără în date înainte de a fi scrisă.**

## Reciful care contează: fără barcă, nu „în fața cazării" (2026-12-27)

Mihai, după ce clasamentul pe cazări dădea Rufas Homestay la 5,2 % iar el văzuse
într-un videoclip corali buni acolo: **„cum adica are 4,4 din 295 de păreri, ca
din ceva video am inteles ca e fain cu niste corali chiar faini"**, apoi, când
i-am arătat de ce: **„da, nu trebuie sa fie neaparat in fata cazarii ci si din
jurul cazarii, sau in apropiere pe jos"**.

Deci măsura care hotărăște clasamentul cazărilor este **apa în care se intră
fără barcă**: din fața casei, din jurul insulei, sau la câteva minute pe jos.
Frazele despre ieșiri cu barca (Manta Sandy, Piaynemo, Cape Kri, „day trip",
„we went to") rămân aruncate.

Unde stă: `tools/raja-ampat/recif.js`, în `DESPRE_APA_LARG`. Câmpurile din
instantaneu sunt `laudeLarg` și `plingeriLarg`; `laude` și `plingeri` păstrează
măsura strictă, doar ca termen de comparație. Pagina se face pe cea largă.

Și de scris pe pagină de fiecare dată: **un procent mic poate să însemne că
nimeni nu scrie despre recif, nu că reciful e slab.** La Rufas, 14 laude din 153
de păreri — dar zero plângeri despre recif: oamenii scriau despre cum au fost
primiți. Fără propoziția asta, tabelul minte.

## Pagina nu explică ce am schimbat eu în ea (2026-12-27)

Mihai, despre o frază în care scriam pe pagină că până atunci numisem cele două
planuri „varianta A" și „varianta B" în discuție: **„scoate partea cu … nu e
nevoie de asemenea explicatii pe pagina, doar face pagina mai mare"**.

Deci pe pagină scriu lucrul, nu istoria lui. Fără „până acum îi ziceam altfel",
fără „am schimbat măsura", fără „corectez ce ți-am spus". Cine deschide pagina
vrea răspunsul, nu drumul meu până la el.

Ce rămâne totuși: **un fapt corectat se scrie corect, pur și simplu** — numărul
nou, nu numărul vechi plus explicația. Și rămâne ce spune cât de sigur e un
lucru („neconfirmat", „o singură relatare", „n-am găsit"), fiindcă aia e despre
date, nu despre mine. Istoria corecturii stă în commit, unde îi e locul.

## Planul cu Misool se scrie pe orarul asociației, nu pe blog (2026-12-27)

Mihai, după ce i-am arătat ce am găsit la surse: **„rescrie-l pe o cursa"**.

Planul cu Misool era construit pe un blog care se numește pe sine „în 2026" și
care dă **două curse pe săptămână** (KM Terubuk dus luni seara, KM Fajar Indah II
întors vineri dimineața). Operatorul nu confirmă asta nicăieri.

Ce am citit eu pe 27 decembrie 2026, direct din pagină, cu `curl`:

- Pagina de Misool a asociației (`stayrajaampat.com/ultimate-raja-ampat-guide/raja-ampat-islands/misool-kofiau-salawati/`),
  **actualizată 8 octombrie 2026, nu mai publică niciun orar**: scrie
  „call one of the homestays listed below for the latest Misool ferry schedules".
- Singurele ore rămase la ea sunt într-un **răspuns al ei din 3 octombrie 2023**:
  vas lent (Fajar Indah sau Fajar Mulia), **Sorong → Misool (Yellu) luni 23:00,
  sosire marți 07:00; Misool → Sorong joi 18:00, sosire vineri 03:00**. O singură
  cursă dus-întors pe săptămână.

**Regula:** planul se scrie pe orarul asociației, fiindcă e singurul care vine de
la o sursă care stă acolo. Blogul rămâne în tabelul celor trei orare, ca variantă,
nu ca temei. Dacă vreodată se confirmă două curse (de la operator sau de la o
pensiune, pe WhatsApp), se rescrie înapoi — și se scrie de unde vine confirmarea.

**Ce schimbă asta, și de ce contează:** cu o singură cursă, întoarcerea e numai
joia. Dacă vasul de joi 11 nu pleacă, următorul e joi 18 la 18:00, deci Sorong
vineri 19 la 03:00 — **o zi după zborul spre Bali**. Planul ajunge să atârne de
barca privată de rezervă (760–1.520 €). Asta se scrie pe pagină, nu se ascunde.

> **Înlocuită în aceeași zi de regula de mai jos, „Orarele se iau numai din
> 2025–2026".** Orele asociației sunt dintr-un răspuns din **2023**, deci cad
> chiar ele sub regula aia. Rămâne aici fiindcă explică de unde venea orarul
> vechi de pe pagină.

## Orarele se iau numai din surse din 2025 sau 2026 (2026-12-27)

Mihai, după ce a văzut pe pagină un rând de orar sprijinit pe 2017:
**„daca te uiti la surse din 2017 nu e okay trebuie sa fie din 2026 sau 2025
maxim restul nu ar trebui sa conteze pentru orar"**.

Un orar de vas din Papua se schimbă de la an la an: vase se opresc, se schimbă
ziua, se schimbă operatorul. O sursă veche nu e „mai bine decât nimic", e mai
rău decât nimic, fiindcă arată ca un fapt și intră în plan.

**Regula:** zilele și orele se scriu numai dacă sursa e din 2025 sau 2026.
Ce e mai vechi se poate pomeni ca istorie, spus pe față („în 2018 exista un vas
rapid"), dar **nu intră în niciun tabel de orar și nu se pune plan pe el**.
Dacă pentru un vas nu am nimic din 2025–2026, scriu că nu am, nu umplu cu vechi.

**Ce a căzut la regula asta, pe 27 decembrie 2026:** rândul cu „un ghid
indonezian din 2017" și orele lui (Marina Express 3B, miercuri 12:00, vineri
14:00). Sursa nu era nici ghid indonezian, nici din 2017: era un răspuns de pe
`stayrajaampat.com` din **14 aprilie 2018**, iar în el scrie chiar că orarele
spre Misool **nu se publică nicăieri și se schimbă fără anunț** — deci orele
alea nu veneau de nicăieri. Tot atunci au căzut și orele asociației, din 2023.

**Ce a rămas, din 2026:** KM Fajar Indah II, **marți 22:00** din Sorong, întors
**vineri 07:00–08:00** din Yellu, 350.000 IDR (18 €) de om — de la doi oameni
care au făcut chiar drumul pe **24 noiembrie 2026**. Plus feribotul de stat
KMP Terubuk I și vasul subvenționat Sabuk Nusantara 75. Toate în
`tools/snapshots/misool-transport-2026-12-27.json`.

## Express Bahari e feribotul de Waisai, nu un vas de Misool (2026-12-27)

Pe pagină scria „Expresul rapid Bahari Express **nu mai circulă**". Fals.
`oceanearthtravels.com/travel-tips/sorong-waisai-ferry-schedule-2026`, actualizat
în noiembrie 2026 după anunțul operatorului **PT Belibis Papua Mandiri** (în
vigoare din 26 ianuarie 2026), scrie că vasul rapid **Express Bahari face
Sorong ↔ Waisai în fiecare zi a anului**: noiembrie–martie de două ori pe zi,
la 09:00 și 14:00; aprilie–octombrie o singură dată, la 14:00.

Ce spusese asociația, în februarie 2023, era că „n-a mai auzit nimic" despre un
**vas rapid spre Misool** — altă rută, alt vas, și o afirmație mult mai slabă.
De acolo venea confuzia.

**Regula:** când o sursă pomenește un vas, se scrie și ruta lui. „Expresul" de pe
ruta Waisai și „expresul" de pe ruta Misool sunt două lucruri diferite.

**Completare, 27 decembrie 2026:** erau într-adevăr două. Pe ruta Misool a
existat **KM Express Bahari 99**, care făcea Sorong–Misool lunea și se întorcea
joia, în ~6 ore. A fost **oprit în aprilie 2026**, fără dată de reluare
(`rri.co.id`, 10 aprilie 2026; `mytrip.co.id`, 22 august 2026, confirmă că e
tot oprit). Deci regula de sus ține — sunt două vase diferite — dar „nu un vas
de Misool" era prea tare: era și unul de Misool, numai că nu mai circulă.

### Titlurile si etichetele spun ce e lucrul, nu-l descriu rasucit (2026-12-27)

Mihai, despre „Citiți pe larg: Forma în care încape": „forma care incape ? e o exprimare
ciudata si greoaie de ce tot scrii asa? modifica aceste exprimari ciudate si cauta si alte
exprimari de pe pagina asa ciudate si schimbale cu unele mai usor de inteles".

O formulare e rasucita cind cititorul trebuie s-o descifreze inainte s-o poata citi: „forma
in care incape" in loc de „cum ar arata, zi cu zi", „ce e de fapt sub talpa" in loc de „pe ce
calci cind intri in apa", „sursele bat planul" in loc de „sursele nu sint de acord cu planul",
„Hotarirea 1" in loc de „pe ce insule stati". Regula e aceeasi cu cea din ~/.claude/CLAUDE.md
despre metafore folosite ca termeni tehnici, dar se aplica si titlurilor, etichetelor de
buton si textelor de link, nu doar propozitiilor.

Un titlu bun se poate citi cu voce tare unui om care n-a vazut pagina si el intelege din prima
despre ce e sectiunea. Daca trebuie sa adaug „adica..." dupa el, e gresit.

## Mesajele catre gazde intreaba, nu anunta (2026-12-27)

Scrisesem un mesaj pentru pensiunea Yengkris care incepea "My wife and I have
booked 7 nights at your homestay, 4 to 11 February 2027". Mihai: "dar de ce zici
Hello. My wife and I have booked 7 nights at your homestay, 4 to 11 February
2027. , inca nu m-am deciz ce sa fac, cate zile de ce sa trimit mesajul asta ?"

Nimic nu e rezervat si impartirea zilelor nu e hotarita. Un mesaj care anunta o
rezervare care nu exista il pune intr-o pozitie falsa si il leaga de un plan pe
care inca il cintareste - si tocmai preturile pe care le cere sint ce l-ar ajuta
sa hotarasca.

Deci: mesajele catre gazde spun ce planuim si intreaba, fara numar fix de nopti
si fara rezervare presupusa. "Plan to visit Raja Ampat between 4 and 18 February
2027 and are considering staying with you - before we book, we would like to
know what the boat trips cost." La fel la orice mesaj scris in numele lui: nu
presupun nici o hotarire pe care nu mi-a spus-o.

## Sursa pusa linga o cifra trebuie sa contina chiar cifra aia (2026-12-27)

Pe rindul feribotului de stat KMP Terubuk I scria "88.000 IDR (4 €), pat 400.000
(20 €)", iar linga el, ca dovada, articolul cu orarul pe iunie 2026 de pe
fajarpendidikan.co.id. Articolul ala n-are niciun pret in el: are numai ore si
date, si o singura propozitie despre bilete, "Tiket hanya dapat dibeli secara
online melalui Ferizy dan mitra resmi" - biletele se cumpara numai online, prin
Ferizy. A doua sursa din instantaneu confirma doar ca ruta functioneaza. Deci
doua cifre stateau pe pagina cu o dovada care nu le dovedea.

Un link pus ca sursa nu e o sursa pina nu scrie acolo chiar cifra de pe pagina.
Inainte sa pun un pret, deschid sursa si caut suma in ea. Daca nu e acolo, scriu
"nu se stie" si spun unde s-ar afla (la Terubuk: pe Ferizy, de unde se cumpara
biletul). O sursa care confirma altceva - ca ruta exista, ca vasul pleaca marti -
ramine linga ce confirma ea, nu linga pret.

La fel si cind sursa da suma dar nu spune pe ce se plateste. Blogul despre KM
Sabuk Nusantara 75 scrie ca au luat "a six-berth room" tocmindu-se de la 600.000
la 400.000, cu biletele incluse, dar nu scrie nici "per room", nici "per bed",
nici citi erau. Atunci asta se scrie in celula, cu tocmeala cu tot, nu o cifra
care pare sigura.

## Cabina de pe vas se plateste pe cabina, nu de om (2026-12-27)

Pagina punea pretul cabinei de pe KM Fajar Indah II intr-o coloana scrisa "Cat
costa de om", si-l aduna de doua ori in socoteala Misool. Sursa, blogul celor
doi care au facut drumul pe 24 noiembrie 2026
(https://maiandchristravel.com/sorong-to-misool-ferry-km-fajar-indah-2/), scrie
altceva, citat: "Passenger ticket (foreigners): IDR 350,000 per person /
Air-conditioned cabin: IDR 600,000 per room / Non-air-conditioned cabin: IDR
500,000 per room. We booked an air-conditioned cabin for IDR 600,000." Doi
oameni, o cabina, 600.000 cu totul.

Biletul si cabina sint doua plati diferite: 350.000 de om PLUS 500.000-600.000
pe cabina. Pe sens, pentru doi, iese 1.200.000-1.300.000, nu 1.000.000-1.200.000.

**Regula:** inainte de a pune un pret intr-o coloana "de om" sau "pentru doi",
se cauta in sursa cuvintul care spune pe ce se plateste - "per person", "per
room", "per boat", "max 4". Daca sursa nu-l spune, se scrie in celula ca nu-l
spune, nu se presupune. O cifra pusa in coloana gresita nu se vede ca greseala:
tabelul aduna fara sa se plinga.

**Si:** cind se schimba un pret dintr-un tabel de costuri, se cauta in tot
repo-ul fiecare cifra scoasa din el - totalul, diferenta fata de cealalta
varianta, propozitiile din alte pagini. Aici o singura celula gresita tinea pe
ea alte sase cifre, pe doua pagini.

## Pensiunea de pe Misool a raspuns ca in februarie e plin (2026-12-27)

Mihai a scris pe WhatsApp, in indoneziana, unei pensiuni de pe Misool, intrebind
de vase, de barca de la portul Yellu si de o camera pentru doi intre 9 si 12
februarie 2027. Raspunsul, la 23:15:

> „Maaf tetapi untuk bulan Februari kamar full"

adica „Imi pare rau, dar pentru luna februarie camerele sunt pline". La 00:57 a
adaugat: „I'll let you know later there are interesting guests".

La intrebarile despre vase si despre barca nu a raspuns, deci orarul ramine
neconfirmat de armator.

Numarul de telefon nu intra in repo, fiindca repo-ul e public. Sta in memoria
proiectului.

Ce se invata din asta: **cind o intrebare primeste raspuns doar in parte, pe
pagina se scrie si ce a ramas fara raspuns**, nu doar ce s-a aflat. Altfel pagina
arata ca stim orarul, cind de fapt numai camera s-a lamurit.

## Preturile se scriu direct in euro (2026-12-28)

Mihai: „nu mai afisa in 500.000 ca mie greu sa convertesc pune direct in euro
preturile".

Pe pagini nu se mai scriu sume in rupii, nici macar alaturi de euro intr-o a
doua coloana. Se scrie numai euro: „25 € de om pe noapte", nu „500.000 de om pe
noapte (25 €)". Cursul se ia in acelasi turn de la Banca Centrala Europeana
(`curl -sL "https://api.frankfurter.app/latest?from=EUR&to=IDR,RON"`), niciodata
din memorie. Suma in moneda locala are voie sa apara doar acolo unde Mihai chiar
o plateste in numerar si trebuie s-o ceara la pretul ala, si atunci dupa euro.

Aceeasi regula pentru orice alta moneda a locului unde mergem.

**Cand convertesti pe o pagina, nu atinge niciodata textul din atribute.**
Un `\d{1,3}(\.\d{3})+` pe tot fisierul prinde si coordonatele din linkurile de
harta: `query=-0.55620%2C130.60284` a devenit `6.6 €0284` in 23 de linkuri.
Se taie fisierul pe taguri (`d.split(/(<[^>]*>)/)`) si se inlocuieste numai in
bucatile care nu incep cu `<`.

## Pagina nu scrie istoricul corecturilor, nici sub forma de tabel (2026-12-28)

Mihai: „nu vreau sa pui ce se credea. nu vreau istoric vreau statusul actual".

Am pus un tabel „Ce se credea / Ce s-a aflat pe 28 decembrie / De unde" ca sa se
vada cat de mult se schimbase hotararea intr-o zi. E tot istoric, doar asezat in
coloane. Pagina scrie ce e adevarat acum: pretul de acum, vasele de acum, ce e
tinut acum. De unde vine cifra se scrie intr-o propozitie langa ea, nu intr-o
coloana care o compara cu ce credeam ieri. Istoria corecturii sta in commit.

## Nu scriu „incape" si nici alte cuvinte figurate pe post de termen (2026-12-28)

Mihai: „nu mai folosii cuvantul incape ca nu se potriveste fa o regula ca ti-am
tot zis".

Scrisesem „Misool nu mai incape peste ce e tinut". „A incapea" e o imagine —
ceva pus intr-o cutie — nu lucrul despre care vorbesc. Lucrul era: ca sa mearga
la Misool trebuie sa anuleze Fam si Mansuar si sa ceara din nou pe alte zile.
Asta se scrie, cu verbul care se potriveste: „inseamna sa renuntati la", „il
inlocuieste in parte", „nu se adauga la plan".

Aceeasi regula ca in `~/.claude/CLAUDE.md`, „No metaphors used as technical
terms" (rigla, lentila). Cind ma prind ca am ales un cuvant fiindca suna bine,
il inlocuiesc cu ce se intimpla de fapt.

## Nu spun ca ceva e imposibil cind e doar neplatit (2026-12-28)

Mihai: „Nu am platit si pot da cancel oricand la acele rezervari, deci nu e
problema asta ca nu incape".

Scrisesem ca Misool „nu incape peste ce e tinut", ca si cum rezervarile ar fi
batute in cuie. Nu erau: nicio plata nu fusese facuta, iar o rezervare neplatita
se anuleaza singura in 48 de ore. Inainte sa scriu ca ceva blocheaza altceva,
verific daca e chiar blocat sau doar costa ceva sa-l desfaci — si atunci scriu
costul, nu imposibilitatea.

## Nu citesc mai mult decit scrie in mesaj (2026-12-28)

Berdikari a scris: „Biaya perahu perhari ke spot wisata 2000.000 untuk 2 orang,
perjalanan bisa di bagi menjadi 2 orang". Am tradus ultima parte ca „se imparte
daca se aduna si alti oaspeti" si am pus-o pe pagina ca pe o reducere posibila.
Scrie altceva: costul se imparte intre cei doi, adica exact cei 2.000.000
pentru amindoi, inca o data. Despre alti oameni nu a zis nimic.

Cind traduc un raspuns scurt, scriu numai ce e in el. Daca o propozitie poate fi
citita in doua feluri, intreb, nu aleg varianta care-mi convine. La fel pentru
ce *nu* scrie: „spot wisata" inseamna „locurile turistice", nu Balbulol si lacul
cu meduze — alea erau in intrebarea mea, nu in raspunsul lui.

## Un argument despre ce am prins deja nu e un argument despre lucrul in sine (2026-12-28)

Mihai: „asta nu e argument (...) eu sunt optimist ca mai gasesc la fam sau alte
cazari, vreau sa vad optiunile pro si contra la misool".

Ii recomandasem sa ramina in nord fiindca „singurul loc in care ar incapea e
tocmai cel pe care l-ati prins deja". Aia nu spune nimic despre Misool: spune
doar ca mi-e frica sa desfac o rezervare. Nu e platita, se poate cere din nou,
iar el e optimist ca gaseste.

Cind recomand, argumentul trebuie sa fie despre lucrul in sine — ce ciștiga, ce
pierde, ce nu se poate dovedi — nu despre efortul de a reface un pas. Si cind
imi cere pro si contra, ii dau amindoua partile si regula dupa care alege el,
nu o singura varianta imbracata in motive.

## O cifra folosita ca dovada spune, acolo unde e folosita, ce numara (2026-12-28)

Mihai: „iar din 36 de relatari doar 4 sunt ale unor oameni care au dormit acolo.
Ce relatari ?".

Cifra aparea de trei ori pe pagina Raja Ampat ca argument, si nicaieri pe acea
pagina nu scria ce numara. Explicatia exista — pe cealalta pagina, la alt
paragraf. Asta nu ajuta pe nimeni care citeste rindul.

Deci: linga cifra, in aceeasi propozitie sau la un click, scriu ce e numarat si
de unde vine. Si cind sursele nu se pot renumara (sint amestecate intr-o lista
mare, nemarcate), scriu si asta, ca sa stie cit de tare se poate baza pe ea.

## Cind socotesc cit stau undeva, numar zilele, nu noptile (2026-12-28)

Mihai, despre Misool: "pai in modul asta ma duc pentru un drum atat de
lung doar pentru 2 zile si nici alea full".

Ii scrisesem "doua nopti pe Misool" si o variantaa intreaga construita pe
ele. Doua nopti suna a doua zile, dar una se dormea pe vas, iar ziua
plecarii incepea la 08:00 in port. Ce ramasese de fapt: o zi intreaga si
una pe jumatate, pentru trei zile de drum.

Deci pentru orice bucata de calatorie scriu de la prima ora pe loc pina
la ultima, si spun pe fata cite zile intregi ies si cite se duc pe drum.
Noptile petrecute intr-un vas, intr-un aeroport sau intr-un hotel de
tranzit nu se numara ca zile acolo.

## Misool intra in plan, cu trei zile intregi (2026-12-29)

Mihai, intrebat daca Misool intra in plan sau plateste zilele de acum:
"da, cer zilele noi".

Deci calatoria din februarie 2027 e: Gam 4-8, Misool 8-12 (intrare luni 8
cu feribotul de stat Terubuk, iesire vineri 12 cu Fajar Indah), Fam 13-16,
Mansuar 16-18. Trei zile intregi pe Misool.

Cele doua rezervari tinute prin agentie se muta: Gloria Dive pe Fam de pe
11-14 pe 13-16 (SRA-84665), Sawedi pe Mansuar de pe 14-18 pe 16-18
(SRA-84666). Niciuna nu era platita pe 29 decembrie, cind expirau
ferestrele.

Ramin nerezervate: Gam 4-8 (Yengkris e plin) si cazarea pe Misool 9-12.
Ramin neaflate: cit costa barca de la portul Folley pina la pensiune, si
orarul lui Terubuk pe februarie 2027.

Zilele platite nu atirna de Terubuk: de el atirna doar ziua de intrare pe
Misool. Iesirea e pe Fajar Indah vineri 12, vasul sigur, iar Fam 13-16 si
Mansuar 16-18 se sprijina pe vinerea aia. Daca Terubuk nu merge luni 8,
se intra marti 9 cu Fajar Indah si zilele din nord ramin neatinse.
Singurul lucru care le-ar strica e anularea lui Fajar Indah pe 12.

## Hotarirea luata nu mai sta pe pagina ca intrebare (2026-12-29)

Mihai, vazind pe pagina randul "Azi, intii / Hotariti daca Misool intra":
"legat de pagina parca ti-am zis ca misol intra".

Cind hotaraste ceva, pasul care cerea hotarirea se sterge din pagina in
aceeasi tura, nu se lasa ca pas cu termen. La fel si varianta de rezerva
("Daca Misool nu intra, pasii se scurteaza la doi"): e tot un drum care nu
se mai face.

Si, in aceeasi propozitie:
"ti-am mai zis de exprimararea are cu intra ca nu e buna".

Deci nu scriu "Misool intra in plan", "X intra", "a intrat in plan". Scriu
ce se face: "mergeti si pe Misool", "pe Misool mergeti", "Misool e in plan".
"Intrati pe Misool" ramine bun - acolo chiar se intra pe insula, cu vasul.

## Misool se muta la sfirsit, si avionul dupa el (2026-12-29)

Mihai, dupa ce a vazut ca Misool la mijloc cere trei treceri prin Sorong:
"se poate face cumva sa nu am atatea drumuri, din sorong spre nord si apoi
inapoi spre misol si apoi inapoi spre nord ?", apoi "da ar merge mutat pe
20 februarie".

Deci Misool se face la sfirsit, iar nordul ramine o bucata intreaga.
Misool se intra numai din Sorong, si vasul sigur iese de acolo numai
vinerea, deci zborul spre Bali trebuie sa fie dupa vineri 19 februarie.

Dar sambata 20 februarie NU are zbor direct Sorong - Bali: Garuda zboara
direct joi, vineri si duminica, nu sambata (citit 29 decembrie pe
tiket.com si Traveloka, vezi docs/bilete-avion-indonezia-2027.md,
sectiunea 3). Deci ziua pe care a aprobat-o nu exista ca zbor direct, si
alegerea reala e intre Lion Air sambata 20 (202 euro de om, escala la
Makassar, 10 kg) si Garuda direct duminica 21 (178 euro de om, 23 kg,
acelasi pret ca pe 18). Planul de pe pagina nu s-a schimbat pina nu alege.

## Ce se face in Sorong intre vas si avion (2026-12-29)

Mihai, dupa ce a aflat ca simbata 20 nu are zbor direct:
"pai ce am putea face pana duminica ?"

Raspunsul e in docs/sorong-doua-zile.md: insula Doom dimineata, faleza
Tembok Berlin seara, parcul cu mangrove sau pagoda, si piata Remu de
linga aeroport duminica dimineata. Nu se iese din Sorong simbata: la
Waisai se poate ajunge, dar duminica e o singura cursa care ajunge la
timp pentru avionul de la 13:30, si daca intirzie se pierde avionul.

## Orarul pe 21-31 decembrie, din grupul StayRajaAmpat (2026-12-29)

Mihai a dat linkul si a avut dreptate sa insiste:
"pai asta nu era bun https://www.facebook.com/groups/StayRajaAmpat/permalink/2075826149720308 ?"

Eu ma uitasem la afisul din noiembrie fiindca in insemnari postarea aia
era trecuta ca sursa doar pentru Terubuk. Citita in Chrome-ul lui (Facebook
cere login), ea are amindoua vasele si e cea mai noua sursa. Contrazice
pagina la ORA, nu la zi: Fajar Indah pleaca marti la 17:00, nu la 22:00,
iar Terubuk se intoarce marti la 23:00, nu la 20:00. De aceea in plan se ia
acum feribotul de 09:00 din Waisai, nu cel de 14:00.

Regula: cind o sursa e trecuta in insemnari pentru un singur lucru, nu
inseamna ca despre restul nu spune nimic. Se deschide si se citeste intreaga.
Datele: tools/snapshots/misool-orar-decembrie-2026-12-29.json

## Permisele nu atirna de ghiseul inchis (2026-12-29)

Intrebarea a venit din mutarea sosirii pe vineri 5 februarie, zi libera
legata. Paragraful despre sarbatori spunea ca ghiseele stau inchise de joi
seara pina luni 8 si deci permisele se iau joi 4. Se contrazicea cu propria
sectiune de taxe a paginii, care scria deja, din 27 decembrie, ca sint doua
taxe: cardul parcului se cumpara online pe kkprajaampat.id, iar biletul
judetului se ia de la ghiseul din portul Waisai, deschis 7 zile pe
saptamina la 11:00 si 16:00.

Regula: cind doua sectiuni ale aceleiasi pagini spun lucruri care nu se
potrivesc, una e veche. Se citesc amindoua inainte sa dau un verdict, nu
numai cea care raspunde la intrebarea pusa. Eu am dat verdictul "ajungi
fara permis trei zile" citind un singur paragraf.

Ce ramine nesigur: daca ghiseul din port isi tine orarul si de sarbatoare
nationala. Nicio sursa nu spune. Datele:
tools/snapshots/permise-raja-ampat-2026-12-29.json

## Sosirea in Raja Ampat s-a mutat pe vineri 5 februarie (2026-12-29)

Mihai: "singura chestie era ca e un zbor mai scump cu 170 de euro joi
dimineata, si e mai ieftin daca ajung vineri dimineata, nu pot ajunge de
vineri la cazare ?", apoi "la ramja vroiam sa zic" si "Muta pe vineri 5".

Zborul mai ieftin nu pleaca vineri: pleaca joi 4 la 22:15 cu Sriwijaya,
prin Makassar, si ajunge vineri 5 la 07:00. 374 euro pentru amindoi, fata
de 543 cu Garuda direct. Diferenta e 169 euro pentru amindoi.

Gam devine 5-11 februarie, sase nopti in loc de sapte, 354 euro in loc de
413. Totalul din ce are pret scade la 1.212 euro. Restul planului nu se
misca: Fam 11-14, Mansuar 14-16, Misool 17-19, avionul duminica 21.

Ce costa: ziua de aclimatizare, sapte ore de asteptat in Sorong (vineri 5
e sarbatoare, deci circula doar feribotul de 14:00) si sosirea pe Gam pe
la 17:00, aproape de apus.

O varianta refuzata, de notat daca se razgindeste: Lion, plecare miercuri
3 la 21:30, aterizare joi 4 la 06:00, 458 euro pentru amindoi - 85 euro
economisiti fara sa se schimbe nimic altceva, dar numai 10 kg bagaj de
cala.

## Pretul de pe Gam e 350 euro, citit din oferta (2026-12-29)

Mihai: "poti completa tu pentru corepen dive ?". Formularul de rezervare de
pe pagina pensiunii a fost completat in panoul Browser: 5-11 februarie, o
camera, doi adulti, bifa de preluare din Waisai. Bifa cu termenii si
butonul Send request raman la el - nu accept termeni si nu trimit
formulare in numele lui.

Doua lucruri aflate chiar din oferta, nu estimate:
- Sase nopti costa 350 de euro, nu 354 cit socotisem la 59 euro noaptea.
  Plata se face in dolari neozeelandezi, suma in euro e doar afisata.
- Site-ul arata un avertisment pe exact zilele alea: "Some dates in your
  selected range have limited or no availability for this room type".
  Cererea se poate trimite oricum.

Pretul si totalul (1.208 euro) sint corectate pe pagina in acelasi turn.

## Cererea de pe Gam e trimisa (2026-12-29)

Mihai: "Am trimis-o". Confirmarea de pe site da referinta SRA-84837.
Corepen Dive, 5-11 februarie, o camera, doi adulti, cu preluarea din
Waisai ceruta. Pe pagina, Gam a trecut de la "Nerezervat" la "Cerere
trimisa, se asteapta raspunsul".

Referintele celor trei rezervari: SRA-84665 Fam, SRA-84666 Mansuar,
SRA-84837 Gam.

Site-ul mai spune despre Corepen Dive, citit pe 29 decembrie: sase
bungalouri pe plaja, peste apa la maree inalta, femei la conducere, centru
de scufundari pe loc, internet prin Starlink fara garantie, si curent de
la generator de la apus pina pe la miezul noptii. Tariful listat e intre
500.000 si 600.000 de rupii de persoana pe noapte, ceea ce se potriveste
cu oferta de 350 de euro pe sase nopti pentru doi.

## Pe pagina scrie acum la cine s-a trimis (2026-12-29)

Mihai: "vreau sa pui in pagina in planul scurt la cine am trimis si la cine
mai trebuie sa trimit". Tabelul nou, "La cine am scris, si la cine nu",
sta in "Planul, pe scurt" si are pe fiecare rind locul, gazda, drumul pe
care merge mesajul si daca e trimis sau nu.

Si o greseala gasita scriind-o: pagina zicea in trei locuri ca Soasiu
"n-a dat pret" pe Misool. Nu e adevarat. Pe 28 decembrie a raspuns la
toate cele cinci intrebari, cu 500.000 de persoana pe noapte (51 de euro
pentru amindoi, cu trei mese), transfer gratuit de la portul Yellu si o zi
la Balbulol cu 127 de euro. Cele trei propozitii veneau de dinainte de
raspunsul ei, iar tabelul de bani le contrazicea de atunci. Reparate.

Ce lipseste la Misool nu e pretul, ci cererea: nu i s-au cerut zilele
17-19.

## Corepen Dive a refuzat; se trimite la Yenbainus (2026-12-29)

E-mailul de la booking_support@stayrajaampat.com, ora 16:27: "Corepen Dive
Homestay does not have availability for the dates and room type you
requested", cererea SRA-84837.

Mihai: "pai sa verifici in calendar". Calendarul de pe pagina fiecarei
pensiuni spune de ce, si trebuia citit INAINTE de a trimite cererea:
- Corepen Dive: 3-9 si 13-15 februarie ocupate. Deci 5-11 nu avea cum.
- Yenbainus: tot februarie liber.
- Tapor Aikos: tot februarie liber.
- Yenanas Paradise si Efenli Arnes: necitite.

**Regula: inainte de orice cerere de cazare, se deschide calendarul
pensiunii pe luna ceruta si se citesc zilele taiate.** Avertismentul de
sub formular ("limited or no availability") nu spune care zile; calendarul
spune. Asociatia scrie ca el arata doar rezervarile facute pe site-ul lor,
deci liber in calendar nu garanteaza, dar ocupat in calendar inseamna
ocupat.

Si doua cifre indreptate, amindoua citite azi de pe paginile lor:
- Nota cu steluțe e media pe ultimele 12 luni, deci sta pe putine note:
  Yenbainus 5,0 dintr-o singura nota, Tapor Aikos 5,0 din doua, Corepen
  Dive 4,77 din 22. Parerile scrise sint altceva (36, 37, 275). Pagina le
  confunda si scria "nota perfecta din 36 de pareri scrise".
- Barca de la Waisai la Yenbainus: 600.000 de rupii pe sens pentru barca
  intreaga pina la doi oameni, adica 30 de euro, nu 61. Curs 19.696,93
  IDR/EUR, BCE, publicat pe 28 decembrie.

Sase nopti la Yenbainus: 399 de euro. Totalul urca la 1.251.

## Insula unei cazari se alege dupa nume, nu dupa pozitia etichetei (2026-12-29)

Mihai: "Nyandesner e pe mansuard". Avea dreptate, si eu ii spusesem ca e pe
Kri.

Directorul asociatiei da doua etichete pentru fiecare cazare, iar ordinea
lor nu e statornica: la unele insula e prima ("Gam" / "Eastern Gam"), la
altele a doua ("North coast" / "Kri"). Scriptul recif.js o lua pe pozitie,
asa ca sapte cazari de pe Kri si doua de pe Mansuar ieseau toate ca "North
coast", la gramada.

Reparat in tools/raja-ampat/recif.js: functia insulaReala alege dintre
etichete pe cea care numeste chiar o insula; coltul insulei ("North
coast") se pastreaza separat, in cimpul "coltul". Cifrele nu se schimba,
numai numele insulei: filtrul de fraze dadea acelasi rezultat.

## Junior Homestay, de pe Kri: o parere grea din august 2025 (2026-12-29)

Mihai: "junior homestay ce review-uri sunt ?". Pe linga apa laudata, are o
parere pe care trebuie s-o stie: **Annette, 17 august 2025, scrie ca
proprietarul a contactat-o dupa plecare, folosind datele din rezervare, si
i-a cerut o intilnire romantica in Sorong.** Asociatia a raspuns a doua zi:
"completely unacceptable behaviour", pensiunea a recunoscut, iar la inca o
sesizare de acelasi fel e scoasa de pe site.

Sta linga Lagoon Homestay de pe Fam, care se evita din acelasi fel de
motiv. Mihai merge cu Raluca, deci asta cintareste mai mult decit reciful.

## Mihai vrea cercetate Kri, Arborek si Fam, in locul lui Gam (2026-12-29)

Mihai: "nu pare asa fain pe gam, mai degraba mai intai pe kri apoi pe arborek
si apoi pe fam si inapoi cauta din nou legat de cazari sa faci topuri in zonele
astea", apoi "poti sa te uiti si pe maps ? sa vezi unde sunt ?".

Nu e o hotarire, e o directie de cercetat. Topurile si drumurile sint pe
pagina, in sectiunile "top-kri-arborek-fam" si "drumuri-km".

Ce au aratat, ca sa nu se refaca degeaba:

- Pe masura ceruta de el pe 27 decembrie (apa in care se intra fara barca),
  Gam ramine zona cea mai buna din nord: Yengkris 32,8 % din 58 de pareri,
  Efenli Arnes 32,1 %, Yenros 24,2 % din 190. Pe Kri cea mai buna e Iko cu
  20 %, pe Arborek Kayafyof cu 15,1 %.
- Impresia lui despre Gam vine, cred, de acolo ca Yengkris e plin pe februarie
  si cele ramase libere acolo sint mai slabe decit ea.
- Arborek e cea mai slaba zona la apa de linga casa, si 14 din cele 21 de
  laude strinse pe insula vorbesc de ponton, nu de plaja.
- Pe Fam stau cele mai bune doua din drumul asta, Gloria Dive 31,5 % si Fam
  Homestay 26,1 %, dar barca de la Waisai costa 127 € (152 € la Gloria Dive),
  fiindca Fam e la 64 km de port.
- Cele doua drumuri sint la fel de lungi, 130 km fata de 131, fiindca in
  amindoua intra o data dusul pina pe Fam si o data intorsul. Ce schimba
  varianta noua e ca drumurile dinainte de Fam devin mici: Kri-Arborek 18 km
  si Arborek-Fam 27, in loc de un salt de 44 de km de pe Gam pe Fam.

Pozitiile insulelor s-au luat de pe OpenStreetMap, nu din memorie. Doua
capcane: "Pulau Gam" cautat fara margini da o alta insula, la -1,64 / 129,92,
departe spre sud-vest; si Arborek e trecut in OpenStreetMap ca "Pulau Air
Beroi". Deci cautarea se face marginita la dreptunghiul 130,10 / -0,20 pina la
131,00 / -0,90.

Ce nu s-a citit: calendarul pe februarie la niciuna din cele trei zone, si
preturile de azi. Se citesc dupa ce alege el unde sta.

## Yengkris nu era plina; calendarele celor 20, citite (2026-12-29)

Mihai: "vreau dupa cele care sunt disponibile, te-ai uitat si la calendar sa
vezi ?", si inainte "dar yengris nu e disponibila nu ?".

Nu. Pagina scria ca Yengkris e plina pe februarie si eu am repetat-o. I-am
deschis calendarul: toate cele 28 de zile din februarie 2027 sint libere, si
formularul n-are niciun avertisment. Afirmatia venea dintr-o nota veche despre
4-8 februarie, zilele planului dinainte, si nu fusese verificata niciodata in
calendar. Scoasa de pe pagina.

Asta e a doua oara in aceeasi zi cind o propozitie nescrisa din calendar duce
raspunsul gresit; prima a fost cererea trimisa la Corepen Dive. Regula ramine:
calendarul se citeste inainte, nu dupa.

Calendarele a 20 de pensiuni, citite pe 29 decembrie, sint in
tools/snapshots/raja-ampat-calendare-2026-12-29.json, iar pe pagina in
sectiunea "liber-februarie". Pline chiar pe 5-11 februarie: Corepen Dive,
Kri Guesthouse, Yenbuba, Fam Wall. Necitite: Gloria Dive (deja tinuta),
Junior (lasata deoparte din cauza parerii din august 2025) si Kalabia.

Raspunsul la "unde sa stau cele mai multe nopti": pe Gam. Dintre cele libere,
cele mai bune doua sint tot acolo - Yengkris 32,8 % din 58 de pareri si Efenli
Arnes 32,1 % - iar pe Kri cea mai buna libera e la 20 % si pe Arborek la
15,1 %. Yengkris are si una din cele mai ieftine barci de la Waisai, 36 €.
Impartirea: sase nopti pe Gam, trei pe Fam, doua pe Kri sau Mansuar. Arborek
nu e baza, e o oprire de o zi.

Cum se citeste un calendar, ca sa nu se mai caute: pe pagina pensiunii se apasa
butonul "Calendar", apoi sageata ">" pina scrie "February 2027", si se iau
celulele taiate cu linie (line-through), nu clasa, fiindca toate au aceeasi
clasa "ipie-avail-day". Zilele galbene din ianuarie sint intervalul ales in
formular, nu rezervari.

## Calendarul nu e dovada; gazda e (2026-12-29)

Mihai: "am trimis email la Yengkris nu ti minte ? si a zis ca e plina chiar
azi".

Eu citisem calendarul lui Yengkris in aceeasi zi si scria liber toate cele 28
de zile din februarie, fara niciun avertisment pe formular. Gazda a raspuns pe
e-mail ca e plina. Deci:

**Liber in calendar nu inseamna nimic. Ocupat in calendar inseamna ocupat.**
Singura dovada ca o pensiune e libera e raspunsul gazdei sau al asociatiei.
Pe pagina si in orice raspuns, o pensiune se scrie "libera" numai cu sursa
aia; altfel se scrie "liber in calendar", si se spune ca nu e o garantie.

Asta nu scade regula de pe 29 decembrie despre citit calendarul inainte de
cerere: calendarul tot se citeste, fiindca scuteste cererile trimise degeaba
(Corepen Dive). Doar ca nu dovedeste reversul.

## Raluca vrea nordul insulei Kri (2026-12-29)

Mihai: "Raluca zice ca nu e asa fain pe gam, ti-am zis poate prin nordul la
kri".

Deci cautarea de cazare se muta pe coasta de nord a insulei Kri. Cele sapte de
acolo sint pe pagina, in sectiunea "nord-kri", cu calendarele pe februarie
citite pe 29 decembrie.

Niciuna nu e si prima la apa, si fara probleme: Bin Meos are sobolani in pareri
si ultima parere din aprilie 2025, Delvin are nota 2,83 pentru mincare si
organizare, Junior are parerea din august 2025 despre proprietar. Cea mai
echilibrata pare Byuk Beya: 102 pareri scrise, nota 4,13, parerile din 2026
bune, februarie tot liber in calendar.

## Procentul numara cine scrie, nu cit de faina e apa (2026-12-29)

Mihai: "nu toti scriu comentarii legat de apa asta nu inseamna ca nu a fost
faina", si "cum sa aflu si din video sau si din alte surse".

Deci procentul nu mai sta singur. Linga el merg doua lucruri: numarul de
plingeri despre apa (zero plingeri din 66 de pareri, ca la Brar, spune altceva
decit zero mentiuni), si ce se vede in filmari si in relatarile de pe bloguri
si de pe forumurile de scufundari. Asta e aceeasi lectie ca la Rufas pe 27
decembrie, dar de data asta se aplica inainte sa intrebe el.

## Reciful se verifica si pe teren, nu numai in pareri (2026-12-29)

Mihai: "Apa de lângă casă acele procentaje cum sa aflu si din video sau si din
alte surse", si "nu toti scriu comentarii legat de apa asta nu inseamna ca nu
a fost faina".

Avea dreptate, si raspunsul l-a schimbat pe tot. Trei cautari in paralel au
gasit o sursa pe care n-o aveam: **Raf's Reef Brief**
(https://www.rafsreefbrief.com/indonesia), doi oameni care au inotat prin Raja
Ampat in decembrie 2025 si au scris loc cu loc ce au vazut sub apa - 13 locuri
in estul strimtorii Dampier (23-27 decembrie), 13 in vest (23-31) si 16 in
insulele Fam (10-16). Spun ei insisi ca nu e cercetare stiintifica, ci un blog
de calatorie. E singura descriere pe locuri, cu data, de dupa valul de albire
din 2024. Verificat de mine pe pagini, nu luat din raportul agentului.

Ce au gasit, si de ce conteaza:

- **Nordul insulei Arborek, 29 decembrie 2025:** "Hard coral cover and
  condition vary greatly but are generally good & diverse." Si: "The north
  coast of Arborek pleasantly surprised me when compared to the hard coral
  cover surrounding the jetties at Yenbuba, Sawandarek, & Kri."
- **Coasta de nord a insulei Kri, 26 decembrie 2025:** "Both the flat &
  especially the upper fore reef are degraded with significant disease,
  nutrient indicators, recent mortality, and a minor COTS outbreak", si "this
  is no longer true; there was a lot of devastation here".
- **Pontonul Sawandarek, Mansuar, 29 decembrie 2025:** "the coral cover is
  very degraded with large sections of recent mortality".
- **Reciful Gloriei, Fam, 10 decembrie 2025:** "Live hard coral cover ranges
  from totally devastated to somewhat intact but is usually the former",
  "likely due to the open bottom septic tank right on the beach". Acolo sint
  tinute trei nopti, SRA-84665.
- **Sud-vestul insulei Arborek:** "The hard coral cover is abysmal."

Deci clasamentul pe procente se rastoarna: Arborek, pe care il scosesem dintre
baze fiindca avea cel mai mic procent, e singurul loc din tot drumul despre
care cineva care a fost acolo scrie ca reciful e bun; iar nordul insulei Kri,
pe care il cautam pentru Raluca, e tocmai cel devastat.

**Regula: procentul din pareri nu hotaraste singur unde se doarme.** Linga el
merg (1) numarul de plingeri despre apa, (2) descrierile pe teren cu data, si
(3) filmarile. Procentul numara cine scrie, nu cum arata coralul.

Si inca ceva: pe Arborek conteaza latura. Coralul bun e in nord, cazarile sint
mai toate in sud. Pe nord sint Adefiro (59 €, 22 pareri, nota 4,44) si Kombrof
Dive (47 €, 4 pareri). Insula e mica, deci se poate dormi in sud si intra in
apa la pontonul din nord, pe jos. Curentul de la ponton e des puternic, iar
coralul prins chiar de ponton s-a degradat, fiindca e unul din cele mai
vizitate locuri.

Canalul de YouTube "Snorkel lovers"
(https://www.youtube.com/@Snorkellovers) are circa 39 de filmari cu recifuri
de la mal - Kri 16, Mansuar 9, Gam 7, Fam 5, Arborek 2 - unele din acelasi loc
inainte si dupa albirea din 2024. Nevazute inca; de folosit cind se alege.

## Doua surse care par sa se bata cap in cap se impaca intii, nu se aleg (2026-12-29)

Mihai: "pai din ce ai gasit nu pare sa fie fain dar din review-uri pare fain
nu stiu pe cine sa cred".

Eu ii dadusem doua surse care pareau sa se contrazica si l-am lasat sa aleaga
intre ele. Gresit: intii se verifica daca chiar se contrazic. Nu se contrazic.

**Masoara altceva.** Cercetarea numara coral viu, boala si mortalitate;
oaspetii scriu ce au vazut - peste, rechini, testoase. In aceeasi fraza in
care scrie ca reciful e distrus, autorul scrie ca pestele e mult: la Gloria
"Fish life is very high", la Sawandarek "Despite high fish biomass", in nordul
Arborekului "Fish life is great".

**Se uita in locuri diferite.** Cele 42 de locuri cercetate nu cuprind niciun
recif de linga o cazare de pe Gam; Gam apare acolo doar ca reper geografic. Eu
scrisesem pe pagina ca ar acoperi nordul. Corectat.

**Si laudele nu sint doar vechi.** Numarate inainte si dupa 1 ianuarie 2025:
Yengkris 12 si 22, Gloria 32 si 16, Kayafyof 13 si 16, Delvin 19 si 11. Doar
la Bin Meos s-au oprit: 10 inainte, niciuna dupa.

Dar conteaza ce spun, nu cite sint. Cele mai multe de dupa albire laudauda
snorkelingul si rechinii, nu starea coralului. Singurul loc unde oaspetii scriu
chiar "healthy corals", si acum trei saptamini, e Yengkris, pe Gam: 21
decembrie 2026, "a fantastic healthy reef a few meters from the shoreline" si
"The house reef is exceptional, with healthy corals".

**Regula: cind doua surse par sa se bata cap in cap, intii arat ce masoara
fiecare si unde s-a uitat fiecare, abia apoi spun ce reiese.** Un "nu stiu pe
cine sa cred" de la Mihai inseamna ca i-am dat doua cifre si nicio cheie.

## Criteriul nu e coralul, e apa (2026-12-29)

Mihai: "dar nu vreau doar corali si pesti sa fie apa faina in principal", si
imediat dupa: "nu doar coralul conteaza".

Masurasem tot drumul pe coral - procentul din pareri, apoi cercetarea pe
teren. Gresit. **Criteriul lui e apa in sine:** sa poata intra in ea cind
vrea, sa fie destul de adinca, limpede, fara curent care il ia, si sa iasa pe
nisip, nu pe pietre.

Ce strica apa in Raja Ampat, mai mult decit orice: **refluxul.** Pe multe
insule apa se retrage atit de tare incit dimineata nu ai unde inota. Un ponton
lung rezolva, fiindca sari de pe el direct in apa adinca. Deci intrebarea nu e
"e frumos reciful", ci "pot sa intru in apa oricind".

Numarat din toate parerile celor 85 de cazari cu cel putin 15 pareri scrise,
despartind plingerea ("difficult", "impossible", "no beach") de rezolvare
("from the jetty, at any tide"):

- **Cele mai bune ape:** Yengkris (Gam) 0 plingeri, 9 laude de plaja, 2 de apa
  limpede din 58; Raja Ampat Sunrise (Fam) 0 din 74, 10 laude de plaja; Yenros
  (Gam) o singura plingere din 190, cu 17 laude de plaja si 9 de apa limpede -
  cele mai multe din tot arhipelagul; Yendebabo (Gam) 0 din 28.
- **Cele mai proaste:** Beser Bay (Gam), 5 plingeri din 215 - "the water
  remains very shallow close to shore"; gazdele construiesc un ponton tocmai
  pentru asta. Warahnus (Kri): "It is difficult to swim at low tide, there is
  no beach", dar pontonul lung salveaza.

Si curentul, din cercetarea pe teren din decembrie 2025, care il da la fiecare
loc:
- Laguna Piaynemo: fara curent, vizibilitate mereu mare.
- Pontonul Sawandarek (Mansuar): curent slab spre inexistent, vizibilitate
  mereu mare - apa cea mai blinda din Dampier, desi coralul e distrus.
- Coasta de nord a insulei Kri: de la puternic la inexistent.
- **Nordul insulei Arborek: de la foarte puternic la moderat** - adica tocmai
  singurul loc cu coral bun are apa in care nu plutesti linistit.

**Regula: inainte de orice clasament, intreb pe ce se face.** Trei masuri
diferite au dat trei ordini diferite (procentul din pareri, coralul pe teren,
apa in sine), si eu i le-am dat pe rind ca si cum fiecare ar fi raspunsul.
Criteriul lui a fost tot timpul apa.

## Gam ramine baza, si cazarea se alege dupa apa (2026-12-30)

Mihai: "Da, refac planul" - cu Gam ca baza principala, dupa ce masura s-a
mutat de pe coral pe apa.

Ce s-a schimbat in plan:

- **Gam 5-11 februarie: Yenros in locul lui Yenbainus.** Yenros are 190 de
  pareri scrise cu 17 laude de plaja si 9 de apa limpede, si o singura
  plingere de reflux - cea mai laudata apa din tot arhipelagul. 50 € pe
  noapte, 300 € pe sase nopti, si barca de la Waisai 500.000 de rupii barca
  intreaga pina la cinci oameni, adica 25 €, cea mai ieftina dintre toate.
  Yenbainus costa 399 € si 30 € barca, cu 36 de pareri si niciuna despre
  plaja. Deci Yenros costa 104 € mai putin si are apa mai buna.
  Februarie e liber in calendarul ei, citit pe 29 decembrie.
- **Totalul a scazut de la 1.251 € la 1.147 €.**
- **Pe Fam ramine ce e tinut, dar cu semn de intrebare.** Gloria Dive e
  rezervata pe 11-14 (SRA-84665), iar reciful ei e tocmai cel pe care
  cercetarea din decembrie 2025 il descrie "de obicei complet devastat", din
  cauza unei fose septice deschise pe plaja. Alternativa cu apa cea mai buna
  de pe Fam e Raja Ampat Sunrise: 74 de pareri, zero plingeri, 10 laude de
  plaja, 59 € pe noapte, februarie liber in calendar citit pe 30 decembrie.
  **Nu am schimbat nimic** - e o rezervare tinuta, si anularea e hotarirea
  lui.
- Zilele au ramas cum erau, fiindca forma lor o dau orarele vaselor si ale
  avioanelor, nu alegerea cazarii.

Cursul folosit: 1 € = 19.694,42 rupii, publicat de Banca Centrala Europeana pe
29 decembrie 2026.

Un amanunt de stiut: o parere din 190 de pe pagina Yenros spune ca barcagiul
baiuse si mesteca betel in timpul drumului. E una singura, dar la barca se
poate cere alt om.

## Culoarea apei pe harta din satelit arata adincimea, nu calitatea (2026-12-30)

Mihai: "pe google maps gam nu pare sa fie inconjurata de apa nu arata asa
bine", si apoi "pe celelalte pare apa mai albastra pe maps".

Amindoua observatiile lui sint adevarate, si amindoua inseamna altceva decit
par. Verificat pe imaginile din satelit, la aceeasi marime, pentru Yenros, Kri
si Arborek.

**Turcoazul deschis inseamna apa mica** peste nisip si corali, fiindca lumina
ajunge la fund si se intoarce. Albastru inchis inseamna apa adinca. Deci
platoul turcoaz lat din jurul insulelor Kri si Arborek e chiar apa mica -
aceeasi care la reflux ramine fara apa. Lucrul care arata cel mai bine de sus
e tocmai cel care te lasa pe uscat dimineata.

Se potriveste cu tot restul:
- Kri, coasta de nord, cercetarea din decembrie 2025: "a very wide, shallow
  reef flat above a steeply sloping upper fore reef". Plingeri despre reflux:
  Warahnus 13 din 158, Yenbuba 10 din 229, Turtle 9 din 210.
- Arborek: insula are 600 pe 200 de metri, si toate pensiunile au pontoane
  lungi. Kayafyof: nicio lauda de plaja din 73 de pareri.
- Yenros: fisie ingusta turcoaz, apoi albastru inchis. O singura plingere din
  190, si doua pareri spun anume ca se intra oricind - "it has two beaches,
  which means multiple entry points during low tide, so you can hop in anytime
  of day safely" si "coral reef accessible even at low tide".

**Unde sta de fapt Yenros:** -0,4606 / 130,6911, pe virful de sud-est al
insulei Gam, cu fata la strimtoare, la 1,4 km de Friwen. Nu intr-un golf.
Golful Kabui e pe partea cealalta a insulei.

**Si o greseala de-a mea, corectata:** socotisem distantele din "mijlocul
insulei Gam", un punct luat de la OpenStreetMap linga Sawinggrai, care e la 30
km de unde se doarme de fapt. Waisai-Gam nu e 21 km, ci **15 km de la feribot
pina la Yenros**, iar Gam-Fam nu e 44, ci 49. Tabelul socoteste acum din
pensiune, si scrie asta.

**Regula: cind cifra e despre un loc anume, punctul e locul acela, nu mijlocul
insulei.** Un "mijloc de insula" luat dintr-un nomenclator poate fi oriunde pe
ea, si la Gam era pe cealalta coasta.

## Apa mica e ce vrea, nu un cusur (2026-12-30)

Mihai: "imi place apa mica ca sa pot vedea bine la snorkeling e ok apa mica".

Eu tocmai ii scrisesem invers - ca platoul turcoaz lat din jurul insulelor Kri
si Arborek e un cusur, fiindca la reflux ramine fara apa. Gresit pe criteriul
lui. Peste apa mica lumina ajunge la fund si se intoarce, deci culorile ies,
iar coralul ii e sub nas. Toate locurile faimoase de snorkeling de aici sint
platouri de apa mica.

Doua lucruri verificate care lamuresc tot:

- **Platourile au intre 2 si 6 metri**, nu citiva centimetri (adincimile din
  cercetarea pe teren din decembrie 2025: "upper fore reef slope starting at
  ~3-4m deep", "a majority of the reef flat is only 4-6m deep", "a ~2m deep
  reef flat"). Deci se pluteste la trei-patru metri deasupra coralului.
- **Mareea urca sub un metru, si apa e mare dimineata.** Luata pentru Gam,
  5-12 februarie 2026, din datele de mediu marin (open-meteo marine): intre 64
  cm si 1,34 m, in medie 91 cm; doua ape mari si doua ape mici pe zi; apa mare
  intre 9 si 12 dimineata si pe la 21-22, apa mica intre 15 si 19 si pe la
  3-5.

Deci un platou de 4 m la flux are 3 m la reflux - se inoata la fel. Problema
cu refluxul nu e platoul, ci **fisia dintre plaja si platou**, unde un metru
devine zece centimetri. Un ponton trece peste ea, si de asta au toate
pensiunile de pe Kri si Arborek pontoane lungi.

**Pe criteriul asta clasamentul se schimba iar:**
- **Arborek, nord:** platou lat, coral "in general bun si felurit" - singurul
  laudat din toate cele 42 de locuri - dar curent "de la foarte puternic la
  moderat", si cazarile sint mai toate in sud, unde coralul e "jalnic". In
  nord sint Adefiro (59 €, 22 pareri) si Kombrof Dive (47 €, 4 pareri).
- **Kri, nord:** platoul cel mai lat din toate, dar coralul degradat dupa
  2024.
- **Gam, la Yenros:** fisie ingusta, apa se adinceste repede. Apa cea mai
  laudata si cel mai usor de intrat, dar **n-are platoul lat pe care il
  cauta**.

**Regula: inainte de a numi ceva un cusur, intreb daca e un cusur pentru el.**
Am luat "apa mica" drept problema fiindca asa o tratau plingerile din pareri,
fara sa ma intreb ce cauta el. Trei raspunsuri la rind au dat trei ordini
diferite tocmai fiindca masura venea de la mine, nu de la el.

## Un "e degradat" se desface pe bucati, nu se repeta (2026-12-30)

Mihai: "degradat, boală și mortalitate recentă in kri poate e numai pe o
anumite zona, de unde stii tu ca este peste tot ?"

Pusesem in tabel "degradat" pentru tot Kri, dintr-o singura sectiune citita -
coasta de nord. Verificat: sint patru laturi cercetate in zile diferite, nu
una.

- **Coasta de nord, 26 decembrie:** degradat, boala, mortalitate recenta, o
  mica invazie de stele-coroana-de-spini. "there was a lot of devastation
  here."
- **Coasta de sud, 26 decembrie:** "Live hard coral cover is generally very
  low with the site dominated mostly by rubble & recently deceased colonies."
  Au inotat aproape doi kilometri. Acolo scrie ca abia atunci s-a convins
  "that every corner of Kri has been damaged since the events of 2024",
  dupa ce au inotat "praying it would at some point reveal a hidden refuge".
- **Golful Sorido, capatul de est, 26 decembrie:** "quite degraded", cu boala,
  Drupella si cianobacterii.
- **Capul Kri, virful de est, 24 decembrie:** "severely degraded conditions on
  the terrace & in the shallows. Active morality, bleaching, and disease are
  everywhere."

**Ce nu stim, si unde se poate sa greseasca:**
- Un om, o saptamina, 23-27 decembrie 2025. Pina in februarie 2027 trec 14
  luni, si coralul isi revine.
- Spune singur ca nu e cercetare stiintifica si ca observatiile sint valabile
  doar in clipa aceea.
- **A ascuns anume unde sint recifurile bune.** Patru dintre cele 13 locuri
  l-au impresionat (Site Five, Six, Seven, Eight) si le-a lasat fara nume si
  fara coordonate: "Some sites may have their names, coordinates, and maps
  censored if the corals are deemed too vulnerable to be shared with the
  public."
- Oaspetii nu spun acelasi lucru: la Delvin, pe coasta de nord, iunie 2026 -
  "the house reef is stunning and personally I think one of the most beautiful
  of Kri".

**Regula: cind scriu un verdict pe o insula intreaga, desfac mai intii sursa
pe bucati si spun ce acopera fiecare.** "Degradat" pus pe tot Kri dintr-o
singura sectiune citita e o generalizare pe care el a prins-o imediat. Si
spun ce NU acopera sursa, nu doar ce acopera.

## Prima saptamina din Raja Ampat, impartita intre Gam si Kri (2026-12-30)

Mihai: *"okay, treci planul pe 4 nopti gam si 3 kri ca sa vad cum ar fi si sa pui si ce pensiuni sa intreb"*.
Planul de pe pagina: Gam 4-8 februarie, Kri 8-11 februarie. E de vazut, nu de trimis: cererile le trimite el.
Pe Kri prima e Brar, nu Lumba Lumba: Brar e pe coasta de nord, pe care o vrea Raluca (29 decembrie), Lumba Lumba e pe cea de sud.

**Regula:** pretul unei iesiri se ia din lista pensiunii unde se doarme. Golful Kabui scria 86 euro in plan,
dar la Yenanas costa 5.000.000 de rupii, 254 euro. Tot acolo, transferurile de la Waisai pentru Efenli Arnes
si Tapor Aikos erau trecute dublu fata de celelalte (dus-intors linga dus): toate se scriu pe un singur drum.

## Un pret gasit de Raluca se cauta pe ziua ei, nu pe a planului (2026-12-30)

Mihai: *"ce mi-a zis raluca despre avion pe booking de fapt era miercuri pe 3 februarie , poti compara miercuri cu joi ?"*.
Scrisesem ca Raluca nu are dreptate, dupa ce cautasem numai 4 februarie. Apoi am scris ca zborul ei e
Lion de miercuri, fara sa stiu asta. Linkul trimis de Mihai pe 30 decembrie arata Batik, joi 4, 00:30, direct,
293 $ de persoana.

**Regula:** la zborurile de noapte caut si ziua dinainte, iar inainte sa scriu ca cineva greseste intreb ce data si ce zbor a vazut.

## Camera trebuie sa aiba ventilator (2026-12-30)

Mihai: *"conteaza pentru noi parea cu caldura sa avem ventilator"*.

**Regula:** la orice pensiune fara aer conditionat caut in pareri si pe pagina ei doua lucruri: daca are ventilator
si pina la ce ora e curent electric. Daca nu e sigur, intra ca intrebare in cerere. O pensiune despre care scrie ca
nu are ventilator coboara sub cele care au.

## O nota se scrie cu scara ei: "4,78 din 5", nu "4,78 din 9 note" (2026-12-30)

Mihai: *"cum adica din 9 note ?"*, *"ca are 62 de reviews"*.

**Regula:** scriu media din 5, cite note intra in ea si din ce ani, apoi cite pareri are pensiunea in total.

## Mihai nu e inotator bun, deci curentul bate coralul (2026-12-30)

**Precizat de el in aceeasi zi, mai tirziu:** *"inot binisor ma descurc , sunt okay si cu valuri
sau cu curent asa si asa"*. Deci apa fara curent nu mai e pe primul loc la alegerea pensiunii.
Conteaza la fel reciful, camera si cit de curata e apa. Un loc cu avertizari repetate de curent
puternic chiar in fata plajei ramine un minus. Ce scrie mai jos se citeste asa.

Mihai: "nu sunt asa bun inotator asa ca e dezavantaj curentul , e asa de mare
curentul ?"

**Asta e un criteriu de siguranta si trece inaintea coralului si a apei mici.**
Il scriu aici fiindca schimba orice clasament facut de acum incolo.

Ce scrie asociatia, in pagina lor despre sanatate si siguranta
(stayrajaampat.com/.../raja-ampat-health-and-medical-faq/):

> "Raja Ampat's tides create extremely strong currents in some locations.
> These can be very close to the beach in some cases and nowhere in Raja
> Ampat is completely free of them. Some currents are obvious, others can be
> invisible until you realise you're moving quickly relative to the shore.
> **The strongest currents are impossible to swim against, regardless of your
> ability or whether you are wearing fins or not.**"

Si ce e de facut:

> "If you are not a confident swimmer and are not swimming/snorkelling with a
> boat nearby, then it's safest to only enter the water on the slack of the
> tide." Plus: "Never swim alone."

**Schimbarea mareei pica bine peste orele de aici:** apa e mare intre 9 si 12
dimineata, deci schimbarea de dimineata inseamna in acelasi timp apa cea mai
adinca, curentul cel mai slab si lumina cea mai buna.

**Loc cu loc, din pareri (citite propozitie cu propozitie, nu pe parere
intreaga):**

- **Yenros, Gam - cel mai bun.** Din 190 de pareri, niciuna nu se pling de
  curent. "the current runs along the coast, not out to sea and is never very
  strong"; "seemed a lot more protected from currents than the other places we
  went which made it far more accessible at all tides"; "I felt very safe
  because they first check the current before they let you go into the water".
  **Un curent paralel cu malul te plimba pe linga plaja; unul care trage spre
  larg e cel periculos.**
- **Yenanas Paradise, Gam:** "there is very little in the way of currents";
  "the sea was mostly calm, without strong current, so it was safe for
  snorkelling".
- **Kayafyof, Arborek - nu.** "currents can be very strong at certain tides
  which made it hard work"; "Beware of the very powerful current that changes
  direction depending on the tides".
- **Kordiris, sudul Gam - nu.** "the house reef is not that good, and there
  are strong currents just beyond."
- **Beser Bay, sudul Gam - nu.** "beware of strong currents that occur
  depending on the tides."

**Deci ramine Gam, la Yenros** - de data asta pentru un motiv al lui, nu al
meu. Un recif mai slab in care inoti calm bate un recif bun in care te
chinui.

**Regula: intreb ce poate si ce ii place inainte sa fac clasamentul, nu
dupa.** Trei raspunsuri la rind au dat trei ordini diferite (coral, apa mica,
curent) fiindca de fiecare data masura o alegeam eu. Pentru orice activitate
fizica - inot, drumetie, urcat - intreb de la inceput cit de bine o face.

## Culoarea de pe harta din satelit nu bate ce scriu oamenii care au inotat acolo (2026-12-30)

Scrisesem pe pagina ca la Yenros "apa se adinceste repede" si ca "n-are platoul
lat de apa mica pe care il cauti". **Gresit.** Luasem asta de pe culoarea apei
din imaginea din satelit. Din cele 190 de pareri, opt vorbesc despre adincime,
si spun altceva:

- "Yenros has good house reef right from the beach, you only have to be a bit
  cautious at low tide as the coral begins in quite shallow water."
- "Anemones and nemos are in shallow water around the bungalow also."

**Coralul e in apa mica, de la plaja.** Fisia e mai ingusta decit la Kri, dar
apa mica e acolo.

**Regula: cind am si poze din satelit si pareri scrise de oameni care au fost
in apa, parerile bat poza.** Imaginea arata adincimea si fundul, nu ce vezi cind
intri. O citire a mea de pe o imagine nu e dovada cind exista marturii directe.

## De ce Gam si nu Kri (2026-12-30)

Mihai: "dar de ce in gam si nu in kri sau alt loc unde este apa mai mica", apoi
"nu doar kri, sau mansuar ? sau altele".

**Pe Kri apa mica si curentul vin la aceeasi ora.** Un oaspete de la Junior, pe
coasta de nord: "beware low tide currents: the top reef on both sides of
Ransiwor island is covered by really shallow water at low tide, with a strong
north-east to south[-west current]". La Byuk Beya: la reflux apa e prea mica si
"it is easier to walk up to a dive centre further up and snorkel from their
jetty".

**Si coralul din apa mica de pe Kri e tocmai cel distrus:** "As in many places
around Kri and Mansuar the reef in the shallows is mainly destroyed or
recovering from prior destruction" (Delvin). Deci platoul lat da mai mult
spatiu ca sa vezi mai putin.

**Toate zonele, numarate pe pareri** (cite pareri scriu ca a fost tare,
periculos sau greu de inotat):

| Pensiunea | Unde | Pareri | Se pling de curent |
|---|---|---|---|
| Yenros | estul Gam | 190 | **0** |
| Korain | Friwen | 25 | **0** |
| Sawedi | sudul Mansuar | 64 | **0** |
| Raja Ampat Sunrise | Fam | 74 | 0 |
| Biryei | Birie | 108 | 0 |
| Warimpurem | linga Waisai | 163 | 0 |
| Tanjung Mansuar | capul Mansuar | 83 | 1 (si 3 spun ca nu e) |
| Yenanas Paradise | Gam | 62 | 1 (si 1 spune ca nu e) |
| Kayafyof | Arborek | 73 | **3** |
| Junior + vecinii | nordul Kri | 41+102+91 | 4 |
| Lagoon | Rufas | 142 | 4 |
| Beser Bay | sudul Gam | 215 | 2, plus 6 pling de reflux |
| Mandarin | sudul Gam | 266 | **10** |
| Kordiris | sudul Gam | 256 | **12** |

**Gasit abia acum: Korain, pe insula Friwen, la 1,4 km de Yenros, 53 €.** Din 25
de pareri niciuna nu se pling de curent, si una spune exact ce cauta el: "In
front of the bungalows there is a beautiful reef with a very light current
(easy)." Si forma de fund potrivita: "The shallow coral is followed by a sandy
slope into the deep where larger animals can be seen as the visibility is
excellent."

**Atentie, doua insule cu nume asemanatoare:** cercetarea pe teren a cercetat
**Friwinbonda** (-0.4781, 130.6973) si a gasit-o degradata. **Friwen**
(-0.4730, 130.6913) e alta insula, la 900 de metri, si n-a cercetat-o nimeni.
Verificat cu Nominatim pe 2026-12-30.

**Regula: cind ma intreaba "de ce X si nu Y", raspund pe toate, nu doar pe Y.**
A trebuit sa intrebe de doua ori ("nu doar kri, sau mansuar ? sau altele") ca sa
ma uit la toate zonele. Daca am datele pentru 85 de pensiuni, tabelul le
cuprinde pe toate de prima data.

## O singura sursa nu e o verificare (2026-12-30)

Mihai: "ai cautat la comentarii doar de pe site nu si de pe booking ?"

Da, doar de pe site-ul asociatiei. Tot clasamentul - numarul de pareri,
plingerile de curent, laudele - venea de acolo. Asociatia tine pensiunile
alea, deci arata parerile despre propriii ei membri.

**Pe Booking aproape ca nu sint.** Din cele 133 de cazari citite pe 27
decembrie, niciuna din top nu e acolo: Yenros, Korain, Junior, Kayafyof,
Sawedi, Tanjung Mansuar, Kordiris, Mandarin. Sint pensiuni de familie, se vind
direct. Doar patru au pareri pe Booking: Beser Bay 8,4 din 139, Nyandetor 8,1
din 10, Yenanas 8,5 din 4, Yendebabo 7,5 din 4.

**Google Maps e a doua sursa adevarata** (citit 2026-12-30, note din 5):

| Pensiunea | Google | Pareri Google | Pareri asociatie |
|---|---|---|---|
| Sawedi | 4,7 | 9 | 64 |
| Yenros | 4,4 | 42 | 190 |
| Korain (Friwen) | 4,4 | 7 | 25 |
| Kayafyof (Arborek) | 4,4 | 76 | 73 |
| Arborek Homestay and Diving | 4,4 | 139 | 40 |
| **Happy Homestay (Arborek)** | **4,9** | 57 | **nu e la asociatie** |
| Warahnus (Kri) | 4,4 | 118 | 158 |
| **Yenkoranu (Kri)** | 4,2 | 148 | **nu e la asociatie** |
| Junior (Kri) | 4,2 | 37 | 41 |
| Bin Meos (Kri) | 3,9 | 11 | 25 |
| **Tanjung Mansuar** | **3,7** | 19 | 83 |

**Ce spune Google si nu spune asociatia, despre Yenros:**

- **Reciful chiar din fata nu e cel bun.** Parere de 4 stele, aprilie 2026:
  "Reciful de corali din fata unitatii de cazare nu este foarte frumos, dar pe
  dreapta spre Yengkris coralii sint frumosi." Si: "Atentie la reflux, nu
  exista niciun debarcader pe care sa poti intra/iesi din apa." **Asta bate
  parerea de pe site-ul asociatiei care spunea ca sint doua plaje si se poate
  intra oricind.**
- **O plingere grea despre gazda, noiembrie 2026**, o stea, "EVITATI YENROS":
  pretul barcii cerut 800K, apoi 500K, si in final tot 800K platiti; o oprire
  de snorkeling platita si nefacuta. O a doua parere, de 4 stele, spune la fel:
  "Am platit pentru o oprire de snorkeling in peretele Friwen in drum spre Kri,
  dar nu ne-au oprit."
- In apararea lui: 5 stele, aprilie 2026, "Reciful este mic, dar totusi
  grozav."

**Tanjung Mansuar iesise prima la scanarea mea pe parerile asociatiei. Pe
Google are 3,7 - cea mai mica nota din toate.**

**Regula: inainte de orice clasament, caut locurile pe cel putin doua surse
neinrudite** - site-ul care le vinde si unul care nu (Google Maps, Booking,
Tripadvisor) - si scriu in tabel cite pareri sint pe fiecare. Daca una din
surse nu le are, o spun. Un loc care e bun pe amindoua e altceva decit unul
bun doar pe site-ul propriei asociatii.

## Un citat se verifica de cine e si din ce an (2026-12-30)

Mihai: "acel comentariu cu 'reciful din apa mica e in cea mai mare parte
distrus sau in refacere' e despre toata zona din kri si de cand este ti-am zis
ca nu inseamna ca e pentru tot ca nu e asa sigur"

Scrisesem pe pagina ca **cercetarea de pe teren** spune asta. Nu cercetarea:
**e parerea unui singur oaspete**, Wouter si Fleur, **28 februarie 2023**, de
la Delvin. Si e dintr-o parere de zece stele care recomanda locul: "The
housereef is reasonably good. It has parts with good healthy reef and parts
where the reef is (partly) destroyed. Nevertheless there were loads of fishes
and therefore worth snorkling."

Omul scrie **"as in many places around Kri and Mansuar"** - "in multe locuri",
nu "peste tot". Si e din februarie 2023, deci **dinainte de albirea din 2024**:
mai veche decit cercetarea pe teren, nu mai noua.

**Regula: inainte sa pun un citat intr-un argument, scriu cine l-a scris, cind,
si ce nota a dat.** Un citat scos dintr-o parere pozitiva si pus intr-un
paragraf negativ spune altceva decit a vrut omul. Si verific data fata de
celelalte surse din acelasi argument - aici luam o parere din 2023 ca sa
intaresc o cercetare din 2025.

## Parerile se salveaza local si se numara, nu se citesc de fiecare data (2026-12-30)

Mihai: "salveaza parerile comentariile local sa poti sa le analizezi mai bine",
apoi "de peste tot".

Facut: **`tools/raja-ampat/pareri.js`** - corpusul si analiza pe zone. Fisierul:
`tools/snapshots/raja-ampat-pareri-toate.json`, 6.329 de pareri despre 85 de
pensiuni, 5,8 MB. Pasii din browser: `tools/browser/pareri-cazari.md`.

Unealta tine intr-un singur loc **harta zonelor** (ce pensiune e pe ce insula) si
**vorbele care aprind fiecare masura** (curent tare, curent slab, apa limpede, apa
tulbure, coral bun, coral stricat, reflux greu, intri usor), ca sa se vada din ce
iese fiecare numar.

**Clasamentul zonelor dupa apa** (la suta de pareri; scor = limpede + fara curent
- tulbure - cu curent - reflux greu):

| Zona | Pareri | Limpede | Curent | Scor |
|---|---|---|---|---|
| **Gam est** (Yenros, Yengkris) | 274 | **3,3** | **0** | **+2,6** |
| Mansuar | 277 | 1,8 | 1,1 | +2,1 |
| Batanta | 191 | 1,0 | 0 | +2,1 |
| Linga Waisai | 285 | 0,7 | 0 | +1,0 |
| Gam | 203 | 1,0 | 1,5 | +0,5 |
| Friwen | 123 | 0,8 | 2,4 | -0,8 |
| Birie | 287 | 1,0 | 2,1 | -1,1 |
| **Kri** | **1.535** | **0,2** | 1,3 | **-1,4** |
| **Arborek** | 461 | **0** | 0,7 | -1,4 |
| **Fam si Piaynemo** | 377 | 1,1 | **2,7** | -1,6 |
| Gam sud | 1.124 | 0,9 | 2,2 | -1,9 |
| Rufas | 293 | 0 | 2,0 | -3,3 |

**Gam est iese prima si nu la mustata.** Kri are de cinci ori mai multe pareri si
tocmai de aceea conteaza ca aproape nimeni nu scrie acolo ca apa e limpede: nu e
lipsa de date, e lipsa de laude. **Pe Arborek, zero pareri din 461 lauda
limpezimea.**

**Si masuratoarea spune la fel despre Fam** (din
`raja-ampat-apa-masurata-2026-12-30.json`, luata loc cu loc din cercetarea de pe
teren): Dampier est 7 locuri din 11 cu apa mereu limpede, Dampier vest 6 din 10,
**Fam doar 2 din 11**. Conteaza, fiindca sint trei nopti pe Fam, 11-14 februarie.
Masuratoarea nu acopera Gam, Friwen, Misool si Wayag.

**Ce stie corpusul ca nu e in regula cu el:** 6.312 din 6.329 de pareri sint tot de
pe site-ul asociatiei. De pe Google am apucat 17, de la cinci pensiuni. Booking nu
se poate citi automat (raspunde 202 cu pagina goala) si oricum n-are pensiunile din
top. Deci numerele compara zonele intre ele cinstit - toate din aceeasi sursa - dar
**nu sint inca o verificare din afara**.

**Regula: cind cercetez ceva cu mai mult de citeva zeci de texte, le salvez intr-un
corpus si scriu unealta care le numara**, cu harta si cuvintele cheie la vedere in
ea. Altfel fiecare intrebare noua a lui ma pune sa recitesc paginile, si de fiecare
data iese alt clasament fiindca masura o aleg din nou.

## Sursa se da pe nume si pe link, iar doua cintare la aceeasi intrebare e greseala (2026-12-30)

Mihai: "vreau sa imi arati articolele sau sursele pentru O cercetare de pe teren din
decembrie 2025 ... de ce nu arata ok in kri, ca din comentarii unii spun ca e chiar fain".

**Sursa cercetarii de recif:** https://www.rafsreefbrief.com/eastdampierstrait -
"East Dampier Strait 2025 Coral Condition Report", scris de Sophia si Rafael pe
rafsreefbrief.com. **Nu e al asociatiei StayRajaAmpat**, cum scrisesem. Conta,
fiindca il trimiteam sa caute unde nu exista. Cele patru bucati de Kri sint
sectiunile Cape Kri (24 dec), Kri North, Sorido Bay si Kri South (26 dec 2025).

**Ce am gasit numarind, si ce ma contrazice:** din 1.298 de pareri despre pensiunile
de pe Kri, 19,8% lauda pestii si doar 2,4% lauda coralul - de aici vine "e chiar
fain", oamenii nu se uita la starea coralului. **Dar** plingerile despre coral nu au
crescut dupa 2024: 1,1% in 2025 si **zero din 182 in 2026**, iar o parere din 31 mai
2026 zice "recifurile de corali sint in stare foarte buna si bine pastrate".

**Greseala de fond: doua cintare la aceeasi intrebare.** Pentru Gam m-am bazat pe ce
scriu oaspetii ("din 190 de pareri niciuna nu se plinge de curent"); pentru Kri am
dat la o parte ce scriu oaspetii si am tinut cu cercetarea. Nu se poate si una si
alta. **Regula: cind o sursa imi convine si alta nu, verific intii daca le judec cu
aceeasi masura. Daca nu, concluzia e a masurii, nu a datelor.**

Pe acelasi cintar, curentul: Kri 12 avertismente din 1.298 (0,9%), Gam est 0 din 250.
La 250 de pareri, 0,9% ar da vreo doua - deci zero in loc de doua **e un semn slab,
nu o dovada**. Am prezentat-o mai tare decit e.


## Masor ce ii pasa lui, nu ce e usor de masurat (2026-12-30)

Mihai: "imi plac mult pesti deci e suepr daca lauda pestii si altele pe kri".

Tot ce construisem impotriva lui Kri masura **coralul**. El se uita la pesti. Si
raportul pe care il foloseam ca dovada spune singur, la Yenbuba-Cape Mansuar:
*"asta e naspa **din perspectiva coralului** - dar hei, asta e unghiul pentru care
cititi rapoartele astea, nu?"*. La Cape Kri (24 dec) scrie *"mortalitate activa,
albire si boala peste tot, **desi biomasa de peste e mare**"*, iar la Kri South
*"viata piscicola era foarte bogata"*.

**Regula: inainte de orice clasament, intreb ce masoara sursa si daca aia e ce il
intereseaza pe el.** O sursa buna care masoara altceva nu e dovada, e schimbare de
subiect.

Clasamentul pe **pesti** (la suta de pareri): Gam est 46,0 si Mansuar 45,9 in frunte,
**Kri al saptelea din opt, 27,7** - dar diferenta e mult mai mica decit la coral, iar
Kri are cele mai multe pareri din toate.

**Notele date de autor pe regiuni:** North Raja, West Waigeo si Fam sint toate
"excelent - slab"; **Dampier est (Kri, Mansuar) e singura "bun - slab"**. La Fam,
care e in plan 11-14 februarie, scrie ca se vede cel mai bine **prin scufundari in
apa mica**, nu snorkeling, si rezistenta e mica.

**Sursa noua, stiintifica:** Scientific Reports 2026, reciful de la Yenbuba (linga
Kri): decembrie 2024 peste 70% colonii albite, noiembrie 2025 sub 20%, revenire.
**Dar la 20-30 m adincime** - adincime de scufundare. Raf a masurat platoul si partea
de sus, adica unde ar inota el. **Nu se contrazic, au masurat adincimi diferite.**

**Doua bug-uri in `tools/raja-ampat/pareri.js`, reparate azi:** numele pensiunii era
numarat ca observatie ("Dugong Homestay" = dugong vazut, scotea Batanta prima cu
52,9% animale mari din 85 de pareri) - acum `faraNume()` il scoate din text inainte
de numaratoare. Si Yenbuba e **pe Kri**, nu pe Mansuar - asociatia o scrie in titlul
paginii ei; scosesem gresit 228 de pareri din Kri.

## Numaratoarea de cuvinte alege locul gresit. Se citesc propozitiile (2026-12-30)

Intr-o singura zi, aceeasi greseala de trei ori, si de fiecare data Mihai a fost cel
care a prins-o, intrebind "de ce" pina cind m-am uitat.

1. **Am numarat laudele pentru apa limpede pe zone.** Gam est iesea de 16 ori peste
   Kri. Dar 9 din cele 11 pareri erau de la **o singura pensiune**, Yenros. Nu era o
   diferenta intre zone, ci intre pensiuni.
2. **Am numarat plingerile despre curent.** Kri avea 12, Gam est zero. Citind cele 60
   de propozitii despre curent de pe Kri, **aproape toate sint despre scufundari cu
   butelie, cu instructor, la locuri de scufundari** - nu despre intratul in apa de
   pe plaja, care e tot ce il intereseaza pe Mihai.
3. **Am numarat animalele mari pe pensiuni.** Tanjung Mansuar iesea prima din toata
   comparatia, 14 pareri din 82. Citind propozitiile: **animalele alea sint vazute in
   iesirile cu barca**, iar oaspetii scriu chiar ca reciful din fata pensiunii e
   "saracacios". Numaratoarea nu face diferenta intre ce vezi de pe plaja si ce vezi
   la o ora cu barca.

Si cuvintele insele mint: la cazarile de pe Kri, majoritatea propozitiilor care
contin "water" sint despre **apa de la dus si apa de baut** ("apa de la dus de multe
ori nu curge"), nu despre mare.

**Regula: o numaratoare de cuvinte e buna doar ca sa aleg ce sa citesc, niciodata ca
sa dau un verdict.** Inainte sa recomand un loc pe baza unui numar, citesc
propozitiile din care s-a facut numarul si verific trei lucruri: vin de la mai multe
surse sau de la una singura; sint despre lucrul intrebat sau despre altceva cu acelasi
cuvint; si s-au intimplat acolo unde conteaza sau in alta parte. Daca nu pot pune
citatul linga afirmatie, afirmatia nu se publica.

## Fara Boeing: spre Sorong se zboara cu Batik (2026-12-30)

Mihai, dupa ce a aflat ca Garuda zboara cu Boeing 737-800: *"nu e okay cu boeing vreau cu celalalt zbor"*.

**Hotarare:** Batik ID7797, joi 4 februarie, 00:30 - 06:30, Airbus A320, 20 kg, 539 euro pentru amindoi. Inlocuieste
Garuda din sectiunea urmatoare. **Regula:** la orice zbor propus scriu tipul avionului, nu numai compania si pretul.
Zborul Sorong - Bali din 21 februarie e tot Boeing la singurul direct (Garuda); daca nu-l vrea nici acolo nu a spus inca.

**Platit pe 30 decembrie 2026.** Mihai: *"am platit biletul pe tiket.com gata"*. La plata scria 10.640.760 rupii = 540 euro.
Biletul de dus nu se mai compara si nu se mai propune altul. Despre intoarcere a zis: *"nu ma intereseaza intoarcerea acum"*.

## Zborul spre Sorong: cel de joi dimineata (2026-12-30)

Mihai, pe 30 decembrie: "ca si concluzie mergem cu zborul de joi, sa ajungem joi
dimineata". Deci **Garuda, direct, 540 euro pentru amindoi, 23 kg cala de om**,
aterizare joi 4 februarie la 06:20.

Cel de noapte cu Sriwijaya era 375 euro, cu 165 mai ieftin, dar ajungea vineri
dimineata si lua o zi din calatorie. Ziua cistigata se duce pe prima oprire, care are
acum sapte nopti in loc de sase.

Despre avioane el a intrebat anume de MAX. Niciuna din cele patru variante nu e MAX:
Garuda si Lion zboara 737-800, Batik zboara Airbus A320, iar Sriwijaya n-a avut
niciodata MAX. Accidentul cu MAX a fost al Lion Air, JT610 din 2018.

## Daca citesc, citesc tot. Altfel aleg eu raspunsul (2026-12-30, aceeasi zi)

Regula de mai sus zice sa citesc propozitiile in loc sa numar cuvinte. Am facut-o,
si am gresit in celalalt fel.

Despre Tanjung Mansuar am citit **primele cinci propozitii** pe care mi le-a scos
scriptul, am vazut doua care spuneau ca reciful din fata e slab, si am scris pe
pagina ca e "saracacios". Mihai a intrebat: "stai ca inainte ziceai ca pe mansuar era
o pensiune cu review-uri f bune legata de pesti de ce nu acolo ?"

Le-am citit atunci pe toate cele 69 care pomenesc reciful. **Paisprezece spun ca e
bun, opt ca nu e.** Alesesem opt, si pe celelalte paisprezece nu le vazusem niciodata,
fiindca scriptul imi arata `.slice(0,5)`. Printre ele erau exact lucrurile care
conteaza pentru el: trepte de beton care coboara in mare, deci se intra la orice
maree, si singura parere din toata cercetarea care spune pe fata ca reciful e "bun
pentru incepatori".

**Regula: cind trec de la numarat la citit, citesc toate propozitiile, nu primele
cite imi incap pe ecran, si le numar pe cele pro si pe cele contra inainte sa scriu
un verdict.** Un `slice(0,5)` intr-un script de cautare e o alegere pe care o face
scriptul in locul meu, si o alegere ascunsa. Daca sint prea multe ca sa le citesc pe
toate, asta se scrie in raspuns, nu se trece sub tacere.

Si cind o parere e foarte proasta, **caut raspunsul gazdei** sub ea. Aici il lamurea
pe tot: reciful de linga mal e stricat de o furtuna, iar partea buna incepe mai
incolo. Nici parerea, nici respingerea mea nu spuneau asta.

**Corectare, aceeasi zi:** cifrele "paisprezece" si "opt" si treptele de beton nu sint despre
Tanjung Mansuar. Vezi "Parerea de pe pagina unui loc poate fi despre alt loc", mai jos. Regula ramine.

---

## Lista pe care o fac eu din etichete nu e lista. Fiecare lucru isi spune singur unde e (2026-12-30)

Mihai: *"poti repeta acest proces cu toate pensiunile in mansuar si kri sa fiu sigur ca nu ai
gresit sau omis vreo pensiune okay, si ai cautat si pe booking sau alte surse ?"*

Bine ca a cerut. Grupasem pensiunile pe insule dupa etichete dintr-un snapshot vechi
("North coast", "South coast", "West end") si iesisera trei feluri de greseli deodata:
Ransiwor si Blacktip stateau in tabelul lui Mansuar desi sint pe Pulau Ransiwor, Merpati
la fel desi e pe Pulau Merpati, iar de pe Kri lipseau Delvin, Lumba Lumba, Mangkur Kodon
si Yenbuba. Kri are 17 pensiuni si Mansuar 9, nu cite credeam eu.

**Nici lista oficiala pe insula a site-ului nu e completa** - pe pagina `/location/kri/`
lipsesc patru care scriu Kri in titlul propriei pagini. Deci nicio lista gata facuta nu
tine loc de verificare.

Regula: cind grupez lucruri pe un criteriu (insula, cartier, marca), **iau criteriul din
pagina fiecarui lucru in parte**, nu dintr-o lista sau o eticheta de altundeva. Pentru
pensiuni, din titlul paginii: *"Delvin Homestay: Raja Ampat accommodation **on Kri Island**"*.
Lista verificata asa sta acum in `tools/raja-ampat/recif.js`, cu data.

---

## Putine pareri inseamna ca e noua, nu ca e proasta (2026-12-30, aceeasi zi)

Mihai: *"poate unele pensiuni sunt mai noi si de asta au pareri mai putine dar poate sunt
mai faine"*.

Avea dreptate. Clasasem dupa numarul de pareri si lasasem sase pensiuni complet pe dinafara
fiindca n-aveau niciuna in ce strinsesem eu. Citite paginile lor: Moana are cinci pareri,
toate bune, sta linga pontonul Sawandarek - locul pe care oaspetii altor pensiuni il numesc
cel mai bun la care au facut snorkel - si costa 65 de euro. N-o avusesem in nicio comparatie.

Regula: inainte sa las deoparte ceva fiindca are putine pareri, **citesc de cind exista** si
caut un semn care nu depinde de vechime. La pensiuni, asociatia pune pe pagina fiecareia,
la *Features*, eticheta "Good house reef" - semnul ei, nu al oaspetilor - iar la Tanjung
Mansuar si Nyanderos nu o pune, ceea ce se potriveste exact cu parerile lor impartite.
Si verific pe Booking: Moria are acolo 28 de pareri, nu 10, iar Nyanderos are 4 desi pe
site-ul asociatiei n-are niciuna.

Si inca ceva gasit acolo: **Booking vinde si pensiuni pe care asociatia le-a scos** cu
scrisul "pensiunea nu indeplineste standardele" (Mambetron). Booking nu verifica
nimic; asociatia verifica.

---

## Parerea de pe pagina unui loc poate fi despre alt loc (2026-12-30, aceeasi zi)

Mihai: *"sigur si pe celelalte insule nu ai gresit ?"* Gresisem, si pe cea despre care eram cel mai sigur.

Pe site-ul asociatiei, pagina lui Tanjung Mansuar arata si parerile lui Meos Ambower, o pensiune de
pe alta insula: 55 de pareri copiate, fata de 26 ale ei. Treptele de beton care coboara in mare si
"bun pentru incepatori" erau despre Meos Ambower. Le publicasem ca motiv sa doarma la Tanjung Mansuar,
unde reciful din fata e de fapt slab. La fel erau amestecate inca patru perechi de pagini.

**Regula: inainte sa citez o parere, verific ca e despre locul acela.** Caut acelasi text si pe alte
pagini. Daca apare de doua ori, originalul e cel cu numarul comentariului mai mare, potrivit cu data lui.
Pentru Raja Ampat o face `tools/raja-ampat/pareri-curate.js`; citatele se iau numai din fisierul lui.

**Si nu scriu "singura", "niciuna" sau "nimeni" fara o cautare in toate datele, facuta in acelasi pas.**
Scrisesem ca Delvin e singura cu o propozitie despre inotatori obisnuiti, si taiasem fraza urmatoare din
aceeasi parere: "incepatorii sa-si puna labe". La fel, media stelelor ascunde plingerile: multi scriu
fara sa dea stele, deci plingerile se cauta in text.

## Lista de cazari din Raja Ampat, aleasa de Mihai (2026-12-31)

**Schimbata in aceeasi zi pentru Gam, vezi "Gam si Kri dupa pareri" mai jos.** Mihai: *"Da, lista asta"*, la lista: Yenanas Paradise 4-8 februarie, Lumba Lumba 8-11, Mares 11-14, Sawedi 14-16.
Inlocuieste Brar (plina in noaptea de 8 februarie) si Gloria Dive (termenul de plata a trecut pe 29 decembrie).
Cererile le trimite el. Calendarele se citesc din nou cu `node tools/raja-ampat/calendare.js` inainte de fiecare cerere.

## Pe ce coasta e o pensiune se citeste din pagina ei (2026-12-31)

Mihai: *"si legat de Lumba Lumba nu este in partea de nord la kir"*. La verificare a iesit ca Warahnus, data de mine ca varianta pe nord, e tot pe sud.
Coasta scrie in linia de sus a paginii de pe stayrajaampat.com (Kri » South coast / North coast). Se citeste de acolo inainte de a o scrie.
Pe nord: Bin Meos, Delvin, Junior, Byuk Beya, Lukson, Brar, Moria. Pe sud: Lumba Lumba, Warahnus, Turtle.

## Compararea pensiunilor se face pe toate, dupa pareri (2026-12-31)

Mihai: *"sigur ai verificat toate pensiunile din aceste zone acum ca zici ca ai omis"* si *"nu sa verifici locurile libere ci review-urile care sunt mai bune"*.
Lista vine din doua surse: site-ul asociatiei si Google Maps. Kalma, Paparisa, Eddo si Seahorse sint numai pe Google si lipseau din toate topurile.
Intii parerile (nota, cite, cit de noi, ce scriu rau), locurile libere abia la urma.

## Gam si Kri dupa pareri (2026-12-31)

Mihai: *"modifica ambele si cea de pe gam si cea de pe kri"*, dupa ce i-am recomandat Tapor Aikos in locul lui Yenanas si Paparisa in locul lui Lumba Lumba.
- **Gam: anulat in aceeasi zi, ramine Yenanas, vezi "Apa bate nota" mai jos.** Fusese Tapor Aikos, 200 euro, barca Waisai 51 euro, barca spre Kri 41 euro (lista lor 2026-2027).
- Kri 8-11 februarie: Paparisa e plina pe 9 si 10 februarie (calendarul ei, citit pe 31 decembrie). Pina alege altceva, ramine Lumba Lumba.

**Regula:** compar dupa pareri, dar inainte sa recomand o schimbare citesc si calendarul ei. Paparisa i-am recomandat-o fara sa ma uit, si nu se putea lua.

Mihai, despre calendare: *"nu stiu cat de mult sa am incredere in acel calendar daca nu arata corect cateodata"*.
Calendarul e numai un indiciu, si al Paparisei era actualizat ultima data pe 22 decembrie. Scriu mereu "apare plina" sau "apare libera in calendar", cu data; sigur e numai raspunsul gazdei.

## Apa bate nota (2026-12-31)

Mihai: *"pai de ce trebuie sa te tot verific sa nu faci greseli, nu zicea ca e mai bine in gam est si legat de apa"*, apoi *"deci tot yenanas ramanea cea mai buna vad"*.
Ii recomandasem Tapor Aikos dupa note si ventilator, desi pagina noastra spunea deja ca pe sudul insulei Gam curentul e tare la reflux.
Lista ramine: Yenanas (Gam est) 4-8 februarie, daca gazda confirma ventilatorul; Tapor Aikos e rezerva.

**Regula, inainte de orice recomandare de a schimba o cazare:**
1. Recitesc in `detalii-plan.html` si aici de ce a fost aleasa cea veche.
2. Compar in ordinea asta: apa din fata casei (curent, reflux, recif), ventilatorul, locul si barcile, abia apoi notele.
3. Daca varianta noua pierde la apa, o spun in prima propozitie si nu o recomand pe baza notelor.
4. Verific calendarul ei.

## Toate pensiunile de pe Kri, verificate la fel (2026-12-31)

Mihai: *"de ce nu e mai bine in nord ?"*, apoi *"asta tot iti ziceam ca tot gresesti la cazari ca nu ai verificat toate si nu inteleg de ce"*.
Greseala: comparasem notele tuturor, dar apa, ventilatorul si zilele libere le verificam numai la cele deja alese. Apoi am laudat Junior inainte sa-i citesc parerile de pe Google.

**Regula:** cind recomand o cazare, trec toate cele libere din zona prin aceleasi verificari, in acelasi pas: calendar, apa, ventilator, parerile rele de pe site-ul asociatiei si de pe Google. Abia apoi numesc una. Ce n-am citit scriu "necitit".

Libere in calendar in toate noptile de 8, 9 si 10 februarie 2027: 16. Nota asociatiei e media notelor din 2025-2026.

| Pensiune | Coasta | Euro/noapte | Asociatie | Google | Ventilator | Ce o trage in jos |
|---|---|---|---|---|---|---|
| Lumba Lumba | sud | 65 | 4,59 (17) | 4,1 (85) | da | sobolani, plastic adus de curent |
| Turtle | sud | 95 | 4,71 (41) | 4,9 (121) | da | trei pareri despre camere date altcuiva; recif "okay" |
| Byuk Beya | nord | 57-71 | 4,31 (13) | 4,6 (45) | necunoscut | sobolani in 6 din 17 pareri |
| Lukson | nord | 59 | 4,83 (6) | 4,1 (20) | da, un oaspete | ciini care latra si intra in camera (2 din 5, decembrie 2026) |
| Junior | nord | 65 | 4,62 (13) | 4,2 (37) | da | gazde reci (Google, decembrie 2026), baie comuna; sobolani in pat si un oaspete scos dupa doua nopti, dar "a year ago" pe Google; in decembrie 2026 un oaspete scrie ca n-a vazut niciunul |
| Moria | nord | 83 | 4,25 (8) | 3,9 (20) | da | camere date altcuiva in februarie si martie 2026 |
| Delvin | nord | 48 | 4,63 (16) | 4,0 (82) | da | murdarie, sobolani, camere date altcuiva in februarie 2026 |
| Bin Meos | nord | 59 | 3,00 (2) | 3,9 (11) | da, un oaspete | murdarie, sobolani |
| Firdas | sud | 71-83 | 4,57 (7) | 4,1 (26) | necunoscut | sobolani ziua, bani ceruti de doua ori pe barca |
| Warahnus | sud | 60 | 4,20 (25) | 4,4 (118) | da | sobolani in sala de mese (noiembrie 2026) |
| Gibran | sud | 59-77 | 3,43 (7) | 4,2 (64) | da, un oaspete | camere date altcuiva, de mai multe ori |
| Iko | vest | 61 | 4,20 (15) | 4,2 (13) | da, toata noaptea | primire rece |
| Mangkur Kodon | vest | 54 | 4,60 (5) | 4,2 (48) | numai in unele camere | sobolani |
| Bongso | vest | 59 | 4,50 (4) | 4,1 (33) | da | oaspeti dusi pe alta insula (decembrie 2026), curent tare |
| Ransiwor | linga Kri | 71 | necalculat | 4,3 (33) | la cerere | gazde nepasatoare, dupa doi oaspeti din 2025 |
| Blacktip | linga Kri | 48 | necalculat | 3,2 (5) | necunoscut | saltea pe jos, mincare slaba |

Parerile de pe Google sint citite una cite una numai la Lumba Lumba, Lukson, Delvin, Warahnus si, in parte, la Junior; la rest am luat nota si numarul.

**Concluzie, dupa toate sursele (`docs/raja-ampat-pareri-toate-sursele.md`):** Turtle are cele mai bune note pe site-ul asociatiei, pe Google si pe Booking. Pe nord, Byuk Beya, daca gazda confirma ventilatorul. Mihai, 2026-12-31, dupa ce le-a vazut pe amindoua: *"nu pare diferenta mare intre ele"*. Ramine Lumba Lumba, mai ieftina cu 90 de euro.

## Cererea la Lumba Lumba e trimisa (2026-12-31)

Mihai: *"vreau sa trimiti request sa intrebi dar cu email-ul si cu numarul de whatsapp a lui Raluca"*. Trimisa pe site-ul asociatiei, pe numele Ralucai: 8-11 februarie 2027, o camera, doi adulti, 194 de euro. Site-ul a confirmat trimiterea; gazda n-a raspuns inca. Datele ei si numarul cererii stau numai in memorie, repo-ul e public.
- Mihai, dupa ce cererea plecase: *"ai trimis deja ?"*, *"nu trimite"*. Nu mai trimit nicio cerere fara un da al lui, spus pentru cererea aceea. Daca o pastreaza pe cea de la Lumba Lumba ramine de aflat; neplatita, cade singura.
- Mihai: *"dar de ce ai inceput cu lumba si nu cu primul de pe gam ?"*, *"cu numele meu vreau si numarul meu"*, *"si apoi la urmatoarea pensiune"*. Trimise in aceeasi zi, pe numele lui: Yenanas (4-8 februarie, bungalou pe plaja, 235 de euro, preluare din Waisai) si Mares (11-14 februarie, 159 de euro). **Regula:** cererile se trimit in ordinea calatoriei; inainte de fiecare ii spun pensiunea, zilele si pe numele cui e.
- Sawedi (14-16 februarie, bungalou cu baie, 141 de euro), dupa *"Da, trimite"*: trimisa tot pe 31 decembrie. Toate patru cererile din Raja Ampat sint plecate; niciun raspuns de la gazde inca.
- **2027-01-01, raspunsuri (e-mailurile lipite de Mihai):** Yenanas a confirmat 4-8 februarie (466 de dolari neozeelandezi, 235 de euro), Mares 11-14 februarie (315, adica 159 de euro), Sawedi 14-16 februarie (280, adica 141 de euro). Fiecare link de plata tine 48 de ore. Neplatite inca; Lumba Lumba n-a raspuns. Anulare cu banii inapoi, minus 30 de dolari neozeelandezi: pina pe 20, 27 si 30 ianuarie. Pagina de plata (Stripe) nu se deschide in panoul din aplicatie: nu reincerc, plateste Mihai.
- **2027-01-02, Lumba Lumba a confirmat (e-mailul lipit de Mihai):** 8-11 februarie, bungalou pe plaja cu baie, 384 de dolari neozeelandezi, 194 de euro, pe numele Ralucai. Link de plata valabil 48 de ore. Fara preluare; barca se plateste gazdei. Anulare cu banii inapoi, minus 30 de dolari neozeelandezi: pina pe 24 ianuarie. Toate patru sint confirmate, niciuna platita din ce stiu.
- **2027-01-02, linkul de plata de la Yenanas a expirat.** Mihai: *"am vrut sa iau pentru yenanas dar linkul nu mai e activ"*, apoi *"atunci vreau la yenanas sa primesc un nou link trimite"*. Cerere noua trimisa in aceeasi seara: 4-8 februarie, bungalou pe plaja, 236 de euro, preluare din Waisai. Site-ul cere cerere noua dupa expirare. La fel la Sawedi, dupa *"la Sawedi  este inactiv"*: cerere noua, 14-16 februarie, bungalou cu baie, 142 de euro, fara preluare. **Regula:** cele 48 de ore curg de cind pleaca e-mailul, nu de cind mi-l lipeste Mihai; cind vine un link, ii spun sa plateasca in aceeasi zi.
- **2027-01-02, Mares platita (e-mailul lipit de Mihai):** 11-14 februarie, bungalou pe apa, 315 dolari neozeelandezi, 159 de euro. Despre drumul Fam - Mansuar din 14 februarie, Mihai: *"duminica ei nu cred ca fac transfer"*, apoi *"Vreau sa ai intreb daca ne duc duminica la mansuar"*. Pe Fam ziua de odihna e duminica (un transfer la Kri s-a facut totusi, la 13:00, mai 2025); la Sawedi e simbata, scrie pe pagina lor. Asociatia spune: transferul se cere gazdei de la care pleci, iar daca nu poate, celei la care ajungi.
- **2027-01-02, Lumba Lumba platita (e-mailul lipit de Mihai):** 8-11 februarie, 384 de dolari neozeelandezi, 194 de euro, pe numele Ralucai. Platite: Lumba Lumba si Mares. Yenanas si Sawedi asteapta linkuri noi.
- **2027-01-02, pagina Raja Ampat refacuta cu tot ce se stie.** Mihai: *"sa updatezi pagina de pe github de html cu ce mai ai"*. Noi: sectiunile `#duminica` (Fam - Mansuar duminica 14 februarie) si `#misool-raspunsuri` (cine ce a raspuns). Pe Misool nicio pensiune nu e aleasa; ordinea e vasul, apoi patul, apoi zborul spre Bali.
- **2027-01-02, intrebari pentru pensiunile platite.** Mihai: *"vreau pentru maine sa trimit mesaje la noile cazari platite legat de transfer si de mancare vegetariana pentru ralu si poate legat de ventilator"*. La Mares, doi oaspeti vegetarieni scriu in februarie 2026 ca a patra zi nu mai puteau vedea oua: se cer tofu, tempeh si legume dinainte. La Lumba Lumba, vegani si vegetarieni sunt multumiti (ianuarie si noiembrie 2026), dar curentul e numai intre 18 si 24 (noiembrie 2026).
- Yenanas are trei feluri de camere la acelasi pret; formularul o alegea pe prima, care nu e pe plaja. Citesc felul camerei inainte sa trimit.
- Formularul n-are loc pentru mesaj: intrebarile (ventilator, curent, barca) se pun separat, prin formularul de contact al asociatiei.
- Linkul de plata vine pe e-mail si tine 48 de ore; neplatita, cererea cade singura.
- Formularele completate in panoul din aplicatie se golesc cind panoul se inchide: le recitesc inainte sa spun ca sint completate.

Mihai, 2027-01-01, cu poza unui afis de vase: *"am primit asta acum si niste poze"*. Afisul (neoficial, fara data) scrie ca Terubuk, feribotul de stat, e in revizia anuala in februarie. Deci nu mai propun intrarea pe Misool luni 15 si nici trei nopti acolo; ramin Fajar Indah marti 16 si vineri 19. Ora de plecare e 17:00 intr-un orar si 22:00 in celalalt: de confirmat cu vasul, iar pina atunci se ajunge in port inainte de 16:00. Datele: tools/snapshots/misool-orar-afis-primit-2027-01-01.json.

Mihai: *"de ce nu revie-urile toate de pe site-ul ramja si de pe booking si google tot ce ai impreuna"*. **Regula:** nu compar pensiunile dintr-o singura sursa. Pun alaturi asociatia, Google si Booking, cu numarul de note, si caut pagina de pe Booking dupa numele pensiunii, fiindca lista de cautare le ascunde pe cele fara camere libere.

Mihai: *"cand a fost la junior ..."*. Scrisesem plingerile fara data, desi erau vechi de peste un an. **Regula:** orice plingere poarta data ei, iar cele recente cintaresc mai mult decit cele vechi.
