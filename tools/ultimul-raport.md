# Raport 16 dec 2026

**Rulare completa de pe laptop (RELUARE).** Rularea din 15 dec a picat la push: intre timp se publicasera pe main commit-urile cu prompturile Gemini, iar push-ul nu mai era fast-forward. Azi HEAD era la zi cu GitHub, push-ul a mers. Iesire prin Digi (VPN oprit). Ultimul snapshot Storia inainte de azi e din 12 dec: in 13-15 dec n-a rulat nicio actualizare completa (nici sarcina din cloud).

**Surse citite:** Storia, Autovit, publi24, lajumate/homezz, agentiile, licitatiile, ANAF (fara browser), plus toate cele sase fisiere din browser. `update.js` fara pasi esuati, `lipsa_browser` goala.

**Din browser:**
- OLX case: 15 anunturi OLX, toate deschise; 3 trec filtrele, 0 noi.
- imobiliare.ro chirii 2 camere: 21 de pagini, 619 anunturi, 3 fara pret (un loc de parcare si doua fara suma pe card).
- imobiliare.ro case: 25 de pagini, 734 de anunturi, 275 pana in 250.000 €. Deschise 2 (Turnisor 85.000 €, Central 170.000 €), apoi 403.
- OLX chirii 2 camere: 99 (19 pagini), 18 fara suprafata scrisa.
- Facebook case (cu cont): 242 de carduri, 156 de la parteneri sarite; 24 de descrieri citite. 4 trec filtrele, 0 noi.
- Facebook chirii: 78 pastrate, 20 cu descriere.

**Liste:** case 447 -> 460, apartamente 532 -> 522, masini 1.450, biciclete 25.

**Storia, 12 -> 16 dec:** 85 de anunturi noi, 127 disparute, 29 de preturi schimbate.

**Respinse azi: 1 casa (3 anunturi).**
- **Veteranilor de Razboi, 133 mp, teren 500 mp, 165.000 €** (https://www.storia.ro/ro/oferta/casa-individuala-de-vanzare-in-sibiu-la-pret-de-apartament-IDJvh9, aceeasi pe lajumate si imobiliare.ro) - urcase pe locul 1. Toate cele 6 poze din interior arata casa la rosu: caramida fara tencuiala, fara sapa, fara instalatii. E aceeasi casa care a stat pe Storia la 250.000 € cu "interior la rosu" in titlu (IDIia1). Trecuta in tools/respinse.json.

**Capcana prinsa si reparata:** casa din Selimbar de pe strada Bujorului (https://lajumate.ro/ad/casa-individuala-de-vanzare-cu-5-camere-pe-strada-bujorului-17072484, 223.900 €) a intrat pe locul 2, desi descrierea scrie "Demisol + Parter + Mansarda". Casele din alte surse ajung in top doar cu titlul, iar regula "fara demisol" (9 dec) citea doar textul. Acum surse-case.js pune semnul `dm` in date.json din descrierea intreaga (si pe anunturile deja intrate), iar azi.js il citeste. 12 case cu demisol marcate; Bujorului a iesit din top.

**Top case (doar 2 trec de toate criteriile):**
1. Selimbar, P+1, 5 camere, 160 mp, curte libera 305 mp, 197.000 € - https://www.olx.ro/d/oferta/casa-individuala-5-camere-si-470-mp-teren-in-selimbar-sibiu-IDjR5UM.html (17 poze vazute: locuita, o singura intrare, fara igrasie vizibila; nu scrie anul si strada).
2. Gusterita, Celibidache 4, 104 mp, curte 192 mp, 223.300 € - https://www.storia.ro/ro/oferta/cas-de-vnzare-n-guteria-4-camere-curte-grdin-garaj-IDJfcc (casa vizionata pe 9 dec; pretul a scazut de la 223.700 la 223.300 €).

**Top apartamente:** neschimbat, toate trei verificate in poze, fara igrasie, scara interioara sau subsol:
1. Tiglari / Lacul lui Binder, 38 mp, parter, 58.400 € - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lacul-lui-binder-IDIp0Z (6 poze, renovat, doua camere)
2. Tiglari / Lacul lui Binder, 40 mp, parter, 65.000 € - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lacul-lui-binder-IDIp0J (8 poze; alt apartament decat cel de sus: alta baie, alta mobila)
3. Lazaret, 36 mp, 54.000 € - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lazaret-IDBcBD (8 poze)

**Masini, noi in top:** Audi Q2 2020, 60.000 km, 9.800 €, Timisoara (https://www.autovit.ro/autoturisme/anunt/audi-q2-ID7HRbv8.html); doua Peugeot 2008 PureTech 2021 (curea in ulei).

**Ce a picat:**
- publi24: romimo.ro da 403 (`https://www.romimo.ro/case/vanzare/sibiu/sibiu/`). Ultima citire reusita e din 10 dec (tools/cautari.json), deci de 6 zile anunturile publi24 nu mai intra. Neinvestigat azi.
