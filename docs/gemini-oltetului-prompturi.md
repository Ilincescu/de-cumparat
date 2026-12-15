# Oltețului 20: ce a făcut Gemini și cum îl rog data viitoare

Scris 2026-12-15, după prima rundă cu Gemini (dosarul `Desktop\design`). Casa: [fișa](case/gusterita-oltetului-vecina.md), planurile la scară: [oltetului-amenajare.html](../oltetului-amenajare.html).

## Ce a ieșit în prima rundă

| Fișier | Ce arată | Verdict |
|---|---|---|
| `7.jpeg` | living jos, canapea în L, masă lungă, un perete verde salvie, scara neagră păstrată | bun, structura camerei e păstrată |
| `7-1.jpeg` | același living, cu cuier lângă ușă, colț de citit cu fotoliu, bibliotecă, birou lângă fereastră, plante | cel mai bun, ce ai cerut e acolo |
| `8.jpeg`, `8-1.jpeg` | dormitor de sus, pat mare, dulap cu uși glisante, ușa de balcon se vede | arată bine, dar camera pare mai lată decât cei 3,17 m reali |
| `8-3.jpeg` | același dormitor din alt unghi, dulap glisant pe dreapta | la fel |
| `1-1.jpeg` | curtea din față | aproape neschimbată: tot pavaj, fără gard viu peste curte, fără intimitate |

## Ce lipsește încă

- Bucătăria, baia de jos, holul de sus (nu există poză de el), dormitorul mic ca birou.
- Curtea din față cu intimitate, curtea din spate.
- Baia nouă de sus.

## De ce a greșit Gemini

1. Prompturile lungi cu metri, mp și coduri de culoare l-au încurcat. Cu cât textul e mai lung, cu atât schimbă mai mult din cameră.
2. A primit două poze într-un mesaj și le-a amestecat. O poză per mesaj.
3. I-ai cerut planuri și randări în aceeași conversație. Când limita de imagini s-a terminat, a trecut pe text și a spus „nu pot genera”. Nu e o greșeală de prompt, e limita zilnică. Se resetează, o conversație nouă merge.
4. La curte i-ai cerut și să schimbe fațada. Cere-i în prompt să nu se atingă de casă.

## Cum lucrezi data viitoare

- Un chat nou pentru fiecare cameră. Lipești cartea de stil o dată, apoi atașezi o poză și lipești promptul camerei.
- O singură poză atașată per mesaj.
- Dimensiunile le spui în cuvinte simple (cât o ușă, cât o mașină), nu doar cifre.
- Dacă iese greșit, spui o singură schimbare („dulapul pe peretele din stânga”), nu refaci promptul.

## Pozele de atașat (sursele originale)

Dosarul cu toate pozele anunțurilor: `C:\Visma\case-sibiu\.claude\worktrees\gusterita-address-78b806\poze-pentru-gemini\oltetului-20\` (harta lor e în `..\CITESTE.txt`). Pozele tale de la vizită și releveul sunt în `C:\Users\mihai.ilincescu\Desktop\design\`.

| Camera | Poza de atașat | Dosar |
|---|---|---|
| Living | `casainvest-01.jpg` | oltetului-20 |
| Bucătărie | `casainvest-10.jpg` | oltetului-20 |
| Baia de jos | `maac-08.jpg` | oltetului-20 |
| Dormitor mare (27 mp) | `maac-03.jpg` | oltetului-20 |
| Dormitor mediu | `maac-04.jpg` | oltetului-20 |
| Curtea din față | `1.jpeg` (sau `2.jpeg`) | Desktop\design |
| Curtea din spate | `casainvest-15.jpg` | oltetului-20 |
| Releveul (nu se editează, doar îl arăți) | `3.jpeg`, `4.jpeg`, `5.jpeg` | Desktop\design |
| Hol de sus, al doilea dormitor mediu | nu există în anunțuri: pozele tale de la vizită | telefon |

## Mai multe poze deodată

Se poate, dar mai slab: Gemini a amestecat pozele când i-ai dat două odată. Compromisul: câte un grup de camere de același fel, cu un prompt care le cere separat.

```text
I attach 3 photos of 3 different rooms. Edit each photo on its own, one edited image per photo, in the same order. Do not mix the rooms. Keep each room exactly as it is (walls, windows, doors, ceiling, camera angle, size). Use the style from my first message. Photo 1 is the kitchen, photo 2 is the bathroom, photo 3 is a bedroom (3.2 m wide, the balcony door must stay a real door, bed 160 x 200 cm with its headboard on the short wall). Return 3 images.
```

Dacă iese amestecat, treci pe câte una. Limita zilnică de imagini contează la fel: 3 poze într-un mesaj consumă 3 imagini.

## 1. Cartea de stil (o lipești prima în chat)

```text
You are editing real photos of a house I want to buy. For every photo I send, keep the room exactly as it is: the walls, the windows, the doors, the ceiling, the staircase, the camera angle and the size of the room. Do not make the room bigger or wider. Do not change the outside of the house. Change only the furniture, the finishes and the decor.

Style for the whole house: warm minimalist, calm, with many healthy green plants. Warm white walls, one sage green accent wall per room, light oak floors and furniture, natural linen curtains and bedding, small matte black details (lamps, handles, frames). Nothing glossy. Bright natural daylight, realistic interior photo, same size as the original.

Reply only with the edited photo.
```

## 2. Prompturi pe cameră (după cartea de stil, cu poza atașată)

**Living jos** (poza `casainvest-01`; varianta bună din `7-1` e deja făcută)
```text
Edit this photo. Keep the front door, the windows and the stairs with the black railing where they are. Add: near the front door a place for coats and shoes (wall hooks, a low oak shoe bench); a reading corner with an armchair, a floor lamp and a small oak bookcase; a small desk with a chair by a window; a large linen L-shaped sofa on a wool rug; a long oak dining table for eight; many plants. Remove the TV unit and the wallpaper.
```

**Bucătărie** (poza `casainvest-10` sau `maac-02`)
```text
Edit this photo of the kitchen. Keep the window, the doors and the layout of the kitchen line. Matte warm white handleless cabinets, a light oak worktop, a plain light backsplash, a light beige matte floor tile, a round oak breakfast table with four chairs near the window, a few plants. Remove the old brown tiles and the clutter.
```

**Baia de jos** (poza `maac-08`)
```text
Edit this photo of the bathroom. Keep the position of the shower, the toilet, the sink, the window and the door. Large matte warm white wall tiles, light grey-beige floor tile, a walk-in glass shower, a wide oak vanity with a round mirror, black matte taps, one plant.
```

**Dormitor de sus, cu pat de 160 × 200** (poza `maac-04` sau `maac-03`)
```text
Edit this photo of a bedroom. The room is only 3.2 m wide and 5.1 m long, so keep it narrow, do not widen it. The balcony door at the far end must stay a real door and be able to open fully. Put the bed with its headboard on the short wall, as far as possible from the balcony door: a 160 x 200 cm bed, about 70 cm of free floor on each side. Put a wardrobe along one long wall, in the free part of the room between the bed and the balcony door, not beside the bed. Linen headboard, cream and sage bedding, two black bedside lamps, plain linen curtains, a few plants.
```

**Dormitorul mic ca birou** (aceeași poză de dormitor, ca să păstreze camera)
```text
Edit this photo and turn the room into a home office for one person. Keep the room narrow (3.2 m wide) and keep the balcony door free. Put a long oak desk, 160 cm wide, facing the wall on the long side, an ergonomic chair, a tall open oak bookcase on the other long wall, a daybed that folds out for a guest, a floor lamp and several plants.
```

**Holul de sus**: nu există poză. Folosește poza ta de la vizită, cu promptul din chat (scară cu balustradă neagră, raft jos din stejar, plante).

**Curtea din față, cu intimitate** (poza `1.jpeg`, una singură)
```text
Edit this photo of the front yard. Do not change the house, its yellow facade, the balcony, the white doors, the tall wall on the right or the thuja on the left. The yard is 7.5 m wide and about 20 m deep. Keep 6 m of paving next to the street for two cars. Behind that, across the whole width, a dense evergreen hedge 1.8 m tall, with a narrow gap for a gate. Behind the hedge, the paving is removed: lawn, planted borders with grasses and shrubs along both sides, and a light oak terrace with a pergola in front of the house doors. On the right wall, climbing plants on wires so the neighbours' windows are hidden. Realistic exterior photo, same camera angle.
```

**Curtea din spate** (poza `casainvest-15`)
```text
Edit this photo of the narrow back yard (3 m wide strip behind the house). Keep the house wall and the door. Replace the plywood shed with a neat oak-clad shed 2.5 m wide, add a small oak deck with a bench, gravel kept between planted beds with ferns and hostas, a wooden privacy screen along the fence.
```

## Ce spun în Gemini dacă iese greșit

- „Same photo, but the room is too wide. Keep it 3.2 m wide.”
- „The balcony door must be a full door, not only a window.”
- „Do not change the house facade.”
- Dacă zice că nu poate genera imagini: limita zilnică s-a terminat, reiei mâine într-un chat nou.
