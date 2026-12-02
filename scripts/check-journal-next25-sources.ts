import {readFile,writeFile} from "node:fs/promises";
import {journalSources} from "../lib/journal/content";
import {next25Stories} from "../lib/journal/next25";
import {fingerprint} from "../lib/journal/cms-format";
async function main(){
 const ids=[...new Set(next25Stories.flatMap(s=>s.sourceIds))];
 const governed=JSON.parse(await readFile("lib/specifier-resources.json","utf8")).sources;
 const sources=await Promise.all(ids.map(async id=>{
  const s=journalSources[id];try{const r=await fetch(s.url,{signal:AbortSignal.timeout(45000)}),bytes=Buffer.from(await r.arrayBuffer());
   const upstream=governed.find((g:{id:string})=>g.id===id);
   return {id,...s,status:r.status,finalUrl:r.url,contentType:r.headers.get("content-type"),checkedAt:new Date().toISOString(),sha256:r.ok?fingerprint(bytes):null,responseFingerprint:fingerprint(bytes),bytes:bytes.length,governedPages:upstream?.pages||null,scope:"Reference for the stated limited fact, not approval of an installed system"};
  }catch(e){return {id,...s,status:null,error:String(e),checkedAt:new Date().toISOString()};}
 }));
 await writeFile("docs/journal-next25/source-check.json",JSON.stringify({sources},null,2));console.log(sources.map(s=>({id:s.id,status:s.status})));
}
main().catch(e=>{console.error(e);process.exitCode=1});
