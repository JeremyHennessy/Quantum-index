import {test,expect} from '@playwright/test';
import {writeFileSync} from 'node:fs';

const base='https://quantumindex.site';
const pages=[
  {key:'classic',path:'/',selector:'.hero h2',ready:'classic'},
  {key:'physics',path:'/docs/physics-explorer.html',selector:'.hero h1',ready:'QI_PHYSICS_EXPLORER_READY'},
  {key:'observatory',path:'/docs/observatory-explorer.html',selector:'.hero h1',ready:'QI_OBSERVATORY_PREVIEW_READY'}
];

for(const width of [1280,390]){
  test('live production styles and resources at '+width+'px',async({page},info)=>{
    test.setTimeout(120000);
    await page.setViewportSize({width,height:width===390?844:900});
    const observations=[];
    for(const entry of pages){
      const issues=[],responses=[];
      const onError=e=>issues.push('pageerror: '+e.message);
      const onFailed=req=>issues.push('requestfailed: '+req.url().slice(0,200)+' '+(req.failure()?.errorText||''));
      const onResponse=res=>{
        if(res.url().startsWith(base)&&/\.(css|js)(\?|$)/.test(res.url()))
          responses.push({url:res.url().replace(base,''),status:res.status()});
      };
      page.on('pageerror',onError);page.on('requestfailed',onFailed);page.on('response',onResponse);
      let navigationError=null,response=null;
      try{
        response=await page.goto(base+entry.path,{waitUntil:'domcontentloaded',timeout:35000});
        await page.locator(entry.selector).waitFor({state:'visible',timeout:20000});
        if(entry.ready==='classic'){
          await page.locator('#stats').first().waitFor({state:'visible',timeout:15000});
        } else {
          await expect.poll(()=>page.evaluate(key=>window[key]===true||Boolean(window[key.replace('_READY','_ERROR')]),entry.ready),{timeout:20000}).toBe(true);
        }
        await page.waitForTimeout(650);
      }catch(e){navigationError=String(e).slice(0,800);}
      const metrics=await page.evaluate(()=>{
        const hero=document.querySelector('.hero');
        const body=document.body;
        const root=document.documentElement;
        const styles=[...document.querySelectorAll('link[rel="stylesheet"]')].map(x=>({href:x.getAttribute('href'),sheetLoaded:Boolean(x.sheet)}));
        return {
          location:location.href,
          title:document.title,
          htmlScrollWidth:root.scrollWidth,htmlClientWidth:root.clientWidth,
          bodyScrollWidth:body?.scrollWidth,
          heroBackground:hero?getComputedStyle(hero).backgroundImage:null,
          heroBorderRadius:hero?getComputedStyle(hero).borderRadius:null,
          bodyFont:getComputedStyle(body).fontFamily,
          styles,
          cards:document.querySelectorAll('#theoryList .theory-card').length,
          classicTabs:document.querySelectorAll('.tabs .tab').length,
          physicsReady:Boolean(window.QI_PHYSICS_EXPLORER_READY),
          observatoryReady:Boolean(window.QI_OBSERVATORY_PREVIEW_READY),
          physicsError:window.QI_PHYSICS_EXPLORER_ERROR||null,
          observatoryError:window.QI_OBSERVATORY_PREVIEW_ERROR||null
        };
      }).catch(e=>({inspectionError:String(e)}));
      let screenshotResult='not-captured';
      try{
        const screen=info.outputPath('live-'+entry.key+'-'+width+'.png');
        await page.screenshot({path:screen,fullPage:false,timeout:20000});
        await info.attach('live-'+entry.key+'-'+width,{path:screen,contentType:'image/png'});
        screenshotResult=screen;
      }catch(e){screenshotResult='capture-failed: '+String(e).slice(0,180);}
      const item={page:entry.key,width,httpStatus:response?.status()??null,navigationError,metrics,siteResourceResponses:responses,issues,screenshotResult};
      observations.push(item);
      page.removeListener('pageerror',onError);
      page.removeListener('requestfailed',onFailed);
      page.removeListener('response',onResponse);
    }
    const report=info.outputPath('live-diagnostics-'+width+'.json');
    writeFileSync(report,JSON.stringify(observations,null,2));
    await info.attach('live-diagnostics-'+width,{path:report,contentType:'application/json'});
    for(const item of observations){
      console.log(JSON.stringify({page:item.page,width:item.width,status:item.httpStatus,nav:item.navigationError,
        hero:item.metrics.heroBackground?.slice(0,140),styles:item.metrics.styles,
        overflow:(item.metrics.htmlScrollWidth||0)>(item.metrics.htmlClientWidth||0),
        ready:[item.metrics.physicsReady,item.metrics.observatoryReady],
        failures:item.issues.slice(0,10)}));
      expect(item.httpStatus,'Public document unavailable: '+item.page).toBe(200);
      expect(item.navigationError,'Site did not render: '+item.page).toBeNull();
      expect(item.metrics.htmlScrollWidth,'Horizontal overflow: '+item.page).toBeLessThanOrEqual(item.metrics.htmlClientWidth+1);
      expect(item.metrics.styles.some(s=>s.sheetLoaded),'Stylesheet not loaded: '+item.page).toBe(true);
      if(item.page==='physics')expect(item.metrics.physicsReady,'Real Physics Explorer did not initialize').toBe(true);
      if(item.page==='observatory')expect(item.metrics.observatoryReady,'Real Observatory Explorer did not initialize').toBe(true);
      if(item.page==='classic')expect(item.metrics.classicTabs).toBe(13);
      expect(item.siteResourceResponses.filter(q=>q.status>=400),'Failed first-party CSS/JS: '+item.page).toEqual([]);
    }
  });
}

 
// 2026-12-13: read-only current release verification for #158 and baseline for #128. No production writes.
// Hash expectations are pinned to merged main 62f0af1c39630a51a21472a82132d40c6aced896. Prior baseline remains in d263a24.
import {createHash} from 'node:crypto';
const livePins={
  "/docs/observatory-explorer.html": "254f8f27bd0f49379525466d2b50d7058954261b",
  "/docs/observatory-explorer.css": "d037f93c0a9063c5617e1e11870d4daf066313fb",
  "/docs/observatory-explorer.js": "6490ba45fe83fcb55898730c70683616e2e870a3",
  "/docs/observatory-registry-current-2026-12-06.json": "524932c34125bf882b17a0741ffe716737792abf",
  "/docs/observatory-registry.json": "f4f600632a852f21daea3cacb9e66e9c889ae9d2",
  "/docs/physics-explorer.html": "95e1f89bfdde39c658d61623b9c04d88c8b43116",
  "/docs/physics-explorer.css": "5fa91353bb1580779b682c6337e8d256b1f9fc76",
  "/docs/physics-explorer.js": "05b02787350058d7ff27a4c1908712443f5e5358",
  "/yang-mills/": "7cd29080d04a6b78f7de1a06316aa10322111740"
};
test('December 13 current pinned live bytes and selected Euclid scroll; companion source state',async({page},info)=>{
  test.setTimeout(300000);
  const report={main:'62f0af1c39630a51a21472a82132d40c6aced896',assets:[],views:[],companion:null};
  const shot=async name=>{
    const path=info.outputPath(name+'.png');
    await page.screenshot({path,animations:'disabled',scale:'css',timeout:15000});
    await info.attach(name,{path,contentType:'image/png'});
  };
  try{
    // Pages may be building when this diagnostic starts. Never accept the previous loader.
    await expect.poll(async()=>{
      try{
        const res=await page.request.get(base+'/docs/observatory-explorer.js',{timeout:10000,headers:{'Cache-Control':'no-cache'}});
        const bytes=await res.body();
        return res.ok()?createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex'):'HTTP '+res.status();
      }catch(e){return String(e);}
    },{timeout:120000,intervals:[3000,5000,10000]}).toBe(livePins['/docs/observatory-explorer.js']);
    for(const [path,expected] of Object.entries(livePins)){
      try{
        const res=await page.request.get(base+path,{timeout:15000,headers:{'Cache-Control':'no-cache'}});
        const bytes=await res.body();
        const actual=createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
        report.assets.push({path,status:res.status(),expected,actual,match:res.ok()&&actual===expected});
      }catch(e){report.assets.push({path,expected,match:false,error:String(e)});}
    }
    for(const [width,height] of [[1280,800],[390,844]]){
      await page.setViewportSize({width,height});
      const view={width};report.views.push(view);
      try{
        const res=await page.goto(base+'/docs/observatory-explorer.html?programme=euclid',{waitUntil:'domcontentloaded',timeout:20000});
        view.status=res?.status()??null;
        await expect.poll(()=>page.evaluate(()=>window.QI_OBSERVATORY_PREVIEW_READY===true),{timeout:15000}).toBe(true);
        const detail=page.locator('#programmeDetail');
        const card=detail.locator('.release-card').filter({has:page.locator('strong').filter({hasText:/^Euclid DR1 Foundation$/})});
        await expect(card).toHaveCount(1,{timeout:10000});
        await shot('live-euclid-'+width+'-initial');
        await card.scrollIntoViewIfNeeded();
        await expect(card).toBeInViewport();
        await shot('live-euclid-'+width+'-selected-release');
        view.card=await card.innerText();
        view.programme=await detail.innerText();
        expect(view.card).toMatch(/Public observational products/i);
        expect(view.card).toContain('2026-11-12');
        expect(view.card).toContain('mid-2027');
        expect(view.card).not.toMatch(/Planned \/ no public product/i);
        expect(view.programme).toContain('DR1-Foundation actual public release');
        view.header=await page.locator('.site-header').evaluate(h=>({background:getComputedStyle(h).backgroundColor,backdrop:getComputedStyle(h).backdropFilter,scrollY:window.scrollY,rect:h.getBoundingClientRect().toJSON()}));
      }catch(e){view.error=String(e);}
    }
    try{
      await page.setViewportSize({width:1280,height:800});
      const res=await page.goto(base+'/yang-mills/#live',{waitUntil:'domcontentloaded',timeout:25000});
      const indicator=page.locator('#live-indicator');
      await expect(indicator).toBeVisible({timeout:15000});
      await expect.poll(async()=>await indicator.innerText(),{timeout:30000}).not.toMatch(/checking|Live research & plan/i);
      report.companion={status:res?.status()??null,indicator:await indicator.innerText(),title:await indicator.getAttribute('title'),url:page.url()};
      await shot('live-yang-mills-1280');
    }catch(e){report.companion={error:String(e)};}
  }finally{
    const path=info.outputPath('live-dec13-current.json');
    writeFileSync(path,JSON.stringify(report,null,2));
    console.log('CURRENT_LIVE_REPORT '+JSON.stringify(report));
    await info.attach('live-dec13-current',{path,contentType:'application/json'});
  }
  expect(report.assets.filter(a=>!a.match),'Live bytes differ or were unavailable').toEqual([]);
  expect(report.views.filter(v=>v.error||v.status!==200),'Selected Euclid could not be inspected').toEqual([]);
  expect(report.companion?.status,'Companion navigation unavailable').toBe(200);
  expect(report.companion?.indicator,'Companion did not resolve a fresh source checkpoint').toMatch(/^Live research · [0-9a-f]{8}$/);
});
