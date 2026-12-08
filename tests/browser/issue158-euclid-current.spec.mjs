import {test,expect} from '@playwright/test';
test('Current-source Euclid status is accurate in unchanged Observatory visual presentation',async({page,browserName},info)=>{
  test.setTimeout(120000);
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.setViewportSize({width:390,height:844});
  expect((await page.goto('/docs/observatory-explorer.html?programme=euclid',{waitUntil:'domcontentloaded'}))?.status()).toBe(200);
  await expect.poll(()=>page.evaluate(()=>window.QI_OBSERVATORY_PREVIEW_READY===true)).toBe(true);
  const detail=page.locator('#programmeDetail');
  await expect(detail).toContainText('Q2 public; DR1-Foundation released 12 Nov 2026; DR1 Complete expected mid-2027.');
  await expect(detail).not.toContainText('Q2 public; DR1 Foundation scheduled, not completed.');
  const foundation=detail.locator('.release-card').filter({has:page.locator('strong').filter({hasText:/^Euclid DR1 Foundation$/})});
  await expect(foundation).toHaveCount(1);
  await expect(foundation.locator('.access-badge')).toHaveText('Public observational products');
  await expect(foundation).toContainText('Source-checked 2026-12-06');
  await expect(foundation).toContainText('DR1 Complete');
  await expect(page.locator('#milestoneList')).toContainText('DR1-Foundation actual public release');
  await expect(detail).not.toContainText('Official schedule only; not yet released as of 2026-10-30');
  const shot=async name=>{const path=info.outputPath(name+'.png');await page.screenshot({path,animations:'disabled',scale:'css'});await info.attach(name,{path,contentType:'image/png'});};
  await shot('euclid-390-confirmed-release');
  await page.setViewportSize({width:1280,height:800});
  await shot('euclid-1280-confirmed-release');
  // Preserve the original overview captures; add actual selected release-card evidence.
  for(const [width,height] of [[1280,800],[390,844]]){
    await page.setViewportSize({width,height});
    await foundation.scrollIntoViewIfNeeded();
    await expect(foundation).toBeInViewport();
    await shot('euclid-'+width+'-selected-release-viewport');
    const name='euclid-'+width+'-selected-release-card';
    const path=info.outputPath(name+'.png');
    await foundation.screenshot({path,animations:'disabled',scale:'css'});
    await info.attach(name,{path,contentType:'image/png'});
  }
  await page.setViewportSize({width:1280,height:800});
  const json=await page.request.get('/docs/observatory-registry-current-2026-12-06.json');
  expect(json.status()).toBe(200);
  const data=await json.json();
  expect(data.currentStatusRevision.reviewedAt).toBe('2026-12-06');
  expect(data.programmes.length).toBe(30);
  expect(data.studies.every(s=>s.evidencePromoted===false)).toBe(true);
  await page.locator('#registrySearch').fill('Euclid');
  await expect(page.locator('#programmeList')).toContainText('Euclid');
  const card=page.locator('#programmeList .programme-card');
  await expect(card).toHaveCount(1);
  await expect(card).toContainText('Q2 public; DR1-Foundation released 12 Nov 2026; DR1 Complete expected mid-2027.');
  await expect(card).not.toContainText('Q2 public; DR1 Foundation scheduled, not completed.');
  await expect(detail).toContainText('Q2 public; DR1-Foundation released 12 Nov 2026; DR1 Complete expected mid-2027.');
  expect(errors).toEqual([]);
});
