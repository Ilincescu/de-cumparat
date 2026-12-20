# Raport 20 dec 2026

**Reluare completa de pe laptop, cu pasii din browser.** Iesire prin Digi (AS8708, VPN oprit). Pe 19 dec n-a rulat nicio actualizare, deci diferentele sunt fata de 18 dec. In aceeasi dimineata au mai rulat, in paralel, sarcina din cloud si o completare de pe laptop (commiturile de la 08:41-08:57); toate sunt in `main`.

**Surse citite:** Storia (1.269 de anunturi, 271 excluse automat), Autovit, lajumate/homezz (162 de case in oras, 0 noi), agentiile (164 de case, 0 noi), licitatiile si ANAF (0 case in oras). Din browser:
- OLX case: 16 anunturi OLX, toate cu descriere; 15 in oras, 4 trec filtrele, 0 noi.
- OLX chirii 2 camere: 91 de anunturi (72 cu mp); 55 intra la chirii, 20 cu cartier.
- Facebook case (cu cont): 697 de carduri, 51 de case din Sibiu pastrate, 51 cu descriere (4 au ramas taiate la "Vezi mai multe"); 22 in oras, 3 trec filtrele, 0 noi.
- Facebook chirii: 92 de carduri pastrate din 591; doar 3 intra la chirii (restul n-au mp scris).

**Ce a picat:**
- imobiliare.ro: Cloudflare "Sorry, you have been blocked" de la prima cerere, si la case si la chirii, si la a doua incercare (09:03). 0 cereri reusite. `imobiliare-raw.json` si `imobiliare-chirii.json` raman in `lipsa_browser`.
- publi24: romimo.ro da tot 403 (`https://www.romimo.ro/case/vanzare/sibiu/sibiu/`). Ultima citire reusita ramane 10 dec.

**Liste:** case 467, apartamente 506, masini 1.517, biciclete 25.

**Linkuri moarte:** 831 de masini si 18 biciclete marcate moarte (410). La case, 393 de raspunsuri neclare (lasate in lista).

**Top case:**
1. Arhitectilor, casa insiruita, 117 mp, teren 133 mp, 210.000 € - https://www.storia.ro/ro/oferta/casa-mobilata-117-mp-utili-curte-proprie-arhitectilor-IDJyVW (noua, pusa pe 19 dec). **20 de poze vazute:** fara igrasie, fara subsol. Trei niveluri: parter cu living, bucatarie si baie mica; etaj cu doua dormitoare si baie cu cada; mansarda deschisa cu pat, urcata pe o scara in spirala (poza 15). Calorifere in pozele 06, 12 si 14; descrierea scrie de centrala proprie pe gaz. "Insiruita" vine din fisa Storia (tipul cladirii "ribbon"). Curte mica, pavata pe jumatate, cu gratar si o fasie de iarba (pozele 19-20). Zona corectata azi de Mihai in `tools/corectii.json` (Arhitectilor, nu Valea Aurie).
2. Gusterita, 104 mp, curte 192 mp, 222.900 € - https://www.storia.ro/ro/oferta/cas-individual-recent-renovat-guteria-4-camereteren-300-mp-IDJkQo. Printre anunturile ei e si IDJfcc, Celibidache 4, vizionata pe 9 dec (are fisa).
3. Gusterita, langa Oltetului, 146 mp, teren 326 mp, 199.000 € - https://www.storia.ro/ro/oferta/cas-4-camere-guteria-sibiu-146-mp-teren-326-mp-IDI2JG (are fisa in docs/case).

**Top apartamente (neschimbat fata de 18 dec, toate trei vazute atunci in poze):**
1. Lazaret, 36 mp, 54.000 € - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lazaret-IDBcBD
2. Tiglari, etaj 2, 32 mp, 60.000 €, comision 0 - https://www.storia.ro/ro/oferta/apartament-2-camere-de-vanzare-etaj-2-tiglari-sibiu-comision-0-IDJxxt
3. Tiglari / Lacul lui Binder, 40 mp, 65.000 € - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lacul-lui-binder-IDIp0J

**Respins azi:** nimic.
