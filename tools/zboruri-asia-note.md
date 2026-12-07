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
- **Din Sibiu și Târgu Mureș** nu există zbor spre Bangkok cu o singură escală. Din Cluj și
  Timișoara dusul e mai scump decât din București (595–640 € față de 505 €).
- **Întoarcerile din aprilie** au fost cu 150–350 € mai scumpe decât cele din martie.

- **Escală și durată totală, 24 noiembrie:** KUL→OTP pe 30 martie, cel mai ieftin zbor (377 €) are
  escală de 16 h 25 min la Istanbul și 28 h 40 min în total; același zbor de dimineață cu escală de
  4 h 5 min costă 404 € (16 h 25 min în total), iar unul de seară 432 € (14 h 25 min). Citește pentru
  fiecare zbor și durata totală, și ia și cel mai ieftin zbor cu escală de cel mult 6 ore (vezi REGULI.md).

- **Același preț, mai multe zboruri (24 noiembrie):** OTP→BKK pe 27 februarie costă 505 € cu trei zboruri
  Austrian: escală 4 h 10 min (15 h 55 min în total), 9 h 25 min și 15 h 50 min. La preț egal, ia zborul
  cu durata totală cea mai scurtă și scrie-i escala și durata, nu primul din listă.

## Rulările din 25, 27 și 29 noiembrie 2026 (tools/zboruri-asia.js, fără SERPAPI_KEY)

- Captcha după 8, 6 și 4 căutări (dar 38 pe 3 dec: limita variază, nu e fixă). Nu se
  reîncearcă în aceeași oră. Cel mult 2 încercări pe căutare (29 nov; „Oops” cu 3 a ars jumătate).
- Ordinea: întâi cheile necitite, apoi cele citite cel mai demult (din zboruri-asia.json); `DRY=1` o arată.
- La combinare: ultima citire a fiecărui sens din ultimele 4 zile, cu data citirii scrisă pe rând.

## Rulările din 1 și 3 decembrie 2026

- 1 dec: 8 citite, captcha la a 9-a. 3 dec: 38 citite în 26 min, captcha la a 39-a. Combinate: BKK→KUL 882 €,
  BKK→SIN 956 € (1 dec); KUL→BKK 1.014 €, DPS→SIN 1.044 €, SIN→BKK 1.118 €, HAN→BKK 1.228 € (3 dec).
- După 4 zile un sens iese din fereastră; traseul rămâne pe rândul vechi, cu datele citirii, până se recitește.

## Rularea din 5 decembrie 2026

- 4 citite, 6 „Oops”, captcha la a 11-a. Acum: pauză de 60 s după o picată, oprire după 3 la rând.
  Durata 26–31 de zile (REGULI.md, 4 dec), deși config-ul are min 25.

## Rularea din 7 decembrie 2026

- 3 min, nimic citit: OTP→HAN 6 mar „Oops” (a treia rulare la rând), captcha la a doua căutare.
- Reparat: o cheie picată în ≥2 rulări de la ultima citire reușită merge la coada listei, nu în față.
  Combinațiile din 3 dec ies din fereastră pe 8 dec: rularea din 9 dec trebuie să le recitească.

## Reper, 22 noiembrie 2026 (de persoană, din București)

- OTP→BKK 505 € (Austrian prin Viena) pe 22–24 și 27 feb, 1–3 și 5–8 mar.
- KUL→OTP 376 € (Turkish prin Istanbul) pe multe zile din martie; 549–735 € din aprilie.
- Cel mai ieftin total: Bangkok → … → Kuala Lumpur, 881 €.
