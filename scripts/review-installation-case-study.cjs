const { chromium } = require('playwright');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const base = process.env.BASE_URL || 'http://localhost:3017';
const root = 'docs/installation-case-studies';
const output = process.env.REVIEW_OUT || root;
const slug = 'tall-curtains-curved-residential-bay';
const out = { base, checkedAt: new Date().toISOString(), pages: [], interactions: [], errors: [] };

async function settle(page) {
  await page.waitForLoadState('networkidle');
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.querySelectorAll('main img')].map(img => img.decode().catch(() => {})));
  });
}

(async () => {
  fs.mkdirSync(output + '/screenshots', { recursive: true });
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    for (const [device, viewport] of Object.entries({ desktop: { width: 1440, height: 1000 }, mobile: { width: 390, height: 844 }, smallMobile: { width: 360, height: 800 } })) {
      const context = await browser.newContext({ viewport });
      const page = await context.newPage();
      page.on('pageerror', e => out.errors.push(e.message));
      assert.equal((await page.goto(base + '/gallery/' + slug)).status(), 200);
      await settle(page);
      assert.equal(await page.locator('h1').count(), 1);
      assert.ok(!/noindex/i.test(await page.evaluate(() => document.querySelector('meta[name=robots]')?.getAttribute('content') || '')));
      assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), 'https://www.apexcurtains.com/gallery/' + slug);
      const schemas = (await page.locator('main script[type="application/ld+json"]').allTextContents()).map(JSON.parse);
      const graph = schemas.flatMap(s => s['@graph'] || []);
      assert.ok(graph.some(s => s['@type'] === 'Article'));
      assert.ok(graph.some(s => s['@type'] === 'ImageObject'));
      assert.ok(graph.some(s => s['@type'] === 'BreadcrumbList'));
      assert.ok(graph.some(s => s['@type'] === 'Article' && s.datePublished));
      assert.ok(!graph.some(s => s['@type'] === 'VideoObject'));
      await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
      const result = await page.evaluate(async () => ({
        overflow: document.documentElement.scrollWidth > innerWidth + 1,
        broken: [...document.querySelectorAll('main img')].filter(i => !i.naturalWidth).map(i => i.src),
        axe: (await axe.run(document.querySelector('main'), { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa'] } })).violations.map(v => ({ id: v.id, impact: v.impact, targets: v.nodes.map(n => n.target) })),
        specificationRows: document.querySelectorAll('.installation-specification tbody tr').length,
        hero: (() => { const r = document.querySelector('.portfolio-photograph-hero').getBoundingClientRect(); return { top: r.top, width: r.width, height: r.height }; })(),
      }));
      out.pages.push({ device, ...result });
      await page.screenshot({ path: output + '/screenshots/reference-' + device + '.jpg', type: 'jpeg', quality: 80, fullPage: true });
      await page.screenshot({ path: output + '/screenshots/opening-' + device + '.jpg', type: 'jpeg', quality: 85 });
      await page.setViewportSize({ width: viewport.width, height: 2000 });
      await page.locator('.installation-specification').scrollIntoViewIfNeeded();
      await page.evaluate(() => window.scrollBy(0, -110));
      await page.locator('.installation-specification').screenshot({ path: output + '/screenshots/specification-' + device + '.jpg', type: 'jpeg', quality: 85 });
      await page.setViewportSize(viewport);
      await page.getByRole('navigation', { name: 'In this case study' }).getByRole('link', { name: 'Bespoke manufacturing' }).click();
      assert.ok(page.url().endsWith('#manufacturing'));
      const enlarge = page.getByRole('button', { name: /^Enlarge photograph:/ });
      await enlarge.click();
      await page.getByRole('dialog', { name: 'Enlarged project photograph' }).waitFor();
      await page.keyboard.press('Escape');
      assert.equal(await page.getByRole('dialog').count(), 0);
      await page.getByRole('link', { name: 'Discuss a similar project', exact: true }).first().click();
      await settle(page);
      assert.equal(await page.locator('select[name=shape]').inputValue(), 'Curved or bay');
      assert.equal(await page.locator('select[name=type]').inputValue(), 'residential');
      out.interactions.push({ device, chapterNavigation: true, photoDialog: true, escapeDismissal: true, consultationPrefill: 'Curved or bay / residential', submittedEnquiries: 0 });
      await context.close();
    }
    const noJS = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
    const page = await noJS.newPage();
    await page.goto(base + '/gallery/' + slug);
    assert.equal(await page.locator('.installation-chapters section').count(), 8);
    assert.equal(await page.locator('.installation-specification tbody tr').count(), 11);
    assert.ok(await page.getByRole('link', { name: 'Discuss a similar project', exact: true }).first().getAttribute('href'));
    out.interactions.push({ noJavaScript: true, chapters: 8, specificationRows: 11, enquiryLink: true });
    await noJS.close();
    const response = await fetch(base + '/sitemap-gallery.xml');
    const xml = await response.text();
    assert.equal(response.status, 200);
    assert.ok(xml.includes(slug));
    assert.ok(xml.includes('tall-layered-curtains-and-voiles'));
    out.sitemap = { bothApprovedCaseStudiesIncluded: true, existingProjectEntries: (xml.match(/<url>/g) || []).length };
    const legacy = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await legacy.goto(base + '/gallery/five-metre-motorised-curtains');
    await settle(legacy);
    assert.equal(await legacy.locator('.installation-study').count(), 0);
    assert.equal(await legacy.locator('.portfolio-story section').count(), 2);
    assert.equal(await legacy.locator('video').count(), 1);
    out.legacy = { originalTwoStrandStory: true, existingFilmRetained: true };
    await legacy.close();
  } finally {
    await browser.close();
    fs.writeFileSync(output + '/browser-review.json', JSON.stringify(out, null, 2));
  }
  assert.ok(out.pages.every(p => !p.overflow && !p.broken.length && !p.axe.length), JSON.stringify(out.pages));
  assert.equal(out.errors.length, 0);
  console.log(JSON.stringify(out, null, 2));
})().catch(e => { console.error(e); process.exitCode = 1; });
