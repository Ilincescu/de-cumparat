# Unde am rămas, vineri 2026-12-11, seara

Scris ca sesiunea următoare, chiar dintr-un alt cont Claude, să continue fără istoricul conversației. Tot ce e aici e în repo, pe `main`, și publicat pe https://ilincescu.github.io/de-cumparat/. Citește întâi `CLAUDE.md` și `REGULI.md`.

## Ce s-a făcut azi pe casele din Gușterița
- **Celibidache 4** (casa favorită, 223.700 €): totul e în `docs/case/gusterita-celibidache-4.md`. Azi au venit de la agent, prin Mihai: planul cu tabelul de suprafețe (117,2 mp), facturile de gaz și curent din 2026, certificatul energetic (aria utilă 103,64 mp, clasa B, făcut în 2020, **înainte de izolație**) și extrasul de carte funciară (teren 300 mp, 108 mp teren pentru construcții, garajul nu apare, fără sarcini). Mihai a spus că izolația e „polistiren de 10 de jos pana sus” și că garajul nu e intabulat.
- **Corecțiile pentru top** sunt în `tools/corectii.json`: 104 mp utili (certificatul, nu cei 117 ai tabelului: alegerea e a mea, se schimbă într-un rând), teren 300, curte 192. `tools/aplica-corectii.js` rescrie acum textul corecției când ea se schimbă a doua oară.
- **Topul de case** (`azi.json`): Celibidache 82 de puncte, Oltețului (199.000 €, 146 mp) 82, Lazaret 62. Egalitate: `tools/azi.js` nu are departajare, deci ordinea dintre primele două nu înseamnă nimic.
- **Regula nouă** (Mihai): la egalitate nu rup după un criteriu, pun alături avantajele fiecărei case. Comparația făcută e în `docs/case/gusterita-oltetului-vecina.md`, la „Comparație cu Celibidache 4”. Mihai a observat că Oltețului are mult mai mult spațiu.
- **Burlanele și canalizarea**: apa de ploaie merge acum pe teren, tuburile acoperite din față sunt racorduri nefolosite spre canalizare. Pentru tipul canalizării de pe stradă, Mihai trimite o întrebare la Apă Canal Sibiu.

## Ce așteaptă
1. **Mihai a cerut „adresa ei pe map”**, despre casa cu mai mult spațiu (Oltețului, 199.000 €). Lotul e confirmat de Mihai pe satelit (2026-12-17); numărul e Oltețului 20. Punctul estimat, pe Google Maps: https://www.google.com/maps?q=45.81073,24.17441 (două loturi vecine se potrivesc la fel; anunțul Casa Invest scrie „strada Podului”). Celibidache 4: https://www.google.com/maps/search/?api=1&query=Strada+Sergiu+Celibidache+4+Sibiu
2. **Email la Apă Canal Sibiu**, trimis de Mihai (eu nu pot trimite). Adresa corectă e `callcenter@apacansb.ro` (cu două „c”): prima încercare a fost la `allcenter@…` și s-a întors „Address not found”. Subiect propus: „Intrebare despre canalizarea de pe strada Sergiu Celibidache, Gusterita”. Text: întrebări despre canalizare separată pentru ploaie, avizul pentru burlane și taxa de apă pluvială, fără număr de casă. Alternativă: `office@apacansb.ro` sau telefon 0269 962.
3. **Mesajul către agentul de la Celibidache** (doar ce lipsește, două-trei propoziții, fără diacritice, Mihai îl trimite): înălțimile (tavanul de la parter, peretele drept și punctul cel mai înalt de la mansardă), cine a stat în casă și cât timp, ce s-a izolat de fapt cu polistirenul și când, dacă are factură sau garanție, și dacă 108 mp „teren pentru construcții” sunt doar casa sau și garajul. Nu mai întreba de garajul neintabulat, de facturi, de plan sau de extras (le are).
4. **Neconfirmat**: dacă anunțul OLX „PROPRIETAR” e chiar al proprietarului (Mihai a întrebat dacă poate merge direct la proprietar).

## Reguli de reținut
- Repo-ul e **public**: fără nume, telefoane sau date din acte ale altor oameni (nume de proprietari din extras, numele agentului, numere de facturi, coduri de client).
- Răspunsuri în română, scurte, verdictul primul; fiecare rând de tabel cu linkul lui.
- Ce spune Mihai se salvează în aceeași tură, cu cuvintele lui și data, în fișierul pe care îl citește scriptul (tabelul din `CLAUDE.md`).
- Livrare: commit, `git fetch && rebase origin/main`, `git push origin HEAD:main`, apoi verifici pe site (publicarea durează 3–4 minute). Rulezi `node tools/verifica-text.js` și, după ce schimbi fișe de case, `node tools/case/index.js`.
- Nu pot trimite mesaje în numele lui Mihai; ciornele merg într-un bloc ```text, în română fără diacritice.
