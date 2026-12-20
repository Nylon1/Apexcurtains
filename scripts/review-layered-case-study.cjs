const { chromium } = require('playwright');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const base = process.env.BASE_URL || 'http://localhost:3017';
const output = process.env.REVIEW_OUT || 'docs/installation-case-studies/release';
const slug = 'tall-layered-curtains-and-voiles';
const report = { base, checkedAt: new Date().toISOString(), pages: [], errors: [] };
async function settle(page) {
  await page.waitForLoadState('networkidle');
  // Warm below-fold photos for screenshot/asset checks only, never performance measurement.
  await page.evaluate(async () => { await document.fonts.ready; const images = [...document.querySelectorAll('main img')]; images.forEach(i => { i.loading = 'eager'; }); await Promise.all(images.map(i => i.decode().catch(() => {}))); });
}
(async () => {
  fs.mkdirSync(output + '/screenshots', { recursive: true });
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    for (const [device, viewport] of Object.entries({ desktop: { width: 1440, height: 1000 }, mobile: { width: 390, height: 844 }, smallMobile: { width: 360, height: 800 } })) {
      const context = await browser.newContext({ viewport });
      const page = await context.newPage();
      page.on('pageerror', e => report.errors.push(e.message));
      assert.equal((await page.goto(base + '/gallery/' + slug)).status(), 200);
      await settle(page);
      assert.equal(await page.locator('h1').count(), 1);
      assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), 'https://www.apexcurtains.com/gallery/' + slug);
      assert.ok(!/noindex/i.test(await page.evaluate(() => document.querySelector('meta[name=robots]')?.getAttribute('content') || '')));
      const graph = (await page.locator('main script[type="application/ld+json"]').allTextContents()).map(JSON.parse).flatMap(s => s['@graph'] || []);
      assert.ok(graph.some(s => s['@type'] === 'Article' && s.datePublished === '2026-12-20'));
      assert.equal(graph.filter(s => s['@type'] === 'ImageObject').length, 2);
      assert.ok(graph.some(s => s['@type'] === 'BreadcrumbList'));
      assert.equal(await page.locator('.installation-specification tbody tr').count(), 9);
      assert.equal(await page.locator('.installation-points li').count(), 4);
      assert.ok((await page.locator('#privacy-and-use').textContent()).includes('Voiles alone should not be relied on for privacy after dark'));
      await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
      const checked = await page.evaluate(async () => ({
        overflow: document.documentElement.scrollWidth > innerWidth + 1,
        brokenImages: [...document.querySelectorAll('main img')].filter(i => !i.naturalWidth).map(i => i.src),
        axe: (await axe.run(document.querySelector('main'), { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa'] } })).violations.map(v => ({ id: v.id, impact: v.impact, targets: v.nodes.map(n => n.target) })),
        heroTop: document.querySelector('.portfolio-photograph-hero').getBoundingClientRect().top,
      }));
      assert.ok(!checked.overflow && !checked.brokenImages.length && !checked.axe.length, JSON.stringify(checked));
      await page.screenshot({ path: output + '/screenshots/layered-' + device + '.jpg', type: 'jpeg', quality: 80, fullPage: true });
      await page.screenshot({ path: output + '/screenshots/layered-opening-' + device + '.jpg', type: 'jpeg', quality: 85 });
      await page.getByRole('navigation', { name: 'In this case study' }).getByRole('link', { name: 'Everyday benefits' }).click();
      assert.ok(page.url().endsWith('#privacy-and-use'));
      await page.setViewportSize({ width: viewport.width, height: 2000 });
      await page.locator('#privacy-and-use').screenshot({ path: output + '/screenshots/layered-benefits-' + device + '.jpg', type: 'jpeg', quality: 85 });
      await page.setViewportSize(viewport);
      const enlarge = page.getByRole('button', { name: /^Enlarge photograph:/ });
      assert.equal(await enlarge.count(), 2);
      for (let i = 0; i < 2; i++) {
        await enlarge.nth(i).click();
        await page.getByRole('dialog', { name: 'Enlarged project photograph' }).waitFor();
        await page.keyboard.press('Escape');
        assert.equal(await page.getByRole('dialog').count(), 0);
      }
      const related = await page.locator('.portfolio-guidance-links a').evaluateAll(links => links.map(a => a.getAttribute('href')));
      for (const href of related) assert.equal((await context.request.get(base + href)).status(), 200, href);
      await page.getByRole('link', { name: 'Discuss a similar project', exact: true }).first().click();
      await page.waitForURL('**/architectural-curtain-project-planner');
      await settle(page);
      assert.ok(page.url().includes('/architectural-curtain-project-planner'));
      await page.locator('select[name=shape]').waitFor();
      report.pages.push({ device, ...checked, benefitPoints: 4, photoDialogs: 2, relatedLinks: related.length, consultationWorking: true, submittedEnquiries: 0 });
      await context.close();
    }
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(base + '/gallery/' + slug);
    assert.equal(await page.locator('.installation-chapters section').count(), 7);
    assert.equal(await page.locator('.installation-specification tbody tr').count(), 9);
    assert.equal(await page.locator('.installation-points li').count(), 4);
    report.noJavaScript = { chapters: 7, specifications: 9, benefitPoints: 4 };
    await context.close();
    const collection = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await collection.goto(base + '/gallery');
    await settle(collection);
    assert.equal(await collection.locator('.portfolio-card').count(), 33);
    await collection.getByRole('button', { name: 'Tall glazing', exact: true }).click();
    assert.equal(await collection.locator('.portfolio-card a[href="/gallery/' + slug + '"]').count(), 3);
    await collection.getByRole('button', { name: 'Layered curtains', exact: true }).click();
    await collection.getByRole('searchbox').fill('Four-metre');
    assert.equal(await collection.locator('.portfolio-card').count(), 1);
    report.gallery = { allProjects: 33, tallFilter: true, layeredFilter: true, search: true };
    for (const route of ['/', '/advice/the-art-of-dressing-architectural-windows', '/get-curtain-quote', '/architectural-curtain-project-planner']) {
      assert.equal((await collection.goto(base + route)).status(), 200, route);
      assert.equal(await collection.locator('h1').count(), 1, route);
    }
    report.regression = { homepage: true, journal: true, quotation: true, planner: true };
    await collection.close();
    assert.equal(report.errors.length, 0, JSON.stringify(report.errors));
  } finally {
    await browser.close();
    fs.writeFileSync(output + '/layered-browser-review.json', JSON.stringify(report, null, 2));
  }
  console.log(JSON.stringify(report, null, 2));
})().catch(e => { console.error(e); process.exitCode = 1; });
