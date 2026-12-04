import assert from 'node:assert/strict';
let n=0;const ok=x=>{assert.ok(x);n++};
const eq=(x,y)=>{assert.equal(x,y);n++};
for(let L=3;L<=9;L++) for(let M=2;M<=8;M++){
 const inc=new Map, at=(t,e,s)=>[t,...e,s].join(':');
 const add=(x,j)=>x.map((v,i)=>(v+(i===j?1:0))%L);
 const push=(v,k,len)=>{const e=inc.get(v)||[0,0,0,0];e[k]++;e[3]+=len-1;inc.set(v,e);};
 for(let t=0;t<M;t++)for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++){
   const o=[x,y,z];
   for(let i=0;i<3;i++) {push(at(t,[...o,i],0),0,2);push(at(t+1,[...o,i],0),0,2);}
   for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
    const E=[[...o,i],[...add(o,i),j],[...add(o,j),i],[...o,j]];
    const S=E.flatMap(e=>[at(t,e,0),at(t+1,e,0),at(t,e,1)]);
    eq(new Set(S).size,12);
    for(const e of E) {push(at(t,e,0),1,12);push(at(t+1,e,0),1,12);push(at(t,e,1),2,12);}
   }
 }
 for(const [v,[a,b,c,d]] of inc) {
  ok(a<=2&&b<=8&&c<=4);
  ok(v.endsWith(':1')?a===0&&b===0&&c===4:c===0);
  ok(d<=90);
 }
}
const D=65536n;ok(((D+1n)*D**2n-(D-1n)**3n)*4096n<(D-1n)**3n);
ok(16n*(2n*3n+8n*11n*2n)<4096n);
console.log(n+' exact scope, geometric-envelope and influence-budget checks');
