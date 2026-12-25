import {test,expect} from '@playwright/test';
import {createHash} from 'node:crypto';

// Draft-only visual proposal. Never change the served registry or renderer.
// Both original blobs are pinned, and the sole replacement is scoped to the
// two qualified study IDs. A changed upstream renderer must fail closed.
const rendererBlob='6490ba45fe83fcb55898730c70683616e2e870a3';
const registryBlob='31ae9ef74f2ff79f010a65d7f822e8942a473ef3';
const gitBlob=bytes=>createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
const ids=['coi-study-euclid-dr1-overview-2026','coi-study-euclid-eclipse-a-2026'];
const anchor='      ssec.appendChild(item);';
const preview= `      if (["coi-study-euclid-dr1-overview-2026","coi-study-euclid-eclipse-a-2026"].includes(s.id)) {
        item.appendChild(el("p","","Scientific scope: "+s.reviewScope));
        for (const src of sourcesFor(s.sourceIds)) {
          item.appendChild(link(src.url,src.publisher+": "+src.title+" ↗","official-link"));
        }
      }
`+anchor;

test('test-only Euclid study scope and primary source links within existing cards',async({page},info)=>{
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  let candidate, enabled=false;
  await page.route('**/docs/observatory-registry-current-2026-12-06.json',async route=>{
    const asset=await route.fetch({url:new URL('observatory-registry-study-candidate-2026-12-17.json',route.request().url()).href});
    expect(asset.status()).toBe(200);
    const bytes=await asset.body();
    expect(gitBlob(bytes)).toBe(registryBlob);
    candidate=JSON.parse(bytes.toString('utf8'));
    expect(candidate.publicationStatus).toBe('RESEARCH_ONLY_NOT_RUNTIME');
    expect(candidate.studies.slice(-2).map(s=>s.id)).toEqual(ids);
    await route.fulfill({response:asset});
  });
  await page.route('**/docs/observatory-explorer.js',async route=>{
    const original=await route.fetch();
    expect(original.status()).toBe(200);
    const bytes=await original.body();
    expect(gitBlob(bytes)).toBe(rendererBlob);
    const js=bytes.toString('utf8');
    expect(js.split(anchor)).toHaveLength(2);
    if(!enabled){await route.fulfill({response:original});return;}
    await route.fulfill({response:original,body:js.replace(anchor,preview)});
  });
  const open=async programme=>{
    await page.goto('/docs/observatory-explorer.html?programme='+programme);
    await expect.poll(()=>page.evaluate(()=>window.QI_OBSERVATORY_PREVIEW_READY===true),{timeout:15000}).toBe(true);
    await expect(page.locator('#summaryCounters strong')).toHaveText(['30','18','8','6']);
  };
  const studyCard=s=>page.locator('#programmeDetail .study-card').filter({hasText:s.title});
  const cards=()=>page.locator('#programmeDetail .study-card').evaluateAll(nodes=>nodes.map(n=>n.outerHTML));

  for(const width of [1280,390]){
    await page.setViewportSize({width,height:844});
    enabled=false;
    await open('desi');
    const desi=await cards();
    expect(desi.length).toBeGreaterThan(0);
    await open('euclid');
    await expect(page.locator('#programmeDetail .detail-title')).toHaveText('Euclid');
    for(const s of candidate.studies.slice(-2)){
      const card=studyCard(s);
      await expect(card).toHaveCount(1);
      await expect(card).not.toContainText(s.reviewScope);
      await expect(card.locator('a')).toHaveAttribute('href',s.url);
    }

    enabled=true;
    await open('desi');
    expect(await cards()).toEqual(desi);
    await open('euclid');
    await expect(page.locator('#programmeDetail .detail-title')).toHaveText('Euclid');
    for(const s of candidate.studies.slice(-2)){
      expect(s.evidencePromoted).toBe(false);
      const card=studyCard(s);
      await expect(card).toHaveCount(1);
      await expect(card).toContainText('collaboration-preprint');
      await expect(card).toContainText('Scientific scope: '+s.reviewScope);
      await expect(card.locator('a').first()).toHaveAttribute('href',s.url);
      await expect(card.locator('a')).toHaveCount(1+s.sourceIds.length);
      for(let i=0;i<s.sourceIds.length;i++){
        const matches=candidate.sources.filter(src=>src.id===s.sourceIds[i]);
        expect(matches).toHaveLength(1);
        await expect(card.locator('a').nth(i+1)).toHaveAttribute('href',matches[0].url);
      }
      await card.scrollIntoViewIfNeeded();
      // Wait for the actual card to settle; do not hide the header or alter CSS.
      // Diagnostic-only follow-up: retain the exact visibility predicate.
      // Capture both scrollports so a timeout distinguishes moving geometry,
      // header overlap, viewport overflow and clipping by the sticky detail pane.
      let lastGeometry;
      let attemptedHeaderClearance=false;
      let attemptedMobileClearance=false;
      try {
        await expect.poll(async()=>{
          lastGeometry=await card.evaluate(async n=>{
            const get=()=>{const r=n.getBoundingClientRect();return [r.top,r.bottom,scrollY];};
            const a=get();
            for(let i=0;i<3;i++)await new Promise(resolve=>requestAnimationFrame(resolve));
            const b=get();
            const h=document.querySelector('.site-header').getBoundingClientRect().bottom;
            const pane=document.querySelector('#programmeDetail');
            const pr=pane.getBoundingClientRect();
            const stable=a.every((v,i)=>Math.abs(v-b[i])<1);
            const belowHeader=b[0]>=h;
            const withinViewport=b[1]<=innerHeight;
            return {
              a,b,h,innerHeight,stable,belowHeader,withinViewport,
              pane:{top:pr.top,bottom:pr.bottom,clientHeight:pane.clientHeight,
                scrollHeight:pane.scrollHeight,scrollTop:pane.scrollTop,
                overflowY:getComputedStyle(pane).overflowY},
              passed:stable&&belowHeader&&withinViewport
            };
          });
          // The December 23 exact-head failure was stable in both engines:
          // card top 29.7, header bottom 66, detail scrollTop 718.
          // If the sticky detail scrollport has room, scroll it once to reveal
          // the card below the header. Never modify CSS or the pass predicate.
          if(!attemptedHeaderClearance&&lastGeometry.stable&&!lastGeometry.belowHeader&&lastGeometry.withinViewport){
            attemptedHeaderClearance=true;
            await card.evaluate(n=>{
              const r=n.getBoundingClientRect(),pane=document.querySelector('#programmeDetail');
              const pr=pane.getBoundingClientRect(),h=document.querySelector('.site-header').getBoundingClientRect().bottom;
              const shift=Math.ceil(h+8-r.top);
              if(shift>0&&getComputedStyle(pane).position==='sticky'&&pane.scrollTop>=shift&&r.bottom+shift<=Math.min(pr.bottom,innerHeight)){
                pane.scrollBy({top:-shift,behavior:'instant'});
              }
            });
          }
          // December 24 Chromium mobile: bottom 844.421875, viewport 844.
          // The detail pane has no internal scroll range. Use the document
          // scrollport once when there is space, keeping the strict predicate.
          if(width===390&&!attemptedMobileClearance&&lastGeometry.stable&&lastGeometry.belowHeader&&!lastGeometry.withinViewport){
            attemptedMobileClearance=true;
            await card.evaluate(n=>{
              const r=n.getBoundingClientRect(),pane=document.querySelector('#programmeDetail');
              const h=document.querySelector('.site-header').getBoundingClientRect().bottom;
              const shift=Math.ceil(r.bottom-innerHeight)+8;
              const doc=document.scrollingElement;
              if(r.bottom>innerHeight&&getComputedStyle(pane).position!=='sticky'&&pane.scrollHeight<=pane.clientHeight&&r.top-shift>=h&&doc.scrollHeight-doc.clientHeight-doc.scrollTop>=shift){
                window.scrollBy({top:shift,behavior:'instant'});
              }
            });
          }
          return lastGeometry.passed;
        },{timeout:10000}).toBe(true);
      } catch(error) {
        // Attach the exact last predicate sample, not a new post-failure layout.
        const diagnostic={studyId:s.id,width,project:info.project.name,lastGeometry};
        console.log('COI_QUALIFICATION_GEOMETRY '+JSON.stringify(diagnostic));
        await info.attach('qualification-geometry-'+s.id+'-'+width,{
          body:JSON.stringify(diagnostic,null,2),contentType:'application/json'
        });
        throw error;
      }
      const shot=info.outputPath('qualification-'+s.id+'-'+width+'.png');
      await page.screenshot({path:shot,fullPage:false});
      await info.attach('qualification-'+s.id+'-'+width,{path:shot,contentType:'image/png'});
    }
    expect(await page.locator('html').evaluate(n=>n.scrollWidth<=n.clientWidth)).toBe(true);
    // A/B/A: prove the overlay is reversible, no persistence after navigation.
    enabled=false;
    await open('euclid');
    for(const s of candidate.studies.slice(-2))await expect(studyCard(s)).not.toContainText(s.reviewScope);
  }
  expect(errors).toEqual([]);
});
