// Exact integer tensor checks for 4D Maxwell with c=(4*pi*pi)^(-1) factored out.
const ids=[0,1,2,3],eq=(a,b)=>+(a===b);
const pairs=ids.flatMap(a=>ids.filter(b=>b>a).map(b=>[a,b]));
// Third derivative of |x|^-2 at e0.
const t=(a,b,d)=>8*(eq(a,b)*eq(d,0)+eq(a,d)*eq(b,0)+eq(b,d)*eq(a,0))-48*eq(a,0)*eq(b,0)*eq(d,0);
const dC=(i,j,a,b,d)=>-eq(j,b)*t(d,i,a)+eq(j,a)*t(d,i,b)+eq(i,b)*t(d,j,a)-eq(i,a)*t(d,j,b);
let total=0;const hist={};
for(const [i,j] of pairs)for(const d of [i,j])for(const [a,b] of pairs){
 const c=dC(i,j,a,b,d);total+=c*c;hist[c]=(hist[c]||0)+1;
}
for(const j of ids)for(const [a,b] of pairs){
 const ward=ids.reduce((s,i)=>s+dC(i,j,a,b,i),0);
 if(ward!==0)throw Error('divergence Ward contact failed');
}
if(dC(0,1,0,1,0)!==16||total!==1152)throw Error(JSON.stringify({hist,total}));
console.log(JSON.stringify({hist,total,wick:2*total,wardChecks:24}));

// Full angular average using exact sphere moments: degree <=6, denominator 192.
const terms=(a,b,d)=>[[8*eq(a,b),[d]],[8*eq(a,d),[b]],[8*eq(b,d),[a]],[-48,[a,b,d]]].filter(([v])=>v);
const weighted=(c,ts)=>c?ts.map(([u,v])=>[u*c,v]):[];
const mon=m=>{
 const ct=ids.map(i=>m.filter(j=>i===j).length);
 if(ct.some(n=>n%2))return 0;
 let num=1,den=1;for(const n of ct)for(let v=n-1;v>0;v-=2)num*=v;
 for(let v=0;v<m.length/2;v++)den*=4+2*v;
 return (192/den)*num;
};
let ats=0;for(const [i,j] of pairs)for(const d of [i,j])for(const [a,b] of pairs){
 const ts=[...weighted(-eq(j,b),terms(d,i,a)),...weighted(eq(j,a),terms(d,i,b)),...weighted(eq(i,b),terms(d,j,a)),...weighted(-eq(i,a),terms(d,j,b))];
 for(const [c,ms]of ts)for(const [e,ns]of ts)ats+=c*e*mon([...ms,...ns]);
}
console.log(JSON.stringify({angularNumerator:2*ats,denominator:192,angularWick:2*ats/192}));

// Hypercubic invariance and evaluation of the three restrictions to the sphere.
for(const k of [1,2,3]){
 const n=ids.map(i=>+(i<k)), T=(a,b,d)=>8*k*(eq(a,b)*n[d]+eq(a,d)*n[b]+eq(b,d)*n[a])-48*n[a]*n[b]*n[d];
 let z=0;for(const [i,j] of pairs)for(const d of [i,j])for(const [a,b] of pairs)z+=(-eq(j,b)*T(d,i,a)+eq(j,a)*T(d,i,b)+eq(i,b)*T(d,j,a)-eq(i,a)*T(d,j,b))**2;
 if(z!==1152*k**3)throw Error('isotropic restriction '+k+' '+z);
 console.log(JSON.stringify({k,numerator:z,denominator:k**3}));
}
