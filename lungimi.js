// Lungimea modelelor (mm), pentru criteriul "cam cat un Duster" (REGULI.md, 2026-12-11).
// Folosit de index.html, top-masini.html (window.PREA_MICA) si tools/azi.js (require).
// Valoarea e minimul gasit pentru generatia vanduta in 2020-2024. Sursele si datele
// sunt in docs/masini-modele.md.
// Model care nu e in lista trece (lungime necunoscuta). Cheia e primele doua cuvinte, litere mici.
(function (g) {
  var MIN_MM = 4300; // Duster: 4341 mm
  var MM = {
    'dacia duster': 4341, 'ford puma': 4186, 'dacia sandero': 4088, 'peugeot 2008': 4300,
    'ford ecosport': 4096, 'renault captur': 4227, 'volkswagen t-cross': 4108, 'renault arkana': 4568,
    'opel crossland': 4217, 'skoda kamiq': 4241, 'peugeot 3008': 4447, 'hyundai kona': 4205,
    'ford kuga': 4614, 'kia sportage': 4515, 'opel grandland': 4477, 'ssangyong tivoli': 4225,
    'kgm tivoli': 4225, 'seat arona': 4153, 'nissan juke': 4210, 'mazda cx-30': 4395,
    'jeep renegade': 4236, 'mg zs': 4314, 'nissan qashqai': 4425, 'volkswagen t-roc': 4236,
    'suzuki s-cross': 4300, 'suzuki vitara': 4175, 'jeep compass': 4394, 'hyundai tucson': 4500,
    'mg hs': 4574, 'citroën c3': 3996, 'citroen c3': 3996, 'opel mokka': 4151, 'citroën c5': 4500,
    'citroen c5': 4500, 'seat ateca': 4381, 'fiat 500x': 4248, 'dacia logan': 4396,
    'skoda karoq': 4382, 'mg ehs': 4574, 'toyota c-hr': 4390, 'toyota rav4': 4600,
    'suzuki ignis': 3700, 'mazda cx-5': 4575, 'audi q3': 4484, 'kia niro': 4420,
    'renault koleos': 4672, 'nissan x-trail': 4690, 'dacia lodgy': 4498
  };
  function lungime(model) {
    var t = String(model || '').trim().toLowerCase().split(/\s+/);
    var v = MM[t.slice(0, 2).join(' ')];
    return v == null ? null : v;
  }
  // true doar cand lungimea e cunoscuta si sub prag
  function preaMica(o) {
    var l = lungime(o && (o.m || o));
    return l != null && l < MIN_MM;
  }
  g.LUNGIME_MIN_MM = MIN_MM;
  g.LUNGIME_MM = lungime;
  g.PREA_MICA = preaMica;
  if (typeof module !== 'undefined' && module.exports) module.exports = { MIN_MM: MIN_MM, lungime: lungime, preaMica: preaMica };
})(typeof window !== 'undefined' ? window : globalThis);
