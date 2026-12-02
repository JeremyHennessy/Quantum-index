/* Finite two-cut/four-quadrant reflection arithmetic on a nearest-neighbor Ising torus.
   This is an algebra fixture, not a Wilson simulation. */
const assert=(b,m)=>{if(!b)throw Error(m);};
const id=(x,y)=>((x+4)%4)+4*((y+4)%4);
const spin=(u,x,y)=>((u>>id(x,y))&1)?1:-1;
let checks=0;
for(const bx of [.07,.19,.4,.8])for(const by of [.11,.27,.59]){
 const n=65536,cutZ=new Float64Array(256),cutN=new Float64Array(256),ws=[];
 for(let s=0;s<256;s++)ws[s]=[1,0.12+0.72*((s>>6)&1),((s>>6)&1)&&!((s>>7)&1)?1:0,
   Math.exp(.35*(((s>>6)&1)*2-1)*(((s>>7)&1)*2-1)),Math.exp(1.2*((s>>7)&1))];
 let z=0,m=0,q=0;
 const direct=new Float64Array(5),pair=new Float64Array(5),ordinary=new Float64Array(5);
 for(let u=0;u<n;u++){
  let jx=0,jy=0,s=0,sp=0;
  for(let y=0;y<4;y++)for(let x=0;x<4;x++){
   jx+=spin(u,x,y)*spin(u,x+1,y);jy+=spin(u,x,y)*spin(u,x,y+1);
   if(x%2===0){s|=(spin(u,x,y)>0?1:0)<<(2*y+x/2);sp|=(spin(u,x,-y)>0?1:0)<<(2*y+x/2);}
  }
  const w=Math.exp(bx*jx+by*jy), F=spin(u,1,1)-.17,Ft=spin(u,3,1)-.17;
  const Fp=spin(u,1,3)-.17,Ftp=spin(u,3,3)-.17;
  cutZ[s]+=w;cutN[s]+=w*F;z+=w;m+=w*F*Ft;q+=w*F*Ft*Fp*Ftp;
  for(let k=0;k<5;k++){direct[k]+=w*F*Ft*ws[s][k];pair[k]+=w*ws[s][k]*ws[sp][k];ordinary[k]+=w*ws[s][k];}
 }
 assert(q>=0&&m>0,"separated norms positive");
 for(let k=0;k<5;k++){
  let projected=0;for(let s=0;s<256;s++)projected+=ws[s][k]*cutN[s]**2/cutZ[s];
  assert(Math.abs(projected-direct[k])<5e-12*z,"exact primary source tilt");
  assert(Math.abs(direct[k])<=Math.sqrt(q*pair[k])+5e-12*z,"secondary four-point reflection bound");
  if(k<3)assert(pair[k]<=ordinary[k]+5e-12*z,"indicator bound");
  checks++;
 }
}
console.log(checks+" weighted two-cut and four-source reflection checks passed");
