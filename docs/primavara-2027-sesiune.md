# Primăvara 2027 în Asia: ce s-a făcut în sesiunea din 24 noiembrie – 10 decembrie 2026

Pagina: https://ilincescu.github.io/de-cumparat/primavara-2027.html (fișierul `primavara-2027.html`).

## Cerința
Mihai și Raluca, cam 4 săptămâni între 7 februarie și începutul lui aprilie 2027, oriunde e cald; plecare și întoarcere București. Prețuri de persoană, dus-întors, cu cazare, mâncare și activități, nu doar biletul. Fără Qatar și fără escală în Golf; Istanbulul e acceptat. Ulterior: Raja Ampat 6–7 nopți, nu o lună; Tawau cu Semporna și Kota Kinabalu câte o săptămână; între Raja Ampat și Tawau, Kuala Lumpur în loc de Bali; excursia poate fi oricând în martie.

## Ce există acum în repo
- `primavara-2027.html`: pagina, cu meniu: Pe scurt, **Comparație** (rânduri care se deschid, grupate pe regiuni, sortabile pe coloane și ieftin → scump), Date ieftine (zboruri București–Asia, citite la 2 zile), vremea feb–mar, secțiuni pe țări (Thailanda, Vietnam, Laos, China, Sri Lanka, Bali, Africa de Vest, Greu de ajuns), trei trasee complete (Indochina fără grabă, Bali–Raja Ampat–Sabah, **Martie cu Kuala Lumpur**), Surse.
- `REGULI.md`, secțiunea „Excursia în Asia, primăvara 2027”: regulile de mai sus și lecțiile despre căutări.
- `tools/zboruri-asia.js`, `tools/zboruri-asia-config.json`, `tools/zboruri-asia-note.md`, `zboruri-asia.json`: sarcina programată care citește Google Flights.
- `tools/primavara-2027/`: `construieste-comparatia.py` (generează secțiunea „Comparație” din date: `python3 -I tools/primavara-2027/construieste-comparatia.py primavara-2027.html tools/primavara-2027/daily.json`; testat, dă aceeași pagină), `indochina.json` (prețurile traseului Indochina), `verifica-layout.js` (nu depășește ecranul la 390 și 1024 px).

## Sarcina programată
„Prețuri zboruri Asia 2027”: rulează la 2 zile, la 9:41 ora României, din mediul „Github”. Actualizează doar secțiunea `#date-ieftine` (`#citit`, `#cel-mai-ieftin`, `#tabel-trasee`) și `zboruri-asia.json`. Promptul nu se poate schimba din altă conversație: regulile noi se pun în `REGULI.md`, pe care o citește la fiecare rulare.

## Rezultate-cheie (Google Flights, 22 noiembrie – 5 decembrie 2026, de persoană)
- Cel mai ieftin zbor din București: Bangkok → Kuala Lumpur, 881–882 € dus-întors (Austrian 505 € dus, Turkish 377 € întors; 27 feb – 30 mar). În aprilie, întoarcerea costă 738 €.
- Totaluri pentru doi, 28 de zile: India cam 3.700 €, China cam 4.400 € (estimat), Vietnam, Filipine, Bali, Sri Lanka cam 5.800 €, Thailanda cu Malaezia 6.600 €, Indochina fără grabă 6.800 €, Bali–Raja Ampat–Sabah 8.000 €, Martie cu Kuala Lumpur cam 8.100 €.
- Fără Golf nu există zbor valid din București spre Sorong, Makassar, Surabaya, Samoa, Tonga, Vanuatu, Palau; Fiji și Noua Caledonie doar cu Qatar.
- Un bilet dus-întors costă mult mai puțin decât suma a două bilete simple (Bali: 906 € dus-întors, față de 627 € + 649–902 €).

## Lecții
- Google Flights: o căutare durează cam 40 s; sesiunile paralele dau captcha; pe 4 decembrie IP-ul unui container a fost blocat. Kayak și budgetyourtrip cer verificarea „sunteți om” sesiunilor din cloud: nu se ocolește, prețurile se iau din browserul lui Mihai.
- Orice zbor se caută pe 26–31 de zile între dus și întors, nu pe 12–22 de zile.
- Fiecare cifră pe pagină are sursa și data citirii; estimările au „~”, iar zborurile cu Golf au ⚠.
- Cheia SerpApi n-a fost pusă nicăieri (cea lipită în chat trebuie considerată expusă).

## De făcut
- Prețurile Kayak multi-city, din browserul lui Mihai (sesiune pe calculator, cu extensia Claude în Chrome).
- Prețurile traseului pe martie, pe datele exacte, mai ales 12–13 martie (Eid al-Fitr, în jur de 9–10 martie).
- Singapore ca hub: necitit (Google a blocat sesiunea). Permisele Sipadan, locul la Panalaban (Kinabalu), vizele (Cambodgia, Laos, Indonezia).
- Zborurile Bangkok → Hoi An, Pakse și Kuala Lumpur → Sorong (preț).
