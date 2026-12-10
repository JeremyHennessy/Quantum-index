import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';

const gitBlob = b => createHash('sha1').update(Buffer.concat([Buffer.from('blob '+b.length+String.fromCharCode(0)),b])).digest('hex');
const suffix = "\n/* Owner-approved, Physics-only mobile header opacity; reversible removal of this exact suffix. */\n@media(max-width:430px){.site-header{background-color:rgb(255,255,255)}}\n";
const css = fs.readFileSync('docs/physics-explorer.css','utf8');

test('Owner-approved mobile opacity is the only delta to immutable approved Physics CSS', () => {
  assert.ok(css.endsWith(suffix),'Only the reviewed mobile opacity suffix may be appended');
  const prior = Buffer.from(css.slice(0,-suffix.length));
  assert.equal(gitBlob(prior),'05214700468583d1ddec9571769a8f6219550fd0');
  assert.ok(suffix.includes('@media(max-width:430px){.site-header{background-color:rgb(255,255,255)}}'));
});

test('Observatory and Physics HTML and JavaScript retain the approved source bytes', () => {
  const locked = {
    'docs/observatory-explorer.css':'d037f93c0a9063c5617e1e11870d4daf066313fb',
    'docs/observatory-explorer.html':'254f8f27bd0f49379525466d2b50d7058954261b',
    'docs/physics-explorer.js':'05b02787350058d7ff27a4c1908712443f5e5358',
    'docs/physics-explorer.html':'95e1f89bfdde39c658d61623b9c04d88c8b43116'
  };
  for (const [path,sha] of Object.entries(locked)) {
    assert.equal(gitBlob(fs.readFileSync(path)),sha,'Approved UI drift: '+path);
  }
  // The owner's separate Euclid correction changes exactly one data URL, never the renderer.
  const approved='const DATA_URL="./observatory-registry.json";';
  const qualified='const DATA_URL="./observatory-registry-current-2026-12-06.json";';
  const currentJs=fs.readFileSync('docs/observatory-explorer.js','utf8');
  assert.equal(currentJs.split(qualified).length,2,'Only the dated Euclid URL may replace the historic loader');
  assert.equal(gitBlob(Buffer.from(currentJs.replace(qualified,approved))),
    'a20087a0b41ffc174e7740c59f2f23a61510bf2e','No other Observatory renderer changes allowed');
  const qualifiedData=JSON.parse(fs.readFileSync('docs/observatory-registry-current-2026-12-06.json','utf8'));
  assert.equal(qualifiedData.currentStatusRevision.reviewedAt,'2026-12-06');
  assert.equal(qualifiedData.currentStatusRevision.scientificEvidencePromoted,false);
});
