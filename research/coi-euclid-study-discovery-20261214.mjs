// Research-only candidate. No served registry, route, renderer or Evidence changes.
import {createHash} from 'node:crypto';
const expected={
  "reviewedAt": "2026-12-14",
  "baselineBlob": "524932c34125bf882b17a0741ffe716737792abf",
  "scope": "test-only-discovery-not-runtime",
  "evidencePromoted": false,
  "sources": [
    {
      "id": "euclid-dr1-overview-arxiv-v1",
      "title": "Euclid DR1 data release overview (arXiv v1)",
      "url": "https://arxiv.org/abs/2611.16510v1",
      "publisher": "Euclid Collaboration / arXiv",
      "checkedAt": "2026-12-14",
      "reviewScope": "Release documentation; Foundation products and future June 2027 higher-level products; not an independent cosmological constraint."
    },
    {
      "id": "euclid-eclipse-a-arxiv-v2",
      "title": "Euclid ECLIPSE A strong lens catalogue overview (arXiv v2)",
      "url": "https://arxiv.org/abs/2611.15883v2",
      "publisher": "Euclid Collaboration / arXiv",
      "checkedAt": "2026-12-14",
      "reviewScope": "Expert-graded candidates and selection-dependent completeness, not confirmed lenses or a parameter measurement."
    },
    {
      "id": "euclid-eclipse-zenodo-19654904",
      "title": "Euclid DR1 Strong Lens Catalogue (ECLIPSE)",
      "url": "https://zenodo.org/records/19654904",
      "publisher": "Euclid Consortium / Zenodo",
      "checkedAt": "2026-12-14",
      "reviewScope": "Public object ZIP verified in run 49158215606; web record displays v1, prior API version null. No other archive independently enumerated."
    }
  ],
  "studies": [
    {
      "id": "coi-study-euclid-dr1-overview-2026",
      "title": "Euclid First Data Release 1 (DR1) - Data release overview",
      "year": 2026,
      "publicationKind": "collaboration-preprint",
      "url": "https://arxiv.org/abs/2611.16510v1",
      "programmeIds": [
        "euclid"
      ],
      "releaseIds": [
        "euclid-dr1-foundation"
      ],
      "sourceIds": [
        "euclid-dr1-overview-arxiv-v1"
      ],
      "reviewScope": "Release documentation, arXiv v1 submitted 2026-11-12; June 2027 complete products remain future, not cosmological evidence; journal acceptance not established.",
      "evidencePromoted": false
    },
    {
      "id": "coi-study-euclid-eclipse-a-2026",
      "title": "Euclid Data Release 1 (DR1). Euclid Lens Identification Pipeline and Scientific Exploration (ECLIPSE) A: Strong lens catalogue overview",
      "year": 2026,
      "publicationKind": "collaboration-preprint",
      "url": "https://arxiv.org/abs/2611.15883v2",
      "programmeIds": [
        "euclid"
      ],
      "releaseIds": [
        "euclid-dr1-foundation"
      ],
      "sourceIds": [
        "euclid-eclipse-a-arxiv-v2",
        "euclid-eclipse-zenodo-19654904"
      ],
      "reviewScope": "arXiv v2 2026-11-23; 15,072 A+B expert-graded candidates, not confirmed lenses. Object archive counts verified; completeness conditional on selected sample and grades, not independently reproduced. No new cosmological parameter or dark-matter particle evidence; journal acceptance not established.",
      "evidencePromoted": false
    }
  ],
  "qualifications": {
    "candidateCounts": {
      "A": 6073,
      "B": 8999,
      "C": 9010,
      "X": 2580,
      "total": 26662,
      "highConfidenceCandidates": 15072
    },
    "confirmedIndividualLenses": false,
    "completeReleaseConfirmed": false,
    "cosmologicalEvidencePromoted": false,
    "peerReviewEstablished": false,
    "archiveReceipt": "https://github.com/JeremyHennessy/Quantum-index/actions/runs/49158215606",
    "READMEsemanticsVerified": false
  }
};
export const getCandidate=()=>structuredClone(expected);
const check=(ok,why)=>{if(!ok)throw Error('COI study discovery fail-closed: '+why);};
export function projectEuclidStudies(bytes,receipt=getCandidate()){
  check(Buffer.isBuffer(bytes),'exact snapshot bytes required');
  const digest=createHash('sha1').update(Buffer.from('blob '+bytes.length+'\0')).update(bytes).digest('hex');
  check(digest===expected.baselineBlob,'historical snapshot drift');
  check(JSON.stringify(receipt)===JSON.stringify(expected),'source-qualified receipt drift');
  const base=JSON.parse(bytes.toString('utf8'));
  check(base.studies.length===6&&base.programmes.length===30&&base.releases.length===18&&base.milestones.length===6,'baseline counts');
  check(base.currentStatusRevision.completeReleaseState==='future-not-confirmed'&&!base.currentStatusRevision.scientificEvidencePromoted,'release/evidence scope');
  const data=structuredClone(base);
  for(const key of ['sources','studies']){
    const ids=new Set(data[key].map(x=>x.id));
    for(const row of receipt[key]){
      check(!ids.has(row.id),'duplicate '+key+' ID');
      ids.add(row.id);data[key].push(structuredClone(row));
    }
  }
  const sources=new Set(data.sources.map(x=>x.id));
  for(const study of receipt.studies){
    check(study.evidencePromoted===false&&study.publicationKind==='collaboration-preprint','publication/evidence scope');
    check(study.programmeIds.every(id=>data.programmes.some(p=>p.id===id))&&study.releaseIds.every(id=>data.releases.some(r=>r.id===id&&study.programmeIds.includes(r.programmeId)))&&study.sourceIds.every(id=>sources.has(id)),'broken relationship');
  }
  return data;
}
