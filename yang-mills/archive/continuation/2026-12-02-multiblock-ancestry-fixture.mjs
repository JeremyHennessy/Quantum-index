// Exact integer checks of geometric padding and deterministic alarm propagation.
let count = 0;
for (let seed = 1; seed <= 256; ++seed) {
  const k = 1 + seed % 11;
  const L = Array.from({length:k}, (_,i)=>BigInt(3 + 2*((13*seed+11*i)%17)));
  const J = Array.from({length:k}, (_,i)=>BigInt(1 + ((19*seed+7*i)%24)));
  const D = [1n], r = [2n];
  let P = 1n, prefix = 0n;
  for (let i=0; i<k; ++i) {
    const H = (2n*(J[i]+3n)+1n)*L[i];
    prefix += P;
    P *= 864n*H*H;
    D.push(D[i]*L[i]);
    r.push(L[i]*r[i]+5n*(J[i]+4n)*L[i]);
  }
  const M = J.reduce((a,b)=>a>b?a:b)+4n;
  const half = (3n+8n*M)*D[k], tile = 2n*half;
  for (let i=0; i<=k; ++i) {
    const embedded = r[i]*(D[k]/D[i]);
    if (!(embedded < half && half%(D[k]/D[i])===0n
          && 2n*embedded < tile)) throw Error("padding or alignment");
    ++count;
  }
  if (!(prefix<=P && P+4n*prefix<=5n*P)) throw Error("alarm propagation");
  ++count;
}
console.log(count+" exact integer padding and propagation checks passed.");
