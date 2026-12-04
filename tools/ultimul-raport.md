# Raport 4 dec 2026

**Rulare din cloud** (sarcina programata, fara laptop). Au lipsit **imobiliare.ro** (403 din cloud) si **Facebook Marketplace** (cere login din cloud), adica pasii b), c), e) si f), case si chirii. Verificarea VPN cu ipinfo.io a fost sarita: iesirea e prin Google Cloud.

**Surse citite:** Storia (case, apartamente, chirii), Autovit (plus dorintele si hibride.js), publi24, lajumate/homezz, agentiile, licitatiile si ANAF fara browser; OLX case si OLX chirii cu Playwright (script Node). Linkurile moarte au fost verificate.

**Din browser:**
- OLX case: doar **17** anunturi OLX (de obicei ~70), toate cu descriere. 16 in oras, 5 trec filtrele, 0 noi. Am verificat: paginile raspund 200 si au cate 40 de carduri, dar acum doar 1-2 pe pagina sunt anunturi OLX proprii (restul sunt copii Storia), iar OLX arata 256 de rezultate in total (pe 26 nov. erau 335). Pare o schimbare pe OLX, nu in scriptul de citire.
- OLX chirii: 112 (111 deschise), 75 intrate in chirii-externe.

**Liste:** case 438 -> 439, apartamente 593 -> 589, masini 1.203 -> 1.231, biciclete 25.
- publica.js (la reluare, vezi "Ce a picat"): 16 anunturi moarte scoase, 141 noi; curata.js a scos apoi 128 (date.json 1.156 -> 1.028).
- Linkuri: date.json 682 vii, 18 moarte, 333 incerte (lasate in lista); masini.json 653 vii, 563 moarte, 15 incerte; biciclete 8 vii, 14 moarte, 3 incerte.
- Surse fara browser: publi24 40 trec filtrele, 2 noi (acelasi anunt de doua ori: casa cu 3 camere si garaj, cartier Resita, 195.000 € - https://www.publi24.ro/anunturi/imobiliare/de-vanzare/case/case-vile/anunt/casa-3-camere-decomandate-garaj-cartier-resita/e11g7731dh4871dhe49i096228hd4h25.html); lajumate 26, agentii 8, 0 noi; licitatii si ANAF 0 case.
- Dorinte: Ford SUV verde 23 de anunturi (cel mai ieftin 19.850 €), MG EHS plug-in 20 (cel mai ieftin 14.980 €).

**Storia, 3 -> 4 dec:** 26 de anunturi noi, 50 disparute, 26 de preturi schimbate (snapshot 1.524 -> 1.508).
- **Pret scazut in top:** apartamentul la etajul 1 al unei case din Centrul Istoric (IDIZ4M), 72.900 -> **65.900 €**.
- **Dublura legata:** acelasi apartament a aparut a treia oara, ca IDJqq7, tot la 65.900 € si cu aceleasi 9 poze (hash identic, 9 din 9). L-am legat in date.json cu `"dup": "IDIZ4M"` si un warn (IDJo7J era deja legat pe 29 nov.), apoi am rulat `node tools/azi.js --scrie`.
- case: casa renovata cu 4 camere si garaj in Gusterita, 229.500 -> 223.700 €; casa cu 4 camere, 103 mp, 223.700 -> 222.900 €. Niciuna in top.

**Respinse azi: 0.**

**Poze din top:**
- **casa din Tiglari, Strada Varului, 125.000 €, comision 0 (locul 1)** - are acum 14 poze (ieri 13). Poza noua e **releveul**, care arata altceva decat anuntul:
  - **2 camere** (18,4 si 16,2 mp), nu 3 cum scrie agentia.
  - 74,6 mp "utili" la parter includ si un **garaj de 11,4 mp**, deci locuinta are cam 63 mp, plus o pivnita de 10,4 mp.
  - Restul: bucatarie de 11,4 mp, cu usa din camera de 16,2 mp; doua holuri (7,0 si 5,7 mp), o baie de 2,6 mp si un WC de 1,9 mp.
  - Ramane peste pragul de 50 mp utili, deci n-am scos-o, dar e mai mica decat pare.
  - Celelalte 13 poze, vazute ieri: fara igrasie vizibila, de renovat complet. Poza cu gradina e "editata cu AI".
  - https://www.storia.ro/ro/oferta/comision-0-casa-individuala-cu-curte-si-gradina-232-mp-str-varului-IDJpWv
- casa cu 2 camere din Gusterita, 77 mp, 145.000 € - 13 poze (aceleasi) - https://www.storia.ro/ro/oferta/casa-la-pret-de-apartament-in-gusterita-oportunitate-rara-IDFYSP
- casa cu 2 camere din Terezian (zona Marmelada), 90 mp, 180.000 € - 5 poze (aceleasi) - https://www.storia.ro/ro/oferta/cas-2-camere-de-vnzare-sibiu-terezian-90-mp-IDBsmy
- apartamentul din Tiglari, 30 mp, 49.990 € - 8 poze (aceleasi) - https://www.storia.ro/ro/oferta/apartament-de-vanzare-cu-2-camere-in-zona-tiglari-sibiu-IDJejJ
- apartamentul din Lazaret, 36 mp, 54.000 € - 8 poze (aceleasi) - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lazaret-IDBcBD
- **apartamentul cu 2 camere din Terezian, str. Rusciorului, parter, 46 mp, 78.000 € (nou in top)** - 7 din 7 poze, vazute la marime mare. Fara igrasie, fara scara interioara, fara subsol. Doua camere de locuit (living si dormitor), bucatarie separata cu masina de spalat si centrala pe perete (fisa scrie "incalzire urbana", de intrebat), baie cu dus. Renovat, se vinde mobilat. Agentie: Living Vision - https://www.storia.ro/ro/oferta/apartament-2-camere-de-vanzare-46-mpu-parter-terezian-sibiu-IDHGRd

Apartamentul din Centrul Istoric (IDIZ4M), acum la 65.900 €, a iesit de pe locul 3 dupa recalcularea de azi.

**Masini, top:** Sandero Stepway ECO-G 120 Extreme 2026, 5 km, Sfantu Gheorghe, 16.900 €; MG HS 1.5T-GDI Aut. 2024, 58.000 km, Satu Mare, 15.499 €; Sandero Stepway 2022, 50.000 km, Iasi, 10.700 €.

**Ce a picat:**
- `node tools/scan.js storia`, in update.js: `EROARE: cautare status 500` (Storia a raspuns 500 la cautare; pas optional, update.js a continuat fara snapshot Storia de azi). L-am rulat o data separat dupa update.js si a mers: 256 de case si 1.252 de apartamente in oras, snapshot storia-2026-12-04.json cu 1.508 anunturi. Apoi am refacut, in ordinea din update.js, pasii de dupa scanare: publica, curata, marcheaza-dubluri, piata-case, oferte-tari, istoric, azi si arhiva. Toate au mers.
- OLX case: mult mai putine anunturi decat de obicei (vezi sus).
- imobiliare.ro si Facebook n-au fost citite si raman in ultima-rulare.json ca lipsa_browser. Tot acolo, update.js a trecut `tools/scan.js storia` la "esuate", dar scanarea a fost refacuta cu succes.

## Completare de pe laptop (4 dec, 08:25-09:00)

Iesirea e prin Digi (AS8708), nu prin VPN-ul Visma. `node tools/update.js --doar-browser`: case 439 -> 440, apartamente 589, ultima-rulare.json fara esuate si fara lipsa_browser.

| Sursa | Ce a adus |
|---|---|
| imobiliare.ro case | 727 de anunturi, 270 sub 250.000 €, **1 nou**: casa cu 3 camere si garaj din Resita, 195.000 € - e aceeasi casa ca IDIxDs, legata ca dublura. 0 anunturi deschise: 403 deja dupa 22 + 25 de cereri |
| imobiliare.ro chirii | 634 de anunturi, 591 intra in calculul chiriei |
| Facebook case | 30 de carduri, 25 de case, 25 cu descriere (cu cont), 0 noi |
| Facebook chirii | 103 anunturi (ieri 38), toate cu descriere, 23 intra in calcul (restul n-au suprafata scrisa) |
| OLX, refacut pe laptop | 17 case (la fel ca in cloud, doar 7 pagini de rezultate), 112 chirii, 75 in calcul |

- **Topul:** aceleasi 3 case. La apartamente a intrat **apartamentul cu 2 camere de langa Lacul lui Binder, Tiglari, parter, 38 mp, 58.400 €** - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lacul-lui-binder-IDIp0Z
  - 6 din 6 poze vazute. Fara igrasie, fara scara interioara, nu e demisol. Renovat recent (parchet, calorifere noi), baie cu faianta noua.
  - Doua camere cu geam si calorifer, dar a doua e ingusta (cam 2 m latime, are frigiderul in ea). Fara releveu. Descrierea: nedecomandat, hol, living, dormitor, baie, bucatarie separata, centrala proprie, bloc din 1977.
- **Reparat:** `verifica.js` salva 0 poze la anunturile Storia: pagina da acum pozele doar in campul `url`, iar scriptul citea `medium`/`large`. Aceeasi citire era si in `arhiva.js`, `dubluri.js` si `scan.js`; am adaugat `url` in toate patru. Dupa reparatie arhiva.js a luat poze la inca 15 anunturi (fara poze: 21 -> 6).
