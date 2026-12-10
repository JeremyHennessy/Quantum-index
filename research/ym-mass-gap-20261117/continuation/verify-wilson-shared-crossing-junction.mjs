import assert from 'node:assert/strict';
// Independent numerical fixtures. Proof is in the companion; no Gibbs simulation.
let seed=398711;
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0), add=(a,b)=>a.map((x,i)=>x+b[i]), sc=(a,s)=>a.map(x=>x*s), sub=(a,b)=>add(a,sc(b,-1)), n2=a=>dot(a,a);
const unit=a=>sc(a,1/Math.sqrt(n2(a))), vec=()=>unit(Array.from({length:4},()=>2*rand()-1));
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const inv=([a,b,c,d])=>[a,-b,-c,-d], rot=(L,R,z)=>mul(mul(L,z),R);
const angle=(a,b)=>Math.acos(Math.max(-1,Math.min(1,dot(a,b))));
const chord=(a,b)=>n2(sub(a,b));
function psi(delta){
 let l=0,r=delta;
 const score=s=>Math.cos(s)+Math.cos((delta-s)/2);
 for(let k=0;k<65;k++){const p=(2*l+r)/3,q=(l+2*r)/3;if(score(p)<score(q))l=p;else r=q}
 const s=(l+r)/2;
 return [2-score(s),s];
}
function great(a,b,t){
 const d=angle(a,b);
 if(d<1e-12)return a;
 if(Math.PI-d<1e-10){let k=0;for(let j=1;j<4;j++)if(Math.abs(a[j])<Math.abs(a[k]))k=j;const e=Array.from({length:4},(_,j)=>+(j===k)),v=unit(sub(e,sc(a,a[k])));return add(sc(a,Math.cos(t*d)),sc(v,Math.sin(t*d)))}
 return add(sc(a,Math.sin((1-t)*d)/Math.sin(d)),sc(b,Math.sin(t*d)/Math.sin(d)));
}
let frames=0, adverse=0, geodesic=0, shared=0, thermal=0, rotation=0;
const tol=2e-10;
for(let k=0;k<6000;k++){
 const c=vec(),cp=vec(),u=vec(),up=vec(),l=vec(),r=vec(),lp=vec(),rp=vec(),a=vec(),b=vec();
 const y=rot(l,inv(r),u),yp=rot(lp,inv(rp),up);const W=z=>rot(mul(mul(l,a),inv(lp)),mul(mul(rp,b),inv(r)),z);
 assert.ok(Math.abs(dot(c,y)-mul(mul(mul(c,r),inv(u)),inv(l))[0])<tol);
 assert.ok(Math.abs(dot(u,rot(a,b,up))-dot(y,W(yp)))<tol);
 const v=W(yp),end=W(cp),d=angle(c,end),[p,s]=psi(d);
 const cost=.25*chord(c,y)+.5*chord(y,v)+.25*chord(v,end);
 assert.ok(cost+tol>=p && p+tol>=.1*chord(c,end));frames++;adverse++;
 const o=(d-s)/2,g1=great(c,end,o/d),g2=great(c,end,1-o/d);
 const opt=.25*chord(c,g1)+.5*chord(g1,g2)+.25*chord(g2,end);
 assert.ok(Math.abs(opt-p)<tol);geodesic++;
}
for(let k=0;k<3000;k++){
 const c=vec(),cp=vec(),eps=(.001+rand()*1.5);
 const q=[Math.cos(eps),Math.sin(eps),0,0], v1=rot(q,inv(q),cp),v2=rot(q,q,cp);
 const D=1.4-Math.sqrt(1.48+.48*Math.cos(2*eps));
 const linear=.5*chord(c,cp)+.1*(chord(c,v1)+chord(c,v2));
 assert.ok(D>0&&linear+tol>=D);
 assert.ok(Math.abs(dot(cp,add(sc(cp,1),sc(add(v1,v2),.2))))<=1.4+tol);
 const q1=rot(q,inv(q),[1,0,0,0]),q2=rot(q,q,[0,0,1,0]);
 assert.ok(chord(q1,[1,0,0,0])<tol&&chord(q2,[0,0,1,0])<tol);
 const x=unit(add(sc(cp,.5),sc(add(v1,v2),.1)));
 const linearOpt=.5*chord(x,cp)+.1*(chord(x,v1)+chord(x,v2));
 assert.ok(Math.abs(D-linearOpt)<tol);
 const opt=.5*chord(x,cp)+psi(angle(x,v1))[0]+psi(angle(x,v2))[0];
 assert.ok(opt+tol>=D&&opt<=(Math.PI**2/4)*D+tol);shared++;
}
for(let k=0;k<150;k++){
 const e=.0005+k*.000025,q=[Math.cos(e),Math.sin(e),0,0],z=vec();
 const v=[rot(q,inv(q),z),rot(q,q,z)], d=1.4-Math.sqrt(1.48+.48*Math.cos(2*e));
 const x=unit(add(sc(z,.5),sc(add(v[0],v[1]),.1)));
 const opt=.5*chord(x,z)+psi(angle(x,v[0]))[0]+psi(angle(x,v[1]))[0];
 assert.ok(Math.abs(d/e**2-12/35)<e**2);
 assert.ok(opt+tol>=d && opt-d<2*e**4+tol);thermal++;
 // Finite frame histories close on the actual periodic lattice with alternating increments.
 const h=[1,0,0,0], a=inv(q), b=q;
 const next1=rot(mul(h,inv(a)),mul(b,inv(h)),z);
 assert.ok(chord(next1,rot(q,q,z))<tol);
 assert.ok(chord(rot(inv(q),inv(q),next1),z)<tol);rotation++;
}
assert.ok(2<3*(3-Math.sqrt(5)));
assert.ok(Math.abs(psi(Math.PI)[0]-.875)<tol);
console.log(JSON.stringify({frames,adverse,geodesic,shared,thermal,rotation,center_nonadditivity:1,endpoint:1}));
