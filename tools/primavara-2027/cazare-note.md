# Cum se citesc prețurile de cazare pentru excursia din primăvara 2027

Scris pe 14 decembrie 2026, după ce o sesiune a pierdut vreo zece pași pe Google Hotels.
Frate cu `tools/zboruri-asia-note.md`, care ține aceleași lecții pentru zboruri.

## Google Hotels: nu-l folosi

- **Ignoră `checkin=` / `checkout=` din adresă.** Pagina se încarcă oricum pe noaptea curentă și
  scrie „Set your dates to update prices / Prices shown for &lt;azi&gt; – &lt;mâine&gt;". Prețurile de sub
  mesajul ăla sunt de azi, nu de pe datele cerute.
- **Dialogul „Change dates" nu ține intervalul.** `form_input` pe câmpul de check-in prinde,
  pe cel de check-out nu; un clic pe ziua de plecare resetează intervalul și o ia de la capăt
  cu ziua aia ca sosire. Încercat prin `form_input`, prin clic pe `ref` și prin clic pe
  coordonate — același rezultat de fiecare dată.
- **Prețurile ies în lei chiar cu `curr=EUR`.** Filtrul lateral scrie „Under lei 150".

## Booking: ia datele direct din adresă

```
https://www.booking.com/searchresults.html?ss=<locul>&checkin=2027-03-27&checkout=2027-03-30
  &group_adults=2&no_rooms=1&group_children=0&selected_currency=EUR&lang=en-us
```

- Verifică mereu antetul paginii înainte să crezi vreun preț: trebuie să scrie exact intervalul
  cerut („Sat, Mar 27 — Tue, Mar 30"). Dacă `ss=` nu e recunoscut, Booking cade înapoi pe noaptea
  curentă și întoarce zero rezultate — așa a pățit `Mabul Island, Malaysia`. Atunci se caută
  orașul mare din apropiere (`Semporna`), nu insula.
- **Prețul afișat e pe toată șederea, nu pe noapte.** Pentru nopți se împarte la numărul lor.
- Filtre utile: `&nflt=review_score%3D80` (nota 8+), `&order=distance_from_search`,
  `&order=bayesian_review_score`.
- Extragerea se face din `[data-testid="property-card"]`, cu `title`,
  `price-and-discounted-price`, `review-score`, `distance` și primul `a[href*="/hotel/"]`.

## Ce nu e pe Booking

- **Raja Ampat.** Pensiunile au tarif fix, pe noapte, cu trei mese incluse, pe
  stayrajaampat.com, iar rezervarea se face prin formularul de pe pagina fiecăreia.
- **Resorturile de scufundări de pe Mabul, Kapalai și Pom Pom.** N-au apărut în căutarea pe
  `Semporna`; prețurile rămân cele de pe paginile de agenție (amazingborneo.com), pe persoană,
  în pachet, fără tarif pe noapte pentru 2027.
