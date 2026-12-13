// Genuine link-incidence checks; finite exact replica and thermal-spectral controls.
const need=(b,m)=>{if(!b)throw Error(m)};
let geometry=0,symbol=0,cycles=0,thermal=0;
function tuple(z,L){return L.map(n=>{const a=z%n;z=Math.floor(z/n);return a})}
function plus(x,d,L){return x.map((a,i)=>i!==d?a:(a+1)%L[i])}
for(const L of [[4,4,4,4],[6,4,4,8],[8,8,6,6]])for(let i=0;i<3;i++)for(let s=0;s<2;s++)for(let t=0;t<2;t++){
 const pick=(u,d)=>d===i&&u.filter((_,j)=>j<3&&j!==i).reduce((a,b)=>a+b,0)%2===s;
 for(let z=0;z<L.reduce((a,b)=>a*b,1);z++){
  const x=tuple(z,L);
  for(let j=0;j<4;j++)for(let k=j+1;k<4;k++){
   const b=[[x,j],[plus(x,j,L),k],[plus(x,k,L),j],[x,k]];
   const S=b.filter(([u,d])=>pick(u,d)),U=S.filter(([u])=>u[3]%2===t);
   need(U.length<=1,"independent checkerboard");if(S.length===2)need(k===3&&j===i&&S[0][0].slice(0,3).join()==S[1][0].slice(0,3).join(),"one same-cycle temporal plaquette");
   geometry++;
  }
 }
}
for(let L=4;L<=28;L+=2)for(let x=-Math.floor(L/6);x<=Math.floor(L/6);x++)for(let y=-Math.floor(L/6);y<=Math.floor(L/6);y++)for(let z=-Math.floor(L/6);z<=Math.floor(L/6);z++)for(let t=0;t<12;t++){
 const [a,b,c]=[x,y,z].map(k=>2*Math.PI*k/L);
 const r=2+Math.cos(b)+Math.cos(c)-(1+Math.cos(2*Math.PI*t/12));
 need(Math.abs(Math.cos(a/2))*r>=Math.sqrt(3)/2-1e-12,"signed low-spatial symbol floor");symbol++;
}
const graph=(n,o,A,B)=>{const seen=new Set(A),q=[...A];while(q.length){const i=q.pop();for(const [edge,j] of [[i,(i+1)%n],[(i+n-1)%n,(i+n-1)%n]])if(o>>edge&1&&!seen.has(j)){seen.add(j);q.push(j)}}return B.some(j=>seen.has(j))};
for(let n of [4,5,6])for(let seed=0;seed<5;seed++){
 let a=0n,b=0n;
 const A=[0,1],B=[2,3];
 const spin=(x,i)=>(x>>i)&1;
 const f=(x)=>BigInt(3*spin(x,0)*spin(x,1)+spin(x,1)-spin(x,0));
 const g=(x)=>BigInt(spin(x,2)+2*spin(x,3)-4*spin(x,2)*spin(x,3));
 const K=(i,u,v)=>BigInt(1+(seed+3*i+u+2*v+(u+1)*(v+2))%5);
 for(let x=0;x<(1<<n);x++)for(let y=0;y<(1<<n);y++){
  const diff=(f(x)-f(y))*(g(x)-g(y));if(diff===0n)continue;
  const closed=[],open=[];let onsite=1n,original=1n;
  for(let i=0;i<n;i++){
   const j=(i+1)%n,u=spin(x,i),v=spin(x,j),w=spin(y,i),z=spin(y,j);
   const S=K(i,u,v)*K(i,w,z),C=K(i,u,z)*K(i,w,v);
   original*=S;closed.push(S<C?S:C);open.push(S>C?S-C:0n);
   onsite*=BigInt(1+(i+seed+u)%3)*BigInt(1+(i+seed+w)%3);
  }
  a+=diff*onsite*original;
  for(let o=0;o<(1<<n);o++){
   if(!graph(n,o,A,B))continue;
   let W=1n;for(let i=0;i<n;i++)W*=o>>i&1?open[i]:closed[i];
   b+=diff*onsite*W;
  }
 }
 need(a===b,"two-site union-of-components exact expectation");cycles++;
}
for(let n=4;n<=68;n+=2)for(let x of [.0001,.01,.1,.8,2,5]){
 const e=Math.exp(-x);let s=0;
 for(let r=0;r<n;r++)s+=(r%2?-1:1)*(Math.pow(e,r)+Math.pow(e,n-r));
 need(Math.abs(s-(-Math.expm1(-n*x))*Math.tanh(x/2))<2e-13,"original-period Nyquist kernel");thermal++;
}
console.log(JSON.stringify({linkPlaquetteGeometry:geometry,signedSymbolCases:symbol,exactBigIntPairSupportReplicaCases:cycles,nyquistCases:thermal}));
