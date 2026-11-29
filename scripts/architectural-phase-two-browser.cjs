/* eslint-disable @typescript-eslint/no-require-imports */
// Review-only runner. Non-GET requests are blocked; never submits an enquiry.
const {chromium}=require('playwright');
const fs=require('fs'), path=require('path'), assert=require('node:assert/strict');
const base=process.env.BASE_URL||'http://localhost:3024';
const out='docs/architectural-window-phase-two/screenshots';
const routes=JSON.parse(fs.readFileSync('tmp/home-photo-grid/phase2-routes.json'));
fs.mkdirSync(out,{recursive:true});
(async()=>{const b=await chromium.launch({channel:'chrome',headless:true});const results=fs.existsSync('docs/architectural-window-phase-two/browser-results.json')?JSON.parse(fs.readFileSync('docs/architectural-window-phase-two/browser-results.json')).results:[],links=new Set(process.env.SKIP_CAPTURE_EXISTING==='1' && fs.existsSync('docs/architectural-window-phase-two/link-results.json') ? JSON.parse(fs.readFileSync('docs/architectural-window-phase-two/link-results.json')).map(item=>item.href):[]);
try{
for(const [mode,width,height] of [['desktop',1440,1000],['mobile',390,844]]){
 const c=await b.newContext({viewport:{width,height},reducedMotion:'reduce'});
 await c.route('**/*',r=>['GET','HEAD'].includes(r.request().method())?r.continue():r.abort());
 const p=await c.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));
 for(const item of [...routes,{id:'library',route:'/window-types',name:'Architectural Window Library'}]){
  if(process.env.SKIP_CAPTURE_EXISTING==='1' && fs.existsSync(path.join(out,`${item.id}-${mode}.jpg`))) continue;
  const response=await p.goto(base+item.route,{waitUntil:'networkidle'});assert.equal(response.status(),200,item.id);
  await p.evaluate(()=>document.fonts.ready);
  assert.equal(await p.locator('h1').count(),1);
  const canonical=await p.locator('link[rel=canonical]').getAttribute('href');assert.equal(canonical,'https://www.apexcurtains.com'+item.route);
  assert.equal(await p.locator('meta[name=robots][content*=noindex]').count(),0);
  const before=await p.locator('main').innerText();assert.ok(before.length>1000);
  for(const s of await p.locator('script[type="application/ld+json"]').allTextContents())JSON.parse(s);
  const geometry=item.id==='library'?null:p.locator('.aw-finished');
  if(geometry){
   await geometry.getByRole('button',{name:'Closed · coverage',exact:true}).click();
   assert.equal(await geometry.getByRole('button',{name:'Closed · coverage',exact:true}).getAttribute('aria-pressed'),'true');
   if(item.id!=='split-level') await geometry.getByRole('button',{name:'Open · one stack',exact:true}).click();
   await geometry.getByRole('button',{name:'Open · paired stacks',exact:true}).click();
   const enquiry=await p.locator('.aw-hero-introduction a.aw-button').getAttribute('href');assert.ok(enquiry.endsWith('?window='+item.id));
   await p.locator('main .aw-faq details').first().locator('summary').click();assert.ok(await p.locator('main .aw-faq details[open]').count());await p.locator('main .aw-faq details').first().locator('summary').click();
  }
  for(let y=0;y<await p.evaluate(()=>document.documentElement.scrollHeight);y+=height){await p.evaluate(y=>scrollTo(0,y),y);await p.waitForTimeout(50);}
  await p.evaluate(async()=>{document.querySelectorAll('main img').forEach(i=>i.loading='eager');await Promise.all([...document.querySelectorAll('main img')].map(i=>i.decode().catch(()=>{})))});
  const broken=await p.locator('main img').evaluateAll(imgs=>imgs.filter(i=>!i.complete||i.naturalWidth===0).map(i=>i.src));assert.deepEqual(broken,[],item.id);
  await p.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
  const a11y=await p.evaluate(async()=> (await axe.run(document.querySelector('main'))).violations.map(v=>({id:v.id,impact:v.impact,targets:v.nodes.map(n=>n.target)})));
  assert.deepEqual(a11y,[],item.id+' '+mode);
  const overflow=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);assert.equal(overflow,false,item.id);
  await p.evaluate(()=>scrollTo(0,0));
  await p.screenshot({path:path.join(out,`${item.id}-${mode}-opening.jpg`),type:'jpeg',quality:85});
  await p.screenshot({path:path.join(out,`${item.id}-${mode}.jpg`),type:'jpeg',quality:75,fullPage:true});
  if(geometry)await p.locator('.aw-arrangement-studies').screenshot({path:path.join(out,`${item.id}-${mode}-diagrams.jpg`),type:'jpeg',quality:85,style:'header, .studio-skip-link { visibility: hidden !important; }'});
  for(const link of await p.locator('main a[href^="/"]').evaluateAll(a=>a.map(x=>x.getAttribute('href'))))links.add(link.split('#')[0]);
  await p.setViewportSize({width:320,height:844});assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,item.id+' 320');await p.setViewportSize({width,height});
  results.push({id:item.id,route:item.route,mode,status:200,canonical,overflow:false,brokenImages:broken,a11y,interactiveArrangements:!!geometry});
  fs.writeFileSync('docs/architectural-window-phase-two/browser-results.json',JSON.stringify({results,errors},null,2));
  console.log(item.id,mode,'passed');
 }
 // Library controls: overlapping families, accent-insensitive search, no results and clear.
 await p.goto(base+'/window-types',{waitUntil:'networkidle'});
 const cards=p.locator('.aw-directory-grid article:visible');assert.equal(await cards.count(),38);
 await p.getByRole('button',{name:'Heritage & Period',exact:true}).click();assert.ok(await cards.filter({hasText:'Bow'}).count());
 await p.getByRole('button',{name:'Curved & Multi-Angle',exact:true}).click();assert.ok(await cards.filter({hasText:'Bow'}).count());
 await p.getByRole('button',{name:'All windows',exact:true}).click();
 const search=p.getByRole('searchbox',{name:'Find a window type'});
 await search.fill('circular windows');assert.ok(await cards.locator('a[href="/circular-window-curtains"]').count());
 await search.fill('glass façade');assert.equal(await cards.count(),1);
 await search.fill('not-a-window');assert.equal(await cards.count(),0);await p.getByText('No matching window types.',{exact:false}).waitFor();
 await p.getByRole('button',{name:'Clear search',exact:true}).click();assert.equal(await cards.count(),38);
 await search.focus();assert.equal(await search.evaluate(e=>e===document.activeElement),true);
 assert.deepEqual(errors,[]);await c.close();
}
// The Phase 2 drawing dictionary must not enter existing above-the-fold page bundles.
const bundleContext=await b.newContext();const bundlePage=await bundleContext.newPage();
for(const route of ['/', '/curved-window-curtains']){
 await bundlePage.goto(base+route,{waitUntil:'networkidle'});
 for(const src of await bundlePage.locator('script[src]').evaluateAll(nodes=>nodes.map(n=>n.src))){
   const response=await bundleContext.request.get(src);assert.ok(!(await response.text()).includes('M220 85A70'), 'Phase 2 circle dictionary leaked into '+route);
 }
}
await bundleContext.close();
// Every new category prefills the existing editable planner. No fields are submitted.
const c=await b.newContext();await c.route('**/*',r=>['GET','HEAD'].includes(r.request().method())?r.continue():r.abort());const p=await c.newPage();
for(const item of routes){await p.goto(base+'/architectural-curtain-project-planner?window='+item.id,{waitUntil:'networkidle'});const field=p.locator('[name=shape]');assert.ok((await field.inputValue()).length);await field.selectOption({index:0});assert.equal(await field.inputValue(),'');}
// No-JavaScript clients still receive all guide destinations and substantive content.
const nj=await b.newContext({javaScriptEnabled:false});const np=await nj.newPage();await np.goto(base+'/window-types');assert.equal(await np.locator('.aw-window-card').count(),38);for(const item of routes)assert.equal(await np.locator(`.aw-window-card[href="${item.route}"]`).count(),1);
const linkResults=[];for(const href of links){const r=await c.request.get(base+href);linkResults.push({href,status:r.status()});assert.ok(r.status()<400,href);}
fs.writeFileSync('docs/architectural-window-phase-two/link-results.json',JSON.stringify(linkResults,null,2));
console.log('Passed all pages, library controls, 20 editable prefills, no-JS destinations and',links.size,'links.');
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)});
