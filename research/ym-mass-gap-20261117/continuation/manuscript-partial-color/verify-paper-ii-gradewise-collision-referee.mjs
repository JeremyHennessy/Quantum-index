// Exact block-width criterion for the two disjoint collision clusters.
const ck=(v,m)=>{if(!v)throw Error(m)};
const f=[1n];for(let i=1;i<=56;i++)f.push(f[i-1]*BigInt(i));
const bin=(n,r)=>r>=0&&r<=n?f[n]/(f[r]*f[n-r]):0n;
function det(A){
 const M=A.map(r=>r.slice());let old=1n,sign=1n;
 for(let k=0;k<M.length-1;k++){
   if(!M[k][k]){const j=M.findIndex((r,i)=>i>k&&r[k]);if(j<0)return 0n;[M[k],M[j]]=[M[j],M[k]];sign=-sign;}
   const p=M[k][k];
   for(let i=k+1;i<M.length;i++){
    for(let j=k+1;j<M.length;j++){const x=p*M[i][j]-M[i][k]*M[k][j];ck(x%old===0n,"Bareiss integrality");M[i][j]=x/old;}
    M[i][k]=0n;
   }
   old=p;
 }
 return sign*M.at(-1).at(-1);
}
function test(p,u,v,AX,BX,AY,BY,checkDet) {
 let pass=true, varying=new Set(), blocks=0;
 for(let w=0;w<=u+v;w++){
   const lo=Math.max(0,w-v),hi=Math.min(u,w);
   const L=Math.max(BX,w+p-(p+v-AY)),U=Math.min(p+u-AX,w+p-BY);
   if(U-L<hi-lo){pass=false;continue}
   const t=Math.max(0,L-lo), upper=Math.min(p,U-hi);
   if(t>upper){pass=false;continue}
   varying.add(t);
   if(checkDet&&p<=14){
    const B=Array.from({length:hi-lo+1},(_,i)=>Array.from({length:hi-lo+1},(_,j)=>bin(p,t+i-j)));
    ck(det(B)>0n,"actual determinant");blocks++;
   }
 }
 const good=p>=Math.max(BX+BY,AX+AY,AX+BX-Math.max(u-v,0),AY+BY-Math.max(v-u,0));
 ck(pass===good,"independent per-grade criterion");
 if(!good) {
  let shortage=false;for(let w=0;w<=u+v;w++){
   const a=Math.max(0,w-v),b=Math.min(u,w),l=Math.max(BX,w-v+AY),h=Math.min(p+u-AX,w+p-BY);
   if(h-l<b-a)shortage=true;
  }
  ck(shortage,"failure must occur in an actual row shortage");
 }
 return {good,varying,blocks};
}
let cases=0,minors=0,newWindow=0;
for(let u=0;u<=5;u++)for(let v=0;v<=5;v++)
for(let ax=1;ax<=4;ax++)for(let bx=1;bx<=4;bx++)for(let ay=1;ay<=4;ay++)for(let by=1;by<=4;by++)
for(let p=0;p<=8;p++){
 const z=test(p,u,v,ax,bx,ay,by,cases%31===0);
 if(z.good&&p<Math.max(bx,ay)+Math.max(ax,by)){ck(z.varying.size>=2,"new window must change grade shifts");newWindow++;}
 minors+=z.blocks;cases++;
}
let family=0,triples=0;
for(let g=1;g<=80;g++){
 const [p,u,v,ax,bx,ay,by]=[6*g+4,4*g,2*g,4*g+2,4*g+2,2*g+2,2*g+2];
 const q=test(p,u,v,ax,bx,ay,by,g===1);
 ck(q.good&&p===ax+bx-(u-v)&&p<Math.max(bx,ay)+Math.max(ax,by),"growing strict improvement");
 const n=12*g+4,L=9*g+4;let count=0;
 for(let x=g;x<=3*g;x++)for(let y=3*g+1;y<=n;y++){const lo=Math.max(3*g+1,y-x,x-y),hi=Math.min(n,y+x);count+=Math.max(0,hi-lo+1);triples++;}
 const closed=(2*g+1)*(95*g*g+68*g+12)/3;
 ck(count===closed,"independent fusion count");
 family++;
}
console.log(JSON.stringify({cases,minors,newWindow,family,triples,first:(3)*(95+68+12)/3}));
