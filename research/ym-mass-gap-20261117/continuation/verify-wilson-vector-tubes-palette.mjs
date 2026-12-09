// Exact fixtures for the Wilson palette obstruction and path union. Run with node.
"use strict";
const ok=(b,m)=>{if(!b)throw Error(m)};
const mod=(a,n)=>(a+n)%n;
let total={periodicFaces:0,matrixProducts:0,alternativeLabels:0,distanceTwo:0,twoColorInduced:0,pathBinary:0,palette:0,capConstants:0};
function cmul([a,b],[c,d]){return[a*c-b*d,a*d+b*c]}
function fixture(N,L){
  N=BigInt(N);
  const dr=N*N+1n, base=[N*N-1n,2n*N], R=160;
  const q=[[1n,0n]], powers=[1n];
  for(let i=1;i<=R;i++){q.push(cmul(q[i-1],base));powers.push(powers[i-1]*dr);}
  const qk=k=>k<0?[q[-k][0],-q[-k][1]]:q[k];
  const cs=k=>qk(k)[0]*powers[R-Math.abs(k)];
  const cosSum=(a,b)=>cs(a)+cs(b);
  const Ds=[4,L,L,4];
  const add=(x,d)=>x.map((v,k)=>k===d?(v+1)%Ds[k]:v);
  const color=(i,j)=>3*(i%3)+(j%3);
  const neigh=([i,j])=>[[mod(i+1,L),j],[mod(i-1,L),j],[i,mod(j+1,L)],[i,mod(j-1,L)]];
  function link(x,d,flag,j){
    if(d!==0||x[0]!==0)return 0;
    if(x[3]===0)return flag(x[1],x[2])*j;
    if(x[3]===1)return 4*(color(x[1],x[2])+1);
    return 0;
  }
  const canon=()=>1, codes=[canon,(i,j)=>(i+2*j)%3===0?-1:1,(i,j)=>(3*i+j)%2===0?-1:1];
  function loop(x,d,e,j,sign){
    const ex=[link(x,d,sign,j),link(add(x,d),e,sign,j),-link(add(x,e),d,sign,j),-link(x,e,sign,j)];
    const k=ex.reduce((a,b)=>a+b,0);
    if(total.matrixProducts<12000 && (k!==0||ex.some(v=>v!==0))){
      const exp=ex.reduce((a,b)=>a+Math.abs(b),0);
      const got=ex.map(qk).reduce(cmul,[1n,0n]);
      ok(got[0]===qk(k)[0]*powers[exp-Math.abs(k)]&&got[1]===qk(k)[1]*powers[exp-Math.abs(k)],"nontrivial compact product");
      total.matrixProducts++;
    }
    return k;
  }
  for(let w=0;w<4;w++)for(let i=0;i<L;i++)for(let j=0;j<L;j++)for(let u=0;u<4;u++){
    const x=[w,i,j,u];
    for(let d=0;d<4;d++)for(let e=d+1;e<4;e++)for(const sg of codes){
      const k=loop(x,d,e,1,sg), l=loop(x,d,e,-1,sg);
      if(w===0&&u===0&&d===0&&(e===1||e===2)){
        const y=add(x,e), agree=sg(i,j)===sg(y[1],y[2]);
        ok(cosSum(k,l)===2n*cs(agree?0:2),"exact bond Boltzmann exponent");
      }else{
        ok(cosSum(k,l)===cosSum(loop(x,d,e,1,canon),loop(x,d,e,-1,canon)),"no extra sign coupling");
      }
      total.periodicFaces++;
    }
  }
  for(let i=0;i<L;i++)for(let j=0;j<L;j++){
    const x=[i,j],c=color(...x), ns=neigh(x);
    ok(new Set(ns.map(y=>color(...y))).size===4,"neighbors have four different colors");
    for(const y of ns)for(const z of [y,...neigh(y)]){
      if(z[0]!==i||z[1]!==j){ok(color(...z)!==c,"periodic distance-two proper");total.distanceTwo++;}
    }
    for(let a=0;a<9;a++)for(let b=a;b<9;b++){
      if(c===a||c===b)ok(ns.filter(y=>[a,b].includes(color(...y))).length<=1,"two-color components are isolated vertices or edges");
      total.twoColorInduced++;
    }
    const m=4*(c+1);
    const alt=[loop([0,i,j,0],0,3,1,()=>1),loop([0,i,j,0],0,3,1,()=>-1)].sort((a,b)=>a-b);
    ok(alt[0]===-m-1&&alt[1]===-m+1,"both artificial labels in one palette color");total.alternativeLabels++;
    ok(cs(-m+1)>cs(-m-1),"positive actual thermal boundary mark");
  }
  for(let a=0;a<9;a++)for(let b=a+1;b<9;b++)for(const sa of [-1,1])for(const sb of [-1,1]){
    const e=(4*(b-a)+sa-sb);
    // Chord^2 = 2(1-cos(e t)); disjoint tubes even at radius 1/sqrt(beta), a wider tolerance.
    ok(2n*N*N*(cs(0)-cs(e))>4n*cs(0),"different colors' chord balls separated");
    const xa=cs(-4*(a+1)+sa), xb=cs(-4*(b+1)+sb);
    ok(N*N*(xa-xb)>cs(0),"different colors' price bands separated by a thermal unit");
    total.palette++;
  }
  for(let a=0;a<9;a++){
    const m=4*(a+1);
    ok(N*N*(cs(-m+1)-cs(-m-1))>cs(0),"no within-face matched price");
    ok(N*N*(cs(0)-cs(-m+1))>cs(0),"no low-price replica");
    total.palette+=2;
  }
}
for(const [N,L] of [[128,6],[512,9],[2048,12]])fixture(N,L);
for(let n=1;n<=16;n++)for(let mask=0;mask<(1<<n);mask++){
  if((mask&(mask>>1)&(mask>>2))!==0)continue;
  let ones=0;for(let v=mask;v;v&=v-1)ones++;
  ok(3*ones<=2*n+2,"maximum qualifying counts with no three consecutive");
  if(n>=9)ok(4*ones<3*n,"fails required coverage");
  total.pathBinary++;
}
for(let n=2;n<=1000;n++){
  const k=Math.ceil(3*n/20);
  ok(20*k>=3*n,"independent marker quota");
  ok(36n**BigInt(n)<=2n**BigInt(35*k),"path entropy bound");
  total.capConstants+=2;
}
ok(36n**4n<2n**21n,"exponential gain with prescribed tolerance");total.capConstants++;
console.log(JSON.stringify(total));
