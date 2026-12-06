// Exact finite sign-group checks; the proof in the note uses SU(2).
import assert from "node:assert/strict";
const A=[-1n,1n], Q=A.flatMap(x=>A.map(y=>[x,y]));
const M=100n, abs=x=>x<0n?-x:x;
let cases=0, runs=0, circuits=0;
for(let n=2;n<=5;n++)for(let seed=0;seed<30;seed++){
  const g=Array.from({length:n},(_,j)=>BigInt(1+(seed+2*j)%4));
  const c=g.map((_,j)=>BigInt((41*seed+37*j)%199-99));
  const h=g.map((_,j)=>[BigInt((seed+j)%2?-1:1),BigInt((seed+2*j)%3?-1:1)]);
  const den=4n**BigInt(n)*M**BigInt(3*n), top=(1<<n)-1, vals=Array(1<<n).fill(0n);
  let raw=0n;
  function visit(path){
    if(path.length<n){for(const q of Q)visit([...path,q]);return;}
    let mark=1n, exact=1n;const e=[];
    for(let j=0;j<n;j++){
      const [x,y]=path[j], [xp,yp]=path[(j+1)%n];
      mark*=M+c[j]*x*y;
      const u=g[j]*x*xp*h[j][0],v=g[j]*y*yp*h[j][1];
      exact*=(M+u)*(M+v);
      e[j]=M*(u+v)+u*v;
    }
    raw+=mark*exact;
    for(let s=0;s<=top;s++){let z=mark;for(let j=0;j<n;j++)z*=s>>j&1?e[j]:M*M;vals[s]+=z;}
  }
  visit([]);assert.equal(vals[0],den);assert.equal(raw,vals.reduce((x,y)=>x+y,0n));
  for(let s=1;s<=top;s++){
    let b=1n, d=1n;
    for(let j=0;j<n;j++)if(s>>j&1){
      const end=!(s>>((j+n-1)%n)&1)||!(s>>((j+1)%n)&1);
      b*=end?g[j]*g[j]:2n*M*g[j]+g[j]*g[j];d*=M*M;
    }
    assert(abs(vals[s])*d<=den*b);runs++;
  }
  const S=g.reduce((u,v)=>u+v*v,0n);
  if(128n*S<=M*M){assert(abs(raw-den)*M*M<=8n*S*den);circuits++;}
  cases++;
}
console.log({cases,runs,circuits});
