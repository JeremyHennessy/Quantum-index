// Exact quaternion/curl/topological and finite sector algebra checks.
const A=(p,msg)=>{if(!p)throw Error(msg)};
function qmul(x,y){const a=x&3,b=y&3;let s=(x>>2)^(y>>2);
 if(!a||!b)return (a|b)|(s<<2);
 if(a===b)return (s^1)<<2;
 if(!((a===1&&b===2)||(a===2&&b===3)||(a===3&&b===1)))s^=1;
 return (6-a-b)|(s<<2);
}
const inv=x=>x^(x&3?4:0),comm=(x,y)=>qmul(qmul(qmul(x,y),inv(x)),inv(y));
const pairs=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)pairs.push([i,j]);
const grids=[[2,2,2,2],[3,2,4,3],[4,4,4,4],[4,3,2,2]];
let geometry=0,classified=0,curl=0,shells=0,sectors=0;
function visit(L,fun,i=0,a=[]){if(i===L.length){fun(a.slice());return}for(let z=0;z<L[i];z++){a[i]=z;visit(L,fun,i+1,a)}}
const P=97,mod=x=>((x%P)+P)%P;
function pow(x,n){let a=1;while(n){if(n&1)a=mod(a*x);x=mod(x*x);n>>=1}return a}
A(pow(5,48)===96&&pow(5,32)!==1,"primitive root");
function rank(m){let k=0;for(let j=0;j<m[0].length;j++){let i=k;while(i<m.length&&m[i][j]===0)i++;if(i===m.length)continue;
 [m[i],m[k]]=[m[k],m[i]];const h=pow(m[k][j],P-2);for(let x=j;x<m[k].length;x++)m[k][x]=mod(m[k][x]*h);
 for(let y=k+1;y<m.length;y++){const c=m[y][j];for(let x=j;x<m[k].length;x++)m[y][x]=mod(m[y][x]-c*m[k][x]);}k++;}return k}
const bits=n=>[0,1,2].map(i=>(n>>i)&1);
for(let z=1;z<8;z++){
 const b=bits(z), Q=[1,...b.map(x=>x?3:0)];let count=0;
 visit([8,8,8,8],x=>{if(pairs.every(([i,j])=>comm(x[i],x[j])===(i===0&&b[j-1]?4:0))){
   A(comm(x[0],x[1+b.indexOf(1)])===4,"noncommuting twist");
   const axes=x.map(v=>v&3);A(axes[0]&&axes[1+b.indexOf(1)]&&axes[0]!==axes[1+b.indexOf(1)],"orthogonal pair");
   for(let j=0;j<3;j++)A(axes[j+1]===(b[j]?axes[1+b.indexOf(1)]:0),"spatial residual signs");count++;
 }});
 A(count===96,"finite Q8 flat orbit count");classified+=count;
 for(const L of grids){
  const inc=(x,i)=>x.map((v,j)=>i===j?(v+1)%L[i]:v);
  const link=(x,i)=>x[i]===L[i]-1?Q[i]:0;
  visit(L,x=>{for(const[i,j] of pairs){
   const value=qmul(qmul(qmul(link(x,i),link(inc(x,i),j)),inv(link(inc(x,j),i))),inv(link(x,j)));
   A(value===(i===0&&b[j-1]&&x[i]===L[i]-1&&x[j]===L[j]-1?4:0),"literal twisted face");geometry++;
  }});
  for(let axis=1;axis<=3;axis++){
   const sign=Q.map(x=>(x===0||x===axis)?0:1);A(sign.includes(1),"no invariant color");
   visit(L,k=>{const w=k.map((v,i)=>mod(pow(5,(96/(2*L[i]))*(2*v+sign[i]))-1));
    A(w.some(x=>x),"twisted zero mode would survive");
    const m=pairs.map(([i,j])=>[0,1,2,3].map(h=>h===j?w[i]:h===i?mod(-w[j]):0));
    A(m.every(r=>mod(r.reduce((s,x,i)=>s+x*w[i],0))===0),"curl of gradient");
    A(rank(m)===3,"exact rank for character");curl++;
   });
  }
 }
}
for(let k=4;k<=100;k++)for(let j=1;j<=k-2;j++){
 // beta=2^(4k), dyadic r=2^(-j), v~2^(-2k+j);
 // radial shell volume t^4 * polar jacobian r^2 * six transverse widths.
 A(-4*j-2*j+6*(-2*k+j)===-12*k,"every disjoint shell carries the same beta^-3");
 A(-2*k+j<=-j && -j-2*k+j===-2*k,"uniform cross-product cutoff");shells++;
}
function parity(x){return (bits(x).reduce((s,t)=>s+t,0))&1}
for(let t=1;t<=300;t++){
 // q-scaled sector weights integers, mean contrasts weighted zero.
 const p=Array.from({length:8},(_,i)=>BigInt(80+((t+17*i)%23)-11));
 const g=Array.from({length:8},(_,i)=>BigInt(((t*(i+2)+3*i)%29)-14));g[0]-=g.reduce((a,b)=>a+b,0n);
 const Q=p.reduce((a,b)=>a+b,0n);A(p.every(x=>16n*x>=Q),"p fluctuation envelope");
 const eta=Array.from({length:8},(_,z)=>g.reduce((s,x,i)=>s+(parity(z&i)?-x:x),0n));
 A(!eta[0]&&eta.reduce((s,x)=>s+x*x,0n)===8n*g.reduce((s,x)=>s+x*x,0n),"unnormalized Walsh Parseval");
 let den=p.reduce((a,b)=>a*b,1n), v=g.reduce((s,x,i)=>s+Q*x*x*(den/p[i]),0n);
 A(v<=2n*den*eta.reduce((s,x)=>s+x*x,0n),"between-flux bound");
 sectors++;
}
console.log(JSON.stringify({geometry,classified,curl,shells,sectors}));
