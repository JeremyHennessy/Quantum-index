import {test,expect} from '@playwright/test';
import {projectEuclidStudies,getCandidate} from '../../research/coi-euclid-study-discovery-20261214.mjs';
test('test-only Euclid study projection is searchable and uses original paper links at desktop and mobile',async({page},info)=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 // Intercept only the existing registry request in this test; never change production bytes.
 await page.route('**/docs/observatory-registry-current-2026-12-06.json',async route=>{
  const actual=await route.fetch();
  expect(actual.status()).toBe(200);
  const data=projectEuclidStudies(await actual.body());
  await route.fulfill({json:data});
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
  await page.locator('#programmeDetail .study-card').filter({hasText:'ECLIPSE'}).scrollIntoViewIfNeeded();
  const shot=info.outputPath('euclid-study-discovery-'+width+'.png');
  await page.screenshot({path:shot,fullPage:false});
  await info.attach('euclid-study-discovery-'+width,{path:shot,contentType:'image/png'});
 }
 expect(errors).toEqual([]);
});
