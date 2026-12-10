# Raport 10 dec 2026

**Rulare din cloud** (sarcina programata, fara laptop). Au lipsit **imobiliare.ro** (403 din cloud) si **Facebook Marketplace** (cere login din cloud), adica pasii b), c), e) si f), case si chirii. Verificarea VPN cu ipinfo.io a fost sarita: iesirea e prin Google Cloud.

Prima rulare cu regulile noi de ieri (9 dec): plafonul casei 230.000 € si nicio casa cu demisol in top.

**Surse citite:** Storia (case, apartamente, chirii; buildId nou luat cu GET), Autovit (plus dorintele si hibride.js), publi24, lajumate/homezz, agentiile, licitatiile si ANAF fara browser; OLX case si OLX chirii cu Playwright (script Node, rulate pe rand, nu in paralel ca ieri). Linkurile moarte au fost verificate. `update.js` a mers cap-coada fara erori, inclusiv push-ul.

**Din browser:**
- OLX case: 17 anunturi OLX, toate deschise. 16 in oras, 5 trec filtrele, 0 noi.
- OLX chirii: 111 (110 deschise), 73 intrate in chirii-externe.

**Liste:** case 452 -> 450, apartamente 569 -> 560, masini 1.315 -> 1.342, biciclete 25.
- publica.js: 22 de anunturi moarte scoase, 141 noi; curata.js a scos apoi 130 (date.json 1.140 -> 1.010).
- Linkuri: date.json 645 vii, 22 moarte, 354 incerte (lasate in lista); masini.json 672 vii, 654 moarte, 16 incerte.
- Surse fara browser: publi24 36 trec filtrele, lajumate 25, agentii 8, toate 0 noi; licitatii si ANAF 0 case.
- Dorinte: Ford SUV verde 22 de anunturi (cel mai ieftin 19.850 €), MG EHS plug-in 26 (cel mai ieftin 14.790 €).
- Oferte rare la masini: Peugeot 2008 1.2 PureTech, 8.540 € (34% sub mediana); Peugeot 2008 1.5 BlueHDI, 10.600 €; Kia Sportage, 11.950 €.

**Storia, 9 -> 10 dec:** 30 de anunturi noi, 48 disparute, 7 preturi schimbate (snapshot 1.462).
- case noi: Terezian/Marmelada, str. Parului, 5 camere, 119 mp, teren 479 mp, 210.000 € (https://www.storia.ro/ro/oferta/casa-de-vanzare-5-camere-teren-479-mp-str-parului-cartier-terezian-IDJtMR) - n-a intrat in top; o vila la Tropinii Noi (in afara orasului); o casa noua la intrarea in Sura Mare (250.000 €); un duplex in Piata Cibin (245.000 €). Casa din Gusterita de pe Celibidache apare acum si ca anunt OLX preluat pe Storia (IDJcXI, 229.500 €).
- disparute: printre ele casa din Gusterita de 129.000 € vizitata de Mihai (IDJguC, era deja respinsa) si casa de 5 camere din Terezian de 230.000 €.
- Casa de pe Celibidache 4 (Gusterita, cea discutata ieri): fara schimbare de pret, 223.600 € la I-Imob, 223.700 € la proprietar pe OLX.

**Respinse azi: 1.**
- **Lazaret, "proprietate cu 2 constructii si teren 568 mp", 200.000 €** (IDJubt, DECENT Real Estate) - urcase pe locul 1 la case. Descrierea spune ca sunt doua corpuri de cladire din 1970 (S+P 95,6 mp la sol si P 40 mp), ambele de demolat (proprietarul are acord de demolare), corpul 1 cu subsol: e teren de constructie, nu casa. Adaugata in tools/respinse.json, apoi `node tools/azi.js --scrie`.
- Observatie (fara modificare de cod): descrierea are diacriticele ca entitati HTML (`dou&#259; corpuri`, `cl&#259;diri`), asa ca filtrele pe "doua corpuri" si "subsol" din azi.js n-au prins-o. Acelasi lucru apare si la alte anunturi GRN/DECENT; merita decodate entitatile inainte de filtre.

**Top case dupa respingere:**
1. Gusterita, 2 camere, 77 mp, 145.000 € - https://www.storia.ro/ro/oferta/casa-la-pret-de-apartament-in-gusterita-oportunitate-rara-IDFYSP (13 poze, aceleasi)
2. Terezian/Marmelada, 2 camere, 90 mp, 180.000 € - https://www.storia.ro/ro/oferta/cas-2-camere-de-vnzare-sibiu-terezian-90-mp-IDBsmy (5 poze, aceleasi)
3. Gusterita, str. Sergiu Celibidache 4, P+M, 110-124 mp, 223.700 € - https://www.storia.ro/ro/oferta/casa-individuala-in-sibiu-110-mpu-teren-325-mp-4-camere-garaj-IDJ2iU (8 poze, vazute pe 9 dec: renovata, gradina verde in spate, scara interioara spre mansarda, fara igrasie vizibila). E aceeasi casa ca IDIrXe (223.600 €) si ca anuntul de proprietar de pe OLX (223.700 €, fara comision).

**Top apartamente:** neschimbat - Tiglari 30 mp 49.990 € (IDJejJ), Lazaret 36 mp 54.000 € (IDBcBD), Lacul lui Binder 40 mp 65.000 € (IDIp0J). Toate active, aceleasi poze.

**Masini, top:** pe locul 1 e tot Toyota C-HR 2026 la 5.257 € (preluat de pe OLX, pret nerealist, de ignorat). Sandero-ul de 14.900 € din Selimbar nu mai e (anunt sters). Urmeaza VW T-Cross 2026, Corunca, 16.100 €; Sandero Stepway ECO-G 120 Extreme 2026, Sfantu Gheorghe, 16.900 €.

**Ce a picat:**
- Nimic din update.js.
- imobiliare.ro si Facebook n-au fost citite (raman "DE RELUAT" in arhiva.js si lipsa_browser in ultima-rulare.json).

## Completare de pe laptop (2026-12-10, 08:19)

Iesire prin Digi (VPN oprit). `node tools/update.js --doar-browser`: nimic esuat, lipsa_browser goala.

- **imobiliare.ro case:** 25 de pagini, 732 de anunturi, 271 pana in 250.000 €. Dupa filtre raman 132, toate deja in lista: 0 case noi. Descrieri deschise: 2 (casa din Turnisor de 85.000 € si casa din Bavaria Stadt de 193.900 €), apoi 403 la a treia cerere.
- **imobiliare.ro chirii 2 camere:** 21 de pagini, 624 de anunturi, 3 fara pret. 580 intra in calculul chiriei.
- **Facebook case:** 1.351 de carduri; dupa derulare lunga apar case din toata tara, deci am pastrat 50 (titlu de casa, primele carduri sau Sibiu/cartier in titlu), toate cu descriere. Dupa filtre raman 2, deja in lista: 0 noi.
- **Facebook chirii:** 28 de anunturi cu descriere, 8 intra in calculul chiriei.
- **OLX:** 17 case (0 noi) si 112 chirii de 2 camere (73 intra in calculul chiriei).
- **Top:** neschimbat fata de dimineata la case si apartamente, deci n-a fost nevoie de verificat poze noi.
