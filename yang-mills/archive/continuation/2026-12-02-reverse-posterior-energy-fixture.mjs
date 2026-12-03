// Direct finite reverse posterior; verify cross innovations and variance budget.
const T=[[[.7,.1,.2],[.1,.5,.4],[.3,.6,.1]],[[.4,.2,.4],[.2,.3,.5],[.6,.1,.3]],
[[.2,.45,.35],[.7,.1,.2],[.5,.4,.1]],[[.6,.2,.2],[.4,.3,.3],[.2,.6,.2]]];
const rows=[];
function rec(st,p){const j=st.length-1;if(j===4){rows.push({st,p});return;}
 for(let x=0;x<3;x++)rec([...st,x],p*T[j][st[j]][x]);}
for(let x=0;x<3;x++)rec([x],[.27,.41,.32][x]);
const E=fn=>rows.reduce((s,r)=>s+r.p*fn(r.st),0), F0=[1,-1,3], G0=[-2,1,4];
const fs=E(s=>F0[s[0]]),gs=E(s=>G0[s[0]]);
let checks=0;
const assert=(a,b)=>{if(Math.abs(a-b)>1e-12)throw Error("tower identity");checks++;};
const cond=(j,vals)=>Array.from({length:3},(_,x)=>E(s=>s[j]===x?vals[s[0]]:0)/E(s=>s[j]===x?1:0));
const F=Array.from({length:5},(_,j)=>cond(j,F0.map(x=>x-fs)));
const G=Array.from({length:5},(_,j)=>cond(j,G0.map(x=>x-gs)));
const inc=(Q,j,s)=>Q[j][s[j]]-Q[j+1][s[j+1]];
let mixed=0,energy=0;
for(let j=0;j<4;j++){
 const term=E(s=>inc(F,j,s)*inc(G,j,s));mixed+=term;
 assert(term,E(s=>F[j][s[j]]*G[j][s[j]]-F[j+1][s[j+1]]*G[j+1][s[j+1]]));
 energy+=E(s=>inc(F,j,s)**2);
 for(let k=j+1;k<4;k++)assert(E(s=>inc(F,j,s)*inc(G,k,s)),0);
}
assert(mixed+E(s=>F[4][s[4]]*G[4][s[4]]),E(s=>(F0[s[0]]-fs)*(G0[s[0]]-gs)));
assert(energy+E(s=>F[4][s[4]]**2),E(s=>(F0[s[0]]-fs)**2));
console.log(rows.length+" weighted histories, "+checks+" tower identities passed.");
