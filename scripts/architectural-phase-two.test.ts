import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { phaseTwoPages } from '../lib/architectural-windows/phase-two';
import { phaseTwoCatalogue } from '../lib/architectural-windows/phase-two-catalogue';
import { windowCatalogue, resolveArchitecturalWindow } from '../lib/architectural-windows/catalogue';
import { phaseTwoOutlines } from '../lib/architectural-windows/phase-two-geometry';
import { forestSource } from '../lib/architectural-windows/technical';
import { specialistProject } from '../lib/specialist-editions';

test('four coordinated batches expose twenty unique guides without competing URLs', () => {
  assert.equal(phaseTwoPages.length, 20);
  assert.equal(new Set(phaseTwoPages.map(p => p.route)).size, 20);
  assert.equal(new Set(phaseTwoPages.map(p => p.title)).size, 20);
  assert.equal(new Set(windowCatalogue.map(p => p.href)).size, windowCatalogue.length);
  for(const page of phaseTwoPages) {
    assert.ok(existsSync(`app${page.route}/page.tsx`));
    assert.equal(phaseTwoCatalogue.find(p => p.id === page.id)?.href, page.route);
    assert.ok(resolveArchitecturalWindow(page.id));
    assert.ok(phaseTwoOutlines[page.geometry]);
    assert.ok(specialistProject(page.project.slug));
    assert.ok(specialistProject(page.detail.slug));
    for(const variant of ['concept.webp', 'concept.avif', '768.avif', '1280.avif']) assert.ok(existsSync(`public/architectural-windows/${page.id}-${variant}`));
    for(const link of page.related) assert.ok(existsSync(`app${link.href}/page.tsx`), `${page.id}: ${link.href}`);
  }
});
test('every guide retains traceable manufacturer evidence and project-specific limitations', () => {
  const verification=JSON.parse(readFileSync('docs/architectural-window-phase-two/source-verification.json','utf8'));
  for(const page of phaseTwoPages) {
    assert.ok(page.engineering.sources.length >= 3);
    for(const id of page.engineering.sources) {
      const source=forestSource(id);
      assert.ok(verification.some((v:{id:string;sha256:string;matchesGovernedSource:boolean})=>v.id===id && v.sha256===source.sha256 && v.matchesGovernedSource), id);
    }
    assert.ok(page.faqs.length >= 4);
    assert.equal(page.movement.length, 3);
    assert.ok(page.options.length >= 3);
    assert.match(JSON.stringify(page), /assess|survey|confirm/i);
  }
});
test('overlapping architectural families share a single destination', () => {
  for(const family of ['Shaped','Tall','Wide','Curved','Heritage','Spaces']) assert.ok(windowCatalogue.filter(p=>p.family.includes(family as never)).length > 0);
  assert.deepEqual(phaseTwoCatalogue.find(p=>p.id==='bow')?.family, ['Curved','Heritage']);
  assert.ok(windowCatalogue.find(p=>p.id==='heritage-gothic')?.family.includes('Heritage'));
  assert.ok(windowCatalogue.find(p=>p.id==='atrium')?.family.includes('Spaces'));
});
