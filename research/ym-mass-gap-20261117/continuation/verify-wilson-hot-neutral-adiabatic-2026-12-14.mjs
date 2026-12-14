import assert from "node:assert/strict";
const L=8, id=(x,d)=>3*(x[0]+L*x[1]+L*L*x[2])+d, shift=(x,d)=>x.map((a,i)=>(a+(i===d?1:0))%L);
const faces=[];const linkFaces=new Map();
const allEdges=Array.from({length:3*L**3},(_,i)=>i);
const bits=[];
for(let i=0;i<allEdges.length;i++){
 const k=Math.floor(i/3), d=i%3, x=[k%L, Math.floor(k/L)%L, Math.floor(k/L**2)];
 bits[i]=x.slice(0,d).reduce((a,b)=>a+b,0)%2;
}
function plaquette(x,d,k){return [id(x,d),id(shift(x,d),k),id(shift(x,k),d),id(x,k)];}
for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)for(let d=0;d<3;d++)for(let k=d+1;k<3;k++){
 const p=plaquette([x,y,z],d,k);
 assert.equal(p.reduce((s,i)=>s^bits[i],0),1);
 faces.push(p);for(const e of p){const a=linkFaces.get(e)||[];a.push(p);linkFaces.set(e,a);}
}
for(const [e,a] of linkFaces){assert.equal(a.length,4);assert.equal(a.reduce((s,p)=>s+p.filter(i=>i!==e).length,0),12);}

const p=plaquette([0,0,0],0,1), e=p[0];
const touches=[...new Set(p.flatMap(j=>linkFaces.get(j)))];
const varied=touches.filter(q=>q.includes(e));
assert.equal(varied.length,4);
assert.equal(varied.filter(q=>q!==p&&q.filter(j=>p.includes(j)).length===1).length,3);
const lengths=[1,2,4,8],sign=[1,1,-1,-1];
let doubleTests=0;
for(const a of [-2,0,2])for(const b of [-2,0,2])for(const c of [-2,0,2])for(const d of [-2,0,2]){
 const k=[a,b,c,d];if(!k.some(x=>x)) continue;
 assert(Math.abs(2*k.reduce((x,y,i)=>x+y*lengths[i],0))>=4);doubleTests++;
}
const lam=2*lengths.reduce((v,x,i)=>v+x*sign[i],0);
const N=x=>4/(x*x);
let derivChecks=0;
for(const phi of [0,.2,.7,Math.PI/2,2.1]){
 const s=Math.sin(phi),lambdaRate=-8*s+3*(-2*s),h=1e-4;
 const dN=(N(lam+h*lambdaRate)-N(lam-h*lambdaRate))/(2*h);
 assert(Math.abs(dN-112*s/(lam**3))<1e-9);derivChecks++;
}
for(const k of [2,4,6,8,10,12]){
 const z=2**(-k),T=1/Math.sqrt(z),l=Math.sqrt(z);
 assert(Math.abs((z/Math.sqrt(T)+z*z*T**1.5)/(z**1.25)-2)<1e-11);
 assert(Math.abs((z*Math.sqrt(T)+(z/Math.sqrt(T)+z*z*T**1.5)/l)/(z**.75)-3)<1e-11);
}
console.log(JSON.stringify({doubleTests,overlapTerms:varied.length,lambda:lam,neutralDerivativeAtHalfPi:112/lam**3,derivChecks,balances:6}));
