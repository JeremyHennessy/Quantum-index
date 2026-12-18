import assert from "node:assert/strict";
let checks=0;
const dot=(v,w)=>v.reduce((c,x,i)=>c+x*w[i],0n);
const gp=[[1n,0n,0n],[1n,2n,2n],[2n,3n,5n],[-1n,3n,2n],[2n,0n,-1n],[4n,-1n,2n]];
for(let q=0;q<1800;q++){
 let den=1n;
 const x=[BigInt(q%9-4),BigInt(q%13-6),BigInt(q%7+1)];
 let y=x.slice(), obs=[];
 for(let j=0;j<1+q%11;j++){
 const z=gp[(q+3*j+j*j)%gp.length],d=dot(z,z),p=dot(z,y);
 y=y.map((v,i)=>d*v-p*z[i]);den*=d;obs.push(z);
 }
 const e=x.map((v,i)=>den*v-y[i]),L=den*den*dot(x,x)-dot(y,y);
 const Sden=obs.reduce((u,z)=>u*dot(z,z),1n);
 const S=obs.reduce((u,z)=>u+dot(z,x)**2n*(Sden/dot(z,z)),0n);
 assert.equal(L+dot(e,e),2n*den*dot(x,e));checks++;
 assert(dot(e,e)*Sden<=S*den*den);checks++;
 assert(L*Sden<=4n*S*den*den);checks++;
 assert(L>=0n);checks++;
}
for(let k=2;k<=45;k++)for(const m of [1,2,3,5,9,19,80,2000]){
 const sq=k*k,cos2=sq/(sq+1), s2=1/(sq+1);
 const length=cos2**(m-.5);
 const shift=1+length*length-2*length*Math.sqrt(cos2);
 assert(shift<=m*s2+1e-12);checks++;
 assert(1-length*length<=4*m*s2+1e-12);checks++;
 if(m===1){assert(Math.abs(shift-s2)<1e-13);checks++;}
}
console.log(JSON.stringify({checks,scope:"exact rational projector identity, disturbance, loss and repeated near-parallel cuts"}));
