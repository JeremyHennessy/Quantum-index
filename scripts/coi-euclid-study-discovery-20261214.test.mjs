import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {getCandidate,projectEuclidStudies} from '../research/coi-euclid-study-discovery-20261214.mjs';
const bytes=fs.readFileSync('docs/observatory-registry-current-2026-12-06.json');
test('only two scoped study rows and three source rows extend the exact historical projection',()=>{
 const base=JSON.parse(bytes),result=projectEuclidStudies(bytes),receipt=getCandidate();
 assert.deepEqual(result,{...base,sources:[...base.sources,...receipt.sources],studies:[...base.studies,...receipt.studies]});
 assert.equal(result.studies.length,8);
 assert.equal(result.studies.filter(s=>s.programmeIds.includes('euclid')).length,2);
 const q=receipt.qualifications.candidateCounts;
 assert.equal(q.A+q.B,q.highConfidenceCandidates);
 assert.equal(q.A+q.B+q.C+q.X,q.total);
 assert.ok(receipt.studies.every(x=>!x.evidencePromoted&&x.publicationKind==='collaboration-preprint'));
 assert.ok(receipt.studies[1].reviewScope.includes('not confirmed lenses'));
});
test('fail closed on historical drift, false evidence, confirmed lenses, peer review, wrong release and source mutation',()=>{
 assert.throws(()=>projectEuclidStudies(Buffer.concat([bytes,Buffer.from(' ')])),/fail-closed/);
 for(const mutate of [
  x=>x.studies[1].evidencePromoted=true,
  x=>x.qualifications.confirmedIndividualLenses=true,
  x=>x.qualifications.peerReviewEstablished=true,
  x=>x.qualifications.completeReleaseConfirmed=true,
  x=>x.studies[0].releaseIds=['euclid-q2'],
  x=>x.sources[1].url='https://example.invalid',
  x=>x.qualifications.candidateCounts.highConfidenceCandidates=26662,
  x=>x.studies[1].id=x.studies[0].id
 ]){const r=getCandidate();mutate(r);assert.throws(()=>projectEuclidStudies(bytes,r),/fail-closed/);}
});
