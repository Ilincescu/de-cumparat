# Raport 9 dec 2026

**Rulare din cloud** (sarcina programata, fara laptop). Au lipsit **imobiliare.ro** (403 din cloud) si **Facebook Marketplace** (cere login din cloud), adica pasii b), c), e) si f), case si chirii. Verificarea VPN cu ipinfo.io a fost sarita: iesirea e prin Google Cloud.

**Surse citite:** Storia (case, apartamente, chirii; buildId nou luat cu GET), Autovit (plus dorintele si hibride.js), publi24, lajumate/homezz, agentiile, licitatiile si ANAF fara browser; OLX case si OLX chirii cu Playwright (script Node). Linkurile moarte au fost verificate. `update.js` a mers cap-coada fara erori, inclusiv push-ul.

**Din browser:**
- OLX case: 18 anunturi OLX, toate deschise. 17 in oras, 5 trec filtrele, 0 noi.
- OLX chirii: **prima citire a dat 0 pagini** (rulata in paralel cu OLX case, inainte de update.js), deci update.js a avut 0 chirii OLX. Am reluat-o dupa: 109 anunturi (107 deschise), 70 intrate in chirii-externe. Apoi am rulat din nou `chirii-externe.js`, `urmarire-chirii.js` si `azi.js --scrie`. Topul n-a variat intre cele doua rulari.

**Liste:** case 452 -> 451, apartamente 564 -> 569, masini 1.302 -> 1.315, biciclete 25.
- publica.js: 10 anunturi moarte scoase, 145 noi; curata.js a scos apoi 131 (date.json 1.151 -> 1.020).
- Linkuri: date.json 655 vii, 10 moarte, 351 incerte (lasate in lista); masini.json 660 vii, 639 moarte, 16 incerte.
- Surse fara browser: publi24 37 trec filtrele, lajumate 26, agentii 8, toate 0 noi; licitatii si ANAF 0 case.
- Dorinte: Ford SUV verde 21 de anunturi (cel mai ieftin 19.850 €), MG EHS plug-in 25 (cel mai ieftin 14.790 €).
- Oferte rare la masini: Peugeot 2008 1.2 PureTech Allure, **8.540 €** (34% sub mediana); Peugeot 2008 1.5 BlueHDI, 10.600 € (21% sub); Kia Sportage, 11.950 € (28% sub).

**Storia, 8 -> 9 dec:** 50 de anunturi noi, 30 disparute, 17 preturi schimbate (snapshot 1.482).
- case noi, toate peste criterii sau cu probleme: casa cu 4 camere si garaj in Lazaret (209.900 €), casa "singur in curte" cu 5 dormitoare in zona Piata Cluj (239.000 €), casa cu pompa de caldura in Hipodrom II (244.990 €), un duplex la curte comuna in Piata Cluj (75.990 €) si anuntul de la MAAC din Lupeni (227.050 €) pus si pe Storia.
- preturi: garsoniera de 23 mp din Lazaret, 44.900 -> 40.000 €; cabana de la Paltinis 122.000 -> 109.000 € (nu e in oras).

**Respinse azi: 0.**

**Top apartamente, schimbare:** pe locul 3 a intrat **apartamentul cu 2 camere de 40 mp de la Lacul lui Binder (Tiglari), parter, bloc din 1977, 65.000 €** (IDIp0J; acelasi apartament e si la MAAC, IDB86s, 65.500 €). Apartamentul de 40 mp din Tiglari de 63.500 € (IDJqVC) a iesit din top, desi e tot activ, cu 9 poze.
- **Poze IDIp0J: 8 din 8, plus cele 7 de la IDB86s, vazute.** Living cu canapea si dormitor separat (doua camere de locuit), bucatarie inchisa cu centrala pe perete, hol cu masina de spalat, baie. Fara igrasie vizibila, fara scara interioara, fara subsol. In anuntul mai nou de la MAAC baia apare renovata (faianta noua, dus). Curat, ramane in top.
- https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lacul-lui-binder-IDIp0J

**Top case:** aceleasi 3 case, alta ordine: Gusterita (145.000 €) pe 1, Terezian/Marmelada (180.000 €) pe 2, Tiglari, Strada Varului (125.000 €, ~63 mp locuibili) pe 3.

**Poze din top:** toate celelalte anunturi din top sunt active, cu acelasi pret si acelasi numar de poze ca la ultima verificare (citit din __NEXT_DATA__).
- casa cu 2 camere din Gusterita, 77 mp, 145.000 € - 13 poze - https://www.storia.ro/ro/oferta/casa-la-pret-de-apartament-in-gusterita-oportunitate-rara-IDFYSP
- casa cu 2 camere din Terezian (zona Marmelada), 90 mp, 180.000 € - 5 poze - https://www.storia.ro/ro/oferta/cas-2-camere-de-vnzare-sibiu-terezian-90-mp-IDBsmy
- casa din Tiglari, Strada Varului, 125.000 €, comision 0 - 16 poze - https://www.storia.ro/ro/oferta/comision-0-casa-individuala-cu-curte-si-gradina-232-mp-str-varului-IDJpWv
- apartamentul din Tiglari, 30 mp, 49.990 € - 8 poze - https://www.storia.ro/ro/oferta/apartament-de-vanzare-cu-2-camere-in-zona-tiglari-sibiu-IDJejJ
- apartamentul din Lazaret, 36 mp, 54.000 € - 8 poze - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lazaret-IDBcBD

**Masini, top:** pe locul 1 e tot Toyota C-HR 2026 la 5.257 € (Iasi, preluat de pe OLX) - pret nerealist, aproape sigur teapa, de ignorat. Apoi Sandero Stepway ECO-G 100 Extreme+ 2025, 13.000 km, Selimbar, 14.900 €; VW T-Cross 2026, Corunca, 16.100 €.

**Ce a picat:**
- OLX chirii, prima citire: 0 pagini; reluata cu succes (vezi sus).
- Nimic din update.js.
- imobiliare.ro si Facebook n-au fost citite (raman "DE RELUAT" in arhiva.js si lipsa_browser in ultima-rulare.json).

## Completare de pe laptop (2026-12-09, dimineata)

IP Digi, fara VPN. Toate cele sase citiri din browser au mers; `update.js --doar-browser` a publicat fara erori.

**imobiliare.ro case:** 732 de case pe 25 de pagini, 273 pana in 250.000 €, toate cu pret. 140 nu erau in lista; 2 deschise pentru descriere, apoi 403 (dupa 22 de pagini de chirii + 25 de pagini de case + 2 deschideri).
- a intrat o singura casa noua: casa cu 6 camere din Piata Cluj, 217 mp utili, 239.000 € - peste banda de 70-100 mp, nu e in top - https://www.imobiliare.ro/oferta/casa-individuala-de-vanzare-sibiu-piata-cluj-6-camere-276292761
- casele noi ieftine din oras (74.900-85.000 €: Sud-Est 42 mp, Calea Dumbravii 42 mp, Periferie, Ultracentral 55 mp, Turnisor 80 mp) n-au trecut filtrele de la citire si nu apar in lista.

**imobiliare.ro chirii 2 camere:** 622, 2 fara pret (un loc de parcare si unul cu pretul in lei).

**OLX case:** 18 anunturi OLX (restul cardurilor sunt copii Storia), toate cu descriere. Nimic nou in lista.

**OLX chirii 2 camere:** 109 (fata de 107 ieri), 24 fara suprafata scrisa.

**Facebook case:** 30 de carduri, 30 de descrieri citite cu contul. Nicio casa noua n-a intrat in lista; multe sunt in comune (Cristian, Talmaciu, Daia, Selimbar, Slimnic, Seica Mare) sau la gri.

**Facebook chirii:** 102 pastrate din 1.069 de carduri, 76 cu descriere.

**Top:** neschimbat. Case: Gusterita (145.000 €), Terezian (180.000 €), Strada Varului (125.000 €). Apartamente: Lazaret 54.000 € si Tiglari 49.990 € si-au schimbat locul intre ele, Lacul lui Binder 65.000 € ramane pe 3. Niciun anunt nou in top, deci n-a fost nevoie de verificare de poze.
