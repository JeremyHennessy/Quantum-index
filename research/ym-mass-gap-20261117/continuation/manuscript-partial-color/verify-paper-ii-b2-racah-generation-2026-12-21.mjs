const all=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)all.push([i,j]);
const B2=all.filter(([i,j])=>i<2||(i===2&&(j===3||j===4)));
const rank=(M)=>{M=M.map(r=>r.slice());let k=0;const p=101;for(let c=0;c<M[0].length&&k<6;c++){let z=M.findIndex((r,i)=>i>=k&&r[c]);if(z<0)continue;[M[k],M[z]]=[M[z],M[k]];let w=1;while(M[k][c]*w%p!==1)w++;for(let i=k+1;i<6;i++){const a=M[i][c]*w%p;for(let j=c;j<M[i].length;j++)M[i][j]=(M[i][j]-a*M[k][j]+p*p)%p;}k++;}return k;};
const counts=Array(12).fill(0);let checks=0;
const ok=x=>{if(!x)throw Error('check '+(checks+1));checks++};
for(let mask=0;mask<2048;mask++){
 const N=B2.filter((_,i)=>mask&(1<<i));const E=all.filter(e=>!N.includes(e));
 const adj=Array.from({length:6},()=>[]);for(const [i,j] of E){adj[i].push(j);adj[j].push(i);}
 const c=Array(6).fill(-1);let g=0;
 for(let i=0;i<6;i++)if(c[i]<0){let bip=true;const Q=[i];c[i]=0;for(let x=0;x<Q.length;x++){const a=Q[x];for(const b of adj[a]){if(c[b]<0){c[b]=1-c[a];Q.push(b)}else if(c[a]===c[b])bip=false}}g+=Q.length-Number(bip);}
 const r=rank(Array.from({length:6},(_,i)=>E.map(e=>Number(e.includes(i)))));
 ok(r===g);if(r===E.length)counts[N.length]++;
}
ok(B2.length===11);
const ways=(D,k)=>{let a=[1];for(const d of D){const b=Array(a.length+d).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<=d;j++)b[i+j]+=a[i];a=b;}return a[k]||0;};
const inv=D=>{const i=D.reduce((a,b)=>a+b,0)/2;return ways(D,i)-ways(D,i-1)};
ok(inv([8,8,8,8,8,8])===369);
for(const [i,j] of B2){const D=Array(6).fill(8);D[i]-=7;D[j]-=7;ok(inv(D)===33)}
console.log(JSON.stringify({checks,counts}));
