# Raport 29 nov 2026

**Rulare din cloud** (sarcina programata, fara laptop). Au lipsit **imobiliare.ro** (403 din cloud) si **Facebook Marketplace** (cere login din cloud), adica pasii b), c), e) si f), case si chirii. Verificarea VPN cu ipinfo.io a fost sarita: iesirea e prin Google Cloud.

**Surse citite:** Storia (case, apartamente, chirii), Autovit (plus dorintele), publi24, lajumate/homezz, agentiile, licitatiile si ANAF fara browser; OLX case si OLX chirii cu Playwright (script Node). Linkurile moarte au fost verificate.

**Din browser:**
- OLX case: 72 de anunturi OLX, 70 cu descriere. 16 in oras, 6 trec filtrele, 0 noi.
- OLX chirii: 110 (109 deschise), 82 intrate in chirii-externe.

**Liste:** case 436 -> 436, apartamente 582 -> 582, masini 998 -> 1.003, biciclete 25.
- publica.js: 3 anunturi moarte scoase, 130 noi; curata.js a scos apoi 127 (date.json 1.145 -> 1.018).
- Linkuri: date.json 700 vii, 3 moarte, 315 incerte (lasate in lista); masini.json 485 vii, 504 moarte, 14 incerte; biciclete 7 vii, 15 moarte, 3 incerte.
- Surse fara browser: publi24 38 trec filtrele, lajumate 27, agentii 9, toate 0 noi; licitatii si ANAF 0 case. Chirii publi24: 231 (revenit de la 126 ieri).
- Dorinte: Ford SUV verde 23 de anunturi (cel mai ieftin 19.500 €), MG EHS plug-in 18 (cel mai ieftin 16.490 €).

**Storia, 28 -> 29 nov:** 7 anunturi noi, 9 disparute, 3 preturi schimbate (snapshot 1.479 -> 1.484).
- casa noua, intrata direct pe locul 1: Gusterita, 77 mp, 145.000 € (vezi mai jos).
- **dublura legata:** apartamentul la etajul 1 al unei case din Centrul Istoric a fost republicat cu alt ID (IDJo7J), acelasi pret de 72.900 € si aceleasi 9 poze (hash identic, 9 din 9). L-am legat in date.json cu `"dup": "IDIZ4M"` si un warn, ca sa nu ocupe doua locuri; dupa `node tools/azi.js --scrie` topul a ramas cu IDIZ4M.
- pret: o garsoniera in Mihai Viteazu 82.000 -> 65.000 €; un 2 camere de 74 mp in Mihai Viteazu a crescut 70.000 -> 89.990 €.

**Respinse azi: 0.**

**Poze din top:**
- **casa cu 2 camere din Gusterita, 77 mp utili, curte 200 mp (dupa agentie), 145.000 € (noua, locul 1)** - 13 din 13 poze, vazute la marime mare. Fara igrasie, fara scara interioara, fara demisol vizibil; interior renovat, doua dormitoare, bucatarie mare, baie cu dus si geam, camara; caramida si termopan dupa fisa; acoperis nou din tabla tip tigla. Se vinde mobilata. **De intrebat:** curtea din poze e toata pavata (nu gradina verde), iar peste curte e o cladire roz cu usa de garaj si inca o usa, cu acoperis vechi de tigla; in stanga se vede peretele unei case vecine. Nu e clar daca acea cladire e anexa casei sau a altei familii, adica daca omul e singur in curte. Agentie: GDN Imobiliare (exclusivitate) - https://www.storia.ro/ro/oferta/casa-la-pret-de-apartament-in-gusterita-oportunitate-rara-IDFYSP
- casa cu 2 camere din Terezian (zona Marmelada), 90 mp, teren 450 mp, 180.000 € - 5 poze (aceleasi) - https://www.storia.ro/ro/oferta/cas-2-camere-de-vnzare-sibiu-terezian-90-mp-IDBsmy
- casa cu 4 camere din Gusterita, 146 mp, 199.000 € - 9 poze (aceleasi) - https://www.storia.ro/ro/oferta/cas-4-camere-guteria-sibiu-146-mp-teren-326-mp-IDI2JG
- apartamentul din Tiglari, 30 mp, 49.990 € (revenit in top) - 8 poze, aceleasi ca la verificarea din 22-23 nov.; doua camere de locuit, fara releveu - https://www.storia.ro/ro/oferta/apartament-de-vanzare-cu-2-camere-in-zona-tiglari-sibiu-IDJejJ
- apartamentul din Lazaret, 36 mp, 54.000 € - 8 poze (aceleasi) - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lazaret-IDBcBD
- apartamentul la etajul 1 al unei case din Centrul Istoric, 49 mp, 72.900 € - 9 poze (aceleasi) - https://www.storia.ro/ro/oferta/apartament-etajul-1-la-casa-cu-2-camere-in-zona-centrala-din-sibiu-IDIZ4M

Casa ultracentrala de 129.000 € (IDFPwD) a iesit din top, impinsa de casa noua din Gusterita.

**Masini, top:** VW T-Cross 1.0 TSI DSG 2022, 50.665 km, Bucuresti, 7.300 € (suspect de ieftin, de verificat leasing/avarie); Sandero Stepway 2020, 79.000 km, Selimbar, 6.690 €; Logan Stepway 2020, 24.240 km, Bucuresti, 8.500 €.

**Ce a picat:** nimic; niciun script nu s-a oprit, update.js a urcat singur commit-ul de date. imobiliare.ro si Facebook n-au fost citite si raman in ultima-rulare.json ca lipsa_browser.
