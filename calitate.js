// Calitate si durabilitate pe model (estimare a lui Claude, nu date masurate; editeaza liber).
// Folosit de index.html si top-masini.html pentru topul "raport calitate-pret".
// Doua efecte, asa cum a cerut Mihai (2026-12-01): o masina cu putini km dar dotari
// modeste si calitate asa-asa nu bate una cu mai multi km, dar mai buna si care tine mai mult.
//  - TRIM: nivelul de dotare muta pretul "corect" (premium +6%, de baza -6%), deci o versiune
//    saraca la pret mic nu mai pare chilipir.
//  - DURABILITATE: bonus/penalizare direct pe scor (in procente din pret).
// Masina adusa din strainatate si neinmatriculata inca in Romania (o.inm, scris de
// tools/masini-avariate.js din descrierea anuntului): cumparatorul plateste in plus
// RAR identificare + omologare (450-1.200 lei), certificat si placute (~250 lei),
// inspectie tehnica (~150 lei), traducerea actelor (100-300 lei). Mijloc ~1.400-1.600 lei,
// la 5,34 lei/euro (BNR/ECB, 2026-11-30) ~300 euro. Estimare din playtech.ro, 2026-12-01;
// tariful RAR nu e publicat, deci verifica la RAR. Pagina adauga suma la pret (valoriPiata).
window.COST_INM = 300;
// Cutie, tip de hibrid, baterie si autonomie pe electric, ca texte scurte pentru carduri
// (campurile vin din tools/hibride.js). "abs" spune ce cifre sunt ale modelului, nu din anunt.
window.hibridInfo = function(o){
  var r=[], z=function(n){return String(n).replace(".",",");}, ab=function(k){return (o.abs||"").indexOf(k)>=0?" (după model)":"";};
  if(o.cv) r.push("cutie "+(o.cv==="automata"?"automată":"manuală"));
  if(o.tip==="EV") r.push("100% electrică");
  else if(o.tip==="PHEV") r.push("hibrid cu priză");
  else if(o.tip==="HEV") r.push("hibrid fără priză");
  else if(o.tip==="MHEV") r.push("hibrid ușor: fără priză, nu merge doar pe electric");
  if(o.tip==="EV"||o.tip==="PHEV"){
    if(o.bat!=null) r.push("baterie "+z(o.bat)+" kWh"+ab("bat"));
    if(o.aut!=null) r.push((o.tip==="EV"?"autonomie ~":"~")+o.aut+" km"+(o.tip==="EV"?"":" doar pe electric")+ab("aut"));
    else r.push("autonomia pe electric nu e în anunț");
  }
  return r;
};
(function(){
  // marca (primul cuvant) -> durabilitate: +0.10 foarte buna, +0.04 buna, 0 normala, -0.04 slaba, -0.10 probleme cunoscute
  var MARCA = {
    toyota:0.10, lexus:0.10, mazda:0.10, honda:0.08, suzuki:0.08,
    hyundai:0.05, kia:0.05, skoda:0.04, seat:0.02, cupra:0.02, volkswagen:0.03, subaru:0.06, mitsubishi:0.04,
    dacia:0.0, renault:0.0, nissan:0.0, ford:0.0, volvo:0.02, bmw:0.0, audi:0.02, mercedes:0.0,
    citroen:-0.03, "citroën":-0.03, peugeot:-0.03, opel:-0.03, ds:-0.05, mg:-0.03, ssangyong:-0.03, kgm:-0.03,
    fiat:-0.06, jeep:-0.08, alfa:-0.06, lancia:-0.06, mini:-0.03, smart:-0.05
  };
  // model-ul bate marca cand se stie ceva anume (motoare cu probleme: vezi tools/curea-ulei.js)
  var MODEL = [
    [/puretech|1\.2.*(2008|crossland|3008|c3|c4)|ecoboost.*1\.0|1\.0.*ecoboost/i, -0.06],  // curea in baie de ulei
    [/\btce\s*(90|100|130|140|150)\b/i, -0.01],
    [/hybrid|hibrid|\bhev\b|\bphev\b/i, 0.03],            // hibridele Toyota/Suzuki/Hyundai: uzura mai mica pe frane si motor
    [/dci|blue\s*dci|ecoblue/i, 0.0],
    [/\bduster\b/i, 0.01],
    [/\bsandero\b|\blogan\b/i, 0.0],
    [/cvt|dsg|edc|eat8|easy-?r/i, -0.02]     // cutii automate mai scumpe de reparat
  ];
  var PREMIUM = /prestige|extreme|luxury|luxus|exclusive|highway|titanium|st-?line|\bgt\b|\brs\b|\bs-?line\b|style|techroad|allure|elegance|style|premium|\blimited\b|dynamic|longitude\s*plus|trailhawk|summit|platinum|first edition/i;
  var BAZA = /essential|access|expression|\blife\b|\bstart\b|\bbase\b|ambition|trend\b|cool\b|\bcomfort\b(?!\s*plus)|entry|classic|visia|\bgo\b/i;

  function clasaTrim(titlu){
    if (PREMIUM.test(titlu)) return 1;
    if (BAZA.test(titlu)) return -1;
    return 0;
  }
  window.CALITATE = function(o){
    var t=(o.m||""), marca=t.split(/\s+/)[0].toLowerCase(), d=MARCA[marca]!=null?MARCA[marca]:0, why=[];
    MODEL.forEach(function(r){ if(r[0].test(t)){ d+=r[1]; } });
    if(o.warn && /curea|ulei|puretech|ecoboost/i.test(o.warn)) d-=0.04;
    var trim=clasaTrim(t);
    var nivel = d>=0.08?"foarte bună":d>=0.03?"bună":d>-0.03?"medie":"slabă";
    return { dur:d, trim:trim, trimAdj:trim*0.06, nivel:nivel };
  };
})();
