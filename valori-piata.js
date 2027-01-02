// Cat face o masina in mod normal, si cat e sub sau peste pretul ala.
//
// Statea scris de doua ori, la fel: o data in index.html (cartonasul de dimineata) si
// o data in top-masini.html. Doua copii care se depart una de alta inseamna ca aceeasi
// masina iese cu doua procente diferite pe doua pagini ale aceluiasi site, asa ca acum
// amandoua citesc de aici. (2027-01-02)
//
// Cum se calculeaza: o dreapta prin preturile cerute, cu doua lucruri pe care le stim
// despre fiecare masina - cati ani are si citi kilometri. Din ea iese pretul normal
// pentru o masina de modelul ala, la virsta si kilometrii ei. res = (pret - normal) / normal;
// negativ inseamna sub pretul normal.
//
// De stiut: toate preturile sint preturi CERUTE, de pe anunturi. Cit s-a vindut efectiv
// nu se publica nicaieri in Romania, deci "sub piata" inseamna "sub cit se cere pentru
// acelasi model", nu "sub cit se plateste".
(function (g) {
  'use strict';

  // Rezolva (X'X) b = X'y prin eliminare gaussiana, cu un ridge mic ca sa nu explodeze
  // cind un model are toate masinile de acelasi an. rows: [{x:[1,virsta,km/10000], y:pret}]
  function fitVal(rows) {
    var A = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], B = [0, 0, 0], i, j, k;
    rows.forEach(function (r) {
      for (i = 0; i < 3; i++) { B[i] += r.x[i] * r.y; for (j = 0; j < 3; j++) A[i][j] += r.x[i] * r.x[j]; }
    });
    for (i = 1; i < 3; i++) A[i][i] += 0.5;
    for (i = 0; i < 3; i++) {
      var p = i; for (k = i + 1; k < 3; k++) if (Math.abs(A[k][i]) > Math.abs(A[p][i])) p = k;
      var t = A[i]; A[i] = A[p]; A[p] = t; var tb = B[i]; B[i] = B[p]; B[p] = tb;
      if (Math.abs(A[i][i]) < 1e-9) return null;
      for (k = i + 1; k < 3; k++) { var f = A[k][i] / A[i][i]; for (j = i; j < 3; j++) A[k][j] -= f * A[i][j]; B[k] -= f * B[i]; }
    }
    var b = [0, 0, 0];
    for (i = 2; i >= 0; i--) { var s = B[i]; for (j = i + 1; j < 3; j++) s -= A[i][j] * b[j]; b[i] = s / A[i][i]; }
    return b;
  }

  // Un model isi primeste dreapta lui doar de la atitea anunturi in sus; sub pragul asta
  // se amesteca cu media tuturor masinilor din lista.
  var MIN_ANUNTURI = 8;

  function valoriPiata(cars, bazaFn) {
    // Doua liste diferite: din ce se calculeaza pretul normal (ref) si cui i se calculeaza
    // (toate masinile). Referinta tine si anunturile sterse, fiindca si ele sint preturi
    // cerute, din ultimele citeva luni: fara ele raman 620 de masini in loc de 1.595, iar
    // un Kia Sportage avea 13 anunturi de comparat in loc de 42.
    // Ies avariatele, licitatiile ANAF si preluarile de leasing - acolo pretul afisat e doar
    // avansul (un Ford Puma din 2025 statea la 6.000 € si tragea in jos tot modelul).
    var ref = cars.filter(function (o) {
      return !(o.av || o.dup) && o.p >= 3000 && o.an && o.km != null && o.src !== 'anaf' && !o.leasing;
    });
    // Era scris 2026 in cod. Din 1 ianuarie 2027 toate masinile ieseau cu un an mai tinere
    // decit sint, si asa ar fi ramas pina cineva observa. (2027-01-02)
    var AN = new Date().getFullYear();
    var pe = function (o) { return o.p + (o.inm ? (g.COST_INM || 0) : 0); };  // neinmatriculata: pretul plus inmatricularea
    var rowOf = function (o) { return { x: [1, AN - o.an, o.km / 10000], y: pe(o) }; };

    var glob = fitVal(ref.map(rowOf)), grup = {};
    ref.forEach(function (o) { (grup[bazaFn(o.m)] = grup[bazaFn(o.m)] || []).push(o); });
    var fits = {};
    Object.keys(grup).forEach(function (k) { if (grup[k].length >= MIN_ANUNTURI) fits[k] = fitVal(grup[k].map(rowOf)); });

    var out = {};
    cars.forEach(function (o) {
      if (!(o.p >= 3000 && o.an && o.km != null)) return;
      var b = bazaFn(o.m), n = (grup[b] || []).length, x = [1, AN - o.an, o.km / 10000];
      var pg = glob ? glob[0] * x[0] + glob[1] * x[1] + glob[2] * x[2] : o.p;
      var pm = fits[b] ? fits[b][0] * x[0] + fits[b][1] * x[1] + fits[b][2] * x[2] : pg;
      var w = fits[b] ? n / (n + 10) : 0;
      var q = g.CALITATE ? g.CALITATE(o) : { dur: 0, trimAdj: 0, nivel: 'medie' };
      var pred = Math.max(2500, (w * pm + (1 - w) * pg) * (1 + q.trimAdj));   // dotare scumpa = pret corect mai mare
      var res = (pe(o) - pred) / pred;
      // n si propriu ajung pe card: un procent fara numarul de anunturi din spate nu se
      // poate cintari - 42 de Kia Sportage e o cifra, 3 masini rare e o parere.
      out[o.u] = { pred: pred, res: res, scor: res - q.dur, nivel: q.nivel, n: n, model: b, propriu: !!fits[b] };
    });
    return out;
  }

  g.fitVal = fitVal;
  g.valoriPiata = valoriPiata;
})(window);
