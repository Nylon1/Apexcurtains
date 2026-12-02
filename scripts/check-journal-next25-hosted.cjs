const {chromium}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
const root='docs/journal-next25',base=process.env.BASE_URL,records=JSON.parse(fs.readFileSync(root+'/editorial-register.json','utf8')).articles;
if(!base||!process.env.REVIEW_ACCESS_URL)throw Error('Set the exact preview and temporary access URL.');
(async()=>{const b=await chromium.launch({channel:'chrome',headless:true}),c=await b.newContext({viewport:{width:390,height:844}}),p=await c.newPage(),out={base,checkedAt:new Date().toISOString(),articles:[],links:[],errors:[],production:null};
 p.on('pageerror',e=>out.errors.push({path:new URL(p.url()).pathname,error:e.message}));try{
 await p.goto(process.env.REVIEW_ACCESS_URL);await p.waitForLoadState('networkidle');assert.equal(await p.locator('.journal-story').count(),50);
 const links=new Set();
 for(const r of records){const response=await p.goto(base+r.path);await p.waitForLoadState('networkidle');assert.equal(response.status(),200);assert.equal(await p.locator('.ed-chapter').count(),8);assert.equal(await p.locator('link[rel=canonical]').getAttribute('href'),'https://www.apexcurtains.com'+r.path);assert.equal(await p.locator('.ed-hero-photo img').evaluate(i=>i.complete&&i.naturalWidth>0),true);
 const internal=await p.locator('main a[href^="/"]').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href')).filter(h=>!h.startsWith('/architectural-curtain-project-planner?')));internal.forEach(h=>links.add(h));out.articles.push({id:r.id,status:response.status(),chapters:8,hero:true,canonical:true,previewRobots:response.headers()['x-robots-tag']||null});
 if(r.window){const response=await p.request.get(base+r.specialistAuthority);assert.equal(response.status(),200);assert.ok((await response.text()).includes(r.path),'Missing reciprocal link: '+r.id);}
 }
 for(const href of links){const r=await p.request.get(base+href);out.links.push({href,status:r.status()});assert.equal(r.status(),200,href);}
 const production=await p.request.get('https://www.apexcurtains.com/advice/the-art-of-dressing-architectural-windows'),html=await production.text();assert.ok(html.includes('25 stories, written'));assert.ok(!html.includes(records[0].path));const missing=await p.request.get('https://www.apexcurtains.com'+records[0].path);assert.equal(missing.status(),404);out.production={landing:production.status(),stories:25,newDraftStatus:missing.status()};
 assert.equal(out.errors.length,0);
 }finally{await b.close();fs.writeFileSync(root+'/hosted-review.json',JSON.stringify(out,null,2));}console.log({articles:out.articles.length,internalLinks:out.links.length,errors:out.errors.length,production:out.production});
})().catch(e=>{console.error(e);process.exitCode=1});
