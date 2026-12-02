const {chromium}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
const base='https://www.apexcurtains.com',root='docs/journal-next25/release/production';
(async()=>{const b=await chromium.launch({channel:'chrome',headless:true}),results=[];try{
for(const [device,viewport] of Object.entries({desktop:{width:1440,height:1000},mobile:{width:390,height:844}}))for(const record of [{id:'AJ-0026',window:'corner',shape:'Corner'},{id:'AJ-0043',window:'',shape:'Rectangular'}]){
 const c=await b.newContext({viewport}),p=await c.newPage(),sent=[];
 await c.route('**/*',async route=>{const req=route.request();if(['GET','HEAD'].includes(req.method()))return route.continue();if(req.url().endsWith('/api/send-lead')){const form=await new Response(req.postDataBuffer(),{headers:{'content-type':req.headers()['content-type']}}).formData();sent.push({article:form.get('journalArticleId'),source:form.get('journalSource'),shape:form.get('shape'),key:req.headers()['idempotency-key']});return route.fulfill({status:200,contentType:'application/json',body:'{"ok":true}'});}return route.abort();});
 await p.goto(base+'/architectural-curtain-project-planner?'+new URLSearchParams({journal:record.id,source:'direct',window:record.window}));await p.waitForLoadState('networkidle');
 assert.equal(await p.locator('[name=journalArticleId]').inputValue(),record.id);if(!record.window)assert.equal(await p.locator('[name=shape]').inputValue(),'');
 await p.locator('[name=property]').selectOption('House');await p.locator('[name=shape]').selectOption(record.shape);await p.locator('[name=postcode]').fill('SW1A 1AA');await p.getByRole('button',{name:'Continue',exact:true}).click();await p.locator('[name=installation]').selectOption('To be agreed');await p.getByRole('button',{name:'Continue',exact:true}).click();await p.locator('[name=name]').fill('Release QA');await p.locator('[name=email]').fill('release@example.invalid');await p.getByRole('button',{name:'Send project enquiry',exact:true}).click();await p.getByRole('heading',{name:'Your enquiry has been sent.',exact:true}).waitFor();
 assert.equal(sent.length,1);assert.equal(sent[0].article,record.id);assert.equal(sent[0].source,'direct');assert.equal(sent[0].shape,record.shape);assert.ok(sent[0].key);results.push({device,...sent[0],allWritesMocked:true});await c.close();
}
}finally{await b.close();fs.mkdirSync(root,{recursive:true});fs.writeFileSync(root+'/attribution-check.json',JSON.stringify(results,null,2));}console.log(results);
})().catch(e=>{console.error(e);process.exitCode=1});
