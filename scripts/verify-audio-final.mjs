import { createRequire } from 'node:module';
const req = createRequire('C:/Users/USUARIO/AppData/Roaming/npm/node_modules/');
const { chromium, devices } = req('playwright');

const URLBASE = 'https://verbos-madre-mapa.vercel.app/';
const browser = await chromium.launch({ headless: true });
const ctx = await browser.newContext({ ...devices['iPhone 13'] });
await ctx.addInitScript(() => {
  window.__fails = [];
  const origPlay = HTMLAudioElement.prototype.play;
  HTMLAudioElement.prototype.play = function () {
    const p = origPlay.apply(this, arguments);
    p.catch((e) => { window.__fails.push({ src: (this.currentSrc || this.src || '').split('/').slice(-1)[0], err: String(e).slice(0, 60) }); });
    return p;
  };
});
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e).slice(0, 120)));

const niveles = ['GET','TAKE','MAKE','GO','DO','PUT','HAVE','COME','CONTRACTIONS'];
const resumen = {};
let totalFails = 0;

for (const nombre of niveles) {
  await page.goto(URLBASE + '?vista=mymap', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2000);
  await page.getByRole('button', { name: new RegExp('^' + nombre + ' ↗$') }).click();
  await page.waitForTimeout(1000);

  const linea = page.locator('[aria-label="Escuchar línea"]').first();
  if (await linea.count()) {
    await linea.click();
    await page.waitForTimeout(1200);
  }

  const irCazar = page.getByRole('button', { name: /Ir a cazar chunks/ });
  if (await irCazar.count()) {
    await irCazar.click();
    await page.waitForTimeout(1000);
    const chunk = page.locator('[aria-label="Escuchar chunk"]').first();
    if (await chunk.count()) {
      await chunk.click();
      await page.waitForTimeout(1200);
    }
  }

  const fails = await page.evaluate(() => window.__fails);
  totalFails += fails.length;
  resumen[nombre] = fails.length;
  await page.evaluate(() => window.__fails = []);
}

await page.screenshot({ path: 'docs/evidencia/escuchar-todos-niveles-movil.png', fullPage: true });
console.log(JSON.stringify({ url: URLBASE, resumen, totalFails, pageErrors: errors.slice(0, 5) }, null, 2));
await browser.close();