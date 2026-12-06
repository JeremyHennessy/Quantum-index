import {test,expect} from '@playwright/test';
import {writeFileSync} from 'node:fs';

test('Owner-approved opaque Physics header is mobile-only and Observatory remains unchanged', async ({page,browserName},info) => {
  test.setTimeout(120000);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.setViewportSize({width:390,height:844});
  expect((await page.goto('/docs/physics-explorer.html',{waitUntil:'domcontentloaded'}))?.status()).toBe(200);
  await expect.poll(()=>page.evaluate(()=>window.QI_PHYSICS_EXPLORER_READY===true)).toBe(true);
  await page.evaluate(()=>document.fonts.ready);
  const header=page.locator('.site-header');
  const original='rgba(255, 255, 255, 0.94)', opaque='rgb(255, 255, 255)';
  await expect(header).toHaveCSS('background-color',opaque);
  const shot=async name=>{
    const filename=info.outputPath(name+'.png');
    await page.screenshot({path:filename,animations:'disabled',scale:'css'});
    await info.attach(name,{path:filename,contentType:'image/png'});
  };
  await shot('physics-390-initial-approved');
  await page.locator('#theorySearch').fill('Hawking radiation');
  const card=page.locator('#theoryList .theory-card').filter({has:page.locator('strong').filter({hasText:/^Black-hole remnant scenarios$/})});
  await expect(card).toHaveCount(1);
  await card.click();
  await expect(page.locator('#theoryDetail .detail-title')).toHaveText('Black-hole remnant scenarios');
  await page.evaluate(()=>{
    const h=document.querySelector('.site-header').getBoundingClientRect();
    const d=document.querySelector('#theoryDetail').getBoundingClientRect();
    scrollTo({top:Math.round(scrollY+d.top-h.height-8),behavior:'instant'});
  });
  await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  await expect(header).toHaveCSS('background-color',opaque);
  await shot('physics-390-scrolled-approved');
  const observations=[];
  for(const width of [430,431,1280]){
    await page.setViewportSize({width,height:844});
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
    const css=await header.evaluate(h=>{const s=getComputedStyle(h); const r=h.getBoundingClientRect();return {
      background:s.backgroundColor,position:s.position,zIndex:s.zIndex,
      backdropFilter:s.backdropFilter||s.webkitBackdropFilter,
      height:r.height,documentWidth:document.documentElement.scrollWidth,viewportWidth:innerWidth
    }});
    expect(css.background).toBe(width<=430?opaque:original);
    expect(css.position).toBe('sticky');
    expect(css.documentWidth).toBeLessThanOrEqual(width);
    observations.push({width,css});
  }
  await page.setViewportSize({width:390,height:844});
  expect((await page.goto('/docs/observatory-explorer.html',{waitUntil:'domcontentloaded'}))?.status()).toBe(200);
  await expect(page.locator('.site-header')).toHaveCSS('background-color',original);
  await shot('observatory-390-unchanged');
  expect(errors).toEqual([]);
  const file=info.outputPath('owner-approved-header-verification.json');
  writeFileSync(file,JSON.stringify({browserName,observations,errors},null,2));
  await info.attach('owner-approved-header-verification',{path:file,contentType:'application/json'});
});
