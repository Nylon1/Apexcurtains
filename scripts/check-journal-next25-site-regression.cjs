const {chromium}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
const base='https://www.apexcurtains.com',root='docs/journal-next25/release/production',out={at:new Date().toISOString(),devices:[],errors:[]};
(async()=>{fs.mkdirSync(root,{recursive:true});const b=await chromium.launch({channel:'chrome',headless:true});try{
for(const [device,viewport] of Object.entries({desktop:{width:1440,height:1000},mobile:{width:390,height:844}})){
 const c=await b.newContext({viewport}),p=await c.newPage();p.on('pageerror',e=>out.errors.push({device,url:p.url(),message:e.message}));
 await p.goto(base);await p.waitForLoadState('networkidle');assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
 if(device==='mobile'){await p.getByRole('button',{name:'Open menu',exact:true}).click();const link=p.getByRole('dialog').getByRole('link',{name:'Apex Journal',exact:true});assert.ok(await link.isVisible());await link.click();}else await p.locator('header .site-nav-journal').click();
 await p.locator('.journal-story').first().waitFor();assert.equal(await p.locator('.journal-story').count(),50);
 await p.goto(base+'/gallery');await p.waitForLoadState('networkidle');assert.equal(await p.locator('.portfolio-card').count(),31);
 await p.getByRole('searchbox').fill('Jesmond');await p.waitForFunction(()=>document.querySelectorAll('.portfolio-card').length===1);assert.equal(await p.locator('.portfolio-card').count(),1);await p.getByRole('searchbox').fill('');
 await p.getByRole('button',{name:'Motorised',exact:true}).click();const motorised=await p.locator('.portfolio-card').count();assert.ok(motorised>0&&motorised<31);
 await p.goto(base+'/gallery/five-metre-motorised-curtains');await p.waitForLoadState('networkidle');const film=p.locator('main video').first();await film.evaluate(async v=>{v.muted=true;await v.play()});await p.waitForFunction(()=>document.querySelector('main video')?.currentTime>0.2);const filmTime=await film.evaluate(v=>{const t=v.currentTime;v.pause();return t});
 await p.goto(base+'/motorised-curtain-systems');await p.waitForLoadState('networkidle');
 await p.getByRole('button',{name:'Close curtain',exact:true}).click();assert.equal(await p.locator('.arch-layer[data-voile="false"]').getAttribute('data-open'),'false');await p.getByRole('button',{name:'Open curtain',exact:true}).click();assert.equal(await p.locator('.arch-layer[data-voile="false"]').getAttribute('data-open'),'true');
 await p.getByRole('button',{name:'Open voile',exact:true}).click();assert.equal(await p.locator('.arch-layer[data-voile="true"]').getAttribute('data-open'),'true');await p.getByRole('combobox',{name:'Window elevation',exact:true}).selectOption('wide');await p.getByRole('combobox',{name:'Draw arrangement',exact:true}).selectOption('one');assert.equal(await p.locator('.arch-stage').getAttribute('data-shape'),'wide');assert.equal(await p.locator('.arch-layer[data-voile="false"]').getAttribute('data-stack'),'one');await p.getByRole('combobox',{name:'Layers',exact:true}).selectOption('single');assert.equal(await p.locator('.arch-layer').count(),1);
 out.devices.push({device,homepageOverflow:false,journalNavigation:true,journalStories:50,galleryProjects:31,gallerySearch:true,motorisedFilterCount:motorised,filmPlaybackSeconds:filmTime,motionControls:true});await c.close();
}
assert.equal(out.errors.length,0);
}finally{await b.close();fs.writeFileSync(root+'/site-regression.json',JSON.stringify(out,null,2));}console.log(out);
})().catch(e=>{console.error(e);process.exitCode=1});
