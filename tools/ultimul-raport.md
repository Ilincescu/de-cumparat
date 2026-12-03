# Raport 3 dec 2026

**Rulare din cloud** (sarcina programata, fara laptop). Au lipsit **imobiliare.ro** (403 din cloud) si **Facebook Marketplace** (cere login din cloud), adica pasii b), c), e) si f), case si chirii. Verificarea VPN cu ipinfo.io a fost sarita: iesirea e prin Google Cloud. Rularea de pe 2 dec. s-a facut de pe laptop.

**Surse citite:** Storia (case, apartamente, chirii), Autovit (plus dorintele si hibride.js, nou in update.js), publi24, lajumate/homezz, agentiile, licitatiile si ANAF fara browser; OLX case si OLX chirii cu Playwright (script Node). Linkurile moarte au fost verificate. piata-case.js (nou) a rulat si el.

**Din browser:**
- OLX case: 63 de anunturi OLX, 61 cu descriere. 15 in oras, 5 trec filtrele, 0 noi.
- OLX chirii: 113 (112 deschise), 77 intrate in chirii-externe.

**Liste:** case 438 -> 438, apartamente 591 -> 593, masini 1.201 -> 1.203, biciclete 25.
- publica.js: 0 anunturi moarte, 134 noi; curata.js a scos apoi 132 (date.json 1.163 -> 1.031).
- Linkuri: date.json 699 vii, 0 moarte, 330 incerte (lasate in lista); masini.json 641 vii, 549 moarte, 13 incerte; biciclete 8 vii, 14 moarte, 3 incerte.
- Surse fara browser: publi24 38 trec filtrele, lajumate 26, agentii 8, toate 0 noi; licitatii si ANAF 0 case.
- Dorinte: Ford SUV verde 23 de anunturi (cel mai ieftin 19.500 €), MG EHS plug-in 21 (cel mai ieftin 14.980 €).

**Storia, 2 -> 3 dec:** 5 anunturi noi, 4 disparute, 3 preturi schimbate (snapshot -> 1.524). Scaderi mici la apartamente: 2 camere Tiglari etaj 2, 63.000 -> 60.000 €; 2 camere 56 mp, 101.990 -> 99.800 €.

**Respins azi: 1 apartament**
- apartamentul cu 2 camere, 43 mp, etaj 1/3, bloc din 1968, Terezian, langa Parcul Terezian, 79.900 € (IDJf5M), intrat azi pe locul 3: puncte negre (aspect de mucegai) in partea de jos a tocului usii de la debara in care sta masina de spalat (poza 8). Pe peretele din sufragerie, langa fotoliu, e si o pata inchisa (poza 4), dar aceea pare murdarie. Adaugat in tools/respinse.json, apoi `node tools/azi.js --scrie`. In locul lui a revenit IDIZ4M.

**Poze din top:** pozele noi le-am luat din pagina HTML a anuntului (`__NEXT_DATA__`) si le-am vazut pe toate, la marime mare.
- **casa cu 3 camere din Tiglari, Strada Varului, 75 mp, teren 232 mp, 125.000 €, comision 0 (noua pe locul 1, aparuta pe Storia pe 2 dec.)** - 13 din 13 poze. Casa veche din 1965, caramida, geamuri de lemn, sobe de teracota plus calorifere, **de renovat complet** (agentia o spune). Tip "casa vagon": lunga si ingusta, cu o galerie (gang) inchisa cu geamuri pe toata lungimea si scari in jos spre pivnita de 10 mp. Doua bai, bucataria in capatul galeriei, accesibila si din camera (dupa agentie). Fara igrasie vizibila pe peretii interiori; tavanul holului e fisurat. Curtea e o fasie ingusta pavata pe langa peretele casei vecine (care sta pe linia de hotar), cu iesire spre poarta la strada, iar in spate o gradina de iarba inchisa cu ziduri de caramida. **Atentie:** poza cu gradina poarta eticheta "Poza editata cu AI" - de vazut pe viu cum arata. Agentie: VIANTO Properties - https://www.storia.ro/ro/oferta/comision-0-casa-individuala-cu-curte-si-gradina-232-mp-str-varului-IDJpWv
- casa cu 2 camere din Gusterita, 77 mp, 145.000 € - 13 poze (aceleasi) - https://www.storia.ro/ro/oferta/casa-la-pret-de-apartament-in-gusterita-oportunitate-rara-IDFYSP
- casa cu 2 camere din Terezian (zona Marmelada), 90 mp, 180.000 € - 5 poze (aceleasi) - https://www.storia.ro/ro/oferta/cas-2-camere-de-vnzare-sibiu-terezian-90-mp-IDBsmy
- apartamentul din Tiglari, 30 mp, 49.990 € - 8 poze (aceleasi) - https://www.storia.ro/ro/oferta/apartament-de-vanzare-cu-2-camere-in-zona-tiglari-sibiu-IDJejJ
- apartamentul din Lazaret, 36 mp, 54.000 € - 8 poze (aceleasi) - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lazaret-IDBcBD
- apartamentul la etajul 1 al unei case din Centrul Istoric, 49 mp, 72.900 € - 9 poze (aceleasi) - https://www.storia.ro/ro/oferta/apartament-etajul-1-la-casa-cu-2-camere-in-zona-centrala-din-sibiu-IDIZ4M

Pentru cele vechi am verificat in `__NEXT_DATA__` ca sunt active si ca numarul de poze si pretul nu s-au schimbat. Casa cu 4 camere din Gusterita (IDI2JG) a iesit din top fata de 1 dec.

**Masini, top (schimbat dupa modificarile de pe laptop din 1-2 dec.):** Sandero Stepway ECO-G Extreme+ 2025, 13.000 km, Selimbar, 14.900 €; VW T-Cross 2026, 1 km, Corunca, 16.100 €; Sandero Stepway ECO-G 120 Extreme 2026, 10.977 km, Brasov, 16.335 €. Toate peste vechiul plafon de 10.000 €.

**Ce a picat:** nimic; niciun script nu s-a oprit, update.js a urcat singur commit-ul de date. imobiliare.ro si Facebook n-au fost citite si raman in ultima-rulare.json ca lipsa_browser.

## Completare de pe laptop (3 dec, ~09:30)

Iesirea a fost prin reteaua biroului Visma din Sibiu (AS39260), nu prin VPN-ul din Oslo blocat de Storia. Storia nu a fost citita in completare. Toate cele 6 fisiere din browser sunt de azi; `update.js --doar-browser` a rulat de doua ori (a doua oara dupa reparatia de mai jos).

- **imobiliare.ro case:** 706 carduri in 25 de pagini, 261 pana in 250.000 €. Am deschis 2 anunturi pentru descriere (casa cu 2 camere din Terezian, 94.900 €, si casa cu 2 camere din Turnisor, 85.000 €), ca sa nu dau de blocarea de dupa ~50 de cereri. 125 trec filtrele, **0 noi** (restul sunt deja in lista sau exclusi: 81 in afara orasului, 18 cu doua corpuri, 15 cu curte comuna, 7 in cladire comuna).
- **imobiliare.ro chirii 2 camere:** 637 de anunturi in 22 de pagini; **578 intra in calculul chiriei** (268 cu cartier).
- **Facebook case:** 30 de carduri (cont logat, niciun anunt de partener), 21 de descrieri luate. 9 in oras, 3 trec filtrele, **0 noi**.
- **Facebook chirii:** 38 de anunturi cu descriere, 7 intra in calcul (restul n-au suprafata scrisa).
- **OLX:** refacute si de pe laptop, ca fisierele din cloud nu sunt aici: 63 de case (61 cu descriere), 114 chirii (92 cu suprafata).

**Reparat:** din 18 nov. `chirii-externe.js` arunca toate chiriile de pe imobiliare.ro (0 in fiecare zi, fata de ~570 inainte). Pretul vine ca numar, iar scriptul cauta semnul €. Cu reparatia, chiria estimata pentru apartamentul din Lazaret a urcat de la ~340 la ~400 €/luna (mediana Lazaret), iar el a trecut pe locul 1.

**Top:** aceleasi 3 case si 3 apartamente ca dimineata, doar alta ordine la apartamente (Lazaret, Centrul Istoric, Tiglari). Nu e nimic nou de verificat in poze.
