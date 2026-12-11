# Fișele caselor

Tot ce am aflat despre o casă, într-un singur fișier: `docs/case/<cartier>-<strada sau descriere>.md`.
Fișa se deschide la prima cercetare. La fiecare lucru nou primește un rând în `Istoric`: un anunț, un preț, un răspuns de la agent, o vizionare sau o hotărâre. Din fișă nu se șterge nimic, nici după ce casa e respinsă.
`docs/case/index.md` le leagă pe toate și se reface cu `node tools/case/index.js`.

## Ce nu intră aici

Repo-ul e public, iar GitHub Pages servește și fișierele astea. Deci în fișe nu intră:
- numele sau telefoanele agenților și ale vânzătorilor;
- numele, codurile numerice personale și adresele de domiciliu din acte;
- conversațiile copiate întregi. Scriu doar ce s-a aflat, cu data.

Numele agenției se poate scrie, fiindcă e în anunț. Ce nu are voie aici stă în memoria proiectului.

## Formatul

Secțiunile sunt mereu aceleași și în aceeași ordine. O secțiune fără nimic în ea rămâne, cu „-”.

```markdown
# <Ce e: cartier, stradă, mp, preț> 

- **Stare:** de urmărit | vizionată <data> | respinsă <data> | ofertă făcută <data> | cumpărată
- **Pagina pe site:** <link> sau -
- **Corecții pentru top:** <ID>: mpu <n>, teren <n>, curte <n> sau -
- **Actualizat:** AAAA-LL-ZZ

## Pe scurt
3–5 rânduri: ce e, verdictul, ce a rămas de lămurit.

## Anunțuri
| Unde | Preț | Agenție | Văzut |
Un rând pentru fiecare anunț, cu linkul direct. Un anunț șters rămâne, cu „șters <data>”.

## Ce știm sigur
| Ce | Sursa |
Sursa e fișa anunțului, descrierea, poza N, actul, o măsurătoare sau vizionarea. Fără sursă, faptul nu intră aici.

## Ce e estimare
| Ce | Cum am estimat |

## Ce a spus agentul sau vânzătorul
| Data | Ce a spus |

## Hotărârile lui Mihai
| Data | Cuvintele lui |
Cuvintele lui, între ghilimele. Dacă le-a respins, aceeași intrare e și în `tools/respinse.json`.

## Întrebări deschise
- ...

## Istoric
| Data | Ce s-a întâmplat |
Cel mai nou primul.
```

## Corecții pentru top

Când aflu mp utili, teren sau curte liberă altfel decât în anunț (din acte, de la agent, din releveu sau dintr-o estimare acceptată de Mihai), le scriu în câmpul „Corecții pentru top” și în `tools/corectii.json`, cu sursa și data. Rulez `node tools/azi.js --scrie` în același turn, nu doar în răspuns. `node tools/case/index.js` semnalează o fișă ale cărei corecții lipsesc din `corectii.json`.
