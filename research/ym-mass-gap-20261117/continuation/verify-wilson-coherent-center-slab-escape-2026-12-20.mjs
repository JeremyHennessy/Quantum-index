// Exact finite sign replay of the native slab switch; run with node.
let count=0;const ok=x=>{if(!x)throw Error('check '+count);count++};
const L=4,T=6,V=L**3;
let seed=60813;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>24)&1};
const idx=(x,y,z)=>x%L+L*(y%L+L*(z%L));
const move=(x,i)=>idx(x%L+(i===0?1:0),Math.floor(x/L)%L+(i===1?1:0),Math.floor(x/(L*L))+(i===2?1:0));
const pl=(U,x,i,j)=>U[x*3+i]^U[move(x,i)*3+j]^U[move(x,j)*3+i]^U[x*3+j];
function sp(U){let out=0;for(let x=0;x<V;x++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)out+=1-2*pl(U,x,i,j);return out;}
const ones=()=>Array(3*V).fill(0);
const tp=(U,W,B)=>{let out=0;for(let x=0;x<V;x++)for(let i=0;i<3;i++)out+=1-2*(U[x*3+i]^W[x*3+i]^B[x]^B[move(x,i)]);return out;};
const xor=(u,s)=>u.map((x,i)=>x^s[i]);
for(let trial=0;trial<2000;trial++){
 const profiles=Array.from({length:T},()=>Array.from({length:3*V},rand));
 const time=Array.from({length:T-1},()=>Array.from({length:V},rand));
 const masks=[ones(),...Array.from({length:T-2},()=>Array.from({length:3*V},rand)),ones()];
 if(trial%2===0)for(let t=2;t<T-1;t++)masks[t]=masks[1];
 const flipped=profiles.map((p,t)=>xor(p,masks[t]));
 const original=xor(profiles[2],masks[2]);
 ok(xor(original,masks[2]).every((v,i)=>v===profiles[2][i]));
 for(let t=0;t<T;t++){
  let gain=0;
  for(let x=0;x<V;x++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(pl(masks[t],x,i,j))gain-=2*(1-2*pl(profiles[t],x,i,j));
  ok(sp(flipped[t])-sp(profiles[t])===gain);
 }
 for(let t=0;t<T-1;t++){
  const changed=xor(masks[t],masks[t+1]).reduce((a,b)=>a+b,0),diff=tp(flipped[t],flipped[t+1],time[t])-tp(profiles[t],profiles[t+1],time[t]);
  ok(Math.abs(diff)<=2*changed);if(!changed)ok(diff===0);
 }
}
const strip=ones();for(let x=0;x<V;x++)if(Math.floor(x/L)%L<2)strip[3*x]=1;
let neg=0;for(let x=0;x<V;x++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)neg+=pl(strip,x,i,j);
ok(neg===2*L*L);
for(let x=0;x<V;x++)for(let i=0;i<3;i++){
 let incident=0;for(let y=0;y<V;y++)for(let j=0;j<3;j++)for(let k=j+1;k<3;k++)if(pl(strip,y,j,k)&&((i===j&&(x===y||x===move(y,k)))||(i===k&&(x===y||x===move(y,j)))))incident++;
 ok(incident<=2);
}
console.log(count+' exact slab-switch checks');
