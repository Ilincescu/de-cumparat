# Raport 6 dec 2026

**Rulare din cloud** (sarcina programata, fara laptop). Au lipsit **imobiliare.ro** (403 din cloud) si **Facebook Marketplace** (cere login din cloud), adica pasii b), c), e) si f), case si chirii. Verificarea VPN cu ipinfo.io a fost sarita: iesirea e prin Google Cloud.

**Surse citite:** Storia (case, apartamente, chirii), Autovit (plus dorintele si hibride.js), publi24, lajumate/homezz, agentiile, licitatiile si ANAF fara browser; OLX case si OLX chirii cu Playwright (script Node). Linkurile moarte au fost verificate. `update.js` a mers cap-coada fara erori, inclusiv push-ul.

**Din browser:**
- OLX case: 18 anunturi OLX, toate deschise. 17 in oras, 5 trec filtrele, 0 noi.
- OLX chirii: 106 (105 deschise), 70 intrate in chirii-externe.

**Liste:** case 450 -> 451, apartamente 579 -> 574, masini 1.251 -> 1.266, biciclete 25.
- publica.js: 5 anunturi moarte scoase, 124 noi; curata.js a scos apoi 123 (date.json 1.148 -> 1.025).
- Linkuri: date.json 685 vii, 5 moarte, 339 incerte (lasate in lista); masini.json 659 vii, 590 moarte, 17 incerte.
- Surse fara browser: publi24 39 trec filtrele, lajumate 26, agentii 8, toate 0 noi; licitatii si ANAF 0 case.
- Dorinte: Ford SUV verde 23 de anunturi (cel mai ieftin 19.850 €), MG EHS plug-in 20 (cel mai ieftin 14.790 €).
- Oferta rara la masini: Peugeot 2008 1.5 BlueHDI, 10.600 €, 21% sub mediana.

**Storia, 5 -> 6 dec:** 2 anunturi noi, 12 disparute (toate apartamente), 2 preturi schimbate. Snapshot storia-2026-12-06.json cu 1.480 de anunturi.
- Noi: casa de 120 mp in Lupeni, 195.000 € (https://www.storia.ro/ro/oferta/casa-individuala-in-sibiu-lazaret-lupeni-video-IDJrMG); apartament cu 2 camere, 54 mp, Hipodrom IV, 110.000 €.
- Preturi: apartament cu 2 camere de 66,7 mp in Lazaret, 105.000 -> 98.500 €; casa cu 4 camere din Gusterita, 223.700 -> 223.600 €. Niciunul in top.

**Respinse azi: 0.**

**Diferenta fata de completarea de ieri de pe laptop:** azi lipsesc chiriile de pe imobiliare.ro, iar chiria estimata in Lazaret revine la 340 €. Asa ca apartamentul din Lazaret (54.000 €) coboara iar pe locul 3, apartamentul din Terezian, str. Rusciorului (78.000 €) revine pe locul 2, iar cel din Tiglari de 63.500 € (IDJqVC, activ, 9 poze) iese din top.

**Poze din top:** niciun anunt nou in top; toate active, cu acelasi pret.
- **casa din Tiglari, Strada Varului, 125.000 €, comision 0** - acum **16 poze** (ieri 14). Le-am vazut pe toate: cele doua noi sunt exterioare (fatada spre strada si curtea interioara cu prispa inchisa). Fara igrasie vizibila, fara subsol; treptele din prispa sunt la intrare, nu scara interioara. Casa in forma de L in jurul curtii, fara alta locuinta in curte. Releveul ramane: 2 camere, ~63 mp locuibili plus garaj si pivnita. https://www.storia.ro/ro/oferta/comision-0-casa-individuala-cu-curte-si-gradina-232-mp-str-varului-IDJpWv
- casa cu 2 camere din Gusterita, 77 mp, 145.000 € - 13 poze (aceleasi) - https://www.storia.ro/ro/oferta/casa-la-pret-de-apartament-in-gusterita-oportunitate-rara-IDFYSP
- casa cu 2 camere din Terezian (zona Marmelada), 90 mp, 180.000 € - 5 poze (aceleasi) - https://www.storia.ro/ro/oferta/cas-2-camere-de-vnzare-sibiu-terezian-90-mp-IDBsmy
- apartamentul din Tiglari, 30 mp, 49.990 € - 8 poze (aceleasi) - https://www.storia.ro/ro/oferta/apartament-de-vanzare-cu-2-camere-in-zona-tiglari-sibiu-IDJejJ
- apartamentul din Terezian, str. Rusciorului, parter, 46 mp, 78.000 € - 7 poze (aceleasi) - https://www.storia.ro/ro/oferta/apartament-2-camere-de-vanzare-46-mpu-parter-terezian-sibiu-IDHGRd
- apartamentul din Lazaret, 36 mp, 54.000 € - 8 poze (aceleasi) - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lazaret-IDBcBD

**Masini, top:** Sandero Stepway ECO-G 100 Extreme+ 2025, 13.000 km, Selimbar, 14.900 €; VW T-Cross 2026, 1 km, Corunca, 16.100 €; Sandero Stepway ECO-G 120 Extreme 2026, Sfantu Gheorghe, 16.900 €.

**Ce a picat:**
- Nimic din update.js.
- imobiliare.ro si Facebook n-au fost citite (raman "DE RELUAT" in arhiva.js si lipsa_browser in ultima-rulare.json).
