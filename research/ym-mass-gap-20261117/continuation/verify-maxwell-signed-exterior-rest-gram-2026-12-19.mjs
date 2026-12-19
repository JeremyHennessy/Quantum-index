import assert from 'node:assert/strict';
const P=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)P.push([i,j]);
const a=[1,1,1,5]; let checks=0;
const expect80=(v)=>{let z=80*v[0]*v[0];for(let i=0;i<4;i++){z+=20*v[0]*v[i+1]*a[i];for(let j=0;j<4;j++)z+=v[i+1]*v[j+1]*a[i]*(a[j]+2*(i===j));}return z;};
const J=P.map((b,i)=>P.map((c,j)=>{
 if(i===j){let v=[1,0,0,0,0];for(const k of b)v[k+1]=-2;return expect80(v);}
 const d=b.concat(c).filter(k=>!(b.includes(k)&&c.includes(k)));
 return d.length===2?4*a[d[0]]*a[d[1]]:0;
}));
const Q=a.map((_,i)=>a.map((_,j)=>P.reduce((z,b,k)=>z+(b.includes(i)?P.reduce((y,c,l)=>y+(c.includes(j)?J[k][l]:0),0):0),0)));

const eq=(x,y)=>{assert.deepEqual(x,y);checks++;};
eq(Q,[[184,88,88,120],[88,184,88,120],[88,88,184,120],[120,120,120,120]]);
const mul=(K,v)=>K.map(row=>row.reduce((s,x,j)=>s+x*v[j],0));
for(const [v,l] of [[[1,1,1,-3],0],[[1,1,1,1],480],[[1,-1,0,0],96],[[1,1,-2,0],96]])eq(mul(Q,v),v.map(x=>x*l));
eq(6*80-32*(5*10)+32*35,0);
for(let x=-8;x<=8;x++)for(let y=-8;y<=8;y++)for(let z=-4;z<=4;z++){
 const n=[x,y,z,7],t=n.reduce((q,i)=>q+i*i,0);
 const R=n.map((v,i)=>n.map((w,j)=>(i===j?t:0)-2*v*w));
 const H=P.map(([i,j])=>P.map(([k,l])=>R[i][k]*R[j][l]-R[i][l]*R[j][k]));
 const w=P.map(p=>p.includes(3)?-1:1);
 eq(H.reduce((q,b,i)=>q+b.reduce((q,c,j)=>q+w[i]*w[j]*c*c,0),0),6*t**4-32*n[3]**2*t**3+32*n[3]**4*t**2);
}
for(let a=1;a<45;a++)for(let b=a+1;b<=49;b++){
 const A=BigInt(a),B=BigInt(b), h=A*A+B*B,d=2n*A*B;
 for(const S of [-1n,1n])eq(d*d-S*2n*d*h+h*h,(d-S*h)**2n);
 eq((h-d)*(A+B)**2n,(h+d)*(A-B)**2n);
 eq(2n*A*B-A*A-B*B,-((B-A)**2n));
}
eq(40320*128,315*32*512);
eq(24*8,3*2*32);
console.log("signed exterior orientation and lattice placement checks:",checks);
