import assert from "node:assert/strict";
// Algebra/scale checks only: no sampling of the Wilson ensemble.
let checks = 0;
const ok = x => { assert.ok(x); checks++; };
for (const size of [25, 37, 51, 63]) {
  for (const range of [1, 2, 3, 4]) {
    for (let dest = 1; dest < Math.floor(size / 2); dest++) {
      let v = Array(size).fill(0); v[0] = 1;
      const hops = Math.ceil(dest / range), u = hops / 16;
      let weighted = 0, t = 1;
      for (let n = 0; n <= 4*size; n++) {
        if (n < hops) ok(v[dest] === 0);
        weighted += t * v[dest];
        v = v.map((_, i) => {
          let s = 0;
          for (let j = -range; j <= range; j++) s += v[(i+j+size)%size];
          return s / (2*range+1);
        });
        t *= u / (n+1);
      }
      ok(weighted <= 2*(Math.E/16)**hops);
    }
  }
}
for (let j = 1; j <= 80; j++) {
  const theta = j*.22, x = Math.cos(theta), y = Math.sin(theta);
  for (const u of [-3, -.25, 0, .6, 2]) {
    const g = Math.abs(x)+Math.abs(y), q = Math.hypot(x,y);
    ok(-2*q*q + 2*u*x*q <= -q*q + u*u*g*g + 1e-14);
  }
}
for (const kappa of [.005, .03, .2, 1.5])
  for (const target of [1, 3, 10, 40]) {
    const range = Math.ceil((2*target+28)/kappa);
    // a^-10 source product, T<=a^-1, D<=C a^-4 beta^2 a^(kappa R).
    ok((kappa*range-5)/2-10 > target);
  }
console.log(checks + " geometry, energy and cutoff-power checks");
