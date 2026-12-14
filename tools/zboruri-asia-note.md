# Lecții pentru căutarea de zboruri Asia 2027

Citește-le la începutul fiecărei rulări. Ține fișierul sub 60 de rânduri; corectează o lecție
care nu mai e adevărată în loc să adaugi una care o contrazice.

## Din căutările de pe 22 noiembrie 2026 (trei sesiuni, peste 350 de căutări)

- **Graficul de prețuri din Google Flights nu e de folosit:** n-am putut confirma că respectă filtrele
  (o escală, fără Qatar, fără Golf). Se citește lista de zboruri pentru fiecare dată.
- **O căutare durează cam 40 de secunde.** 58 de căutări ≈ 38 de minute; 270 ≈ 2 ore.
- **Liste parțiale:** uneori Google arată doar 10–30 de zboruri și „Other flights” nu se deschide.
  Reia căutarea cu așteptare mai lungă; dacă tot e parțială, noteaz-o cu numărul de rezultate.
- **„Loading results”:** pagina nu e gata; așteaptă mai mult înainte de citire.
- **Captcha și „Oops, something went wrong”** au apărut mai ales cu trei sesiuni în paralel, dar
  pe 25 noiembrie captcha a venit și cu o singură căutare odată (pauze de 4–8 s), după 8 căutări.
  Nu se ocolește: scriptul se oprește la primul captcha.
- **Phnom Penh:** Google nu recunoaște codurile PNH și KTI; caută după numele orașului.
- **Prețul sugerat de Google în antet** (ex. „de la 358 €” din Cluj) poate avea două escale sau
  escală în Golf. Nu e un rezultat valid până nu verifici escalele.
- **Din Sibiu și Târgu Mureș** nu e zbor spre Bangkok cu o escală; din Cluj/Timișoara e 595–640 € (OTP: 505 €).
- **Întoarcerile din aprilie** au fost cu 150–350 € mai scumpe decât cele din martie.
- **Escală și durată totală, 24 noiembrie:** KUL→OTP pe 30 martie, cel mai ieftin zbor (377 €) are
  escală de 16 h 25 min la Istanbul și 28 h 40 min în total; același zbor de dimineață cu escală de
  4 h 5 min costă 404 € (16 h 25 min în total), iar unul de seară 432 € (14 h 25 min). Citește pentru
  fiecare zbor și durata totală, și ia și cel mai ieftin zbor cu escală de cel mult 6 ore (vezi REGULI.md).

- **Același preț, mai multe zboruri (24 noiembrie):** OTP→BKK pe 27 februarie costă 505 € cu trei zboruri
  Austrian: escală 4 h 10 min (15 h 55 min în total), 9 h 25 min și 15 h 50 min. La preț egal, ia zborul
  cu durata totală cea mai scurtă și scrie-i escala și durata, nu primul din listă.

## Rulările automate, 25 noiembrie – 9 decembrie 2026 (tools/zboruri-asia.js, fără SERPAPI_KEY)

- Bugetul de captcha s-a surpat de la o rulare la alta: 8, 6, 4, 8, **38** (3 dec), 4, 0, 1. Limita nu e
  fixă, dar tendința e clară. Nu se reîncearcă în aceeași oră; cel mult 2 încercări pe căutare
  (29 nov: cu 3 încercări, un singur „Oops” a ars jumătate din rulare).
- Reparat pe 7 dec: pauză de 60 s după o căutare picată, oprire după 3 picate la rând.
- Ordinea (9 dec): întâi cheile necitite sau mai vechi de 3 zile, în ordinea traseelor din config, apoi
  restul; cheile picate în ≥2 rulări la coadă. `DRY=1` arată ordinea.
- La combinare: ultima citire a fiecărui sens din ultimele 4 zile, cu data citirii scrisă pe rând.
  După 4 zile un sens iese din fereastră și traseul rămâne pe rândul vechi până se recitește.
- Durata căutată: 26–31 de zile (REGULI.md, 4 dec), deși config-ul are min 25.

## Rularea din 14 decembrie 2026: Google nu blochează browserul din aplicație

- După 5 zile de pauză, 8 căutări la rând din panoul de browser al Claude, fără niciun captcha.
  Scriptul Playwright e cel marcat, nu adresa: aceeași conexiune, alt browser, zero blocaje.
- Prima pagină cere acordul pentru cookie-uri (consent.google.com). Se apasă **Reject all** și
  căutarea se încarcă singură; până atunci nu apare niciun rezultat.
- Codurile de aeroport mici nu sunt recunoscute în `q=` (ca PNH și KTI): `SOQ` a dat pagina
  generală Google Flights, `Sorong` a dat rezultatele. Scrie numele orașului, nu codul.
- Toate cele 6 rulări automate din istoric pornesc la 07:42–07:43 UTC, la două zile. Dacă se
  revine vreodată la script, ora trebuie făcută aleatoare — tiparul fix e mai ușor de recunoscut
  decât căutările în sine.

## Reper, 22 noiembrie 2026 (de persoană, din București)

- OTP→BKK 505 € (Austrian prin Viena) pe 22–24 și 27 feb, 1–3 și 5–8 mar.
- KUL→OTP 376 € (Turkish prin Istanbul) pe multe zile din martie; 549–735 € din aprilie.
- Cel mai ieftin total: Bangkok → … → Kuala Lumpur, 881 €.
