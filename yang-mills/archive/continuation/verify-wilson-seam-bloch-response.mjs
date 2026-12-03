import assert from 'node:assert/strict';

function smallest(b,s,t) {
  const n=2*b,A=Array.from({length:n},()=>Array(n).fill(0));
  for(let i=0;i<b-1;i++)for(const z of [0,b]){
    A[i+z][i+z]++; A[i+1+z][i+1+z]++;
    A[i+z][i+1+z]--; A[i+1+z][i+z]--;
  }
  const c=Math.cos(t),v=Math.sin(t),j=b-1;
  for(const z of [0,b]){A[z][z]+=s;A[j+z][j+z]+=s;}
  for(const [u,w,q] of [[j,0,-s*c],[j,b,s*v],[j+b,0,-s*v],[j+b,b,-s*c]]){
    A[u][w]+=q;A[w][u]+=q;
  }
  for(let it=0;it<100*n*n;it++){
    let [p,q,z]=[0,1,Math.abs(A[0][1])];
    for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)
      if(Math.abs(A[i][j])>z)[p,q,z]=[i,j,Math.abs(A[i][j])];
    if(z<2e-15)break;
    const u=A[p][p],v=A[q][q],w=A[p][q];
    const a=.5*Math.atan2(2*w,v-u),c=Math.cos(a),s=Math.sin(a);
    A[p][p]=c*c*u-2*s*c*w+s*s*v;
    A[q][q]=s*s*u+2*s*c*w+c*c*v;
    A[p][q]=A[q][p]=0;
    for(let i=0;i<n;i++)if(i!==p&&i!==q){
      const x=A[i][p],y=A[i][q];
      A[i][p]=A[p][i]=c*x-s*y;
      A[i][q]=A[q][i]=s*x+c*y;
    }
  }
  return Math.min(...A.map((r,i)=>r[i]));
}
let checks=0;
for(const b of [2,3,5,8,13])for(const s of [.003,.025,.15,.5,1])
for(const t of [.04,.1,.2,.4]){
  const r=b-1+1/s,d=4*Math.sin(t/2)**2,L=smallest(b,s,t);
  const ref=d/(b*r);
  assert.ok(L>=ref*(1-5e-8));
  assert.ok(L<=ref/Math.cos(t/2)**2*(1+5e-8));
  const step=.0002;
  const response=(Math.log(smallest(b,s*Math.exp(step),t))-
                  Math.log(smallest(b,s*Math.exp(-step),t)))/(2*step);
  assert.ok(Math.abs(response-1/(s*r))<2*t);
  checks+=3;
}
console.log(checks+' finite Bloch-energy and seam-response checks passed');
