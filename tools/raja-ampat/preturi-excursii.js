// Cauta listele de preturi de excursii pe care le publica pensiunile.
//
// S-a nascut pe 27 decembrie 2026. Il intrebasem pe Mihai cit costa iesirile cu
// barca si ii raspunsesem ca nu se poate sti, fiindca pensiunea aleasa nu
// publica nimic. Era o cautare prea scurta: unele pensiuni leaga un PDF cu
// preturile lor in blocul "Activities" de pe pagina de la asociatie, si l-am
// gasit la vecina de pe aceeasi insula. De aici regula: inainte sa scriu "nu se
// poate sti", caut linkurile de PDF din paginile cazarilor.
//
// Ruleaza: node tools/raja-ampat/preturi-excursii.js
// Scrie:   tools/snapshots/raja-ampat-preturi-excursii-<data>.json
//          tools/snapshots/preturi-excursii/<cazare>.pdf
//
// PDF-urile se citesc apoi cu ochii (multe sint tabele), nu de script: scriptul
// doar le aduce si spune care exista.

const fs = require('fs');
const path = require('path');

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)';

async function ia(url, binar) {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA } });
      if (!r.ok) {
        await new Promise((x) => setTimeout(x, 900));
        continue;
      }
      return binar ? Buffer.from(await r.arrayBuffer()) : await r.text();
    } catch (e) {
      await new Promise((x) => setTimeout(x, 900));
    }
  }
  return null;
}

// Numele fisierului pe disc: din numele cazarii, fara diacritice si spatii.
function slug(s) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

(async () => {
  const dir = path.join(__dirname, '..', 'snapshots');
  const fisier = fs
    .readdirSync(dir)
    .filter((f) => f.startsWith('raja-ampat-cazari-'))
    .sort()
    .pop();
  const date = JSON.parse(fs.readFileSync(path.join(dir, fisier), 'utf8'));
  const lista = date.cazari;

  const folder = path.join(dir, 'preturi-excursii');
  fs.mkdirSync(folder, { recursive: true });

  const gasite = [];
  const coada = [...lista];
  let gata = 0;

  async function lucrator() {
    while (coada.length) {
      const c = coada.shift();
      const html = await ia(c.url, false);
      gata++;
      if (gata % 25 === 0) console.log(`  ${gata}/${lista.length}`);
      if (!html) continue;
      const pdfuri = [
        ...new Set(
          [...html.matchAll(/href="([^"]*\.pdf[^"]*)"/gi)]
            .map((m) => m[1])
            .filter((u) => !/step-by-step|guide|brochure/i.test(u))
        ),
      ];
      if (!pdfuri.length) continue;
      for (const [i, u] of pdfuri.entries()) {
        const octeti = await ia(u, true);
        if (!octeti) continue;
        const nume = slug(c.nume) + (pdfuri.length > 1 ? '-' + (i + 1) : '') + '.pdf';
        fs.writeFileSync(path.join(folder, nume), octeti);
        gasite.push({
          cazare: c.nume,
          insula: c.insula || c.zona || c.zonaMare,
          paginaCazarii: c.url,
          pdf: u,
          fisier: 'tools/snapshots/preturi-excursii/' + nume,
          octeti: octeti.length,
        });
      }
    }
  }

  await Promise.all(Array.from({ length: 6 }, lucrator));

  gasite.sort((a, b) => (a.insula || '').localeCompare(b.insula || ''));
  const azi = new Date().toISOString().slice(0, 10);
  fs.writeFileSync(
    path.join(dir, `raja-ampat-preturi-excursii-${azi}.json`),
    JSON.stringify({ data: azi, cautate: lista.length, gasite }, null, 2)
  );

  console.log(`\n${gasite.length} liste de preturi gasite, din ${lista.length} de cazari cautate\n`);
  for (const g of gasite) {
    console.log(`  ${(g.insula || '').padEnd(22).slice(0, 22)}  ${g.cazare.padEnd(34)}  ${g.fisier}`);
  }
})();
