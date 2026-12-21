const { chromium } = require('playwright');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const base = process.env.BASE_URL || 'http://localhost:3017';
const key = process.env.REVIEW_STUDY || 'l-shaped';
const configuration = {
  'l-shaped': { directory: 'l-shaped-bedroom', slug: 'tall-l-shaped-bedroom-curtains-and-voiles', specificationRows: 10, challengeId: 'l-shaped-architecture', challengePattern: /single stack on the side window/, prefill: 'Corner' },
  'four-window': { directory: 'four-window-wall', slug: 'four-window-curtain-stack-back', specificationRows: 8, challengeId: 'architectural-challenge', challengePattern: /wall areas between the windows/ },
  pelmet: { directory: 'pelmet-box', slug: 'tall-wave-curtains-pelmet-box', specificationRows: 5, challengeId: 'architectural-challenge', challengePattern: /defined upper edge/ },
  'wall-coverage': { directory: 'wall-coverage', slug: 'wide-wall-heavy-pinch-pleat-curtains', specificationRows: 8, challengeId: 'architectural-challenge', challengePattern: /surrounding wall areas/ },
  'seven-metre': { directory: 'seven-metre-motorised', slug: 'seven-metre-layered-motorised-curtains', specificationRows: 10, challengeId: 'project-scale', challengeLabel: 'The scale of the project', challengePattern: /both motorised and mains powered/ },
  'curved-motorised': { directory: 'curved-motorised-room', slug: 'wide-curved-motorised-pencil-pleat-curtains', specificationRows: 8, challengeId: 'curved-architecture', challengeLabel: 'The curved architecture', challengePattern: /Specialist technical design and planning/, prefill: 'Curved or bay', photoCount: 3 },
  'arched-voile': { directory: 'arched-voile', slug: 'lightweight-voile-following-arched-window', specificationRows: 6, challengeId: 'arched-window-shape', challengeLabel: 'The window shape', challengePattern: /lightweight voile/, prefill: 'Arched', photoCount: 2 },
  'behind-arches': { directory: 'voiles-behind-arches', slug: 'voiles-behind-decorative-arches', specificationRows: 5, challengeId: 'architecture-frames-fabric', challengeLabel: 'The architectural solution', challengePattern: /Apex describes installing the voiles behind the arches/, prefill: 'Arched', photoCount: 5 },
}[key];
if (!configuration) throw new Error('Unknown review study');
const { slug, specificationRows, challengeId, challengePattern, prefill } = configuration;
const publication = {
  'l-shaped': require('../lib/installation-l-shaped-bedroom.json').caseStudy,
  'four-window': require('../lib/installation-four-window-wall.json').caseStudy,
  pelmet: require('../lib/installation-pelmet-box.json').caseStudy,
  'wall-coverage': require('../lib/installation-wide-wall-curtains.json').caseStudy,
  'seven-metre': require('../lib/installation-seven-metre-motorised.json').caseStudy,
  'curved-motorised': require('../lib/installation-curved-motorised-room.json').caseStudy,
  'arched-voile': require('../lib/installation-arched-voile.json').caseStudy,
  'behind-arches': require('../lib/installation-voiles-behind-arches.json').caseStudy,
}[key];
const published = publication.status === 'approved';
const projectCount = 39;
const output = process.env.REVIEW_OUT || `docs/installation-case-studies/${configuration.directory}`;
const report = { base, checkedAt: new Date().toISOString(), pages: [], errors: [], enquiriesSubmitted: 0 };
async function settle(page) {
  await page.waitForLoadState('networkidle');
  // Warm below-fold media for visual/asset checks only, never performance measurements.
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
      if (process.env.PREVIEW_SHARE) await page.goto(base + '/?\u005fvercel_share=' + process.env.PREVIEW_SHARE);
      assert.equal((await page.goto(base + '/gallery/' + slug)).status(), 200);
      await settle(page);
      assert.equal(await page.locator('h1').count(), 1);
      assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), 'https://www.apexcurtains.com/gallery/' + slug);
      const robots = await page.evaluate(() => document.querySelector('meta[name=robots]')?.getAttribute('content') || '');
      if (published) {
        assert.ok(!/noindex|nofollow/i.test(robots));
        assert.ok(!/noindex/i.test((await page.request.get(page.url())).headers()['x-robots-tag'] || '') || process.env.PREVIEW_SHARE, 'Production response must remain indexable');
        assert.equal(await page.locator('.installation-review').count(), 0);
      } else assert.match(robots, /noindex, nofollow/);
      assert.equal(await page.locator('.installation-specification tbody tr').count(), specificationRows);
      assert.match(await page.locator('#' + challengeId).textContent(), challengePattern);
      if (key === 'four-window') assert.match(await page.locator('#apex-solution').textContent(), /Tiebacks were used to make the gathered curtains neater and more compact/);
      if (key === 'pelmet') {
        assert.equal(await page.locator('#pelmet-benefits .installation-points li').count(), 4);
        assert.match(await page.locator('#performance-context').textContent(), /general construction principle/);
      }
      if (key === 'wall-coverage') {
        assert.match(await page.locator('#heading-and-lining').textContent(), /single decorative curtain layer/);
        assert.match(await page.locator('#forest-cs').textContent(), /Forest CS was used because the curtains were heavy/);
      }
      if (key === 'seven-metre') {
        assert.equal(await page.locator('.portfolio-photograph').count(), 2);
        assert.match(await page.locator('#mains-power').textContent(), /fitted arrangement is confirmed as mains powered/);
        assert.match(await page.locator('#high-level-access').textContent(), /exact model, configuration/);
      }
      if (key === 'curved-motorised') {
        assert.equal(await page.locator('.portfolio-photograph').count(), configuration.photoCount);
        assert.match(await page.locator('#mains-and-maintenance').textContent(), /fitted system is mains powered/);
      }
      if (key === 'arched-voile') {
        assert.equal(await page.locator('.portfolio-photograph').count(), configuration.photoCount);
        assert.match(await page.locator('#operation-and-support').textContent(), /fixed gliders inside the curved track/);
      }
      if (key === 'behind-arches') {
        assert.equal(await page.locator('.portfolio-photograph').count(), configuration.photoCount);
        assert.match(await page.locator('#space-behind-arch').textContent(), /no universal minimum pocket dimension/);
      }
      const graph = (await page.locator('main script[type="application/ld+json"]').allTextContents()).map(JSON.parse).flatMap(s => s['@graph'] || []);
      assert.ok(graph.some(s => s['@type'] === 'Article'));
      if (published) assert.ok(graph.some(s => s['@type'] === 'Article' && s.datePublished === publication.publishedAt));
      else assert.ok(!graph.some(s => s.datePublished || s.dateModified));
      assert.ok(!graph.some(s => s.reviewedBy));
      assert.ok(graph.some(s => s['@type'] === 'ImageObject'));
      assert.ok(graph.some(s => s['@type'] === 'BreadcrumbList'));
      await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
      const checked = await page.evaluate(async () => ({
        overflow: document.documentElement.scrollWidth > innerWidth + 1,
        brokenImages: [...document.querySelectorAll('main img')].filter(i => !i.naturalWidth).length,
        axe: (await axe.run(document.querySelector('main'), { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa'] } })).violations.map(v => ({ id: v.id, impact: v.impact })),
      }));
      assert.ok(!checked.overflow && !checked.brokenImages && !checked.axe.length, JSON.stringify(checked));
      await page.screenshot({ path: output + '/screenshots/' + device + '.jpg', type: 'jpeg', quality: 80, fullPage: true });
      await page.screenshot({ path: output + '/screenshots/opening-' + device + '.jpg', type: 'jpeg', quality: 85 });
      await page.getByRole('navigation', { name: 'In this case study' }).getByRole('link', { name: configuration.challengeLabel || 'The architectural challenge' }).click();
      assert.ok(page.url().endsWith('#' + challengeId));
      await page.getByRole('button', { name: /^Enlarge photograph:/ }).first().click();
      await page.getByRole('dialog', { name: 'Enlarged project photograph' }).waitFor();
      if (key === 'wall-coverage') {
        await page.getByRole('dialog', { name: 'Enlarged project photograph' }).locator('img').evaluate(image => image.decode());
        const framing = await page.evaluate(() => {
          const hero = document.querySelector('.portfolio-photograph-hero img').getBoundingClientRect();
          const full = document.querySelector('.portfolio-lightbox img');
          return { displayedRatio: hero.width / hero.height, originalRatio: full.naturalWidth / full.naturalHeight, fullCrop: full.style.objectFit };
        });
        assert.ok(Math.abs(framing.displayedRatio - 1.6) < 0.02);
        assert.equal(framing.fullCrop, '');
        assert.ok(Math.abs(framing.originalRatio - 0.75) < 0.005);
      }
      await page.keyboard.press('Escape');
      assert.equal(await page.getByRole('dialog').count(), 0);
      for (let i = 1; i < (configuration.photoCount || (key === 'seven-metre' ? 2 : 1)); i++) {
        await page.getByRole('button', { name: /^Enlarge photograph:/ }).nth(i).click();
        await page.getByRole('dialog', { name: 'Enlarged project photograph' }).waitFor();
        await page.keyboard.press('Escape');
        assert.equal(await page.getByRole('dialog').count(), 0);
      }
      for (const href of await page.locator('.portfolio-guidance-links a').evaluateAll(links => links.map(a => a.getAttribute('href')))) assert.equal((await context.request.get(base + href)).status(), 200, href);
      await page.getByRole('link', { name: 'Discuss a similar project', exact: true }).first().click();
      await page.locator('select[name=shape]').waitFor();
      assert.equal(await page.locator('select[name=shape]').isEnabled(), true);
      if (prefill) assert.equal(await page.locator('select[name=shape]').inputValue(), prefill);
      report.pages.push({ device, ...checked, indexablePageMetadata: published, chapterNavigation: true, photoDialog: true, relatedLinks: true, editableConsultation: true, ...(prefill ? { editableConsultationPrefill: prefill } : {}) });
      await context.close();
    }
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    if (process.env.PREVIEW_SHARE) await page.goto(base + '/?\u005fvercel_share=' + process.env.PREVIEW_SHARE);
    await page.goto(base + '/gallery/' + slug);
    assert.equal(await page.locator('.installation-chapters section').count(), 6);
    assert.equal(await page.locator('.installation-specification tbody tr').count(), specificationRows);
    report.noJavaScript = { chapters: 6, specifications: specificationRows };
    const xml = await (await context.request.get(base + '/sitemap-gallery.xml')).text();
    assert.equal((xml.match(/<url>/g) || []).length, projectCount);
    assert.equal(xml.includes(slug), published);
    await page.goto(base + '/gallery');
    assert.equal(await page.locator('.portfolio-card').count(), projectCount);
    assert.equal(await page.locator('a[href="/gallery/' + slug + '"]').count(), published ? 3 : 0);
    report.publicationBoundary = { publishedProjects: projectCount, approvedProjectListed: published, unapprovedProjectWithheld: !published };
    await context.close();
    assert.equal(report.errors.length, 0);
  } finally {
    await browser.close();
    fs.writeFileSync(output + '/browser-review.json', JSON.stringify(report, null, 2));
  }
  console.log(JSON.stringify(report, null, 2));
})().catch(e => { console.error(e); process.exitCode = 1; });
