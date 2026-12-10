import assert from "node:assert/strict";
let seed=920149713;
function uniform(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return ((seed>>>0)+.5)/4294967296;}
function normal(){return Math.sqrt(-2*Math.log(uniform()))*Math.cos(2*Math.PI*uniform());}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),norm=a=>Math.sqrt(dot(a,a));
function bath(beta){
 for(;;){
   const z=[normal(),normal(),normal()], q=dot(z,z),t=1-q/(2*beta);
   if(t<-1||uniform()>Math.sqrt((1+t)/2))continue;
   return [t,...z.map(x=>x*Math.sqrt((1-t*t)/q))];
 }
}
function mul(a,b){
 const [r,x,y,z]=a, [R,X,Y,Z]=b;
 return [r*R-x*X-y*Y-z*Z,r*X+x*R+y*Z-z*Y,r*Y-x*Z+y*R+z*X,r*Z+x*Y-y*X+z*R];
}
const sum=v=>v.reduce((a,b)=>a.map((x,i)=>x+b[i]),[0,0,0,0]);
const N=100000, rows=[];
for(const beta of [80,320,1280]) {
 let ye=0,fa=0,fb=0,fay=0,fby=0,yy=0,within=0;
 for(let p=0;p<N;p++){
  const v=bath(beta),b=[bath(beta),bath(beta)],local=[bath(beta),bath(beta)];
  const c=local.map(x=>mul(v,x)),A=sum(b),C=sum(c),r=norm(A),t=norm(C);
  const s=A.map(x=>x/r),h=C.map(x=>x/t);
  const eta=.5*beta*dot(s.map((x,i)=>x-h[i]),s.map((x,i)=>x-h[i]));
  const f=beta*(b[0][0]+b[1][0]-local[0][0]-1), k=f-beta*(local[1][0]-1);
  fa+=f; fb+=k; ye+=eta; fay+=f*eta; fby+=k*eta; yy+=eta**2;
  if(r>=1&&t>=1&&eta<=12){
    const cos=dot(s,h),a=h.map((x,i)=>-beta/r*(x-cos*s[i])),b=s.map((x,i)=>-beta/t*(x-cos*h[i]));
    assert.ok(Math.abs(dot(a,s))<1e-10&&Math.abs(dot(b,h))<1e-10);
    assert.ok(dot(a,a)+dot(b,b)+beta*(dot(b,s))**2<=COST(beta));
    within++;
  }
 }
 const c1=fay/N-fa*ye/N**2,c2=fby/N-fb*ye/N**2;
 assert.ok(Math.abs(c1+3/8)<.06);
 assert.ok(Math.abs(c2)<.06);
 rows.push({beta,coupledRelativeCovariance:c1,exchangeOddCovariance:c2,
            meanRelativeAngle:ye/N,varianceOfRelativeAngle:yy/N-(ye/N)**2,within});
}
function COST(beta) {return (48+4*12**2)*beta;}
let polynomial=0;
for(let m=1;m<=8;m++)for(let n=1;n<=8;n++)for(let pulse=-3;pulse<=3;pulse++){
 const weights=[...Array.from({length:m},(_,k)=>k-2),...Array.from({length:n},(_,k)=>1-k),pulse];
 const axis=[...Array(m).fill(n),...Array(n).fill(-m),-m*n];
 const scale=m*n,sumA=weights.slice(0,m).reduce((a,b)=>a+b,0),sumB=weights.slice(m,m+n).reduce((a,b)=>a+b,0);
 let wick=0;
 // Coordinate-wise pairings of each bath-square against the difference-square.
 for(let slot=0;slot<3;slot++)for(let i=0;i<weights.length;i++)for(let j=0;j<axis.length;j++)for(let k=0;k<axis.length;k++)
  if(i===j&&i===k)wick+=2*weights[i]*axis[j]*axis[k];
 assert.equal(wick,6*(sumA*n*n+sumB*m*m+pulse*scale*scale));
 polynomial++;
}
console.log(JSON.stringify({N,rows,polynomial},null,2));

