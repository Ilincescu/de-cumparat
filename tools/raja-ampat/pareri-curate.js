// Strange parerile de pe paginile pensiunilor de pe Kri, Mansuar si Gam si le lasa
// numai pe cele care sint cu adevarat ale pensiunii respective.
//
// Nascuta din 2026-12-30: site-ul asociatiei tine pe unele pagini parerile ALTEI
// pensiuni (87 de texte ale lui Byuk Beya apar si la Mandarin, 55 ale lui Meos
// Ambower si la Tanjung Mansuar). Copia se recunoaste dupa numarul comentariului:
// e mic (8343) desi data e recenta, pe cind originalul are numarul potrivit cu data
// (250240). Deci din doua texte la fel se pastreaza cel cu numarul mai mare.
// Se scot si comentariile asociatiei ("Stay Raja Ampat"), care nu sint pareri.
//
// Rulare: node tools/raja-ampat/pareri-curate.js          Kri, Mansuar si Gam
//         node tools/raja-ampat/pareri-curate.js --fam    Fam si cele care lipseau din listele de mai sus,
//         in fisier separat (Mihai, 2026-12-31: "nu sa verifici locurile libere ci review-urile care sunt mai bune")
const fs = require('fs');

// Repo-ul e public: telefoanele si adresele de e-mail din pareri nu se salveaza.
const faraContacte = t => t
  .replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, '[e-mail scos]')
  .replace(/\+?\d[\d\s().-]{7,}\d/g, m => m.replace(/\D/g, '').length >= 9 && !/^\d{1,2}[.\/-]\d{1,2}[.\/-]\d{4}/.test(m) ? '[telefon scos]' : m);
const K="bin-meos-homestay bongso-homestay brar-homestay byuk-beya-homestay delvin-homestay firdas-homestay gibran-divers-guest-house iko-homestay junior-homestay kri-guesthouse lukson-homestay lumba-lumba-guesthouse mangkur-kodon-homestay moria-homestay turtle-homestay warahnus-dive-homestay yenbuba-homestay".split(' ');
const M="dorey-homestay erens-guest-house imuri-homestay moana-homestay napoleon-sawandarek-homestay nyanderos-homestay nyandesner-homestay sawedi-homestay tanjung-mansuar-homestay".split(' ');
const G="miguel-homestay papuani-homestay raja-ampat-holidays-homestay warfanin-homestay yenwar-homestay anno-homestay efenli-arnes-homestay korbekwan-homestay nyanse-homestay yenanas-paradise-homestay yenbainus-homestay yendebabo-homestay walking-shark-guest-house mandarin-homestay coconut-homestay tapor-aikos-homestay indos-dive-homestay yenros-homestay wobbegong-homestay binn-betew-homestay shady-sea-raja-ampat corepen-dive-homestay yengkris-homestay aldy-homestay kordiris-dive-homestay wainay-homestay avinsea-homestay beser-bay-homestay koridek-homestay raja-ampat-dive-homestay".split(' ');
// Numai ca sa se prinda copiile, nu intra in rezultat.
const X = ['meos-ambower-homestay', 'ransiwor-homestay'];
const FAM = process.argv.includes('--fam');
const F = 'raja-ampat-sunrise saukabu rosye fam saubaryam mandarou senja tara-fudin mares marlina tanjung-mefiyai fam-wall meos-ambower lagoon yenmankankan rufas seagrass mioskor aibaf-pam-dive irene gloria-dive ormandira naviza kasumasa wesano ransiwor blacktip raja-ampat-diva mesly merpati'.split(' ').map(s => s + '-homestay');
const IESIRE = FAM ? 'tools/snapshots/raja-ampat-pareri-curate-fam-2026-12-31.json' : 'tools/snapshots/raja-ampat-pareri-curate-2026-12-30.json';
const cur = t => t.replace(/<br\s*\/?>|<\/p>/g, '\n').replace(/<[^>]+>/g, ' ').replace(/&#8217;|&#039;|&rsquo;/g, "'").replace(/&#822[01];|&quot;/g, '"').replace(/&amp;/g, '&').replace(/&#?\w+;/g, ' ').replace(/[ \t]+/g, ' ').trim();
(async () => {
  const q = [...K.map(s => ['kri', s]), ...M.map(s => ['mansuar', s]), ...G.map(s => ['gam', s]), ...(FAM ? F.map(s => ['fam', s]) : X.map(s => ['alta', s]))];
  const out = [];
  const lucru = async () => {
    while (q.length) {
      const [insula, slug] = q.shift();
      let h = '', ok = false;
      for (let k = 0; k < 3 && !ok; k++) {
        try { const r = await fetch('https://www.stayrajaampat.com/accommodation/' + slug + '/'); h = await r.text(); ok = r.ok; } catch (e) { /* mai incearca */ }
        if (!ok) await new Promise(z => setTimeout(z, 900));
      }
      if (!ok) throw new Error('nu s-a citit ' + slug);
      const pag = cur(h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ''));
      const f = pag.indexOf('Features'), det = pag.indexOf('Details ', f);
      out.push({
        insula, slug, nume: cur((h.match(/<title>([\s\S]*?)<\/title>/) || [, slug])[1]).split(/ - |: /)[0],
        euroPeNoapte: parseFloat((pag.match(/€\s?([\d.]+)\s*\/\s*night/) || [])[1]) || null,
        etichetaRecif: /Good house reef/.test(pag.slice(f, det)), inchisa: /currently closed/i.test(pag),
        pareri: h.split(/<article id="div-comment-/).slice(1).map(z => ({
          id: +z.match(/^\d+/)[0], autor: cur((z.match(/class="fn"[^>]*>([\s\S]*?)<\/b>/) || [, ''])[1]),
          data: (z.match(/datetime="(\d{4}-\d\d-\d\d)/) || [, ''])[1], stele: +((z.match(/title="(\d) star rating/) || [])[1]) || null,
          text: faraContacte(cur((z.match(/class="comment-content">([\s\S]*?)<\/div><!-- \.comment-content/) || [, ''])[1]).replace(/^[★\s]+/, '')),
        })),
      });
    }
  };
  await Promise.all([1, 2, 3, 4].map(lucru));
  const max = {}, cheie = p => p.text.replace(/\s+/g, ' ').slice(0, 140);
  for (const o of out) for (const p of o.pareri) if (cheie(p).length > 60) max[cheie(p)] = Math.max(max[cheie(p)] || 0, p.id);
  for (const o of out) {
    const n = o.pareri.length;
    o.scoaseCopii = o.pareri.filter(p => max[cheie(p)] > p.id).length;
    o.pareri = o.pareri.filter(p => !(max[cheie(p)] > p.id) && p.autor !== 'Stay Raja Ampat').map(({ autor, ...r }) => r);
    o.scoaseAsociatie = n - o.scoaseCopii - o.pareri.length;
  }
  const r = out.filter(o => FAM ? o.insula === 'fam' : o.insula !== 'alta').sort((a, b) => a.slug < b.slug ? -1 : 1);
  fs.writeFileSync(IESIRE, JSON.stringify({ citit: new Date().toISOString().slice(0, 10), sursa: 'paginile pensiunilor de pe stayrajaampat.com', cazari: r }, null, 1));
  console.log('scris ' + IESIRE + ', ' + r.length + ' pensiuni, ' + r.reduce((a, o) => a + o.pareri.length, 0) + ' pareri');
})();
