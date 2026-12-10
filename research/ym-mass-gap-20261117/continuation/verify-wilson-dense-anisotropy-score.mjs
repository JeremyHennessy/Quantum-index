import assert from 'node:assert/strict';

let exact=0, numeric=0;
const eq=(a,b)=>{assert.equal(a,b);exact++;};
const ck=q=>{assert.ok(q);numeric++;};
const close=(a,b,r)=>ck(Math.abs(a-b)<=r);
const mask=new Set(["0:1","2:6","3:11","4:12","5:7","8:10","9:13","14:15"]);
const code=x=>x.reduce((v,q,k)=>v+(q%2)*(1<<k),0);
function hit(x,i){const v=code(x),w=v^(1<<i);return Number(mask.has(Math.min(v,w)+":"+Math.max(v,w)));}
for(const sz of [[4,4,4,4],[4,6,4,8],[6,6,6,6]]){
  let volume=0, selected=0, faces=0;
  for(let j=0;j<sz[0]*sz[1]*sz[2]*sz[3];j++){
    let v=j,x=sz.map(z=>{const y=v%z;v=Math.floor(v/z);return y;});
    volume++;
    selected+=x.reduce((s,_,i)=>s+hit(x,i),0);
    for(let i=0;i<4;i++)for(let k=i+1;k<4;k++){
      const xi=x.slice(),xk=x.slice();
      xi[i]=(xi[i]+1)%sz[i];xk[k]=(xk[k]+1)%sz[k];
      eq(hit(x,i)+hit(xi,k)+hit(xk,i)+hit(x,k),1);faces++;
    }
  }
  eq(selected,volume);eq(faces,6*volume);
}
// The odd-period variant removes only selected links in the crossing stars,
// never a Wilson plaquette. Every nonboundary plaquette still has one hit.
for(const sz of [[4,5,5,6],[5,5,5,5],[6,7,8,5]]){
  const volume=sz.reduce((a,b)=>a*b,1),faces=[];
  const id=x=>x.reduce((v,p,i)=>v*sz[i]+p,0);
  const key=(x,i)=>id(x)*4+i;
  const remove=new Set();
  for(let u0=0;u0<volume;u0++){
    let v=u0,x=new Array(4);
    for(let i=3;i>=0;i--){x[i]=v%sz[i];v=Math.floor(v/sz[i]);}
    for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
      const a=x.slice(),b=x.slice();a[i]=(a[i]+1)%sz[i];b[j]=(b[j]+1)%sz[j];
      const edges=[[x,i],[a,j],[b,i],[x,j]];
      const wraps=x[i]===sz[i]-1||x[j]===sz[j]-1;
      const interior=x.every((p,j)=>p>=1&&p<sz[j]-2);
      if(wraps)for(const [y,k] of edges)remove.add(key(y,k));
      faces.push({edges,interior,wraps});
    }
  }
  for(const {edges,interior,wraps} of faces){
    const count=edges.reduce((z,[x,k])=>z+Number(!remove.has(key(x,k)))*hit(x,k),0);
    eq(count<=1,true);
    if(interior)eq(count,1);
    if(wraps)eq(count,0);
  }
}
let seed=40119;
const u=()=>{seed=(1664525*seed+1013904223)>>>0;return seed;};
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
const dot=(a,b)=>a.reduce((z,x,k)=>z+x*b[k],0n);
const add=(a,b)=>a.map((x,k)=>x+b[k]);
const diff=(a,b)=>a.map((x,k)=>x-b[k]);
for(let sample=0;sample<800;sample++){
  const q=Array.from({length:6},()=>{
    const v=Array.from({length:3},()=>BigInt(u()%19-9)),t=dot(v,v);
    return {num:[1n-t,...v.map(x=>2n*x)],den:1n+t};
  });
  const D=q.reduce((s,r)=>s*r.den/gcd(s,r.den),1n);
  const p=q.map(({num,den})=>num.map(x=>x*(D/den)));
  const B=p.reduce(add,[0n,0n,0n,0n]);let c=0n;
  const a=Array.from({length:6},()=>BigInt(u()%25-12)),aSum=a.reduce((x,y)=>x+y,0n);
  const a0=a.map(x=>6n*x-aSum);
  const A=p.reduce((s,x,k)=>add(s,x.map(t=>t*a0[k])),[0n,0n,0n,0n]);let cost=0n;
  for(let i=0;i<6;i++){
    eq(dot(p[i],p[i]),D*D);
    for(let j=i+1;j<6;j++){
      const z=diff(p[i],p[j]);const y=dot(z,z);c+=y;cost+=(a0[i]+a0[j])*y;
      const vi=diff(p[0],p[i]),vj=diff(p[0],p[j]);
      eq(y<=2n*(dot(vi,vi)+dot(vj,vj)),true);
    }
  }
  eq(dot(B,B)+c,36n*D*D);
  eq(2n*dot(A,B)+cost,0n);
}
function moment(x){
  const n=3072, e=Math.min(10,Math.sqrt(2*x)), step=e/n;
  const sum=[0,0,0];
  for(let i=1;i<=n;i++){
    const y=step*i,u=y*y, m=(i===n?1:i%2?4:2)*2*u*Math.exp(-u)*Math.sqrt(Math.max(0,1-u/(2*x)));
    sum[0]+=m;sum[1]+=m*u;sum[2]+=m*u*u;
  }
  const eu=sum[1]/sum[0], v=sum[2]/sum[0]-eu*eu;
  return {m:1-eu/x,eu,v,radialVariance:v/(x*x),logz:x-1.5*Math.log(x)+Math.log(sum[0]*step/3)};
}
for(const beta of [12,20,40,80,160,320,640,1280]){
  for(const R of [3,4,5.75,6]){
    const p=moment(beta*R),x=beta*R;
    close(p.eu,1.5-3/(8*x),1/x**2);
    close(p.v,1.5-3/(4*x),3/x**2);
    close(x*(p.eu-p.v),3/8,4/x);
  }
  // Deterministic retained exterior: one staple turned, five unchanged.
  const c=2, R=6-c/beta, z=(R*R-26)/10;
  const A0n=20*(z-1)/R; // a_bal=(5,-1,-1,-1,-1,-1)
  close(A0n, -4*c/beta, 3*c*c/(beta*beta));
  const mR=moment(beta*R),m6=moment(6*beta);
  const exactUniform=R*(1-mR.m)-6*(1-m6.m);
  const balanced=-(mR.m-m6.m)*A0n;
  close(beta**3*exactUniform,-c/96,.06/beta+2e-9);
  ck(Math.abs(balanced)<=c*c/beta**3);
}
console.log(JSON.stringify({exact,numeric}));
