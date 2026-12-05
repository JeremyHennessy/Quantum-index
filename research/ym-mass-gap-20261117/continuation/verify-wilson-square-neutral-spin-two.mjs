import assert from 'node:assert/strict';
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const inv=q=>[q[0],-q[1],-q[2],-q[3]];
const conj=(a,b)=>mul(mul(a,b),inv(a)), path=(...xs)=>xs.reduce(mul);
const pair=(a,b,c)=>a.slice(1).reduce((s,x,i)=>s+x*conj(b,c)[i+1],0);
const imag=q=>[0,...q.slice(1)], pull=(a,v,b)=>path(a,v,inv(b));
const units=[];
for(let i=0;i<4;i++) for(const s of [-1,1]) units.push(Array.from({length:4},(_,j)=>i===j?s:0));
for(let m=0;m<16;m++) units.push(Array.from({length:4},(_,j)=>(m>>j)&1?.5:-.5));
let seed=5990870;
const q=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return units[Math.floor(seed/2**32*24)];};
let tensor=0,gauge=0,trace=0,derivative=0;
const mat=z=>Array.from({length:9},(_,k)=>z[1+Math.floor(k/3)]*z[1+k%3]-(k%4===0?z.slice(1).reduce((s,x)=>s+x*x,0)/3:0));
const qi=z=>mat(z).map(x=>Math.round(12*x));
const n4=z=>4*z.slice(1).reduce((s,x)=>s+x*x,0);
const dot=(x,y)=>x.reduce((s,a,k)=>s+a*y[k],0);
for(let i=0;i<12000;i++){
 const a=imag(q()),b=imag(q()),line=q(),gx=q(),gy=q(),u=conj(line,b);
 const z=pair(a,line,b);
 assert.equal(144*z*z,3*n4(a)*n4(b)+dot(qi(a),qi(u)));tensor++;
 assert.equal(pair(conj(gx,a),path(gx,line,inv(gy)),conj(gy,b)),z);gauge++;
 if(i>=1024) continue;
 const G=q(),j=i%3,k=(i>>2)%3,B=1.8,h=1e-4;
 const shift=(s,p)=>[Math.cos(h),...[0,1,2].map(u=>p===u?s*Math.sin(h):0)];
 const K=p=>Math.exp(B*(mul(p,G)[0]-G[0]));
 const diagonal=p=>(K(shift(1,p))-2+K(shift(-1,p)))/(h*h);
 const mixed=(p,q)=>[1,-1].reduce((sum,s)=>sum+[1,-1].reduce((ss,t)=>ss+s*t*K(mul(shift(s,p),shift(t,q))),0),0)/(4*h*h);
 const val=j===k?diagonal(j)-[0,1,2].reduce((s,p)=>s+diagonal(p),0)/3:(mixed(j,k)+mixed(k,j))/2;
 assert(Math.abs(val/B-B*mat(G)[3*j+k])<2e-7);derivative++;
}
assert.equal(dot(qi([0,1,0,0]),qi([0,1,0,0])),96);
for(let a=1n;a<=5n;a++) for(let b=1n;b<=5n;b++) for(let x=-2n;x<=2n;x++) for(let y=-2n;y<=2n;y++) for(let o=-2n;o<=2n;o++) for(let n=3n;n<=8n;n++) for(let r=1n;r<=n-2n;r++){
 const Z=a**n+b**n,m=x*a**(n-1n)+y*b**(n-1n);
 const rho=x*x*a**(n-2n)+y*y*b**(n-2n)+o*o*(a**(r-1n)*b**(n-r-1n)+b**(r-1n)*a**(n-r-1n));
 assert(rho*Z>=m*m);trace++;
}
console.log(JSON.stringify({tensor,gauge,trace,derivative}));
