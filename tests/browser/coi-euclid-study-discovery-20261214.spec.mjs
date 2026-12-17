import {test,expect} from '@playwright/test';
import {projectEuclidStudies,getCandidate} from '../../research/coi-euclid-study-discovery-20261214.mjs';
test('test-only Euclid study projection is searchable and uses original paper links at desktop and mobile',async({page},info)=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 // Intercept only the existing registry request in this test; never change production bytes.
 await page.route('**/docs/observatory-registry-current-2026-12-06.json',async route=>{
  const actual=await route.fetch();
  expect(actual.status()).toBe(200);
  const expected=projectEuclidStudies(await actual.body());
  const asset=await route.fetch({url:new URL('observatory-registry-study-candidate-2026-12-17.json',route.request().url()).href});
  expect(asset.status()).toBe(200);
  const candidate=await asset.json();
  const {studyDiscoveryRevision,...projection}=candidate;
  expect(studyDiscoveryRevision.scope).toBe('two-study-discovery-candidate-not-activated');
  expect(projection).toEqual(expected);
  await route.fulfill({response:asset});
 });
 for(const width of [1280,390]){
  await page.setViewportSize({width,height:844});
  await page.goto('/docs/observatory-explorer.html');
  await expect.poll(()=>page.evaluate(()=>window.QI_OBSERVATORY_PREVIEW_READY===true),{timeout:15000}).toBe(true);
  await expect(page.locator('#summaryCounters strong')).toHaveText(['30','18','8','6']);
  await page.locator('#registrySearch').fill('ECLIPSE');
  await expect(page.locator('#programmeList .programme-card')).toHaveCount(1);
  await expect(page.locator('#programmeDetail .detail-title')).toHaveText('Euclid');
  await expect(page.locator('#programmeDetail')).toContainText('2 linked studies');
  for(const s of getCandidate().studies){
   const card=page.locator('#programmeDetail .study-card').filter({hasText:s.title});
   await expect(card).toHaveCount(1);
   await expect(card).toContainText('collaboration-preprint');
   await expect(card.locator('a')).toHaveAttribute('href',s.url);
  }
  await expect(page.locator('#programmeDetail')).toContainText('DR1 Complete and higher-level weak-lensing/galaxy-clustering products remain expected mid-2027');
  expect(await page.locator('html').evaluate(el=>el.scrollWidth<=el.clientWidth)).toBeTruthy();
  // Preserve the original immediate capture as an A/B control: run 49380619345
  // had a mostly blank Chromium 390px viewport despite green DOM assertions.
  // Hypothesis (not a runtime fix): smooth scrolling / paint has not settled.
  const target=page.locator('#programmeDetail .study-card').filter({hasText:'ECLIPSE'});
  await target.scrollIntoViewIfNeeded();
  const immediate=info.outputPath('euclid-study-immediate-'+width+'.png');
  await page.screenshot({path:immediate,fullPage:false});
  await info.attach('euclid-study-immediate-'+width,{path:immediate,contentType:'image/png'});
  const sample=()=>target.evaluate(async card=>{
   const read=()=>{
    const r=card.getBoundingClientRect(), header=document.querySelector('.site-header').getBoundingClientRect();
    const x=r.left+r.width/2,y=r.top+r.height/2;
    return {top:r.top,bottom:r.bottom,headerBottom:header.bottom,viewportHeight:innerHeight,
      scrollY,hit:card.contains(document.elementFromPoint(x,y))};
   };
   const first=read();
   for(let i=0;i<3;i++) await new Promise(resolve=>requestAnimationFrame(resolve));
   const last=read();
   return {first,last,settled:Math.abs(first.top-last.top)<1&&Math.abs(first.scrollY-last.scrollY)<1,
    visible:last.top>=last.headerBottom&&last.bottom<=last.viewportHeight&&last.hit};
  });
  // No runtime style override. Fail rather than accept an offscreen capture.
  await expect.poll(async()=>{const m=await sample();return m.settled&&m.visible;},
   {timeout:10000,message:'ECLIPSE study card must be stable and unobscured in the viewport'}).toBe(true);
  await info.attach('euclid-study-viewport-metrics-'+width,{body:JSON.stringify(await sample()),contentType:'application/json'});
  const shot=info.outputPath('euclid-study-discovery-'+width+'.png');
  await page.screenshot({path:shot,fullPage:false});
  await info.attach('euclid-study-discovery-'+width,{path:shot,contentType:'image/png'});
 }
 expect(errors).toEqual([]);
});
