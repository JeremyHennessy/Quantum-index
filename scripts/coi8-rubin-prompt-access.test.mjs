import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const d=read('research/COI8_RUBIN_PROMPT_ACCESS_MILESTONES_2026-11-28.json');
const priorPath='research/COI3_RUBIN_DP2_RELEASE_ACCESS_2026-11-09.json';
const registryPath='docs/observatory-registry.json';
function blob(p){const b=fs.readFileSync(p);return crypto.createHash('sha1').update(Buffer.from('blob '+b.length+'\0')).update(b).digest('hex');}
const urls={
 'early-science':'https://rubinobservatory.org/for-scientists/resources/early-science',
 'prompt-overview':'https://prompt-products.lsst.io/index.html',
 'prompt-access':'https://prompt-products.lsst.io/access/index.html',
 'data-policy':'https://rubinobservatory.org/for-scientists/data-policy',
 'recent-releases':'https://rubinobservatory.org/for-scientists/data-products/recent-data-releases',
 'dp2-access':'https://dp2.lsst.io/access/index.html'
};
const expected=[
 ['ppdb','planned','2026-11-30','day','public-by-policy',['early-science','prompt-overview','prompt-access','data-policy']],
 ['full-dp2','planned','2026-12-15','day','rights-restricted',['early-science','dp2-access','recent-releases']],
 ['prompt-images','forecast','2027-Q1','quarter','proprietary-two-years',['early-science','prompt-access','data-policy']],
 ['lsst-dr1','forecast','2028-07/2028-11','month-range','proprietary-two-years',['early-science','data-policy']]
];
function verify(x){
 assert.equal(x.schemaVersion,'coi8-rubin-prompt-access-v1');
 assert.equal(x.reviewedAt,'2026-11-28');
 assert.equal(x.baselineMainSha,'5d87b385c22bca82bcf13077c35bbc8598a6ea9f');
 assert.equal(x.publicationStatus,'RESEARCH_ONLY_NOT_RUNTIME');
 assert.equal(x.sources.length,Object.keys(urls).length);
 assert.deepEqual(Object.fromEntries(x.sources.map(s=>[s.id,s.url])),urls);
 for(const s of x.sources){assert.equal(s.checkedAt,x.reviewedAt);assert.equal(s.publisher,'NSF-DOE Vera C. Rubin Observatory');}
 assert.deepEqual(x.existingIds,{programmeId:'rubin',earlyReleaseId:'rubin-edp2',fullReleaseId:'rubin-full-dp2',fullMilestoneId:'rubin-dp2-full-2026'});
 assert.equal(x.records.length,expected.length);
 assert.deepEqual(x.records.map(y=>[y.key,y.status,y.target,y.precision,y.dataSharing,y.sourceIds]),expected);
 for(const y of x.records){
  assert.equal(y.actualReleaseDate,null);
  assert.equal(y.confirmedActual,false);
  assert.equal(y.serviceQueryVerified,false);
  assert.equal(y.evidencePromoted,false);
  assert.equal(y.directService,'rights-restricted-RSP');
 }
 assert.equal(x.records[2].embargoHours,80);
 assert.equal(x.context.earlyDp2PublicToAll,false);
 assert.equal(x.context.earlyDp2Released,'2026-07-27');
 assert.equal(x.context.alertsPublic,true);
 assert.equal(x.context.mpcSubmissionsPublic,true);
 assert.equal(x.context.publicAlertRoute,'community brokers');
 assert.equal(x.context.alertStartDayNotAdjudicated,true);
 assert.equal(x.context.ppdbPublicContentsDoNotImplyPublicService,true);
 assert.equal(x.context.calendarPassageIsNotDelivery,true);
 assert.match(x.sourceCaveat,/No PDF-page-level verification claimed/);
}
test('COI-8 preserves exact COI-3 and historical published registry bytes',()=>{
 assert.equal(blob(priorPath),'4d0b0af914fcde8c47e0c9b1daa0b15acd3fcb20');
 assert.equal(blob(registryPath),'f4f600632a852f21daea3cacb9e66e9c889ae9d2');
 assert.deepEqual(read(priorPath).existingIds,d.existingIds);
 verify(d);
});
test('COI-8 rejects premature delivery, unauthorized service, false Evidence, and unsupported sources',()=>{
 for(const mutate of [
  x=>x.records[0].confirmedActual=true,
  x=>x.records[0].actualReleaseDate='2026-11-30',
  x=>x.records[0].directService='public',
  x=>x.records[0].serviceQueryVerified=true,
  x=>x.records[1].dataSharing='public-by-policy',
  x=>x.records[1].target='2026-12-14',
  x=>x.records[1].evidencePromoted=true,
  x=>x.records[2].embargoHours=0,
  x=>x.records[3].status='delivered',
  x=>x.records[0].sourceIds=['unreviewed'],
  x=>x.sources[0].url='https://example.com',
  x=>x.context.earlyDp2PublicToAll=true,
  x=>x.context.calendarPassageIsNotDelivery=false
 ]){const x=structuredClone(d);mutate(x);assert.throws(()=>verify(x));}
});
