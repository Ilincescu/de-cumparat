# Raja Ampat: investigatia de dinainte de hotarire

Pe **29 decembrie 2026** Mihai a cerut ca pagina `raja-ampat.html` sa arate
doar starea de acum: "sa scoti variantele anterioare, poti sa le salvezi tu
informatiile undeva pentru tine dar pe pagina nu vreau prea mult din trecut
din investigatii doar un status actual".

Textul paginii de dinainte de curatenie e in `raja-ampat-investigatie.html`,
asa cum era. Nu e legat de nicaieri si nu apare pe site.

## Ce s-a scos de pe pagina

| Ce | De ce nu mai e nevoie |
|---|---|
| Variantele A, B si C, puse fata in fata | Hotarirea e luata: se merge si pe Misool |
| Numaratoarea "pe Misool rammn o zi si jumatate" | Era pentru varianta cu vasul sigur la amindoua capetele |
| Cit stau oamenii pe Misool, cu bloguri si forumuri | A folosit la hotarire, acum planul are trei zile |
| Pensiunile de pe Fam, toate, cu locurile pe 11-14 | Fam e rezervat la Gloria Dive |
| Cele 155 de cazari din directorul asociatiei, clasamentele pret-calitate, reciful de la mal | Au folosit la ales; bazele sint alese |
| Ce spun sursele despre unde sa stai, de citit, de vazut | Investigatie |
| Planul vechi de 7 nopti pe Gam, si cel de 7 nopti pe Kri | Inlocuite de planul cu patru baze |

## Unde e restul

Sectiunile pe care le scria chiar generatorul (`tools/raja-ampat/scrie-pagina.js`)
nu sint in fisierul de alaturi, fiindca nu erau text, ci tabele facute din
instantanee. Se recupereaza din git, de la commitul de dinaintea curateniei.

Datele brute stau tot acolo unde erau:
`tools/snapshots/raja-ampat-cazari-2026-12-26.json`,
`raja-ampat-booking-2026-12-27.json`, `misool-transport-2026-12-27.json`,
`misool-cazari-2026-12-27.json`, `misool-ce-e-acolo-2026-12-27.json`,
`feribot-sorong-2026-12-27.json`.
