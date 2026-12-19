// Exact omitted-dual-graph geometry. No Wilson sampling or numerical fit.
const L = 4, W = 2, C = W * W, V = L * C;
const v = (x, c) => x + L * c;
const edges = [];
for (let c=0;c<C;c++) for(let x=0;x<L;x++)
  edges.push([v(x,c),v((x+1)%L,c),x]);
for(const [a,b,x] of [[0,1,0],[0,2,1],[2,3,2]])
  edges.push([v(x,a),v(x,b),-1]);
let even=0, exact=0, checks=0;
function assert(ok){if(!ok)throw Error('geometry or counting'); checks++;}
for(let mask=0;mask<1<<edges.length;mask++){
  let boundary=0, flux=0;
  for(let i=0;i<edges.length;i++) if(mask>>i&1){
    const [a,b,x]=edges[i];
    boundary^=(1<<a)|(1<<b);
    if(x===0)flux^=1;
  }
  if(boundary)continue;
  even++;
  assert(mask>>V===0);
  let cycles=0;
  for(let c=0;c<C;c++){
    const col=mask>>(L*c)&((1<<L)-1);
    assert(col===0||col===(1<<L)-1);
    if(col)cycles++;
  }
  assert(flux===cycles%2);
  if(!flux){exact++;assert(cycles===0||cycles>=2);}
}
assert(even===2**C);assert(exact===2**(C-1));
for(let ell=1;ell<=14;ell++)for(let split=0;split<1<<ell;split++){
  let n=[0,0], bins=[Array(4).fill(0),Array(4).fill(0)];
  for(let i=0;i<ell;i++){const r=split>>i&1;n[r]++;bins[r][i%4]++;}
  assert(Math.max(...bins[0],...bins[1])>=Math.ceil(ell/8));
}
console.log({even,zeroFlux:exact,checks});
