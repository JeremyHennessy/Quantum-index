// Read-only hosted-browser check; no production mutation, no research scheduler.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs/promises';
import { chromium } from '@playwright/test';
const url='https://quantumindex.site/yang-mills/';
const release='4230eedb2fc86be61c88642c8e059736f72bfc75';
const repo='JeremyHennessy/Quantum-index';
const root='research/ym-mass-gap-20261117/';
const frozen='e7f43f486474844b83e1dbc1599d4c965edf3e2d';
const sha=bytes=>createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
const get=async u=>{const r=await fetch(u,{signal:AbortSignal.timeout(20000),cache:'no-store'});assert(r.ok,u+' HTTP '+r.status);return r;};
await fs.mkdir('diagnostics/receipts',{recursive:true});
const results={release,checks:[]};
const browser=await chromium.launch({headless:true});
try {
 const html=Buffer.from(await (await get(url+'?verify='+release)).arrayBuffer());
 assert.equal(sha(html),'b21fa60f97f9b1810949cc4d88e4cb19799827cd','served HTML exact approved integration blob');
 const snap=Buffer.from(await (await get(url+'snapshot.js?verify='+release)).arrayBuffer());
 assert.equal(sha(snap),'dea8854f7eddfe333f564227fac1b800018bf605','historical snapshot preserved');
 results.checks.push({servedHtml:sha(html),historicalSnapshot:sha(snap)});
 for(const viewport of [{width:1440,height:1000},{width:390,height:844}]){
  const page=await browser.newPage({viewport});
  const errors=[]; page.on('pageerror',e=>errors.push(e.message));
  const label=viewport.width===1440?'desktop':'mobile';
  try{
   const response=await page.goto(url+'?verify='+release+'#live',{waitUntil:'domcontentloaded',timeout:45000});
   assert.equal(response.status(),200);
   const status=page.locator('#live-root').getByText('Current recorded research checkpoint',{exact:true});
   await status.waitFor({timeout:90000});
   const text=await page.locator('#live-root').innerText();
   const ref=text.match(/Research commit:\s*([a-f0-9]{40})/)?.[1];
   assert(ref,'visible pinned source checkpoint');
   assert(text.includes('required control records verified against their Git blob IDs'),'integrity label');
   assert(text.includes('frozen manuscript unchanged'),'frozen manuscript label');
   assert(text.includes('Open problem · No mass-gap proof'),'scientific scope');
   assert(text.includes('Unified operating guide & research plan'),'canonical plan');
   assert(text.includes('Current manuscript assessment'),'readiness view');
   assert(text.includes('Recent recorded changes'),'commit history');
   const commit=await (await get('https://api.github.com/repos/'+repo+'/git/commits/'+ref)).json();
   const tree=await (await get('https://api.github.com/repos/'+repo+'/git/trees/'+commit.tree.sha+'?recursive=1')).json();
   assert(!tree.truncated,'complete research tree');
   const map=new Map(tree.tree.filter(x=>x.type==='blob'&&x.path.startsWith(root)).map(x=>[x.path.slice(root.length),x]));
   assert.equal(map.get('continuation/manuscript-partial-color/MANUSCRIPT.md')?.sha,frozen);
   const p='continuation/RESEARCH-RUN-STATUS.json';
   assert(map.has(p),'first recorded cycle should exist');
   const raw=Buffer.from(await (await get('https://raw.githubusercontent.com/'+repo+'/'+ref+'/'+root+p)).arrayBuffer());
   assert.equal(sha(raw),map.get(p).sha);
   const receipt=JSON.parse(raw.toString('utf8'));
   assert(receipt.evidence_paths.every(p=>map.has(p)),'all receipt evidence paths exist');
   assert(text.includes(receipt.summary),'actual recorded summary displayed');
   assert(text.includes(receipt.next_step),'actual recorded next step displayed');
   const search=page.getByRole('searchbox',{name:'Search live evidence'});
   await search.fill('RESEARCH-RUN-STATUS.json');
   const result=page.locator('#live-root .result');
   await result.waitFor();
   assert.equal(await result.count(),1);
   assert((await result.innerText()).includes('RESEARCH-RUN-STATUS.json'));
   await result.getByRole('button',{name:'Read here'}).click();
   await page.locator('#live-root details[open]').filter({hasText:'Source · continuation/RESEARCH-RUN-STATUS.json'}).waitFor({timeout:25000});
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+2),true,'no horizontal page overflow');
   await search.fill('');
   await page.screenshot({path:'diagnostics/receipts/'+label+'-live.png',fullPage:true});
   await page.goto(url+'?verify='+release+'#home',{waitUntil:'domcontentloaded'});
   await page.locator('#gap-slider').waitFor({timeout:15000});
   const oldPath=await page.locator('#gapCurve').getAttribute('d');
   await page.locator('#gap-slider').evaluate(x=>{x.value='1.2';x.dispatchEvent(new Event('input',{bubbles:true}))});
   assert.notEqual(await page.locator('#gapCurve').getAttribute('d'),oldPath,'approved interactive chart still responds');
   await page.screenshot({path:'diagnostics/receipts/'+label+'-home.png',fullPage:true});
   assert.deepEqual(errors,[],'no page errors');
   results.checks.push({viewport,sourceCommit:ref,researchFiles:map.size,receiptHash:sha(raw),finished:receipt.finished_utc,disposition:receipt.disposition,search:true,reader:true,chart:true,overflow:false});
   console.log(JSON.stringify(results.checks.at(-1)));
  }catch(e){
   await page.screenshot({path:'diagnostics/receipts/'+label+'-failure.png',fullPage:true}).catch(()=>{});
   const body=await page.locator('body').innerText().catch(()=>null);
   console.log(JSON.stringify({viewport,error:String(e),pageErrors:errors,body:body?.slice(0,12000)}));
   throw e;
  }finally{await page.close();}
 }
 results.passed=true;
} catch(e){results.passed=false;results.error=String(e);throw e;}
finally{await browser.close();await fs.writeFile('diagnostics/receipts/result.json',JSON.stringify(results,null,2));}
