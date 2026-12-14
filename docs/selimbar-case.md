# Case din Șelimbăr, căutate pe 2026-12-14

Mihai, 2026-12-14: „tu cauți case și de prin Selimbar?”. Șelimbărul e comună lângă Sibiu, nu orașul Sibiu. Criteriile lui spun „în orașul Sibiu” (REGULI.md, „Ce caută Mihai”), iar scanerul scoate Șelimbărul prin `IN_AFARA` din `tools/scan.js`. Căutarea de azi e deci în afara criteriilor și nu schimbă nimic în top. Dacă hotărăște să-l includă, e o schimbare de criteriu, cu cuvintele lui și data, în `REGULI.md` și în `tools/scan.js`.

**Ce s-a căutat:** Storia, case, preț până la 300.000 €, pe tot județul: 296 de anunțuri citite, 11 din Șelimbăr. **Doar Storia.** OLX, imobiliare.ro, Publi24 și Lajumate nu au fost căutate pentru Șelimbăr, deci lista nu e completă. Datele brute: `tools/snapshots/selimbar-case-2026-12-14.json`.

## Toate cele 11, după preț
| Anunț | Preț | mp utili | Agenție | Pus |
|---|---|---|---|---|
| [Casa triplex de vanzare 86mp curte terasa acoperita Șelimbar](https://www.storia.ro/ro/oferta/casa-triplex-de-vanzare-86mp-curte-terasa-acoperita-elimbar-sibiu-IDJk3U) | 189.900 € | 86 | Living Vision | 2026-11-23 |
| [Casa individuala de vanzare cu 5 camere pe strada Bujorului ](https://www.storia.ro/ro/oferta/casa-individuala-de-vanzare-cu-5-camere-pe-strada-bujorului-selimbar-IDJpKM) | 223.900 € | 166 | TABOO.ro | 2026-12-02 |
| [Casa de vanzare mobilata 120 mpu teren 244 mp in Arhitectilo](https://www.storia.ro/ro/oferta/casa-de-vanzare-mobilata-120-mpu-teren-244-mp-in-arhitectilor-sibiu-IDJuhY) | 254.900 € | 120 | TABOO.ro | 2026-12-09 |
| [Duplex de vanzare din 2 apartamente separate 101mp si 52 mp ](https://www.storia.ro/ro/oferta/duplex-de-vanzare-din-2-apartamente-separate-101mp-si-52-mp-selimbar-IDJpJC) | 265.000 € | 153 | TABOO.ro | 2026-12-02 |
| [Casa Duplex de vanzare 4 camere Sibiu Selimbar Triajului](https://www.storia.ro/ro/oferta/casa-duplex-de-vanzare-4-camere-sibiu-selimbar-triajului-IDJcn8) | 265.000 € | 194 | Inovativ Imob Concept | 2026-11-11 |
| [Casa 4 camere si terasa / Shopping City Selimbar / teren 215](https://www.storia.ro/ro/oferta/casa-4-camere-si-terasa-shopping-city-selimbar-teren-215-mp-vide-IDJkTO) | 279.900 € | 114 | LUANA IMOBILIARE S.R.L. | 2026-11-24 |
| [Casa Selimbar 4 camere, 2 bai](https://www.storia.ro/ro/oferta/casa-selimbar-4-camere-2-bai-IDJ4cM) | 279.990 € | 116 | Sibiu Estate | 2026-10-30 |
| [Casa moderna, 215mp teren, 114mp utili, mobilata, utilata, a](https://www.storia.ro/ro/oferta/casa-moderna-215mp-teren-114mp-utili-mobilata-utilata-acces-auto-IDJqKp) | 280.000 € | 114 | HBS EXPERT SRL | 2026-12-03 |
| [Casa cu 4 camere, 142 mp curte - Selimbar, str.O.Goga](https://www.storia.ro/ro/oferta/casa-cu-4-camere-142-mp-curte-selimbar-str-o-goga-IDJ4bS) | 280.000 € | 114 | Agentia New Concept Living | 2026-10-30 |
| [Casă individuală modernă cu 4 camere în Selimbar](https://www.storia.ro/ro/oferta/cas-individual-modern-cu-4-camere-n-selimbar-IDJ2Rj) | 280.001 € | 113 | Tower Imob Sibiu | 2026-10-28 |
| [Casa moderna de vanzare 4 camere 3 bai curte parcare strada ](https://www.storia.ro/ro/oferta/casa-moderna-de-vanzare-4-camere-3-bai-curte-parcare-strada-privata-IDJtEv) | 299.978 € | 126 | TABOO.ro | 2026-12-09 |

## Cele două sub plafonul de 230.000 €, și de ce nu trec
| Casa | De ce pică |
|---|---|
| [Triplex 86 mp, zona Trifoiului, 189.900 €](https://www.storia.ro/ro/oferta/casa-triplex-de-vanzare-86mp-curte-terasa-acoperita-elimbar-sibiu-IDJk3U) | Casă înșiruită (triplex), curte proprie de ~77 mp, sub minimul de 100 mp. Din 2020, mobilată, P+E+pod |
| [Bujorului 8, 166 mp, 223.900 €](https://www.storia.ro/ro/oferta/casa-individuala-de-vanzare-cu-5-camere-pe-strada-bujorului-selimbar-IDJpKM) | **Are demisol** (pivniță și bucătărie), iar regula din 2026-12-09 scoate casele cu demisol la orice preț. Teren total 250 mp, din 2006, renovată în 2023, comision 0 |

Restul de 9 sunt peste plafon (254.900–299.978 €). Trei sunt duplexuri, după titlu sau descriere, deci nu „singur în clădire”; la celelalte șase n-am citit descrierea.
