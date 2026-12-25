import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {getCandidate,projectEuclidStudies} from '../research/coi-euclid-study-discovery-20261214.mjs';
const bytes=fs.readFileSync('docs/observatory-registry-current-2026-12-06.json');
const candidate=JSON.parse(fs.readFileSync('docs/observatory-registry-study-candidate-2026-12-17.json','utf8'));
const revision={
  "reviewedAt": "2026-12-17",
  "scope": "two-study-discovery-candidate-not-activated",
  "baselineGitBlob": "524932c34125bf882b17a0741ffe716737792abf",
  "sourceQualificationCommit": "7e1e5f82c8657a68c0ac2165d9d597642ea07319",
  "qualificationSource": "research/COI_EUCLID_DR1_STUDY_QUALIFICATION_2026-12-11.md",
  "evidencePromoted": false
};
function verify(asset){
  const {studyDiscoveryRevision,...projection}=asset;
  assert.deepEqual(studyDiscoveryRevision,revision);
  assert.deepEqual(projection,projectEuclidStudies(bytes));
  assert.equal(asset.studies.length,8);
  assert.equal(asset.sources.length,JSON.parse(bytes).sources.length+3);
  assert.equal(asset.publicationStatus,'RESEARCH_ONLY_NOT_RUNTIME');
  assert.equal(asset.studies.filter(s=>s.programmeIds.includes('euclid')).length,2);
}
test('versioned Euclid registry is exactly the qualified append-only projection',()=>verify(candidate));
test('candidate drift fails closed including false Evidence, scope, and historical rows',()=>{
 for(const change of [
   x=>x.studyDiscoveryRevision.evidencePromoted=true,
   x=>x.studyDiscoveryRevision.scope='runtime-active',
   x=>x.studies.at(-1).reviewScope='confirmed lenses',
   x=>x.studies.at(-1).evidencePromoted=true,
   x=>x.studies[0].title='rewritten historical study',
   x=>x.releases[0].title='rewritten historical release',
   x=>x.sources.at(-1).url='https://example.invalid'
 ]){const x=structuredClone(candidate);change(x);assert.throws(()=>verify(x));}
});
test('candidate remains unactivated and exact original discovery receipt unchanged',()=>{
 const renderer=fs.readFileSync('docs/observatory-explorer.js','utf8');
 assert.ok(renderer.includes('const DATA_URL="./observatory-registry-current-2026-12-06.json"'));
 assert.ok(!renderer.includes('observatory-registry-study-candidate-2026-12-17.json'));
 assert.deepEqual(candidate.studies.slice(-2),getCandidate().studies);
});
