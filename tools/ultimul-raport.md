# Raport 5 dec 2026

**Rulare din cloud** (sarcina programata, fara laptop). Au lipsit **imobiliare.ro** (403 din cloud) si **Facebook Marketplace** (cere login din cloud), adica pasii b), c), e) si f), case si chirii. Verificarea VPN cu ipinfo.io a fost sarita: iesirea e prin Google Cloud.

**Surse citite:** Storia (case, apartamente, chirii), Autovit (plus dorintele si hibride.js), publi24, lajumate/homezz, agentiile, licitatiile si ANAF fara browser; OLX case si OLX chirii cu Playwright (script Node). Linkurile moarte au fost verificate. Azi `update.js` a mers cap-coada fara erori, inclusiv push-ul.

**Din browser:**
- OLX case: **18** anunturi OLX (ieri 17), toate deschise. 17 in oras, 5 trec filtrele, 0 noi. OLX arata in continuare mai ales copii Storia, ca ieri.
- OLX chirii: 110 (109 deschise), 75 intrate in chirii-externe.

**Liste** (cum le numara update.js): case 451 -> 450, apartamente 579 -> 579, masini 1.231 -> 1.251, biciclete 25.
- publica.js: 1 anunt mort scos (casa cu 3 camere si garaj din cartierul Resita, publi24), 126 noi; curata.js a scos apoi 126 (date.json 1.155 -> 1.029).
- Linkuri: date.json 690 vii, 1 moarta, 339 incerte (lasate in lista); masini.json 660 vii, 574 moarte, 17 incerte; biciclete 8 vii, 14 moarte, 3 incerte.
- Surse fara browser: publi24 39 trec filtrele, lajumate 26, agentii 8, toate 0 noi; licitatii si ANAF 0 case.
- Dorinte: Ford SUV verde 21 de anunturi (cel mai ieftin 19.850 €), MG EHS plug-in 25 (cel mai ieftin 14.790 €, 2021, 202.651 km, Baia Mare).
- Oferta rara la masini: Peugeot 2008 1.5 BlueHDI, 10.600 €, 21% sub mediana.

**Storia, 4 -> 5 dec:** zi linistita. 1 anunt nou (apartament cu 3 camere in Vasile Aaron, 109.500 €), 4 disparute (o casa in Lazaret la 249.000 € si 3 apartamente), 1 pret schimbat (garsoniera de 22 mp din Vasile Aaron, 49.900 -> 47.990 €). Niciuna in top. Snapshot storia-2026-12-05.json cu 1.489 de anunturi.

**Respinse azi: 0.**

**Poze din top:** niciun anunt nou in top; toate cele 6 sunt active, cu acelasi pret si acelasi numar de poze ca ieri (citit din __NEXT_DATA__):
- casa din Tiglari, Strada Varului, 125.000 €, comision 0 - 14 poze. Ramane observatia de ieri din releveu: 2 camere, nu 3, iar cei 74,6 mp includ un garaj de 11,4 mp (locuinta ~63 mp). https://www.storia.ro/ro/oferta/comision-0-casa-individuala-cu-curte-si-gradina-232-mp-str-varului-IDJpWv
- casa cu 2 camere din Gusterita, 77 mp, 145.000 € - 13 poze - https://www.storia.ro/ro/oferta/casa-la-pret-de-apartament-in-gusterita-oportunitate-rara-IDFYSP
- casa cu 2 camere din Terezian (zona Marmelada), 90 mp, 180.000 € - 5 poze - https://www.storia.ro/ro/oferta/cas-2-camere-de-vnzare-sibiu-terezian-90-mp-IDBsmy
- apartamentul din Tiglari, 30 mp, 49.990 € - 8 poze - https://www.storia.ro/ro/oferta/apartament-de-vanzare-cu-2-camere-in-zona-tiglari-sibiu-IDJejJ
- apartamentul din Terezian, str. Rusciorului, parter, 46 mp, 78.000 € - 7 poze (verificate ieri: curat; de intrebat de centrala) - https://www.storia.ro/ro/oferta/apartament-2-camere-de-vanzare-46-mpu-parter-terezian-sibiu-IDHGRd
- apartamentul din Lazaret, 36 mp, 54.000 € - 8 poze - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lazaret-IDBcBD

Apartamentul din Centrul Istoric (IDIZ4M, 65.900 €) e tot activ; dublura IDJqq7 ramane legata.

**Masini, top:** Sandero Stepway ECO-G 100 Extreme+ 2025, 13.000 km, Selimbar, 14.900 €; VW T-Cross 2026, 1 km, Corunca, 16.100 €; Sandero Stepway ECO-G 120 Extreme 2026, Sfantu Gheorghe, 16.900 €.

**Ce a picat:**
- Nimic din update.js.
- imobiliare.ro si Facebook n-au fost citite (raman "DE RELUAT" in arhiva.js si lipsa_browser in ultima-rulare.json).

## Completare de pe laptop

Iesire prin Digi (ipinfo: AS8708 DIGI ROMANIA, Sibiu), fara VPN. Pasii a)-f) din browser, apoi `update.js --doar-browser`, care a mers cap-coada, cu push.

**imobiliare.ro:**
- Chirii 2 camere: 640 de anunturi pe 22 de pagini, 638 cu pret si 639 cu mp. Au intrat 596 in chirii-externe (289 cu cartier).
- Case: toate cele 731 de pe 25 de pagini, din care 274 pana in 250.000 €. Dintre ele, 123 trec filtrele, 0 noi. Am deschis 26 de anunturi pentru descriere, pana la primul 403.

**Facebook:**
- Case: 25 de anunturi, toate cu descriere (cont logat). 10 in oras, 2 trec filtrele, 0 noi.
- Chirii: 90 de carduri pastrate, toate cu descriere. 20 au intrat in chirii-externe.

**OLX, recitit de pe laptop:** 18 case si 110 chirii, la fel ca in cloud.

**Liste:** case 450 si apartamente 579, neschimbate.

**Top:** casele au ramas aceleasi. La apartamente, chiriile noi de pe imobiliare.ro au urcat chiria estimata in Lazaret de la 340 la 400 €. Asa ca apartamentul din Lazaret (54.000 €) a trecut pe locul 1. Apartamentul din Terezian, str. Rusciorului (78.000 €), a iesit din top. A intrat apartamentul din Tiglari de 40 mp, 63.500 €, pus pe 4 decembrie: https://www.storia.ro/ro/oferta/apartament-de-vanzare-IDJqVC

**Poze:** am verificat apartamentul nou din top, toate cele 9 poze. E curat: renovat, cu doua camere de locuit (living si dormitor) si bucatarie separata. Nu are igrasie, scara interioara sau subsol. De intrebat de centrala (anuntul nu scrie de ea). **Respinse: 0.**

**Ce a picat:** nimic. imobiliare.ro a dat 403 abia la deschiderea anunturilor, dupa cele 26 de descrieri.
