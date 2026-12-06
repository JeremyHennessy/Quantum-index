import assert from 'node:assert/strict';
let checks=0;
function eq(a,b){assert.equal(a,b);checks++;}
const C=n=>n*(n+2);
function ladder(m,cap){
 const states=[], capLabel=Math.floor(Math.sqrt(cap+1))-1;
 function ok(a,b,c){return (a+b+c)%2===0&&Math.abs(a-b)<=c&&c<=a+b}
 function rec(i,a,b,r,A,B,R,y){
 if(i===m){if(y===cap&&ok(a,0,r)&&ok(b,0,r))states.push([...A,...B,...R]);return}
 for(let u=0;u<=capLabel;u++)for(let v=0;v<=capLabel;v++)if(y+C(u)+C(v)<=cap&&ok(a,u,r)&&ok(b,v,r))for(let s=0;s<=capLabel;s++)if(y+C(u)+C(v)+C(s)<=cap)rec(i+1,u,v,s,[...A,u],[...B,v],[...R,s],y+C(u)+C(v)+C(s))
 }
 for(let r=0;r<=capLabel;r++)rec(0,0,0,r,[],[],[r],C(r));
 const idx=new Map(states.map((s,i)=>[s.join(),i]));
 const moments=states.map(s=>s.reduce((v,n,j)=>v+C(n)*(j<2*m?2*(j%m)+1:2*(j-2*m)),0));
 const edges=[];
 for(let j=0;j<states.length;j++)for(let i=0;i<m;i++)for(let mask=0;mask<16;mask++){
 const s=states[j].slice();[i,m+i,2*m+i,2*m+i+1].forEach((l,b)=>s[l]+=(mask>>b&1)?1:-1);
 const k=idx.get(s.join());if(k!==undefined&&k>j)edges.push([j,k,i,moments[k]-moments[j]]);
 }
 return {states,edges,moments};
}
const mono=(i)=>new Map([[Array.from({length:10},(_,j)=>+(i===j)).join(''),1]]);
const vars=Array.from({length:10},(_,i)=>mono(i));
const accumulate=(p,k,c)=>{const n=(p.get(k)||0)+c;if(n)p.set(k,n);else p.delete(k);};
function plus(p,q,s=1){const out=new Map(p);for(const [k,c] of q)accumulate(out,k,c*s);return out;}
function mul(p,q){const out=new Map();for(const [k,c] of p)for(const [l,d] of q)accumulate(out,Array.from(k,(z,i)=>+z+(+l[i])).join(''),c*d);return out;}
function B(i,j){return plus(mul(vars[2*i],vars[2*j+1]),mul(vars[2*i+1],vars[2*j]),-1);}
function diff(p,i){const out=new Map();for(const [k,c] of p)if(+k[i])accumulate(out,k.slice(0,i)+(+k[i]-1)+k.slice(i+1),c*(+k[i]));return out;}
function down(p,a,b){return plus(diff(diff(p,2*a),2*b+1),diff(diff(p,2*a+1),2*b),-1);}
function up(p,a,b){const out=new Map();for(const [k,c] of p){const v=Array.from(k,Number);for(let j=0;j<2;j++){v[2*a+j]+=v[2*b+j];v[2*b+j]=0;}accumulate(out,v.join(''),c);}return out;}
function serialize(p){return JSON.stringify([...p].sort((a,b)=>a[0].localeCompare(b[0])));}
const p0=mul(B(2,0),B(3,4)),p2=mul(mul(B(0,1),B(1,2)),B(3,4));
eq(serialize(up(up(p0,0,3),1,4)),serialize(mul(B(2,0),B(0,1))));
eq(serialize(up(down(p0,0,3),1,4)),serialize(B(1,2)));
eq(serialize(down(up(p2,0,3),1,4)),serialize(mul(B(0,1),B(0,2))));
eq(serialize(down(down(p2,0,3),1,4)),serialize(plus(B(1,2),B(1,2),2)));
const A=[1,1,1,1,1,1,1,1,1,1,1,0,2,2,2,1];
const B2=[1,2,1,1,1,1,0,1,1,1,1,1,1,2,2,1];
for(let m=5;m<=9;m++){
 const {states,edges}=ladder(m,60), idx=new Map(states.map((v,i)=>[v.join(),i]));
 const E=new Map(edges.map(([a,b,f,delta])=>[[a,b,f].join(),delta]));
 for(let o=0;o<=m-5;o++){
  const put=x=>[...Array(o).fill(0),...x.slice(0,5),...Array(m-o-5).fill(0),...Array(o).fill(0),...x.slice(5,10),...Array(m-o-5).fill(0),...Array(o).fill(0),...x.slice(10),...Array(m-o-5).fill(0)];
  const a=idx.get(put(A).join()),b=idx.get(put(B2).join());
  eq(a!==undefined&&b!==undefined,true);eq(E.get([Math.min(a,b),Math.max(a,b),o+1].join()),a<b?-8:8);
 }
}
for(let m=3;m<=9;m++)for(const c of [24,36,48]){
 const {edges}=ladder(m,c);
 for(const e of edges)eq(e[3],0);
}
console.log(checks+' exact checks');
