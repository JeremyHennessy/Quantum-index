// Exact rational on-shell identities. Run: node verify-maxwell-hard-window-2026-12-18.mjs
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
class Q {
 constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error('zero d');if(d<0n){n=-n;d=-d;}const g=gcd(n,d);this.n=n/g;this.d=d/g;}
 a(q){return new Q(this.n*q.d+q.n*this.d,this.d*q.d);}
 s(q){return this.a(new Q(-q.n,q.d));}
 m(q){return new Q(this.n*q.n,this.d*q.d);}
 v(q){return new Q(this.n*q.d,this.d*q.n);}
 p(){return this.m(this);}
}
const I=n=>new Q(n);const one=I(1),two=I(2),four=I(4);let n=0;
const ck=(a,b)=>{if(a.n!==b.n||a.d!==b.d)throw Error('exact equality failed');++n;};
for(let ip=1;ip<=24;ip++)for(let iw=1;iw<=16;iw++)for(let ik=iw+1;ik<iw+2*ip;ik++) {
 const p=I(ip), w=I(iw), k=I(ik), q=p.a(w);
 const t=q.p().s(p.p()).s(k.p()).v(two.m(p).m(k));
 if(t.n<=-t.d||t.n>=t.d)throw Error('interior on-shell root');
 const c=p.a(k.m(t)).v(q);
 ck(c,q.p().a(p.p()).s(k.p()).v(two.m(p).m(q)));
 ck(one.s(c),k.p().s(w.p()).v(two.m(p).m(q)));
 const a=c.s(one), b=one.s(c);
 ck(a.p().a(b.p()),two.m(one.s(c).p()));
 ck(p.p().m(p).m(q).m(a.p().a(b.p())).m(q.v(p.m(k))),k.p().s(w.p()).p().v(two.m(k)));
}
for(let j=1;j<=16;j++){const eta=new Q(1n,2n**BigInt(j));const p=I(4),w=eta.m(new Q(3,4)),k=eta.m(I(2)),q=p.a(w);
 ck(k.p().s(w.p()).p().v(k),eta.m(eta).m(eta).m(I(4).s(new Q(9,16)).p()).v(I(2)));
 const m=I(3), E=I(5), Eq=E.a(w);
 const massiveRoot=Eq.p().s(m.p()).s(p.p()).s(k.p()).v(two.m(p).m(k));
 if(massiveRoot.n<=-massiveRoot.d||massiveRoot.n>=massiveRoot.d)throw Error('massive root');
 ck(p.p().v(E.m(Eq)).m(Eq.v(p.m(k))),p.v(k.m(E)));
}
console.log(n+' exact identities; all angular roots admitted');
