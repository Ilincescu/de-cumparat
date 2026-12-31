# Raport 31 dec 2026

**Rulare completa de pe laptop.** Iesire prin Digi (AS8708). `update.js` a mers pana la capat. Singura sursa cazuta a fost publi24 (403 la cereri directe); am citit-o apoi din browser.

**Din browser:**
- OLX case: 13 anunturi OLX, toate cu descriere. OLX chirii 2 camere: 63 (1 fara pret, 12 fara mp).
- imobiliare.ro chirii 2 camere: 605 (cat scrie in titlu). Case: 723 (cat scrie in titlu), `complet: true`, 280 pana in 250.000 €. Au mers 2 deschideri, apoi 403.
- Facebook case (cu cont): 25 de anunturi; cele din comune n-au fost deschise. Chirii: 100. Nicio descriere goala la cele deschise.
- Grupul de case de pe Facebook: 703 postari diferite (ieri 236), 167 de vanzare sub 250.000 €, 12 cu link propriu. Cea mai noua casa: 29 decembrie.
- publi24: 289 de case, 51 trec filtrele, 20 noi in lista. Niciuna nu a intrat in top.

**Capcane prinse:**
1. Tiglari, zona Record, 210.000 € (https://www.imobiliare.ro/oferta/casa-individuala-de-vanzare-sibiu-tiglari-3-camere-262683078), locul 3, ramasa ieri cu pozele nevazute: 10 din 10 poze vazute, fara igrasie vizibila. Are o singura casa, plus o anexa de 40 mp, fosta macelarie. Curtea era trecuta gresit 363 mp, adica tot terenul; acum e ~307 mp, estimat, fara sa fie scazuta anexa.
2. Terezian, zona strazii Record, 225.000 €, 100 mp, teren 468 mp (https://listari.ro/oferta/casa-3-camere-cu-teren-468-mp-zona-strazii-recordterezian), gasita in grupul de Facebook si necunoscuta pana azi: tencuiala cazuta jos pe peretele bucatariei, tavanul baii patat si umflat. 17 din 38 de poze vazute. Respinsa.
3. Trei Stejari, Parcul Tineretului, 190.000 €, 56 mp (https://www.storia.ro/ro/oferta/casa-cu-335-mp-teren-in-zona-parcul-tineretului-IDJBRb), aparuta azi: e grupata cu "Casa tip duplex" de 190.000 € cu acelasi teren de 335 mp (https://www.storia.ro/ro/oferta/casa-tip-duplex-teren-335-mp-acces-auto-trei-stejari-IDHZQM). Nu e casa noua.
4. Strada Paris, 150.000 € (https://www.imobiliare.ro/oferta/casa-individuala-de-vanzare-sibiu-piata-cluj-mobilata-3-camere-276100610): descrierea spune teren in coproprietate cu inca doi proprietari. Iese.

**Reparat:** "singur in curte, 363 mp teren" nu mai e citit drept curte de 363 mp (`tools/surse-case.js`, `tools/azi.js`). Citirea publi24 din browser e in `tools/browser/publi24.js`. `facebook-grup-proceseaza.js` scrie acum postarile recente fara link, care nu intra singure in lista.

**Liste:** case 388 -> 408 (dupa publi24), apartamente 488 -> 493, masini 1.644, biciclete 25.

**Noi si disparute pe Storia:** 17 noi (casa din Trei Stejari apare de doua ori, restul apartamente si garsoniere), 12 disparute, intre ele casa D+P+Pod din Lazaret/Lupeni de 249.900 €.

**Preturi schimbate:**
- Gusterita, Celibidache 4, inca o copie: 223.700 -> 223.000 € (https://www.storia.ro/ro/oferta/casa-individuala-in-sibiu-110-mpu-teren-325-mp-4-camere-garaj-IDJ2iU). Cel mai mic pret ramane 222.900 €.
- Apartament 2 camere, zona Rahova: 99.000 -> 101.000 €.
- Inca doua anunturi cu diferente de 1 si 10 €.

**Top case (acelasi ca ieri):**
1. Gusterita, Celibidache 4 (vizionata pe 9.12), 104 mp utili, 222.900 € - https://www.storia.ro/ro/oferta/cas-de-vnzare-n-guteria-4-camere-curte-grdin-garaj-IDJfcc
2. Gusterita, langa Oltetului, 146 mp, teren 326 mp, 199.000 € - https://www.storia.ro/ro/oferta/cas-4-camere-guteria-sibiu-146-mp-teren-326-mp-IDI2JG
3. Tiglari, zona Record, 80 mp, teren 363 mp, 210.000 € - https://www.imobiliare.ro/oferta/casa-individuala-de-vanzare-sibiu-tiglari-3-camere-262683078

**Top apartamente (acelasi ca ieri):**
1. Tiglari / Lacul lui Binder, 40 mp, 65.000 € - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lacul-lui-binder-IDIp0J . Cele 8 poze vazute azi: fara igrasie vizibila, fara scara.
2. Lazaret, 36 mp, 54.000 € - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lazaret-IDBcBD . Cele 8 poze sunt identice cu cele arhivate; nu le-am revazut azi.
3. Centrul Istoric / Piata Cibin, 40 mp, 76.000 € - https://www.storia.ro/ro/oferta/apartament-in-sibiu-15-min-distanta-de-centru-pivnita-comision-0-IDIeUv . Cele 8 poze arhivate sunt neschimbate; nu am revazut azi niciuna din cele 17.

Pozele caselor de pe locurile 1 si 2 nu le-am revazut azi.

**Top masini:**
- MG ZS 2024, 21.200 km, 14.000 € (Iasi), nou in top - https://www.autovit.ro/autoturisme/anunt/mg-zs-ver-1-0-t-gdi-6mt-exclusive-ID7HRflg.html
- MG HS 2024, 58.000 km, 15.499 € (Satu Mare) - https://www.autovit.ro/autoturisme/anunt/mg-hs-ver-1-5t-gdi-aut-comfort-ID7HR8NW.html
- Mitsubishi ASX 2023, 26.223 km, 16.251 € (Pitesti) - https://www.autovit.ro/autoturisme/anunt/mitsubishi-asx-ID7HRcph.html
