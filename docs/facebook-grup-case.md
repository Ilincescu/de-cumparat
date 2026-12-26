# Grupul de case de pe Facebook, citit cartier cu cartier

**Ce a cerut Mihai:** „Caut în grup pe fiecare cartier și adaug în date.json ce nu avem”
(26 decembrie 2026).

**Unde:** grupul [Vanzari-Inchirieri case la tara din judetul Sibiu](https://www.facebook.com/groups/673147667311690/),
cel în care postează pagina [Listari case Sibiu](https://www.facebook.com/groups/673147667311690/user/61565829146479/).
Citit din Chrome, cu cont. Datele brute: `tools/snapshots/facebook-grup-2026-12-26.json`.

**Cum:** căutarea din grup, pe rând pentru *gusterita*, *turnisor*, *tiglari*, *lupeni*,
*terezian*, *lazaret* și *arhitectilor*. Pentru fiecare, derulare până la capăt, apăsat
„Vezi mai mult” pe fiecare postare și citit textul întreg. **376 de postări** în total.

## Rezultatul

**O singură casă pe care n-o avea nicio altă sursă**, și aceea nu trece filtrele.

| Casa | Cartier | Preț | De ce nu intră |
|---|---|---|---|
| 112 mp, curte 502 mp, „la 2 străzi” | Gușterița | 150.000 € | **două corpuri** — în curte mai e o casă semifinisată cu 2 camere |
| [2 corpuri, 100 mp utili, teren 500](https://intermedcasasibiu.ro/proprietate/casa-2-corpuri-turnisor/) | Turnișor | 185.000 € | două corpuri |
| 80 mp utili, 2 corpuri, teren 330 | Lupeni | 220.000 € | două corpuri |
| 90 mp utili, 4 camere | Turnișor | 169.000 € | curte de 30 mp |
| 87 mp utili pe 3 niveluri, teren 133 | Arhitecților | 209.990 € | curtea iese sub 100 mp |
| duplex 113 mp utili, curte 130 mp | Arhitecților | 200.000 € | duplex |
| 7 camere, teren 997, spațiu comercial | Terezian | 249.000 € | peste plafonul de 230.000 € |

Case pe care le aveam deja, regăsite și acolo:

| Casa | Cartier | Preț | Stare la noi |
|---|---|---|---|
| [100 mp utili, curte liberă 282 mp](https://www.storia.ro/ro/oferta/casa-individuala-curte-generoasa-si-intimitate-o-combinatie-rara-IDIXOt) | Gușterița | 249.000 € | în `date.json`, peste plafon |
| [75 mp utili, teren 232, str. Varului](https://www.storia.ro/ro/oferta/comision-0-casa-individuala-cu-curte-si-gradina-232-mp-str-varului-IDJpWv) | Țiglari | 125.000 € | respinsă deja |
| [159 mp, cu anexă](https://www.storia.ro/ro/oferta/cas-de-vnzare-sibiu-3-camere-tiglari-159-mp-anex-IDIHFT) | Țiglari | 189.900 € | în `date.json` |
| [96 mp utili, teren 433](https://lajumate.ro/ad/casa-individuala-si-curte-de-480-mp-zona-piata-cluj-16888998) | Piața Cluj | 207.000 € | respinsă deja |

La **Lazaret** n-a fost nicio casă de vânzare din septembrie încoace (30 de postări).

## De ce n-a intrat nimic în `date.json`

Casa de 150.000 € e singura necunoscută, dar postarea trimite la listari.ro cu adresa
tăiată de Facebook, iar pe listari.ro nu mai apare (căutat în aceeași zi). Fără link
direct și fără dovadă că anunțul mai e activ, nu i-am scris un rând — ar fi fost un rând
mort într-o listă în care fiecare rând trebuie să ducă undeva. Oricum ar fi căzut la
filtrul de două corpuri. Datele ei sunt în snapshot, dacă reapare.

## Ce am învățat despre grup

Majoritatea postărilor din Gușterița sunt casa de pe **Sergiu Celibidache 4**, pusă de 12
agenții cu exact același text. Prețul din grup l-a urmat pe cel de pe site-uri: 229.000 €
pe 1 decembrie, 223.700 € de pe 15 decembrie. Grupul nu aduce case noi din Gușterița — le
reia pe aceleași.

**Corectură:** pe 26 decembrie am spus întâi că postarea de 229.000 € din 26 noiembrie e
altă casă decât Celibidache 4, fiindcă pozele arătau o bucătărie roșie și parchet gălbui,
iar anunțurile casei au podea gri. Era greșit — comparasem 4 poze din peste 20, iar
bucătăria nu era printre ele. Textul postării e cuvânt cu cuvânt anunțul casei. Regula
care a ieșit de aici e în `REGULI.md`: potrivirea se face pe cifre (mp utili, teren,
compartimentare, evoluția prețului), nu pe poze.

## Surse

| Afirmație | Sursă |
|---|---|
| 376 de postări citite, pe 7 cartiere | `tools/snapshots/facebook-grup-2026-12-26.json`, câmpul `postari_citite` |
| textul și prețul fiecărei case | același fișier, câmpul `case` |
| care case sunt deja la noi și care respinse | `date.json` și `tools/respinse.json`, verificate pe teren, mp utili și preț |
| casa de 150.000 € nu mai e pe listari.ro | căutare pe listari.ro/vanzari, 2026-12-26 |
