import assert from 'node:assert/strict';
const LCM=156n,K=(x,y)=>x===y?3n:2n,K2=(x,y)=>x===y?13n:12n;
const bit=(v,i)=>v>>i&1, F=x=>BigInt(2*bit(x.z,0)-bit(x.x,0)-1),G=x=>BigInt(bit(x.z,1)+2*bit(x.x,3)-1);
const flags=[5,10,5,10,15,15], ports=[5,10,5,10],configs=[],W=new Map(),key=(x,z,m)=>(x*16+z)*64+m;
let Z=0n,SF=0n,SG=0n,SFG=0n,direct=[0n,0n,0n,0n],checks=0;
const eq=(a,b)=>{assert.equal(a,b);checks++};
for(let x=0;x<16;x++)for(let z=0;z<16;z++){
 const e=[],fine=[];let raw=LCM**4n;
 for(let k=0;k<4;k++){
  e[k]=K2(bit(x,k),bit(x,k^2));
  const q=K(bit(x,k),bit(z,k))*K(bit(z,k),bit(x,k^2));
  fine[k]=q*(LCM/e[k]);raw*=q;
 }
 for(let b=0;b<2;b++)raw*=bit(z,2*b)===bit(z,2*b+1)?3n:2n;
 const obj={x,z},f=F(obj),g=G(obj);direct[0]+=raw;direct[1]+=raw*f;direct[2]+=raw*g;direct[3]+=raw*f*g;
 let sum=0n;
 for(let m=0;m<64;m++){
  let w=1n;for(let k=0;k<4;k++)w*=fine[k]*(bit(m,k)?e[k]-12n:12n);
  for(let b=0;b<2;b++)w*=bit(m,4+b)?BigInt(bit(z,2*b)===bit(z,2*b+1)):2n;
  if(!w)continue;
  configs.push({x,z,m,w,f,g});W.set(key(x,z,m),w);
  sum+=w;Z+=w;SF+=w*f;SG+=w*g;SFG+=w*f*g;
 }
 eq(raw,sum);
}
[Z,SF,SG,SFG].forEach((v,i)=>eq(v,direct[i]));
let all=0n,connected=0n,swaps=0;
for(const a of configs)for(const b of configs){
 const f=a.f-b.f,g=a.g-b.g;if(!f||!g)continue;
 const t=a.w*b.w*f*g;all+=t;
 let U=5;
 for(let hit=true;hit;){
  hit=false;
  for(let i=0;i<6;i++)if(bit(a.m|b.m,i)&&(U&flags[i])&&(U|flags[i])!==U){U|=flags[i];hit=true;}
 }
 if(U&10){connected+=t;continue;}
 let ix=0,iz=0;
 for(let j=0;j<6;j++)if((U&flags[j])===flags[j])ix|=1<<j;
 for(let j=0;j<4;j++)if((U&ports[j])===ports[j])iz|=1<<j;
 const dx=(a.x^b.x)&U,dz=(a.z^b.z)&iz,dm=(a.m^b.m)&ix;
 const aa={x:a.x^dx,z:a.z^dz,m:a.m^dm},bb={x:b.x^dx,z:b.z^dz,m:b.m^dm};
 eq(W.get(key(aa.x,aa.z,aa.m))*W.get(key(bb.x,bb.z,bb.m)),a.w*b.w);
 eq(F(aa)-F(bb),-f);eq(G(aa)-G(bb),g);swaps++;
}
eq(all,connected);eq(all,2n*(Z*SFG-SF*SG));
console.log(checks+' exact assertions including '+swaps+' signed fine-mark switches');
