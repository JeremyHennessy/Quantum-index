// Bounded official-source projection reviewed 2026-12-06; archival COI-0 is immutable.
const ESA='euclid-dr1f-esa-actual-2026-11-12';
const IRSA='euclid-dr1f-irsa-actual-2026-11-12';
const fail=reason=>{throw Error('COI-7 site status fail-closed: '+reason);};
const check=(ok,reason)=>{if(!ok)fail(reason);};
export function deriveCurrentEuclidRegistry(archive,receipt,asOf){
  check(asOf==='2026-12-06','source-reviewed as-of day required');
  check(archive?.schemaVersion==='coi0-research-v1'&&archive.reviewedAt==='2026-10-30'&&
    archive.publicationStatus==='RESEARCH_ONLY_NOT_RUNTIME','historical registry scope');
  const programme=archive.programmes?.find(p=>p.id==='euclid');
  const old=archive.releases?.find(r=>r.id==='euclid-dr1-foundation');
  const milestone=archive.milestones?.find(m=>m.id==='euclid-dr1-foundation-2026');
  check(programme?.reviewNote==='Q2 public; DR1 Foundation scheduled, not completed.'&&old?.programmeId==='euclid'&&
    old.access==='planned-no-observational-products'&&old.availableOn==='2026-11-12'&&
    old.claimReviewStatus==='discovery-metadata-only'&&
    milestone?.state==='planned'&&milestone.confirmedActual===false&&
    milestone.date==='2026-11-12','historical Euclid checkpoint');
  check(receipt?.schemaVersion==='coi4-euclid-foundation-delivery-v1'&&
    receipt.reviewedAt==='2026-11-12'&&
    receipt.foundation?.actualReleaseDate==='2026-11-12'&&
    receipt.foundation?.status==='released-confirmed-by-ESA-and-IRSA'&&
    receipt.foundation?.publicReleaseDeclared===true&&
    receipt.foundation?.individualFileDownloadVerified===false&&
    receipt.foundation?.fullCatalogServiceCompletenessVerified===false&&
    receipt.foundation?.interactiveDataSpaceQueryVerified===false&&
    receipt.foundation?.scientificEvidencePromoted===false,'achieved Foundation receipt qualifications');
  check(receipt.complete?.expected==='mid-2027'&&receipt.complete?.confirmedReleased===false&&
    receipt.complete?.actualReleaseDate===null&&receipt.complete?.scientificEvidencePromoted===false&&
    receipt.scienceAdmission?.status==='NO_NEW_COSMOLOGICAL_CONSTRAINT'&&
    receipt.scienceAdmission?.weakLensingLikelihoodReleased===false,'future Complete and scientific admission');
  const esa=receipt.sources.find(s=>s.id==='esa-release');
  const irsa=receipt.sources.find(s=>s.id==='irsa-overview');
  check(esa?.url==='https://www.esa.int/articles/about-us/directorates/science/euclid/euclid-lays-the-foundation-for-its-best-ever-3d-map-of-the-universe'&&
    esa.publishedOn==='2026-11-12'&&
    irsa?.url==='https://irsa.ipac.caltech.edu/data/Euclid/docs/overview_dr1.html'&&
    !archive.sources.some(s=>[ESA,IRSA].includes(s.id)),'original official sources and new-ID uniqueness');
  for(const rows of [archive.sources,archive.programmes,archive.releases,archive.milestones]){
    check(Array.isArray(rows)&&new Set(rows.map(x=>x.id)).size===rows.length,'archival duplicate or missing IDs');
  }
  const data=JSON.parse(JSON.stringify(archive));
  data.currentStatusRevision={
    schemaVersion:'coi7-euclid-qualified-site-v1',reviewedAt:'2026-12-06',
    scope:'euclid-dr1-foundation-only',historicalRegistryGitBlob:'f4f600632a852f21daea3cacb9e66e9c889ae9d2',
    achievedReceiptGitBlob:'091482eabf68bb21a28ad193a2972ab949fb321b',
    otherProgrammesRemainAtReview:'2026-10-30',completeReleaseState:'future-not-confirmed',
    individualFileDownloadVerified:false,fullCatalogCompletenessVerified:false,
    scientificEvidencePromoted:false
  };
  data.sources.push(
    {id:ESA,title:'ESA: Euclid DR1-Foundation public release confirmed 12 November 2026',
      url:esa.url,publisher:'ESA',checkedAt:'2026-12-06',
      reviewScope:'Achieved dated public release; not proof of a cosmological model or independent file retrieval'},
    {id:IRSA,title:'NASA/IPAC IRSA: Euclid DR1 public products and access qualifications',
      url:irsa.url,publisher:'NASA/IPAC IRSA',checkedAt:'2026-12-06',
      reviewScope:'Foundation products public since Nov 12; catalogue services incremental; Complete mid-2027, no verified per-file access'}
  );
  // The existing programme card and inspector both render reviewNote verbatim.
  data.programmes=data.programmes.map(p=>p.id==='euclid'?{
    ...p,reviewNote:'Q2 public; DR1-Foundation released 12 Nov 2026; DR1 Complete expected mid-2027.'
  }:p);
  data.releases=data.releases.map(x=>x.id==='euclid-dr1-foundation'?{
    ...x,access:'public-observational-products',sourceIds:[ESA,IRSA,...x.sourceIds],
    reviewNotes:'Source-checked 2026-12-06: ESA and NASA/IPAC IRSA confirm DR1-Foundation publicly released 2026-11-12. Most Foundation observational products are public; catalog services continue incremental population. Individual downloads, completeness and interactive queries were not independently verified. DR1 Complete and higher-level weak-lensing/galaxy-clustering products remain expected mid-2027. No new cosmological Evidence or dark-energy constraint admitted.'
  }:x);
  data.milestones=data.milestones.map(x=>x.id==='euclid-dr1-foundation-2026'?{
    ...x,event:'DR1-Foundation actual public release',state:'completed',
    confirmedActual:true,actualSourceId:ESA,sourceIds:[ESA,IRSA,...x.sourceIds]
  }:x);
  return data;
}
