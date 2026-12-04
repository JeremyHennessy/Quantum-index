const run=()=>{
// Closed paths on a cubic lattice: only elementary plaquettes are
// nontrivial at length four; sign-aware sorting preserves endpoint and costs
// at most n(n-1)/2 adjacent inter-axis swaps.
let exact=0,numerical=0;
const check=(x)=>{if(!x)throw Error("geometry "+exact);exact++};
const steps=[1,-1,2,-2,3,-3];
const L=7;const vkey=(p)=>p.join(",");
const path=(s)=>{const pts=[[0,0,0]];for(const q of s){const a=pts[pts.length-1].slice();a[Math.abs(q)-1]+=Math.sign(q);pts.push(a);}return pts};
const closed=(s)=>path(s).at(-1).every(x=>x===0);
const counts={};
function it(n,s=[]){if(s.length<n){for(const q of steps)it(n,[...s,q]);return}
 if(!closed(s))return;
 const p=path(s),a=s.slice();let k=0;
 for(let i=1;i<a.length;i++)for(let j=i;j>0&&Math.abs(a[j])<Math.abs(a[j-1]);j--){[a[j-1],a[j]]=[a[j],a[j-1]];k++}
 check(k<=n*(n-1)/2&&closed(a));
 if(n===4){if(new Set(p.slice(0,-1).map(vkey)).size<4)return;
 const key=p.slice(0,-1).map(vkey).sort().join("|");counts[key]=(counts[key]||0)+1;}
}
for(const n of [0,2,4,6,8])it(n);
check(Object.keys(counts).length===12);
for(const k of Object.keys(counts))check(counts[k]===2);
// Direct numerical summation checks for the uniform contractible remainder envelope.
for(const R of [12,24,48,96])for(const d of [2,3]){let a=0;
 for(let n=6;n<=1000;n+=2)a+=(2*d)**6/R**2*(2*d/R)**(n-6)*n**3;
 if(!(a*R**2<=3e7))throw Error("tail");numerical++;
}
return {exact,numerical,plaquetteTypes:Object.keys(counts).length};
};
console.log(run());
