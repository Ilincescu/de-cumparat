#!/usr/bin/env python3
"""Builds the comparison section of primavara-2027.html and swaps it in.
Usage: python3 -I build_cmp.py <html> <daily.json>
daily.json: {"thailand": {"avg":95,"acc":..,"food":..,"trans":..,"ent":..}, ...}  (USD per person per day, budgetyourtrip categories)
"""
import json, re, sys

html_path, daily_path = sys.argv[1], sys.argv[2]
DAILY = json.load(open(daily_path, encoding='utf-8'))
RATE, PD = 1.10, 56          # 1 EUR = 1.10 USD ; 2 persons x 28 days


def r100(x):
    return int(round(x / 100.0)) * 100


def fmt(n):
    return f'{int(n):,}'.replace(',', '.')


def comps(key, avg=None):
    """returns (acc, food, act) in EUR for two persons, 28 days, scaled so that they add up to avg."""
    d = DAILY.get(key)
    if not d:
        return None
    cats = {'acc': d.get('acc'), 'food': d.get('food'), 'act': (d.get('trans') or 0) + (d.get('ent') or 0)}
    tot = sum(v for v in cats.values() if v)
    a = avg if avg else d.get('avg') or tot
    return tuple(cats[k] / tot * a * PD / RATE for k in ('acc', 'food', 'act'))


A = 'href="#'
Z = []   # zones


def zone(**kw):
    Z.append(kw)


# ---------- ASIA DE SUD-EST ----------
zone(grp='sudest', key='thailand', name='Thailanda + Malaezia', sub='Bangkok → Kuala Lumpur · Phuket, Krabi', flight=1762, avg=95,
     det=[
         '<b>Zbor:</b> București → Bangkok 505 € (Austrian prin Viena, escală de 4 h 10 min, 15 h 55 min în total); Kuala Lumpur → București 377 € (Turkish prin Istanbul, escală de 16 h 25 min, 28 h 40 min în total) sau 404 € (escală de 4 h 5 min, 16 h 25 min în total), de persoană, 27 februarie – 30 martie. Citit din Google Flights, 22–24 noiembrie. <a href="#date-ieftine">Toate traseele</a>',
         '<b>Vremea:</b> Phuket și Krabi sunt bune în ambele luni, cam 33°C. Nordul (Chiang Mai) are fum din arderi, de evitat.',
         '<b>Intrare:</b> fără viză, 30 de zile. Pe 13–15 aprilie 2027 e Songkran, după întoarcere.',
         '<b>Cheltuieli:</b> 95 $ pe zi de persoană pentru Thailanda (Malaezia, 104 $), media budgetyourtrip, cu vizite.'],
     more='thailanda', moreName='Thailanda')
zone(grp='sudest', key='vietnam', name='Vietnam', sub='Ho Chi Minh, Da Nang, Hoi An', flight=2404, avg=66,
     det=[
         '<b>Zbor:</b> direct la Ho Chi Minh, 1.202 € de persoană; prin Bangkok și zbor intern ar ieși mai ieftin (traseele Hanoi → Bangkok și Bangkok → Ho Chi Minh sunt în <a href="#date-ieftine">tabelul de trasee</a>).',
         '<b>Vremea:</b> sudul e bun în ambele luni; centrul (Da Nang, Hoi An) e bun în martie, iar în februarie e răcoros și marea e la 23,5°C. Nordul (Hanoi) în februarie are 21,5°C ziua, 15,8°C noaptea, burniță și 1,5 ore de soare pe zi; 23,7°C ziua vine abia în martie. Citit pe 12 decembrie 2026. <span class="s"><a href="https://www.climatestotravel.com/climate/vietnam/hanoi">climatestotravel</a></span>',
         '<b>Intrare:</b> fără viză, 45 de zile.',
         '<b>Cheltuieli:</b> 66 $ pe zi de persoană, media budgetyourtrip, cu vizite.'],
     more='vietnam', moreName='Vietnam')
zone(grp='sudest', key='laos', name='Laos + Bangkok', sub='Luang Prabang, intrare prin Bangkok', flight=2410, avg=22, tilde=False,
     det=[
         '<b>Zbor:</b> traseul Bangkok → Kuala Lumpur, 881 €, plus Bangkok (Don Mueang) → Luang Prabang direct 105 € și Luang Prabang → Bangkok direct 219 €, de persoană, citite din Google Flights pe 24 noiembrie. Spre Vietnam: Luang Prabang → Hanoi direct, 193 €.',
         '<b>Vremea:</b> în februarie e bine (12–15°C dimineața, cam 28°C după-amiaza); din a doua jumătate a lui februarie până în aprilie e fum de la ars, și în sud. Fără mare.',
         '<b>Intrare:</b> viza e de verificat, sursele se contrazic.',
         '<b>Cheltuieli:</b> 22 $ pe zi (pagina budgetyourtrip, veche de 1,5–2 ani). Calculate toate cele 28 de zile la prețul Laosului; în realitate, o parte din zile ar fi la Bangkok.'],
     more='laos', moreName='Laos')
zone(grp='sudest', key='philippines', name='Filipine', sub='Manila → Palawan', flight=2204, avg=70,
     det=[
         '<b>Zbor:</b> Manila → Palawan, 1.102 € de persoană; zborul intern Manila–Palawan necăutat.',
         '<b>Vremea:</b> Palawan e foarte bun, plouă puțin din ianuarie până în aprilie; Cebu e bun în martie.',
         '<b>Cheltuieli:</b> 70 $ pe zi de persoană e cifra „mid-range”; la buget, 27 $ pe zi, cam 3.600 € în total.',
         '<b>Intrare:</b> viza necăutată.'],
     more='zone', moreName='tabelul de vreme')
zone(grp='sudest', key='indonesia', name='Bali (Indonezia)', sub='sezon ploios în februarie–martie', flight=1812, avg=65,
     det=[
         '<b>Zbor:</b> Bali → … → Singapore, 906 € de persoană.',
         '<b>Vremea:</b> de evitat: sezon ploios, 299 mm în februarie și 214 mm în martie.',
         '<b>Intrare:</b> viză la sosire (IDR 500.000), taxă turistică IDR 150.000, card de sosire All Indonesia. Nyepi, luni 8 martie 2027: aeroportul e închis 24 de ore.',
         '<b>Cheltuieli:</b> 79 $ pe zi de persoană, media budgetyourtrip pentru Bali (pagina Indoneziei dă 65 $): cazare 37 $ (cameră dublă 74 $), mâncare 32 $, transport local 8 $, restul vizite. Totalul de aici e mai mare decât cel din vechiul tabel (5.121 €).'],
     more='bali', moreName='Bali')
zone(grp='sudest', key='rajaampat', name='Raja Ampat (Indonezia)', sub='pensiuni, snorkeling, scufundări · greu de ajuns', flight=2550, tilde=True, custom=(1500, 0, 2400), foodincl=True,
     det=[
         '<b>Zbor:</b> estimat: București → Bali 627 € (Turkish, 20 februarie), Bali → Sorong 203 € (Lion Air direct) și înapoi 201 €, Bali → București 649 € (THAI + Turkish, 20 martie), citite pe 4 decembrie; un bilet dus-întors București ↔ Bali costa 906 € în căutarea din octombrie. Direct din București nu există niciun zbor valid spre Sorong: toate trec prin Abu Dhabi sau Doha.',
         '<b>Cazare:</b> pensiune cu toate mesele, 60–120 $ pe noapte pentru doi; mâncarea e inclusă.',
         '<b>Activități:</b> permis de parc (20–75 $ de persoană), feribot Sorong–Waisai, transferuri între insule, trei ieșiri cu barca la 10 nopți: cam 945 $ la 10 nopți, adică cam 2.400 € pe 28 de zile. Scufundări în plus, 37 $ pe scufundare.',
         '<b>Vremea:</b> în sezonul bun de scufundări (octombrie–aprilie), dar februarie are mare agitată și ploaie; martie e mai bun.',
         '<b>De știut:</b> 28 de zile numai aici nu are sens; sursele vorbesc de 7–10 nopți. La 10 nopți, totalul e 3.650–4.650 €. Cu scufundări în fiecare zi, 8.700–12.200 €.'],
     more='dorinte', moreName='Greu de ajuns')

# ---------- INDOCHINA (traseu combinat) ----------
import os
_IND = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'indochina.json'), encoding='utf-8'))
_legs = _IND['legs']
_known = sum(v for v in _legs.values() if v)
_unknown = [k for k, v in _legs.items() if not v]
_names = {'BKK-LPQ': 'Bangkok → Luang Prabang', 'LPQ-HAN': 'Luang Prabang → Hanoi', 'HAN-DAD': 'Hanoi → Da Nang', 'DAD-SGN': 'Da Nang → Ho Chi Minh', 'SGN-REP': 'Ho Chi Minh → Siem Reap', 'REP-BKK': 'Siem Reap → Bangkok'}
_legtxt = '; '.join(f"{_names[k]} {v} €" if v else f"{_names[k]} necitit" for k, v in _legs.items())
zone(grp='sudest', key='indochina', name='Indochina fără grabă', sub='Bangkok → Luang Prabang → Hanoi → Hoi An → Ho Chi Minh → Siem Reap → Bangkok',
     flight=2 * (_IND['otp_bkk'] + _IND['bkk_otp'] + _known), tilde=bool(_unknown), custom=(1300, 1200, 1000), est={'acc', 'food', 'act'},
     det=[
         '<b>Zbor:</b> București → Bangkok %d € (Austrian prin Viena) și Bangkok → București %d € (Turkish prin Istanbul, 13 h 20 min în total, pe 23 martie), de persoană; zborurile interne, de persoană: %s. %s' % (
             _IND['otp_bkk'], _IND['bkk_otp'], _legtxt,
             ('Zborurile necitite nu sunt în total, deci totalul e minimul.' if _unknown else 'Toate zborurile sunt citite din Google Flights.')),
         '<b>Ritm:</b> 27 de nopți: Bangkok 2, Luang Prabang 6, Hanoi 2, Hoi An și Da Nang 8, Ho Chi Minh 3, Siem Reap 5, Bangkok 1. Șase opriri, cu 5–8 nopți în locurile mari. Dacă vrei și mai lent, scoți Hanoi și Ho Chi Minh.',
         '<b>Intrare:</b> Thailanda 30 de zile fără viză, Vietnam 45 de zile fără viză; Cambodgia cere viză (e-viză 30 $, unele surse 36 $); Laosul: sursele se contrazic, de verificat.',
         '<b>Cheltuieli:</b> medie ponderată pe nopți, cam 70 $ pe zi de persoană (Thailanda 95 $, Vietnam 66 $, Cambodgia 72 $, iar Laosul, la lipsa unei cifre bune, la 66 $), plus permisul Angkor de 3 zile, 62 $ de persoană. Împărțirea pe categorii e estimată.'],
     more='indochina', moreName='Indochina fără grabă')

# ---------- BALI + RAJA AMPAT + SABAH (traseu complet) ----------
zone(grp='sudest', key='balisabah', name='Bali, Raja Ampat și Sabah', sub='Bali → Raja Ampat → Tawau → Kota Kinabalu · 28 de zile, traseu complet', flight=3622, custom=(1500, 1300, 1600), est={'acc', 'food', 'act'},
     det=[
         '<b>Zbor:</b> 8 zboruri, de persoană: București → Bali 627 €; Bali → Sorong 203 €; Sorong → Makassar 123 €; Makassar → Kuala Lumpur 142 €; Kuala Lumpur → Tawau cam 167 €; Tawau → Kota Kinabalu 44 €; Kota Kinabalu → Kuala Lumpur 112 €; Kuala Lumpur → București 393 €. Total 1.811 € de persoană, 3.622 € pentru doi, toate bilete separate. Citite din Google Flights pe 4 decembrie, unele pe date apropiate. Toate datele și orele sunt în <a href="#bali-sabah">traseul complet</a>.',
         '<b>Ritm:</b> Bali 6 nopți, Raja Ampat 6 nopți (plus una la Sorong), Tawau și Semporna 6 nopți, Kota Kinabalu 6 nopți, plus două nopți de drum (Makassar și Kuala Lumpur).',
         '<b>Cheltuieli:</b> cam 4.400 € pentru doi: Bali 79 $ pe zi de persoană, Raja Ampat 77 $ (pensiune cu mese, excursii, permis), Malaysia 104 $; fără scufundări la Sipadan și fără urcarea pe Kinabalu. Împărțirea pe categorii e estimată.',
         '<b>Vremea:</b> Bali și Raja Ampat în februarie sunt ploioase; Semporna e la limită în martie pentru scufundări, iar Kinabalu e bun la urcare din martie.'],
     more='bali-sabah', moreName='Bali, Raja Ampat și Sabah')

# ---------- ASIA DE SUD SI CHINA ----------
zone(grp='sud', key='india', name='India: Goa sau Kerala', sub='Mumbai → Goa · Kochi', flight=1652, avg=40,
     det=[
         '<b>Zbor:</b> Mumbai, 826 € de persoană, 6 martie – 3 aprilie; întoarcerea neverificată; zborul intern Mumbai–Goa necăutat.',
         '<b>Vremea:</b> Goa e uscată, din martie până la 32°C; Kerala e bună.',
         '<b>Cheltuieli:</b> 40 $ pe zi de persoană (15–111 $ după stil), media budgetyourtrip, cu vizite. Viza necăutată.'],
     more='zone', moreName='tabelul de vreme')
zone(grp='sud', key='srilanka', name='Sri Lanka', sub='Colombo → Galle, Mirissa', flight=2934, avg=56,
     det=[
         '<b>Zbor:</b> Colombo, 1.467 € de persoană fără Golf; cu escală la Dubai ar fi 809 €.',
         '<b>Vremea:</b> sud-vestul e bun, februarie puțin mai uscat; estul are sezonul uscat abia din aprilie.',
         '<b>Intrare:</b> ETA online, probabil cu taxă. <b>Cheltuieli:</b> 56 $ pe zi de persoană, cu vizite.'],
     more='srilanka', moreName='Sri Lanka')
zone(grp='sud', key='china', name='China: Yunnan + Hainan', sub='Kunming, Dali, Lijiang, Jinghong, Sanya', flight=1944, avg=49,
     det=[
         '<b>Zbor:</b> București → Guangzhou 538 € (Turkish prin Istanbul, escală de 2 h 10 min, 13 h 25 min în total), 20 februarie; Guangzhou → București 434 € (Turkish prin Istanbul, 15 h 25 min), 20 martie; 972 € de persoană, fără zborurile interne, necăutate. Pe 13 februarie, în Anul Nou chinezesc, dusul costă cam 160 € în plus. Alte orașe: Beijing 661 € dus, 434 € întors; Shanghai 416 € dus (Air Serbia prin Belgrad, escală de 8 h 50 min); spre Kunming nu există nicio variantă validă. Air China are zbor direct București–Beijing, de trei ori pe săptămână, din 4 septembrie 2026, dar Google nu l-a arătat pe 20 februarie. Citit pe 24 noiembrie.',
         '<b>Vremea:</b> Kunming 4–17°C în februarie; Xishuangbanna 12–28°C; Sanya 25–27°C în februarie și cam 29°C în martie.',
         '<b>Intrare:</b> fără viză 30 de zile, dar doar până pe 31 decembrie 2026; pentru 2027 nu am găsit prelungire. Anul Nou chinezesc, cam 4–12 februarie: intrare după 13 februarie.',
         '<b>Cheltuieli:</b> 35–63 $ pe zi de persoană după surse comerciale; în tabel, 49 $, la mijloc. Împărțirea pe categorii e estimată.'],
     more='china', moreName='China, cu traseul pe orașe')

# ---------- PACIFIC ----------
zone(grp='pacific', key='fiji', name='Fiji', sub='⚠ zbor doar cu Qatar · greu de ajuns', flight=4808, gulf=True, avg=202,
     det=[
         '<b>Zbor:</b> fără Qatar și fără Golf există doar dusul, 2.946 € de persoană (British Airways + Fiji Airways prin Londra și Los Angeles, 36 h 25 min); întoarcere validă nu există. În tabel e varianta cu Qatar, ⚠: dus 1.254 € (DOH, Hong Kong) + întors 1.150 € (Brisbane, DOH) = 2.404 € de persoană.',
         '<b>Vremea:</b> sezon ploios și de cicloane (octombrie–aprilie, risc maxim decembrie–martie), 31°C ziua și 23°C noaptea.',
         '<b>Cheltuieli:</b> 202 $ pe zi de persoană, media budgetyourtrip, cu vizite; la buget, cu excursii, 90–115 $ pe zi. Insulele cu resort cer masa obligatorie, 150–250 FJD pe zi.',
         '<b>Excursii:</b> croazieră de o zi în Mamanuca 161–256 FJD; snorkeling 25–210 FJD; scufundare cu două butelii 270–450 FJD.'],
     more='dorinte', moreName='Greu de ajuns')
zone(grp='pacific', key='newcal', name='Noua Caledonie', sub='⚠ zbor doar cu Qatar · atenție sporită la călătorii', flight=4696, gulf=True, avg=138,
     det=[
         '<b>Zbor:</b> fără Qatar și fără Golf, din București nu există nicio variantă. În tabel e varianta cu Qatar, ⚠: dus 946 € (Qatar + Aircalin prin Doha și Brisbane) + întors 1.402 € (Qantas + Qatar) = 2.348 € de persoană.',
         '<b>Vremea:</b> februarie–martie e vârful sezonului de cicloane.',
         '<b>Siguranță:</b> SUA, nivel 2, „atenție sporită”; Canada: evitați călătoriile neesențiale în zona Nouméa; asigurarea cu evacuare medicală e obligatorie la intrare (după Australia).',
         '<b>Cheltuieli:</b> 138 $ pe zi de persoană, „standard”, după un calculator (interval 82–248 $); nu e clar cât din asta sunt excursii.'],
     more='dorinte', moreName='Greu de ajuns')
zone(grp='pacific', key='borabora', name='Bora Bora (Polinezia Franceză)', sub='Papeete → Bora Bora · bungalou pe apă în plus', flight=6914, avg=208,
     det=[
         '<b>Zbor:</b> dus București → Papeete 2.011 € (Lufthansa + Air Tahiti Nui prin Frankfurt și Los Angeles, 28 h 40 min); întors 1.122 € (Air France prin Los Angeles și Paris, 26 h 25 min); Papeete → Bora Bora 162 € (Air Moana, 50 min) în fiecare sens: 3.457 € de persoană. Citit pe 24 noiembrie.',
         '<b>Vremea:</b> februarie e luna ploioasă (264 mm în 11 zile), cam 29°C; cicloanele sunt rare.',
         '<b>Cheltuieli:</b> 208 $ pe zi de persoană, media budgetyourtrip pentru toată Polinezia Franceză, cu vizite. Bora Bora e mai scump: 444 $ pe zi la nivel mediu după altă sursă, adică cam 22.600 €. Bungalou pe apă: 400–4.000 $ pe noapte, în plus.'],
     more='dorinte', moreName='Greu de ajuns')
zone(grp='pacific', key='hawaii', name='Hawaii (Honolulu)', sub='cheltuielile pe zi nu sunt defalcate', flight=2960, custom=None, lump=(15300,),
     det=[
         '<b>Zbor:</b> dus 887 € (KLM + Delta prin Amsterdam și Seattle, 27 h 53 min); întors 593 € (Air Canada + Austrian prin Toronto și Viena, 24 h 20 min); două bilete separate, 1.480 € de persoană. Citit pe 24 noiembrie.',
         '<b>Cheltuieli:</b> 500–700 $ pe zi pentru doi, după Lonely Planet (hostel și hotel mediu, mese, excursii); interval 15.700–20.800 € în total. Defalcarea pe categorii n-am găsit-o.',
         '<b>Vremea:</b> februarie–martie necăutată.'],
     more='dorinte', moreName='Greu de ajuns')

# ---------- AFRICA ----------
zone(grp='africa', key='kenya', name='Kenya: Mombasa', sub='media include safari', flight=2078, avg=139,
     det=[
         '<b>Zbor:</b> Mombasa, 1.039 € de persoană.',
         '<b>Vremea:</b> bună, cam 28°C; 14 mm de ploaie în februarie, 56 mm în martie.',
         '<b>Cheltuieli:</b> 139 $ pe zi de persoană, media budgetyourtrip, care include safari. Viza necăutată.'],
     more='zone', moreName='tabelul de vreme')
zone(grp='africa', key='ghana', name='Ghana (Accra)', sub='sezon uscat, harmattan până spre februarie', flight=2970, avg=90,
     det=[
         '<b>Zbor:</b> dus 559 € (British Airways prin Londra, 14 h 05 min); întors 925 € (Turkish prin Istanbul, 9 h 40 min), de persoană. Citit pe 24 noiembrie.',
         '<b>Cheltuieli:</b> 60–120 $ pe zi de persoană după un blog; în tabel, 90 $. Vaccinurile, viza, siguranța: necăutate.'],
     more='africa-vest', moreName='Africa de Vest')
zone(grp='africa', key='senegal', name='Senegal (Dakar)', sub='cifră pe zi negăsită', flight=2830, avg=None,
     det=[
         '<b>Zbor:</b> dus 686 € (Turkish prin Istanbul, 10 h 45 min); întors 729 € (Turkish, 10 h 10 min), de persoană; dusul cu 2 escale e 606 €. Citit pe 24 noiembrie.',
         '<b>Alte rute:</b> Dakar → Accra există, pe 6 martie 2027, de la 492 €. Gambia (Banjul): dus 776 €, întoarcere cu cel mult 2 escale nu există.'],
     more='africa-vest', moreName='Africa de Vest')
zone(grp='africa', key='capeverde', name='Capul Verde (Sal)', sub='cifră pe zi negăsită', flight=3300, avg=None,
     det=[
         '<b>Zbor:</b> dus 1.039 € (SWISS + Edelweiss prin Zürich, 17 h 55 min; Google marchează „prețuri ridicate”); întors 614 € (TAP + LOT, 2 escale), de persoană.',
         '<b>Vremea:</b> necăutată.'],
     more='africa-vest', moreName='Africa de Vest')

# ---------- AMERICA ----------
zone(grp='america', key='colombia', name='Columbia: Cartagena', sub='zborul are 2 escale', flight=1968, avg=63,
     det=[
         '<b>Zbor:</b> Cartagena, 984 € de persoană, cu 2 escale; cu una nu există.',
         '<b>Vremea:</b> aproape fără ploaie (0,3 mm în februarie, 3 mm în martie).',
         '<b>Cheltuieli:</b> 63 $ pe zi de persoană, media budgetyourtrip, cu vizite. Viza necăutată.'],
     more='zone', moreName='tabelul de vreme')

# key -> (avg, acc, food, est)  ; USD per person per day. act = avg - acc - food (transport local + vizite).
# est = components that are not read from a source page (proxy or estimated), shown with "~".
W = {
    'thailand': (95, 37, 35, {'food'}),
    'vietnam': (66, 26, 22, set()),
    'laos': (22, 7, 8, {'acc', 'food', 'act'}),
    'philippines': (70, 27, 24, {'acc'}),
    'indonesia': (79, 37, 32, set()),
    'india': (40, 15, 15, set()),
    'srilanka': (56, 22, 24, set()),
    'china': (49, 15, 17, {'acc', 'food', 'act'}),
    'fiji': (202, 108, 66, set()),
    'newcal': (138, 58, 57, {'acc', 'food', 'act'}),
    'borabora': (208, 73, 70, {'acc', 'food', 'act'}),
    'kenya': (139, 42, 46, {'acc'}),
    'ghana': (90, 27, 32, {'acc', 'food', 'act'}),
    'colombia': (63, 19, 22, {'acc', 'food', 'act'}),
}

# key -> major things to do and see (general knowledge, not from read sources)
ACT = {
    'thailand': 'plajele și insulele din Andaman (Phi Phi, Railay, golful Phang Nga), snorkeling și croaziere între insule; la Bangkok, Marele Palat și Wat Pho, piețe și mâncare de stradă; la Kuala Lumpur, turnurile Petronas și peșterile Batu.',
    'vietnam': 'Hoi An (orașul vechi, felinare, plajă), Da Nang (Podul de Aur, Bà Nà Hills), sanctuarul My Son; la Ho Chi Minh, tunelurile Cu Chi și o tură pe Mekong; plajele de la Phu Quoc.',
    'laos': 'Luang Prabang: cascadele Kuang Si, dealul Phou Si, ofrandele către călugări dimineața, croazieră pe Mekong spre peșterile Pak Ou. Spre sud: platoul Bolaven, cele 4.000 de insule, templul Wat Phou.',
    'philippines': 'Palawan: insulele de la El Nido (island hopping), râul subteran de la Puerto Princesa, Coron cu epavele pentru scufundări; la Cebu, cascadele Kawasan și înotul cu rechini-balenă la Oslob.',
    'indonesia': 'Ubud (terase de orez, Monkey Forest), temple (Tanah Lot, Uluwatu), răsăritul pe vulcanul Batur, surf la Uluwatu, Nusa Penida (stânca Kelingking). Februarie–martie e ploios.',
    'indochina': 'Luang Prabang (cascadele Kuang Si, Mekong), Hoi An (orașul vechi, plajă) și Da Nang, Ho Chi Minh (Mekong, tunelurile Cu Chi), Angkor Wat la Siem Reap, Bangkok (palate, temple, piețe).',
    'balisabah': 'Bali: Ubud, temple, plaje; Raja Ampat: snorkeling, belvederile de la Wayag și Piaynemo; Semporna: Mabul și Kapalai, scufundări și snorkeling (Sipadan cu permis); Kota Kinabalu: parcul Kinabalu, insulele Tunku Abdul Rahman, izvoarele termale de la Poring.',
    'rajaampat': 'snorkeling și scufundări pe unele dintre cele mai bogate recife din lume, belvederile de la Wayag și Piaynemo, vizitarea satelor de pe insule (Arborek), raie manta, păsări ale paradisului la Sawinggrai.',
    'india': 'Goa: plaje, bisericile din Old Goa (UNESCO), fortul Aguada; Kerala: croazieră pe canale (backwaters), Fort Kochi cu plasele chinezești, dealurile cu ceai de la Munnar; Mumbai: Poarta Indiei, peșterile Elephanta.',
    'srilanka': 'Galle Fort (UNESCO), plajele Unawatuna și Mirissa, observarea balenelor la Mirissa (martie); în interior, Sigiriya, Kandy cu Templul Dintelui și trenul spre Ella, safari la Yala.',
    'china': 'Kunming: Pădurea de Piatră; Dali: lacul Erhai și orașul vechi; Lijiang: orașul vechi și Muntele Zăpezii Dragonului de Jad; Xishuangbanna: păduri tropicale; Sanya: plajele din Hainan; Guangzhou: Canton Tower, dim sum.',
    'fiji': 'snorkeling și scufundări, croaziere de o zi la insulele Mamanuca și Yasawa, Sigatoka (dune de nisip, safari pe râu), băi de nămol și izvoare termale lângă Nadi, ceremonia kava și vizitarea unui sat.',
    'newcal': 'lagoon înscris în UNESCO (snorkeling), Insula Pinilor cu piscina naturală din golful Oro, farul de pe Amédée lângă Nouméa, Centrul Cultural Tjibaou, cultura kanak.',
    'borabora': 'snorkeling în lagună (raie, rechini), tur cu 4x4 pe insulă, urcarea pe Muntele Otemanu cu ghid, plaje și bungalouri pe apă; la Tahiti, piața din Papeete, iar la Moorea, plaje și munți.',
    'hawaii': 'Oahu: Pearl Harbor, Diamond Head, surf pe North Shore; Maui: Road to Hana, răsăritul pe Haleakalā; Insula Mare: parcul vulcanilor. Sezonul balenelor cu cocoașă e în general decembrie–aprilie.',
    'kenya': 'Mombasa: Fort Jesus (UNESCO) și orașul vechi, plajele de la Diani, snorkeling în parcul marin Kisite; safari la Tsavo East (și Masai Mara, mai departe, cu zbor).',
    'ghana': 'castelele de la Cape Coast și Elmina (UNESCO), podul din coroanele copacilor din Kakum, piețele și plajele din Accra; spre nord, parcul Mole cu elefanți.',
    'senegal': 'Insula Gorée (UNESCO), Lacul Roz, Saint-Louis (UNESCO), delta Saloum cu pirogi, piețele și muzica din Dakar.',
    'capeverde': 'plajele de la Santa Maria, craterul de sare Pedra de Lume, „Ochiul Albastru” de la Buracona, kitesurf și windsurf; cu feribotul sau avionul, alte insule (Santiago cu Cidade Velha, UNESCO).',
    'colombia': 'orașul vechi fortificat Cartagena (UNESCO), fortul San Felipe, cartierul Getsemaní cu street art, Insulele del Rosario (snorkeling), baia de nămol din vulcanul Totumo.',
}

GROUPS = [('sudest', 'Asia de sud-est'), ('sud', 'Asia de sud și China'), ('pacific', 'Pacific, greu de ajuns'),
          ('africa', 'Africa'), ('america', 'America')]


def cell(v, est=False, gulf=False):
    if v is None:
        return '<span class="f"><i>{}</i>—</span>'
    return None


def build_row(z):
    f = z['flight']
    if z.get('lump'):
        acc, food, act = None, None, None
        daily = z['lump'][0]
        total = f + daily
    elif z.get('custom'):
        acc, food, act = z['custom']
        total = f + acc + food + act
    elif f is None:
        acc = food = act = None
        total = None
    else:
        w = W.get(z['key'])
        if w:
            avg, a_u, f_u, est = w
            k = PD / RATE
            acc, food, act = a_u * k, f_u * k, (avg - a_u - f_u) * k
            total = f + acc + food + act
        else:
            acc = food = act = None
            total = None
    est = (W.get(z['key']) or (0, 0, 0, set()))[3] or z.get('est', set())

    def fig(label, v, extra='', tilde=False):
        s = '—' if v is None else fmt(r100(v))
        return f'<span class="f"><i>{label}</i>{extra}{"~" if tilde and v is not None else ""}{s}</span>'

    tilde = '~' if z.get('tilde') else ''
    gulf = '<span class="gulf" title="cu Qatar sau escală în Golf, în afara regulilor tale">⚠</span>' if z.get('gulf') else ''
    flight_s = fig('Zbor', f, gulf + tilde) if f is not None else '<span class="f"><i>Zbor</i>în citire</span>'
    if z.get('lump'):
        acc_s = '<span class="f"><i>Cazare</i>—</span>'
        food_s = '<span class="f"><i>Mâncare</i>—</span>'
        act_s = '<span class="f"><i>Activități</i>—</span>'
    elif z.get('custom'):
        acc_s = fig('Cazare', acc, '', 'acc' in z.get('est', set()))
        food_s = '<span class="f"><i>Mâncare</i>inclusă</span>' if z.get('foodincl') else fig('Mâncare', food, '', 'food' in z.get('est', set()))
        act_s = fig('Activități', act, '', 'act' in z.get('est', set()))
    else:
        acc_s, food_s, act_s = fig('Cazare', acc, '', 'acc' in est), fig('Mâncare', food, '', 'food' in est), fig('Activități', act, '', 'act' in est)
    ttilde = '~' if (z.get('tilde') or len(est) >= 2) else ''
    tot_s = '<span class="f t"><i>Total</i>—</span>' if total is None else f'<span class="f t"><i>Total</i>{ttilde}{fmt(r100(total))}</span>'
    sortv = int(r100(total)) if total is not None else ''
    dets = list(z['det'])
    if z['key'] in ACT:
        dets.insert(1, '<b>De făcut și de văzut:</b> ' + ACT[z['key']])
    det = ''.join(f'<li>{d}</li>' for d in dets)
    def dv(v):
        return '' if v is None else str(int(r100(v)))
    if z.get('custom'):
        acc_d, food_d, act_d = dv(acc), ('0' if z.get('foodincl') else dv(food)), dv(act)
    else:
        acc_d, food_d, act_d = dv(acc), dv(food), dv(act)
    return (f'<details class="z" data-total="{sortv}" data-flight="{int(f) if f else ''}" data-acc="{acc_d}" data-food="{food_d}" data-act="{act_d}" data-grp="{z["grp"]}">'
            f'<summary><span class="zn"><b>{z["name"]}</b><small>{z["sub"]}</small></span>'
            f'<span class="figs">{flight_s}{acc_s}{food_s}{act_s}</span>{tot_s}</summary>'
            f'<div class="zb"><ul>{det}</ul><p class="s">Detalii complete: <a href="#{z["more"]}">{z["moreName"]}</a></p></div></details>\n')


def build_section():
    out = ['<h2 id="cost-total">Comparație pe zone: zbor, cazare, mâncare, activități</h2>\n',
           '<p class="muted">Pentru doi, 28 de zile, în euro. Apasă pe un rând pentru detalii. <b>~</b> = estimat, nu citit; <b>⚠</b> = zbor cu Qatar sau escală în Golf, în afara regulilor tale. '
           'Zborurile: Google Flights, 22–24 noiembrie, din București. Cheltuielile: media de pe <a href="https://www.budgetyourtrip.com/">budgetyourtrip.com</a> (cazare, mâncare, transport local, vizite), împărțită pe categorii, la 1 € = 1,10 $. Cele mai ieftine primele, în fiecare grup.</p>\n',
           '<div id="cmp" class="cmp">\n<div class="cmp-head"><span>Zona</span><button type="button" data-key="flight">Zbor</button><button type="button" data-key="acc">Cazare</button><button type="button" data-key="food">Mâncare</button><button type="button" data-key="act">Activități</button><button type="button" data-key="total">Total</button></div>\n']
    for gk, gname in GROUPS:
        rows = [z for z in Z if z['grp'] == gk]
        built = [(build_row(z), z) for z in rows]
        def sk(item):
            m = re.search(r'data-total="(\d*)"', item[0])
            return int(m.group(1)) if m.group(1) else 99999999
        built.sort(key=sk)
        out.append(f'<div class="grp" data-grp="{gk}"><h3 class="gh">{gname}</h3>\n' + ''.join(b[0] for b in built) + '</div>\n')
    out.append('</div>\n')
    out.append('''<div class="card">
  <ul>
    <li><b>„De făcut și de văzut”</b> e din cunoștințe generale, nu din surse citite pentru pagina asta: verifică programul și prețurile înainte să plănuiești.</li>
    <li><b>Orientativ, nu exact.</b> Mediile amestecă stiluri de călătorie diferite, iar paginile au vârste diferite. Pentru Hawaii, Raja Ampat, Fiji și Noua Caledonie cifrele pe zi vin din alte surse și nu sunt la fel de comparabile.</li>
    <li><b>Zborul e doar o parte din cost:</b> la Thailanda sunt cam 2.000 € din 6.600 €. De aceea ordinea diferă de cea din tabelul de bilete.</li>
    <li><b>Laosul și Cambodgia:</b> cifrele pe zi (22 $ și 72 $) sunt vechi, de 1,5–2 ani. Bangkok → Siem Reap, 113 €, e adaos la o excursie prin Thailanda.</li>
  </ul>
</div>
''')
    return ''.join(out)


CSS = '''
  .cmp { margin:0 0 14px; }
  .cmp-head { display:none; }
  .gh { font-size:.82rem; letter-spacing:.04em; text-transform:uppercase; color:var(--muted); margin:16px 0 6px; }
  .cmp-bar { display:flex; flex-wrap:wrap; gap:6px; margin:0 0 6px; }
  .cmp-bar button { font:inherit; font-size:.85rem; padding:4px 12px; border-radius:999px; border:1px solid var(--line); background:var(--soft); color:var(--fg); cursor:pointer; }
  .cmp-bar button[aria-pressed="true"] { background:var(--accent); color:var(--bg); border-color:var(--accent); }
  details.z { border:1px solid var(--line); border-radius:10px; background:var(--card); margin:0 0 6px; }
  details.z > summary { cursor:pointer; list-style:none; padding:9px 12px; display:grid; grid-template-columns:minmax(0,1fr) auto; gap:2px 10px; align-items:start; }
  details.z > summary::-webkit-details-marker { display:none; }
  .zn b::before { content:"▸ "; color:var(--accent); }
  details.z[open] .zn b::before { content:"▾ "; }
  .zn small { display:block; color:var(--muted); font-size:.82rem; line-height:1.3; }
  .figs { grid-column:1 / -1; display:grid; grid-template-columns:repeat(4,1fr); gap:6px; margin-top:4px; }
  .f { font-variant-numeric:tabular-nums; white-space:nowrap; font-size:.92rem; }
  .f i { display:block; font-style:normal; font-size:.72rem; color:var(--muted); }
  .f.t { font-weight:700; font-size:1.05rem; text-align:right; grid-column:2; grid-row:1; }
  .gulf { color:#b45309; margin-right:2px; }
  .zb { padding:6px 14px 10px; border-top:1px solid var(--line); font-size:.93rem; }
  .zb ul { margin:6px 0; padding-left:18px; }
  .zb li { margin-bottom:5px; }
  @media (min-width:640px) {
    .cmp-head { display:grid; grid-template-columns:minmax(0,1fr) repeat(4,66px) 78px; gap:8px; padding:0 12px 4px; font-size:.78rem; color:var(--muted); font-weight:600; }
    .cmp-head button { font:inherit; color:inherit; background:none; border:0; padding:0; text-align:right; cursor:pointer; font-weight:600; }
    .cmp-head button:hover { color:var(--accent); }
    .cmp-head button[data-dir]::after { content:" ▲"; font-size:.7em; }
    .cmp-head button[data-dir="-1"]::after { content:" ▼"; }
    .cmp-head span:not(:first-child) { text-align:right; }
    details.z > summary { grid-template-columns:minmax(0,1fr) repeat(4,66px) 78px; gap:8px; align-items:baseline; }
    .figs { display:contents; }
    .f { text-align:right; }
    .f i { display:none; }
    .f.t { grid-column:auto; grid-row:auto; }
  }
  h2[id], h3[id] { scroll-margin-top:60px; }
  @media (max-width:1099px) { nav { flex-wrap:nowrap; overflow-x:auto; -webkit-overflow-scrolling:touch; } nav a { flex:none; } }
  @media (min-width:1100px) {
    body { font-size:16px; }
    main { max-width:1440px; display:grid; grid-template-columns:176px minmax(0,1fr); column-gap:32px; padding:20px 24px 56px; }
    main > h1, main > .sub, main > .stamp { grid-column:1 / -1; }
    main > .stamp { justify-self:start; }
    main > nav { grid-column:1; grid-row:4 / span 400; align-self:start; position:sticky; top:12px; flex-direction:column; flex-wrap:nowrap; gap:4px; padding:0; background:transparent; }
    main > nav a { border-radius:8px; padding:5px 10px; }
    main > *:not(nav):not(h1):not(.sub):not(.stamp) { grid-column:2; }
    main > p, main > .card, main > .warn, main > ul { max-width:920px; }
    h2[id], h3[id] { scroll-margin-top:16px; }
    h2 { margin-top:32px; }
    .cmp-head { grid-template-columns:minmax(0,1fr) repeat(4,84px) 96px; }
    details.z > summary { grid-template-columns:minmax(0,1fr) repeat(4,84px) 96px; padding:5px 12px; align-items:center; }
    .zn { display:flex; align-items:baseline; gap:10px; min-width:0; }
    .zn b { white-space:nowrap; font-weight:600; font-size:.95rem; }
    .zn small { display:block; flex:1; min-width:0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .gh { margin:12px 0 4px; }
    details.z { margin:0 0 4px; }
  }
'''

JS = '''<script>
(function () {
  try {
    var box = document.getElementById('cmp'); if (!box) return;
    var groups = Array.prototype.slice.call(box.querySelectorAll('.grp'));
    var head = box.querySelector('.cmp-head');
    var flat = document.createElement('div'); flat.className = 'grp'; flat.hidden = true;
    flat.innerHTML = '<h3 class="gh"></h3>'; box.appendChild(flat);
    var names = {total: 'total', flight: 'prețul zborului', acc: 'cazare', food: 'mâncare', act: 'activități'};
    var state = {mode: 'grup', key: 'total', dir: 1};
    var btns = [];
    function val(r, k) { var v = r.getAttribute('data-' + k); return (v === null || v === '') ? null : Number(v); }
    function cmp(k, dir) { return function (a, b) {
      var x = val(a, k), y = val(b, k);
      if (x === null && y === null) return 0; if (x === null) return 1; if (y === null) return -1;
      return (x - y) * dir; }; }
    function rows() { return Array.prototype.slice.call(box.querySelectorAll('details.z')); }
    function render() {
      var all = rows();
      if (state.mode === 'grup') {
        groups.forEach(function (g) {
          g.hidden = false;
          all.filter(function (r) { return r.getAttribute('data-grp') === g.getAttribute('data-grp'); })
             .sort(cmp('total', 1)).forEach(function (r) { g.appendChild(r); });
        });
        flat.hidden = true;
      } else {
        all.sort(cmp(state.key, state.dir)).forEach(function (r) { flat.appendChild(r); });
        groups.forEach(function (g) { g.hidden = true; });
        flat.hidden = false;
        flat.querySelector('.gh').textContent = 'Toate zonele, după ' + names[state.key] + (state.dir > 0 ? ', de la cel mai mic' : ', de la cel mai mare');
      }
      btns.forEach(function (b) {
        var on = b.mode === 'grup' ? state.mode === 'grup' : (state.mode === 'flat' && state.key === b.key && state.dir === b.dir);
        b.el.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      Array.prototype.forEach.call(head.querySelectorAll('button'), function (h) {
        if (state.mode === 'flat' && h.getAttribute('data-key') === state.key) h.setAttribute('data-dir', state.dir);
        else h.removeAttribute('data-dir');
      });
    }
    var bar = document.createElement('div'); bar.className = 'cmp-bar';
    [['grup', 'Pe regiuni', null, 0], ['flat', 'De la cel mai ieftin', 'total', 1], ['flat', 'De la cel mai scump', 'total', -1], ['flat', 'Zbor ieftin primul', 'flight', 1]].forEach(function (m) {
      var el = document.createElement('button'); el.type = 'button'; el.textContent = m[1];
      var o = {el: el, mode: m[0], key: m[2], dir: m[3]};
      el.addEventListener('click', function () { state.mode = m[0]; if (m[2]) { state.key = m[2]; state.dir = m[3]; } render(); });
      btns.push(o); bar.appendChild(el);
    });
    box.parentNode.insertBefore(bar, box);
    Array.prototype.forEach.call(head.querySelectorAll('button'), function (h) {
      h.addEventListener('click', function () {
        var k = h.getAttribute('data-key');
        if (state.mode === 'flat' && state.key === k) state.dir = -state.dir; else { state.mode = 'flat'; state.key = k; state.dir = 1; }
        render();
      });
    });
    render();
  } catch (e) {}
})();
</script>
'''

s = open(html_path, encoding='utf-8').read()

# 1) CSS (once)
# Atentie: ramura "else" rescrie tot ce e intre '  .cmp { margin:0 0 14px; }' si
# </style>. CSS-ul paginii care nu tine de comparatie trebuie sa stea DEASUPRA
# acelei linii, altfel dispare la rulare (regula .t3tab a fost stearsa asa o data).
if '.cmp-head' not in s:
    s = s.replace('  .src li { margin-bottom:3px; }\n</style>', '  .src li { margin-bottom:3px; }\n' + CSS + '</style>')
else:
    a = s.index('  .cmp { margin:0 0 14px; }'); b = s.index('</style>')
    s = s[:a] + CSS.lstrip('\n') + s[b:]

# 2) replace the cost-total section (up to the date-ieftine h2)
a = s.index('<h2 id="cost-total">'); b = s.index('<h2 id="date-ieftine">')
s = s[:a] + build_section() + '\n' + s[b:]

# 3) remove the two old tables in africa-vest and dorinte, and fix their intros
def drop_table(sec_id, next_id):
    global s
    a = s.index(f'<h2 id="{sec_id}">'); b = s.index(f'<h2 id="{next_id}">', a)
    seg = s[a:b]
    t0 = seg.find('<table>')
    if t0 != -1:
        t1 = seg.index('</table>', t0) + len('</table>\n')
        seg = seg[:t0] + seg[t1:]
    s = s[:a] + seg + s[b:]

drop_table('africa-vest', 'dorinte')
drop_table('dorinte', 'date')

# 4) JS (once) before </body>
# replace an existing comparison script, or add it
i = s.find("<script>\n(function () {\n  try {\n    var box = document.getElementById('cmp')")
if i != -1:
    j = s.index('</script>\n', i) + len('</script>\n')
    s = s[:i] + JS + s[j:]
else:
    s = s.replace('</body>', JS + '</body>')

# 5) nav
s = s.replace('<a href="#cost-total">Cost total</a>', '<a href="#cost-total">Comparație</a>')

open(html_path, 'w', encoding='utf-8').write(s)
print('ok', len(Z), 'zones')
