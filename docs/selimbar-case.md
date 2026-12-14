# Case din Șelimbăr, căutate pe 2026-12-14

Mihai, 2026-12-14: „tu cauți case și de prin Selimbar?”, apoi „vreau să continui să cauți pentru selimbar din toate sursele”. Șelimbărul e comună lângă Sibiu, nu orașul Sibiu. Criteriile lui spun „în orașul Sibiu” (`REGULI.md`, „Ce caută Mihai”), iar scanerul scoate Șelimbărul prin `IN_AFARA` din `tools/scan.js`. Căutarea de aici e deci în afara criteriilor și nu schimbă topul. Dacă hotărăște să-l includă, e o schimbare de criteriu: cuvintele lui și data în `REGULI.md` și în `tools/scan.js`.

**Se reface cu** `node tools/selimbar.js --scrie`. Datele brute: `tools/snapshots/selimbar-surse-2026-12-14.json`.

## Ce s-a căutat
| Sursă | Rezultat |
|---|---|
| Storia | citit, 11 anunțuri din Șelimbăr |
| OLX | citit, 249 de anunțuri din Șelimbăr (OLX declară 252) |
| Lajumate | citit, 30 de anunțuri din Șelimbăr, din 425 de case din județ |
| imobiliare.ro | citit pe 14 decembrie, 211 anunțuri (8 pagini), 58 sub 235.000 €; aproape toate duplexuri și triplexuri. Nimic nou care să treacă: Octavian Goga 209.000 € are teren de 124 mp cu amprentă de ~70 mp (curte ~54 mp); casa din 2020 de 220.000 € are 35 mp liberi; cea de 199.000 € cu 110 mp are „intrare comună” |
| Publi24 | citit, 22 de anunțuri; casele individuale noi sunt la 240.000–285.000 € (peste plafon), iar cea de 240.000 € are demisol |
| Facebook, site-urile agențiilor | **necitite**: Facebook cere login, agențiile au site propriu |

## Pâlnia, la plafon de 235.000 €
86 de anunțuri sub plafon. Scoase cu regulile proiectului: 54 duplex / triplex / înșiruit, 4 cu demisol, 6 peste 160 mp utili, 1 sub 70 mp. Au rămas 21, adică 15 după unirea copiilor (aceeași casă postată de mai multe agenții).

## Cele care trec filtrele, citite pe text
| Casa | Preț | mp utili | Curte | Ce se știe / ce lipsește |
|---|---|---|---|---|
| [Individuală 5 camere, P+1, Living Vision](https://www.olx.ro/d/oferta/casa-individuala-5-camere-si-470-mp-teren-in-selimbar-sibiu-IDjR5UM.html) | 197.000 € | 160 | teren 473, liberă 305, deschidere 15 m, 2 parcări | Pe OLX din 2025-09-29, reîmprospătat 2026-10-24. Nu scrie anul, finisajul, strada, comisionul. Cost cu notar și 2% comision: ~204.100 € |
| [Pe un singur nivel, Tineretului, TABOO](https://www.olx.ro/d/oferta/casa-pe-un-singur-nivel-de-vanzare-liniste-calmitate-armonie-IDl9D1h.html) și [MAAC](https://www.olx.ro/d/oferta/casa-4-camere-individuala-546mp-teren-selimbar-IDkaJkj.html) | 174.900 € / 175.000 € | 135 / 138 | teren 546, liberă 366 | **Semifinisată: la interior e la gri, la exterior fără izolație, curte și gard** (anunțul TABOO). Probabil aceeași casă în ambele anunțuri (același teren de 546 mp), dar neverificat: terasa e 18 mp la unul și 31,7 la celălalt. Finisarea ar urca prețul mult peste cel cerut |
| [Strada Zorilor, 2012, MAAC](https://www.olx.ro/d/oferta/black-friday-casa-4-camere-selimbar-125-mp-IDkGWyM.html) | 175.000 € (de la 185.000, reducere „Black Friday” până pe 31.01.2027) | 110 | teren 150 în total | Finisată, la cheie, 2 băi, 2 locuri de parcare. Curtea liberă e sub 100 mp |
| [124 mp, zona Lidl, Azura Estate](https://www.olx.ro/d/oferta/casa-124-mp-utili-4-camere-2-bai-teren-si-terasa-48-mp-in-selimbar-lid-IDl7q4R.html) | 208.900 € | 124 | **nu scrie** (doar terasă de 47,9 mp) | Tâmplărie Veka tripan, centrală Viessmann în condensare, încălzire în pardoseală, gard și poartă auto |
| [Casa „SMART”, 2020, zona Triajului](https://www.olx.ro/d/oferta/casa-smart-de-vanzare-in-selimbar-mobilata-gradina-si-carport-IDl2NIq.html) | 199.000 € | 85–89 | teren 193 | Mobilată, izolație cu polistiren, carport, 3 camere |
| [Piața Cluj, cu pivniță](https://www.olx.ro/d/oferta/casa-individuala-i-4-camere-i-acces-2-starzi-i-pivnita-i-piata-cluj-IDkSVTZ.html) | 195.000 € | 95 | „nu e foarte mare” | **E în orașul Sibiu**, nu în Șelimbăr; necesită renovare |
| [Vestem, comuna Șelimbăr](https://lajumate.ro/ad/casa-sat-vestemcomselimbaraproape-de-sibiucomision-0-16553106) | 100.000 € | 71 | teren 800 | Sat, casă veche (bucătărie de vară, șură), comision 0, 1 baie |

**Puțin peste plafon (235.000 €):** [148 mp, teren 230 mp, de pe 2025-07-02](https://www.olx.ro/d/oferta/casa-cu-4-camere-2-bai-si-teren-de-230-mp-selimbar-IDjAxuV.html); [110 mp, teren 250 mp, direct de la dezvoltator, comision 0](https://www.olx.ro/d/oferta/casa-4-camere-3-bai-selimbar-zona-mihai-viteazu-IDl5fQf.html); [120 mp, teren 150 mp](https://www.olx.ro/d/oferta/casa-moderna-4-camere-120mp-zona-promenada-brana-in-selimbar-IDl8ggD.html).

## Scoase la citire, deși regexul le lăsase
- [Mohu, 215.000 €, 122 mp, teren 278 mp](https://www.olx.ro/d/oferta/casa-cu-4-camere-si-teren-propriu-de-260-mp-localizat-in-selimbar-mohu-IDkqX6U.html): parte dintr-un complex de 28 de case identice, cu „zidărie dublă între case de 70 cm”, deci case lipite, predate la alb în interior.

## Ce rămâne de făcut
- Facebook și site-urile agențiilor (Living Vision, MAAC, TABOO) pentru Șelimbăr; imobiliare.ro și Publi24 sunt citite, dar doar listele, nu descrierile tuturor anunțurilor.
- La orice casă din listă: anul, strada, finisajul, comisionul și curtea liberă din acte; toate sunt cifre din anunțuri, nu din acte.
