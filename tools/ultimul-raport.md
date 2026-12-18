# Raport 18 dec 2026

**Rulare completa de pe laptop, fara pasii din browser.** Iesire prin Digi (AS8708, VPN oprit). Playwright nu s-a conectat la pornirea sesiunii (o singura incercare, apoi mai departe, cum cere regula), deci OLX, imobiliare.ro si Facebook (case si chirii) n-au fost citite azi. Pe 17 dec n-a rulat nicio actualizare (nici sarcina din cloud), deci diferentele sunt fata de 16 dec.

**Surse citite:** Storia (1.294 de anunturi, 277 excluse automat), Autovit, lajumate/homezz (2 noi), agentiile (0 noi), licitatiile si ANAF (0 case in oras). `update.js` a mers pana la push.

**Ce a picat:**
- publi24: romimo.ro da tot 403 (`https://www.romimo.ro/case/vanzare/sibiu/sibiu/`). Ultima citire reusita ramane 10 dec.
- Toate cele sase fisiere din browser lipsesc azi (`lipsa_browser`): de reluat la urmatoarea rulare.

**Liste:** case 460 -> 466, apartamente 522 -> 507, masini 1.481, biciclete 25.

**Storia, 16 -> 18 dec:** 64 de anunturi noi, 110 disparute, 17 preturi schimbate.

**Linkuri moarte:** 18 biciclete si 804 masini marcate moarte (410).

**Respins azi: 1 apartament.**
- **Terezian / zona Cibin, apartament la casa, 87 mp, 110.000 €** (https://www.storia.ro/ro/oferta/apartament-2-camere-la-casa-pivnita-teren-zona-cibin-IDFyxF) - urcase pe locul 2. In poze: pivnita boltita cu varul cazut de pe bolta (poza 13) si bucataria cu fereastra sus, sub tavan, pe jumatate sub nivelul curtii (poza 9). Subsol/demisol e blocker la apartamente. Se incalzeste cu sobe de teracota. Trecut in tools/respinse.json.

**Top case (neschimbat fata de 16 dec):**
1. Gusterita, Celibidache 4, 104 mp, curte 192 mp, 223.300 € - https://www.storia.ro/ro/oferta/cas-de-vnzare-n-guteria-4-camere-curte-grdin-garaj-IDJfcc (vizionata pe 9 dec, are fisa).
2. Gusterita, langa Oltetului, 146 mp, teren 326 mp, 199.000 € - https://www.storia.ro/ro/oferta/cas-4-camere-guteria-sibiu-146-mp-teren-326-mp-IDI2JG (are fisa in docs/case).
3. Lazaret, 80 mp, teren 320 mp, 170.000 € - https://www.imobiliare.ro/oferta/casa-individuala-de-vanzare-sibiu-lazaret-3-camere-275493759 - **poze nevazute azi**: imobiliare.ro da 403 si din laptop, nu are poze arhivate, iar anuntul ei de pe Storia (IDH24t) a disparut. E aceeasi casa analizata pe pagina Berzelor: in pozele de atunci, sobe de teracota, baie foarte veche, o camera cu moloz si tavanul deteriorat.

Casa de pe locul 1 din 16 dec (Selimbar, OLX, 197.000 €) nu mai e in top: anunturile OLX n-au fost citite azi.

**Top apartamente, toate trei vazute in poze, fara igrasie, scara interioara sau subsol:**
1. Lazaret, 36 mp, 54.000 € - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lazaret-IDBcBD (verificat pe 16 dec).
2. Tiglari, etaj 2, 32 mp, 60.000 €, comision 0 - https://www.storia.ro/ro/oferta/apartament-2-camere-de-vanzare-etaj-2-tiglari-sibiu-comision-0-IDJxxt (nou, 15 poze vazute: doua camere de locuit, bucatarie separata cu centrala noua, baie veche; parchet uzat, de renovat cum scrie anuntul; fara releveu, deci cei 32 mp sunt din fisa).
3. Tiglari / Lacul lui Binder, 40 mp, parter, 65.000 € - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lacul-lui-binder-IDIp0J (verificat pe 16 dec).

Apartamentul de pe locul 1 din 16 dec (Lacul lui Binder, 38 mp, IDIp0Z) a disparut de pe Storia.
