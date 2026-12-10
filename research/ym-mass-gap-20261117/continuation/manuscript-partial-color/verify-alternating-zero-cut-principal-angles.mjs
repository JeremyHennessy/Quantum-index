import assert from 'node:assert/strict';

let checks=0;
const eq=(a,b)=>{assert.equal(a,b);checks++;};
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;};
function f(n,d=1n){n=BigInt(n);d=BigInt(d);const g=gcd(n,d)*(d<0n?-1n:1n);return [n/g,d/g];}
const add=(x,y)=>f(x[0]*y[1]+x[1]*y[0],x[1]*y[1]);
const neg=x=>[-x[0],x[1]];
const sub=(x,y)=>add(x,neg(y));
const mul=(x,y)=>f(x[0]*y[0],x[1]*y[1]);
const div=(x,y)=>f(x[0]*y[1],x[1]*y[0]);
const str=x=>x[0]+"/"+x[1];
const choose=(n,k)=>{let c=1n;for(let i=1;i<=k;i++)c=c*BigInt(n+1-i)/BigInt(i);return c;};
const times=(s,b,m)=>{for(const [k,v] of b)s.set(k,(s.get(k)||0n)+m*v);};
function caseOf(n, solve) {
  const d=n+1, h=n/2, powers=Array.from({length:6},(_,i)=>d**i);
  const ch=Array.from({length:d},(_,i)=>choose(n,i));
  const scale=ch.reduce((x,y)=>x*y/gcd(x,y),1n);
  const metric=ch.map(x=>scale/x);
  const product=(edges)=>{
    let z=new Map([[0,1n]]);
    for(const [i,j,k] of edges){
      const w=new Map();
      for(const [key,v] of z)for(let s=0;s<=k;s++){
        const key2=key+s*powers[i]+(k-s)*powers[j], c=choose(k,s)*(s%2?-1n:1n);
        w.set(key2,(w.get(key2)||0n)+c*v);
      }
      z=w;
    }
    return new Map([...z].filter(([,v])=>v!==0n));
  };
  const name=(a)=>a.reduce((z,v,i)=>z+v*powers[i],0);
  const wt=(key,len)=>{let w=1n;for(let i=0;i<len;i++){w*=metric[key%d];key=Math.floor(key/d);}return w;};
  const dot=(x,y,len,W)=>{let z=0n;for(const [k,v] of x){const u=y.get(k);if(u)z+=v*u*(W?.get(k)??wt(k,len));}return z;};
  const t=product([[0,1,h],[1,2,h],[2,0,h]]);
  const norm=dot(t,t,3), z=new Map(), zcross=new Map();
  for(let a=0;a<d;a++)for(let b=0;b<d;b++)for(let c=0;c<d;c++)for(let e=0;e<d;e++){
    const i=3*h-a-b; if(i<0 || i>n)continue;
    const v=t.get(name([i,a,b])), w=t.get(name([n-i,c,e]));
    if(!v||!w)continue;const u=v*w*metric[i]*(i%2?-1n:1n);
    z.set(name([a,b,c,e]),u);
    zcross.set(name([a,c,b,e]),u);
  }
  eq(dot(z,z,4)*BigInt(d),norm*norm);
  const kappa=f(dot(z,zcross,4),norm*norm);
  // Independent Racah factorial evaluation of the equilateral tetrahedron.
  const fact=k=>{let y=1n;for(let i=2;i<=k;i++)y*=BigInt(i);return y;};
  let s=0n;
  for(let w=3*h;w<=4*h;w++){
    const den=fact(w-3*h)**4n*fact(4*h-w)**3n;
    const u=fact(w+1);eq(u%den,0n);s+=(w%2?-1n:1n)*u/den;
  }
  eq(str(kappa),str(f(s*fact(h)**6n,fact(3*h+1)**2n)));

  const a=mul(f(3,d),sub(f(1,d),mul(f(2),kappa)));
  const g1=f(d-4,d), m=f(6,d*(d-1)*(d-2)), sM=f(3*(d-2),d);
  const pH=div(a,g1), pR=add(m,div(sub(sub(f(9,d*d),a),mul(sM,m)),g1));
  const vH=f(d-3,2*d), vR=f(d+3,2*d), cH=div(pH,vH), cR=div(pR,vR);
  eq(cH[0]>0n&&cH[0]<=cH[1],true);eq(cR[0]>0n&&cR[0]<cR[1],true);
  if(n===6){eq(str(cH),'1/1');eq(str(cR),'1/25');}
  else eq(cH[0]<cH[1],true);
  const d0=BigInt(d);
  eq(str(sub(f(1),add(pH,pR))),str(f((d0-5n)*(d0-3n)*(d0+2n),d0*(d0-4n)*(d0-2n))));
  if(solve) {
    const X=product([[0,1,h],[1,2,h],[2,0,h],[3,4,h],[4,5,h],[5,3,h]]);
    const trans=(v,i,j)=>new Map([...v].map(([k,c])=>{
      const ni=Math.floor(k/powers[i])%d, nj=Math.floor(k/powers[j])%d;
      return [k+(nj-ni)*(powers[i]-powers[j]),c];
    }));
    const h6=new Map(), r6=new Map();
    times(h6,X,-3n);times(r6,X,9n);
    for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
      const Y=trans(X,i,j);times(h6,Y,-1n);times(r6,Y,1n);
    }
    const cols=[];
    for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
      const [a,b,c,e]=[0,1,2,3,4,5].filter(k=>k!==i&&k!==j);
      for(let k=0;k<=n;k++)cols.push(product([[i,j,n],[a,b,k],[c,e,k],[a,c,n-k],[b,e,n-k]]));
    }
    const rows=cols.length;cols.push(h6,r6);
    const W=new Map();
    for(const col of cols)for(const k of col.keys())if(!W.has(k))W.set(k,wt(k,6));
    const g=Array.from({length:cols.length},()=>Array(cols.length).fill(0n));
    for(let i=0;i<cols.length;i++)for(let j=i;j<cols.length;j++)g[i][j]=g[j][i]=dot(cols[i],cols[j],6,W);
    const nx=norm*norm*36n, nd=[g[rows][rows],g[rows+1][rows+1]];
    eq(str(f(nd[0],nx)),str(vH));eq(str(f(nd[1],nx)),str(vR));eq(g[rows][rows+1],0n);
    let prev=1n, i=0;
    for(;i<rows;i++){
      let k=i;while(k<rows&&g[k][k]===0n)k++;
      if(k===rows)break;
      if(k!==i){
        [g[i],g[k]]=[g[k],g[i]];
        for(const row of g)[row[i],row[k]]=[row[k],row[i]];
      }
      const pivot=g[i][i];eq(pivot>0n,true);
      for(let j=i+1;j<g.length;j++)for(let k=j;k<g.length;k++){
        const num=g[j][k]*pivot-g[j][i]*g[i][k];
        eq(num%prev,0n);g[k][j]=g[j][k]=num/prev;
      }
      prev=pivot;
    }
    eq(i,15*n-15);
    eq(str(sub(vH,f(g[rows][rows],prev*nx))),str(pH));
    eq(str(sub(vR,f(g[rows+1][rows+1],prev*nx))),str(pR));
    eq(g[rows][rows+1],0n);
  }
  return {n,d,kappa:str(kappa),projection21111:str(cH),projection222:str(cR),exactGramSolved:solve};
}
const out=[caseOf(6,true),caseOf(10,true),caseOf(14,false),caseOf(18,false),caseOf(22,false)];
console.log(JSON.stringify({checks,out}));
