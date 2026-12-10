# CLAUDE.md — de-cumparat

Repo-ul din spatele site-ului https://ilincescu.github.io/de-cumparat/ (GitHub Pages, ramura `main`).
Lista personală de cumpărături a lui Mihai: casă și apartament în Sibiu, mașini, biciclete,
excursii. Limba: română. În fișierele JSON scrie fără diacritice.

## Citește întâi
1. **`REGULI.md`**: regulile proiectului. Fiecare vine dintr-o greșeală prinsă de Mihai.
   Nu scrie nicio afirmație, estimare sau clasament fără să le fi citit.
2. `README.md`: harta repo-ului (pagini, date, tools) și cum se rulează.
3. `docs/`: note pe subiecte (de ex. `docs/mini-pc.md`).

## Reguli scurte (detaliile sunt în REGULI.md)
- **Gata înseamnă publicat.** Nu spune că ceva e live până n-ai recitit pagina publicată.
- **Link direct la produs sau anunț**, niciodată la o căutare sau la o pagină de categorie. Dacă n-ai link direct,
  scrie „fără link direct”.
- **Fiecare rând de tabel poartă linkul lui.**
- **Nicio afirmație fără sursă.** Spune ce e din poze, ce e din anunț și ce e verificat.
- **Răspuns scurt, verdictul primul.**
- După orice modificare a unei pagini de excursie: `node tools/stampila.js <pagina>.html`, înainte de commit.
- Dacă Mihai te corectează a doua oară pe același lucru, repari mecanismul (tool sau regulă), nu doar instanța (Regula 0).

## Mediu
- Din containerul cloud, eMAG, imobiliare.ro și Kayak blochează (captcha sau 403/410), iar Facebook cere login.
  Pentru ele nu inventa date: spune că ești blocat și cere rularea de pe laptopul lui Mihai.
- Laptopul lui Mihai rulează `tools/update-zilnic.ps1` (completează ce nu merge din cloud).
- `node tools/update.js` caută, publică în `date.json` și urcă pe site. `--doar-browser` sare ce a citit deja cloud-ul azi.

## Unde scrii
- Date noi: în JSON-urile existente prin tools (`publica.js`, `dorinte.js`, `adauga-masini.js`), nu de mână în pagini.
- Subiecte noi de căutare: o notă în `docs/` și, dacă merită, o intrare în `tools/` + o pagină. Caută întâi în repo ce s-a mai căutat.
- Skill: `.claude/skills/contesta-pretul` (contestă orice preț sau estimare dată de Claude).
