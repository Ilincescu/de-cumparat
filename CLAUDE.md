# de-cumparat: harta repo-ului (pentru Mihai si pentru Claude)

Repo-ul si pagina publicata (https://ilincescu.github.io/de-cumparat/, GitHub Pages din `main`)
tin cautarile si cumparaturile lui Mihai: case si apartamente in Sibiu, masini, biciclete,
excursii si alte lucruri de cumparat. Totul in romana.

## Citeste mai intai

1. **`REGULI.md`**: regulile proiectului, fiecare nascuta dintr-o greseala prinsa de Mihai.
   Contin si criteriile de cautare (sectiunea "Ce cauta Mihai"). Nu le reface din memorie.
2. Acest fisier, pentru unde se afla ce.

## Unde e ce

| Ce | Unde |
|---|---|
| Regulile, criteriile, hotararile lui Mihai cu data | `REGULI.md` |
| Pagina principala, paginile tematice | `index.html`, `oltetului-199.html`, `oltetului-amenajare.html`, `casa-tiglari.html`, `berzelor.html`, `top-masini.html`, `weekend-nasi.html`, `primavara-2027.html` (cautarea), `raja-ampat-bali-2027.html` (excursia hotarata), `praga.html`, `black-friday.html`, `comparatie.html`, `istoric.html`, `poze.html` |
| Date publicate pe site | `date.json`, `masini.json`, `azi.json`, `dorinte.json`, `favorite.json`, `biciclete.json`, `arhiva.json`, `istoric-*.json` |
| Scripturi (scanare, publicare, verificare) | `tools/` |
| Instantanee de date brute, cu data in nume | `tools/snapshots/` |
| Ce a respins deja Mihai | `tools/respinse.json` |
| Anunțuri care sunt aceeași casă, dovedit pe poze, dar pe care gruparea automată nu le prinde; la `nu`, anunțurile altor case pe care gruparea le lipește greșit de ea | `tools/aceeasi-casa.json` |
| Docs pe subiecte (cumparaturi non-imobiliare etc.) | `docs/` |
| Skill-uri locale | `.claude/skills/` |

## Cum se lucreaza (pe scurt, detaliile sunt in REGULI.md)

- **Dovada inainte de afirmatie.** Pentru case: `node tools/verifica.js <ID>` inainte sa scriu ceva.
- **Update zilnic:** `node tools/update.js` (scaneaza, publica in `date.json`, face commit si push).
- **Livrare:** nimic nu e gata pana nu se vede publicat. Recitesc pagina publicata si arat valoarea noua.
- **Linkuri:** fiecare rand de tabel are linkul direct la anunt/produs, niciodata o pagina de cautare
  sau de categorie. Daca nu am link direct scriu "fara link direct".
- **Raspuns scurt, verdictul primul.**
- **Ce am cautat si nu am gasit scriu "-", nu inventez.**
- OLX da 403 la cereri directe (curl): se citeste cu Playwright.
- Din containerul cloud sunt blocate eMAG (captcha 511 / 410), imobiliare.ro si Kayak (403), iar Facebook cere login. Pentru ele nu inventez date: spun ca sunt blocat si cer rularea de pe laptopul lui Mihai (`tools/update-zilnic.ps1` completeaza ce nu merge din cloud; `node tools/update.js --doar-browser` sare ce a citit deja cloud-ul azi).

## Cand Mihai imi spune ceva

Se salveaza **inainte de pasul urmator**, in acelasi turn si in acelasi commit cu ce face.
Pun cuvintele lui intre ghilimele, cu data, nu o parafraza. Fiecare lucru sta intr-un singur loc:
cel din care il citeste scriptul sau sesiunea care trebuie sa-l aplice. O pagina nu o citeste
niciun script, iar memoria nu o vad sesiunile din cloud.

| Ce imi spune | Unde il salvez | Ce rulez dupa |
|---|---|---|
| Respinge o casa, un apartament, o masina („e veche”, „nu are gradina”) | `tools/respinse.json`: id, ce e, zona, mpu, cuvintele lui si data (fara zona si mpu casa nu e recunoscuta cand revine cu alt anunt); plus randul din `Hotarari` din fisa casei | `node tools/azi.js --scrie`, push, recitesc topul de pe site |
| Schimba un criteriu („scoate demisol”, plafonul) | filtrul din `tools/azi.js`, plus o linie in `REGULI.md` la „Ce cauta Mihai” | `azi.js --scrie`, push |
| Un fapt despre o casa (de la agent, de la vizionare, din acte) | fisa casei din `docs/case/` (vezi mai jos); nota scurta in `favorite.json` doar daca trebuie s-o vada si Raluca pe site | — |
| Un numar care bate anuntul (mp utili, teren, curte libera din acte, de la agent, din releveu), chiar si o estimare a mea pe care Mihai o accepta | `tools/corectii.json` (cu sursa si data) si campul „Corectii pentru top” din fisa | `node tools/azi.js --scrie`, push, recitesc topul. In acelasi turn in care am aflat numarul, nu cand intreaba el |
| Cum sa lucrez sau sa scriu (stilul mesajelor, ce sa nu mai fac) | `REGULI.md` la proiectul asta; daca tine de orice proiect, `~/.claude/CLAUDE.md` si o memorie | — |

- Pe o pagina scriu „ai zis deja” doar langa o intrare care exista in `tools/respinse.json`.
- Ce n-are voie in repo (repo-ul e public: nume si telefoane de agenti, date din acte ale altor oameni) sta in memoria proiectului.
- Inainte sa inchid turnul rulez `node tools/verifica-text.js`. Iti arata orice casa scrisa ca respinsa care lipseste din `respinse.json`.

## Fisa fiecarei case: `docs/case/`

Tot ce am aflat despre o casa sta intr-un singur fisier, `docs/case/<cartier>-<strada sau descriere>.md`.
Formatul e in `docs/case/README.md`. Fisa se scrie de la prima cercetare si i se adauga un rand in
`Istoric` la fiecare lucru nou (anunt, pret, raspuns de la agent, vizionare, hotarare).
Nu se sterge nimic din ea, nici dupa ce casa e respinsa. `docs/case/index.md` le leaga pe toate.

## Cum adaug o cercetare noua

1. Documentul ei in `docs/<subiect>.md`: cerinta lui Mihai, data cautarii, criteriile, ce s-a cautat,
   tabelul cu rezultate (cu linkuri directe), ce a ramas pe dinafara si de ce, starea ("nu s-a cumparat nimic").
2. Datele brute in `tools/snapshots/<subiect>-<data>.json`.
3. Daca scriptul se refoloseste, in `tools/<subiect>/` cu un comentariu care spune din ce problema s-a nascut
   (regula "aceeasi secventa a treia oara devine tool").
4. O linie in tabelul "Docs" de mai jos.

## Docs

| Subiect | Fisier | Stare |
|---|---|---|
| Mini PC pentru televizor 4K si server 24/7 (OLX) | `docs/mini-pc-tv-server.md` | cautat 2026-11-22, nimic cumparat |
| Mini PC N150/N100, 16 GB / 512 GB, in stoc pe eMAG | `docs/mini-pc-emag.md` | blocat de captcha din cloud, 0 rezultate; de rulat de pe laptop |
| Mașini: lungimi pe model (criteriul „cam cât un Duster”), cum se ordonează topul de 3, ce am investigat | `docs/masini-modele.md`, datele în `lungimi.js` | făcut 2026-12-11, lungimi neverificate pe paginile sursă |
| Toate anunțurile de case din Gușterița, centralizat (text întreg, caracteristici, poze) | datele: `tools/snapshots/gusterita-anunturi-2026-12-10.json`; de citit: `docs/gusterita-case.md` (local, nu e în git) | strâns 2026-12-10, se reface cu `node tools/gusterita/anunturi.js` |
| Case din Șelimbăr (comună, în afara criteriilor): Storia, OLX, Lajumate, imobiliare.ro, Publi24 | `docs/selimbar-case.md`; se reface cu `node tools/selimbar.js --scrie`, datele în `tools/snapshots/selimbar-surse-2026-12-14.json` | 2026-12-14: 290 de anunțuri citite, 7 trec filtrele; Facebook și site-urile agențiilor necitite; imobiliare.ro și Publi24 nu au adus nimic nou |
| Unde am rămas: ce s-a făcut și ce așteaptă (case din Gușterița, mesaje de trimis), ca o sesiune nouă să continue fără istoricul conversației | `docs/unde-am-ramas.md` | scris 2026-12-11 seara; se rescrie la fiecare predare |
| **Cadou, nu se publică:** rucsac de călătorie pentru Raluca, carcasă de GoPro 3 și restul echipamentului | doar pe laptop, în `.gitignore`: `docs/rucsac-si-echipament-excursie.md`, `docs/rucsac-si-echipament-sectiune-pagina.html`, `tools/snapshots/echipament-excursie-*.json`. Regula e în `REGULI.md`, „Cadoul Ralucăi” | citit 2026-12-22 și 23; scos de pe site pe 2026-12-23, nimic cumpărat; rămâne de aflat dacă e Hero 3 sau Hero 3+ și cât are Raluca în înălțime |
| Grupul de case de pe Facebook, citit cartier cu cartier (Gușterița, Turnișor, Țiglari, Lupeni, Terezian, Lazaret, Arhitecților) | `docs/facebook-grup-case.md`, datele în `tools/snapshots/facebook-grup-2026-12-26.json`; pașii de citire în `tools/prompt-zilnic.txt`, pasul `g)` | citit 2026-12-26: 376 de postări, o singură casă necunoscută (Gușterița, 150.000 €) și aceea cu două corpuri; nimic adăugat în `date.json` |
| Toate cazările din Raja Ampat: 155 din directorul asociației (pe zone, cu păreri scrise, stele, preț, dotări) plus 133 de pe Booking cu prețurile pe 11–14 februarie 2027, comparate; plus blogurile și videoclipurile verificate | pagina `raja-ampat.html`; se reface cu `node tools/raja-ampat/cazari.js`, apoi `node tools/raja-ampat/detalii.js` (păreri scrise, din pagina fiecărei cazări), apoi `node tools/raja-ampat/scrie-pagina.js`; datele în `tools/snapshots/raja-ampat-cazari-2026-12-26.json` și `raja-ampat-booking-2026-12-27.json` | refăcut 2026-12-27: 44 de cazări sunt pe amândouă canalele, 27 mai ieftine pe Booking; pe Kri niciuna dintre cele 17 ale asociației nu e pe Booking. **Numărul din listă („8 ratings") sunt stelele, nu părerile** — părerile scrise se iau din pagina fiecărei cazări. Prețurile de pe Booking sunt din contul lui Mihai, deci cu reducerile Genius |
| Câte camere libere are fiecare pensiune din plan și din rezerve (Gam, Kri, Fam, Mansuar), noapte cu noapte, în februarie 2027. Mihai, 2026-12-31: „sa salvezi ce cauti acum in calendare ca ai mai facut asta doar” | se reface cu `node tools/raja-ampat/calendare.js` (spune și ce s-a schimbat); datele în `tools/snapshots/raja-ampat-calendare-<data>.json` | citit 2026-12-31: Brar (Kri) e plină în noaptea de 8 februarie, deci nu mai merge pe 8–11; Lumba Lumba are 2 din 4. Yenanas, Gloria Dive, Saubaryam, Mares și Sawedi sunt libere pe zilele din plan. **Se rulează din nou înainte de orice cerere de rezervare** |
| Pensiunile de pe Kri, Mansuar și Gam, cu părerile lor curățate de cele copiate de la alte pensiuni, și topul pentru 4–11 februarie | pagina `raja-ampat.html`, secțiunea `toate-pensiunile`; se reface cu `node tools/raja-ampat/pareri-curate.js`, apoi `node tools/raja-ampat/recif.js kri` (sau `mansuar`, `gam`); datele în `tools/snapshots/raja-ampat-pareri-curate-2026-12-30.json`, `raja-ampat-recif-<insula>-2026-12-30.json` și `raja-ampat-booking-kri-mansuar-2026-12-30.json` | citit 2026-12-30: 17 pe Kri, 9 pe Mansuar, 30 pe Gam. Top: Yenanas Paradise (Gam, 59 €), Lumba Lumba, Warahnus, Turtle, Delvin (toate pe Kri). Nicio cerere trimisă. Celelalte insule sunt numărate (159 de pensiuni în total), dar părerile lor nu au fost curățate. **Părerile lui Tanjung Mansuar de pe site sunt amestecate cu ale lui Meos Ambower** |
| Parerile despre 20 de pensiuni (cele 16 de pe Kri libere pe 8-11 februarie, plus Yenanas, Tapor Aikos, Mares, Sawedi) de pe site-ul asociatiei, Google si Booking, puse impreuna, cu ce e liber pe Booking | `docs/raja-ampat-pareri-toate-sursele.md`, datele in `tools/snapshots/raja-ampat-booking-pensiuni-2026-12-31.json` | citit 2026-12-31: pe Kri, Turtle are cele mai bune note in toate trei; nicio cerere trimisa |
| Camere de supraveghere: 3 linkuri de la Dorin (Visivo 59,90 lei, Techstar P12, OLX 4 camere 150 lei). Cercetarea mai veche cu Reolink pe baterie e în `black-friday.html`, `#camera` și `#camera2` | `docs/camere-supraveghere-dorin.md`, date în `tools/snapshots/camere-dorin-2026-12-20.json` | citit 2026-12-20, nimic cumpărat; poze OLX necitite |
| Biletele de avion pentru Indonezia, februarie 2027: cele două zboruri interne (Jakarta → Sorong, Sorong → Bali), preț, orar, bagaj, pe tiket.com și Traveloka | `docs/bilete-avion-indonezia-2027.md`, datele în `tools/snapshots/bilete-avion-2026-12-27.json` | citit 2026-12-27: prețurile sunt neschimbate față de 24 decembrie, Garuda 272 € și 177 € de persoană. Biletul lung Turkish e cumpărat pe 22 decembrie, deci nu s-a mai comparat. Site-ul Garuda dă 403, Google Flights și Skyscanner neverificate |
| Un hotel in Sorong pentru noaptea dinainte de zborul spre Bali (varianta cu Misool la sfirsit), 8 hoteluri de pe Booking cu note, preturi si distanta pina la aeroport | `docs/hotel-sorong.md`, datele in `tools/snapshots/hotel-sorong-2026-12-29.json` | citit 2026-12-29 pentru 19-20 februarie 2027: Vega Prime 37 euro, 1 km de aeroport, e cel potrivit. Agoda nu s-a deschis, iar distanta pina la portul de pasageri nu scrie nicaieri |
| Cele doua zile din Sorong de la sfirsitul calatoriei: ce e de vazut in oras si daca merita iesit din el simbata | `docs/sorong-doua-zile.md`, datele in `tools/snapshots/sorong-2026-12-29.json` | citit 2026-12-29: insula Doom, faleza, parcul cu mangrove. Nu merita iesit la Waisai, fiindca duminica e o singura cursa care ajunge la timp la avion. Orele vin dintr-o singura lista turistica din iunie 2026, nu de la locuri |
| Orarul vaselor Sorong-Misool pe 21-31 decembrie 2026, citit din poza postarii din grupul StayRajaAmpat | datele in `tools/snapshots/misool-orar-decembrie-2026-12-29.json` | citit 2026-12-29 din Chrome (Facebook cere login). E cea mai noua sursa si acopera amindoua vasele. Fajar Indah pleaca marti la 17:00, nu la 22:00 cum scria afisul din noiembrie; Terubuk se intoarce marti la 23:00, nu la 20:00. Apare si KM Sabuk Nusantara 61, care nu era in tabel. Afisul primit pe 2027-01-01 (`misool-orar-afis-primit-2027-01-01.json`) scrie ca Terubuk e in revizie in februarie |
| Cele doua permise de Raja Ampat: cit costa, de unde se iau, si ce se poate lua online cind ghiseele statului sint inchise | `tools/snapshots/permise-raja-ampat-2026-12-29.json`; pe pagina, sectiunile `bani-taxe` si `sarbatori` din `raja-ampat.html` | citit 2026-12-29: cardul parcului (51 euro) se cumpara online pe kkprajaampat.id, deci nu are nevoie de ghiseu. Biletul judetului (51 euro) se ia de la ghiseul din portul Waisai, deschis 7 zile pe saptamina la 11:00 si 16:00 - dar sursa pentru "7 zile" e din iulie 2024 si nu spune nimic despre sarbatori |
| **Local, nu se publică:** ce spun călătorii din grupul de Facebook „Stay Raja Ampat” despre cazări și zone (43 de postări, 716 comentarii, cu link și dată), cu un tabel de concluzii pentru plan sus. Mihai, 2026-12-30: „salveaza comentariile si acestea local conteaza pentru a decide planul” | doar pe laptop: `docs/raja-ampat-grup-facebook.md`, exclus prin `.git/info/exclude` fiindcă are numele oamenilor; copie în clona principală | citit 2026-12-30 din Chrome-ul lui Mihai; căutarea Facebook arată doar o parte din postări. **De citit înainte de orice schimbare de cazare în Raja Ampat** |
| Ce scriu oaspetii pe Google Maps despre pensiunile de pe Misool | `tools/snapshots/misool-pareri-google-2027-01-01.json` | circa 30 de nume pe harta, parerile citite la treisprezece; pe Booking doar doua. Binyomat 5,0 din 11 note, cu recif la ponton si ventilator; Berdikari 4,6 din 35, cu aer conditionat, dar cu o plingere noua despre pretul barcii; Yalapale 4,6 din 37, cu bungalouri pe apa si aer conditionat, dar cu o plingere grava de acum un an; despre Soasiu nu exista nicio parere. Nimic rezervat |
