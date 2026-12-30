# Raport 30 dec 2026

**Rulare completa de pe laptop.** Iesire prin Digi (AS8708). `update.js` a mers pana la capat, `tools/ultima-rulare.json` nu are nimic esuat. Un singur lucru a ramas neverificat: pozele casei de pe locul 3 (vezi mai jos).

**Din browser:**
- OLX case: 14 anunturi OLX, toate cu descriere.
- OLX chirii 2 camere: 66 de anunturi (53 cu mp scris), 1 fara pret; pagina 17 a fost iar pagina 1.
- imobiliare.ro chirii 2 camere: 610 anunturi (cat scrie in titlu), pagina 22 a dat 404. 2 fara pret, 1 fara mp.
- imobiliare.ro case: 724 de anunturi (cat scrie in titlu), marcat `complet: true`; 279 pana in 250.000 €. Au mers 3 deschideri, apoi 403 pana la final.
- Facebook case (cu cont): 33 de anunturi; cele din comune n-au fost deschise. Chirii: 111. Nicio descriere goala la cele deschise.
- Grupul de case de pe Facebook: 236 de postari diferite (ieri 485), 53 de vanzare sub 250.000 €, 12 cu link propriu. Nicio postare mai noua de 28 decembrie.

**Capcane prinse, toate pe locul 3, una dupa alta:**
1. Lazaret, 170.000 € (https://www.imobiliare.ro/oferta/casa-individuala-de-vanzare-sibiu-lazaret-3-camere-275493759), casa ramasa ieri cu pozele nevazute: igrasie pe hol, tencuiala cazuta, mucegai in bucatarie, sobe. 12 din 19 poze vazute. Respinsa.
2. Sub Arini, 225.000 € (https://www.imobiliare.ro/oferta/casa-individuala-de-vanzare-sibiu-sub-arini-3-camere-276201301): copiile de pe Storia spun demisol si 52 mp reali, nu 104. Iesita.
3. Selimbar, 182.900 € (https://www.facebook.com/groups/673147667311690/posts/1795097015116744/): triplex, intrat de doua ori. Iesit, dublura stearsa.
4. Turnisor, 85.000 € (https://www.imobiliare.ro/oferta/casa-individuala-de-vanzare-sibiu-turnisor-mobilata-2-camere-276147340): copia stearsa de pe Storia spunea "Curte comună cu încă 2 proprietari". Iesita.
5. Lupeni, 66 mp, 180.000 € (https://www.storia.ro/ro/oferta/casa-2-camere-cu-gradina-si-pivnita-lupeni-sibiu-IDJAse): parterul e curat, dar in pivnita tencuiala e cazuta pana la caramida si peretii au pete jos (pozele 14, 15, 16 din 17, toate vazute). Respinsa, cu tot cu copia de pe imobiliare.ro.

**Reparat in `tools/azi.js`:** un anunt de pe alt site se leaga acum de cel de pe Storia cand pretul, suprafata si terenul sunt identice, chiar daca e scris alt cartier; asa trec pe el demisolul si curtea comuna. Se citeste si descrierea arhivata a copiilor sterse.

**Liste:** case 389 (389 ieri; una stearsa ca dublura dupa rulare), apartamente 487 -> 488, masini 1.628, biciclete 25.

**Noi si disparute pe Storia:** 15 anunturi noi, toate apartamente. 12 disparute: 9 apartamente si 3 case (duplex Sura Mare 215.000 €, proiect de reabilitare in centru 199.000 €, Lazaret 4 camere cu garaj 209.900 €).

**Preturi schimbate:**
- Gusterita, Celibidache 4, doua dintre copii: 223.700 -> 223.000 € (https://www.storia.ro/ro/oferta/casa-cu-4-camere-teren-325-mp-si-garaj-sibiu-gusterita-IDIRWD). Cel mai mic pret ramane 222.900 €.
- Apartament la parter, Centrala: 97.000 -> 95.000 €.
- Apartament Vasile Aaron: 108.800 -> 107.990 €.
- Apartament ultracentral: 98.900 -> 98.700 €.
- Inca doua anunturi cu diferente de 1 €.

**Top case:**
1. Gusterita, Celibidache 4 (vizionata pe 9.12), 104 mp utili, 222.900 € - https://www.storia.ro/ro/oferta/cas-de-vnzare-n-guteria-4-camere-curte-grdin-garaj-IDJfcc
2. Gusterita, langa Oltetului, 146 mp, teren 326 mp, 199.000 € - https://www.storia.ro/ro/oferta/cas-4-camere-guteria-sibiu-146-mp-teren-326-mp-IDI2JG
3. Tiglari, zona Record, 80 mp, 363 mp teren, 210.000 € - https://www.imobiliare.ro/oferta/casa-individuala-de-vanzare-sibiu-tiglari-3-camere-262683078 . **Poze nevazute, descriere necitita:** imobiliare.ro a dat 403 de doua ori, la 9 minute distanta, si nu exista copie in arhiva sau pe Storia. Titlul spune "2 intrari, anexa", deci pot fi doua corpuri: de deschis din browserul obisnuit inainte de orice telefon.

**Top apartamente (acelasi ca ieri, pozele vazute in zilele trecute, nu azi):**
1. Tiglari / Lacul lui Binder, 40 mp, 65.000 € - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lacul-lui-binder-IDIp0J
2. Lazaret, 36 mp, 54.000 € - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lazaret-IDBcBD
3. Centrul Istoric / Piata Cibin, 40 mp, 76.000 € - https://www.storia.ro/ro/oferta/apartament-in-sibiu-15-min-distanta-de-centru-pivnita-comision-0-IDIeUv

**Top masini (acelasi ca ieri):**
- MG HS 2024, 58.000 km, 15.499 € (Satu Mare) - https://www.autovit.ro/autoturisme/anunt/mg-hs-ver-1-5t-gdi-aut-comfort-ID7HR8NW.html
- Mitsubishi ASX 2023, 26.223 km, 16.251 € (Pitesti) - https://www.autovit.ro/autoturisme/anunt/mitsubishi-asx-ID7HRcph.html
- Suzuki S-Cross 2025, 76.724 km, 16.920 € (Brasov) - https://www.autovit.ro/autoturisme/anunt/suzuki-sx4-s-cross-ver-1-4-boosterjet-mhev-cool-ID7HRcis.html

**Ramas de rezolvat:** 10 postari din grupul de Facebook n-au link propriu, trimit la pagina grupului.
