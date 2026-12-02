const fs=require('node:fs'),assert=require('node:assert/strict');
const base='https://www.apexcurtains.com',root='docs/journal-next25/release/production',old=JSON.parse(fs.readFileSync('docs/journal-website-release/cms-rows.json','utf8')),added=JSON.parse(fs.readFileSync('docs/journal-next25/release/cms-rows.json','utf8')),all=[...old,...added];
const out={checkedAt:new Date().toISOString(),base,articles:[],reciprocal:[],sitemap:null,landing:null};
const unescape=s=>s.replaceAll('&amp;','&').replaceAll('&#x27;',"'").replaceAll('&quot;','"');
(async()=>{fs.mkdirSync(root,{recursive:true});try{
 for(let offset=0;offset<all.length;offset+=5){const batch=await Promise.all(all.slice(offset,offset+5).map(async row=>{
 const url=base+'/advice/'+row.slug,r=await fetch(url);assert.equal(r.status,200,url);const html=await r.text();
 const title=unescape(html.match(/<title>([\s\S]*?)<\/title>/)?.[1]||'');assert.equal(title,row.meta_title,url);
 assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,url);assert.equal((html.match(/class="ed-chapter"/g)||[]).length,8,url);
 assert.ok(html.includes(`rel="canonical" href="${url}"`),url);assert.ok(!/noindex/i.test(r.headers.get('x-robots-tag')||''),url);assert.ok(!/<meta name="robots" content="[^"]*noindex/i.test(html),url);
 const schemas=[...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1]));assert.ok(schemas.some(s=>s['@type']==='Article'&&s.mainEntityOfPage===url),url);assert.ok(schemas.some(s=>s['@type']==='BreadcrumbList'),url);
 const og=unescape(html.match(/<meta property="og:image" content="([^"]+)"/)?.[1]||'');assert.equal(og,new URL(row.image_url,base).href,url);const image=await fetch(og,{method:'HEAD'});assert.equal(image.status,200,og);assert.ok(image.headers.get('content-type')?.startsWith('image/'),og);
 return {slug:row.slug,url,status:r.status,title,canonical:true,chapters:8,articleSchema:true,breadcrumbSchema:true,ogImage:og,ogStatus:image.status};
 }));out.articles.push(...batch);console.log('Verified article URLs',out.articles.length);}
 const landing=await fetch(base+'/advice/the-art-of-dressing-architectural-windows'),html=await landing.text();assert.equal(landing.status,200);assert.ok(html.includes('50 stories, written'));for(const a of all)assert.ok(html.includes('/advice/'+a.slug));out.landing={status:landing.status,journalStories:50};
 const sitemap=await fetch(base+'/sitemap-advice.xml'),xml=await sitemap.text();assert.equal(sitemap.status,200);for(const a of all)assert.ok(xml.includes(base+'/advice/'+a.slug));out.sitemap={status:sitemap.status,journalEntries:50};
 const register=JSON.parse(fs.readFileSync('docs/journal-next25/editorial-register.json','utf8')).articles;
 for(const a of register.filter(a=>a.window)){const r=await fetch(base+a.specialistAuthority),html=await r.text();assert.equal(r.status,200);assert.ok(html.includes(a.path),a.id);out.reciprocal.push({id:a.id,path:a.specialistAuthority,status:r.status,articleLink:true});}
 console.log({articles:out.articles.length,reciprocal:out.reciprocal.length,landing:out.landing,sitemap:out.sitemap});
 }finally{fs.writeFileSync(root+'/http-seo-review.json',JSON.stringify(out,null,2));}
})().catch(e=>{console.error(e);process.exitCode=1});
