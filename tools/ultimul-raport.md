# Raport 8 dec 2026

**Rulare din cloud** (sarcina programata, fara laptop). Au lipsit **imobiliare.ro** (403 din cloud) si **Facebook Marketplace** (cere login din cloud), adica pasii b), c), e) si f), case si chirii. Verificarea VPN cu ipinfo.io a fost sarita: iesirea e prin Google Cloud.

**Surse citite:** Storia (case, apartamente, chirii; buildId nou luat cu GET), Autovit (plus dorintele si hibride.js), publi24, lajumate/homezz, agentiile, licitatiile si ANAF fara browser; OLX case si OLX chirii cu Playwright (script Node). Linkurile moarte au fost verificate. `update.js` a mers cap-coada fara erori, inclusiv push-ul.

**Din browser:**
- OLX case: 18 anunturi OLX, toate deschise. 17 in oras, 5 trec filtrele, 0 noi.
- OLX chirii: 107 (106 deschise), 70 intrate in chirii-externe.

**Liste:** case 452 -> 452, apartamente 573 -> 564, masini 1.276 -> 1.302, biciclete 25 (fata de completarea de ieri de pe laptop).
- publica.js: 21 de anunturi moarte scoase, 134 noi; curata.js a scos apoi 123 (date.json 1.139 -> 1.016).
- Linkuri: date.json 655 vii, 21 moarte, 350 incerte (lasate in lista); masini.json 659 vii, 626 moarte, 17 incerte.
- Surse fara browser: publi24 38 trec filtrele, lajumate 26, agentii 9 (1 noua: casa cu 3 camere, 85 mp, Lupeni, 227.050 €, maac.ro - https://www.maac.ro/casa-vila-3-camere-de-vanzare-lupeni-sibiu-cp3197030/); licitatii si ANAF 0 case.
- Dorinte: Ford SUV verde 23 de anunturi (cel mai ieftin 19.850 €), MG EHS plug-in 18 (cel mai ieftin 14.790 €).

**Storia, 7 -> 8 dec:** zi mai miscata - 24 de anunturi noi, 36 disparute, 22 de preturi schimbate (snapshot 1.460).
- case: casa din Lupeni de 120 mp, **199.000 -> 179.000 €** (https://www.storia.ro/ro/oferta/casa-de-vanzare-in-sibiu-zona-lupeni-IDJ2LV); casa cu 4 camere si garaj din Gusterita, 234.900 -> 223.700 €. Noi: casa cu 5 camere in Selimbar (223.900 €) si un duplex in Turnisor (184.900 €). Niciuna in top.
- apartamente: mai multe scaderi mici; cea mai mare - mansarda de 72 mp din Tilisca/Strand II, 105.000 -> 99.900 €. Niciunul in top.

**Respinse azi: 0.**

**Top apartamente:** fara chiriile de pe imobiliare.ro, ordinea e aceeasi ca dupa completarea de ieri de pe laptop: Tiglari 49.990 €, Lazaret 54.000 €, iar pe locul 3 apartamentul de 40 mp din Tiglari, 63.500 € (IDJqVC), verificat ieri pe laptop (9 din 9 poze, curat). Apartamentul din Terezian, str. Rusciorului (78.000 €) ramane in afara topului.

**Poze din top:** toate anunturile din top sunt active, cu acelasi pret si acelasi numar de poze ca la ultima verificare (citit din __NEXT_DATA__), deci nimic nou de verificat.
- casa din Tiglari, Strada Varului, 125.000 €, comision 0, ~63 mp locuibili - 16 poze - https://www.storia.ro/ro/oferta/comision-0-casa-individuala-cu-curte-si-gradina-232-mp-str-varului-IDJpWv
- casa cu 2 camere din Gusterita, 77 mp, 145.000 € - 13 poze - https://www.storia.ro/ro/oferta/casa-la-pret-de-apartament-in-gusterita-oportunitate-rara-IDFYSP
- casa cu 2 camere din Terezian (zona Marmelada), 90 mp, 180.000 € - 5 poze - https://www.storia.ro/ro/oferta/cas-2-camere-de-vnzare-sibiu-terezian-90-mp-IDBsmy
- apartamentul din Tiglari, 30 mp, 49.990 € - 8 poze - https://www.storia.ro/ro/oferta/apartament-de-vanzare-cu-2-camere-in-zona-tiglari-sibiu-IDJejJ
- apartamentul din Lazaret, 36 mp, 54.000 € - 8 poze - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lazaret-IDBcBD
- apartamentul din Tiglari, 40 mp, 63.500 € - 9 poze - https://www.storia.ro/ro/oferta/apartament-de-vanzare-IDJqVC

**Masini, top:** pe locul 1 a aparut un **Toyota C-HR 2026, 4.630 km, la 5.257 €** (Iasi), anunt preluat de pe OLX in Autovit (https://www.autovit.ro/autoturisme/anunt/toyota-c-hr-OLX_ID7HR9QR.html). Pretul e nerealist pentru o masina noua de ~30.000 €: aproape sigur teapa sau pret gresit, de ignorat. Urmeaza Sandero Stepway ECO-G 100 Extreme+ 2025, 13.000 km, Selimbar, 14.900 €; VW T-Cross 2026, 1 km, Corunca, 16.100 €. Sandero-ul de 9.980 € de ieri nu mai e in top. Oferta rara: Peugeot 2008 1.5 BlueHDI, 10.600 €, 21% sub mediana.

**Ce a picat:**
- Nimic din update.js.
- imobiliare.ro si Facebook n-au fost citite (raman "DE RELUAT" in arhiva.js si lipsa_browser in ultima-rulare.json).

## Completare de pe laptop (08:52)

Iesire prin Digi (nu VPN-ul Visma). Toti pasii din browser a)-f) au mers; `update.js --doar-browser` fara erori, push facut. `lipsa_browser` e acum gol.

- **imobiliare.ro case:** 25 de pagini, 730 de case, 273 sub 250.000 €. 133 trec filtrele, **0 noi**. Deschiderea anunturilor a dat 403 de la prima cerere (dupa 22 + 25 de pagini), deci 0 descrieri; au ramas cardurile.
- **imobiliare.ro chirii:** 22 de pagini, 634 de chirii (2 fara pret), 592 intrate in chirii-externe.
- **Facebook case:** 30 de carduri, 18 descrieri citite cu contul. 10 in oras, 3 trec filtrele, **0 noi**.
- **Facebook chirii:** 100 de anunturi pastrate (98 cu descriere), 22 intrate in chirii-externe. Pasul n-a mai fost facut ieri.
- **OLX** refacut si pe laptop: 18 case (0 noi), 107 chirii.

**Top:** aceleasi case si aceleasi apartamente ca dimineata, deci nimic nou de verificat in poze. Se schimba doar ordinea la apartamente: cel din **Lazaret, 36 mp, 54.000 €** urca pe locul 1, fiindca chiria estimata e acum mediana din Lazaret (400 €/luna, din 6 chirii) in loc de mediana orasului (340 €). Recuperare in 17,8 ani in loc de 21,6. Urmeaza Tiglari 49.990 € si Tiglari 63.500 €.
