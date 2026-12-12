// Original labelled Segre quotient: exact integer/rational ranks, not modular agreement.
const Z=0n,O=1n,B=32,W=[1,32,1024,32768,1048576],id=new Map([[0,O]]);
const X=W.map(w=>new Map([[w,O]]));
const check=(q,msg)=>{if(!q)throw Error(msg)};
const digit=(k,i)=>Math.floor(k/W[i])%B;
const enc=a=>a.reduce((s,x,i)=>s+x*W[i],0);
const mon=(n)=>{const out=[];function go(i,r,m){if(i===4){out.push(m+r*W[i]);return}for(let j=0;j<=r;j++)go(i+1,r-j,m+j*W[i]);}if(n>=0)go(0,n,0);return out;};
const max=A=>{let t=-1;for(const k of A.keys())if(k>t)t=k;return t;};
function add(A,B,s=O){for(const[k,v]of B){const x=(A.get(k)||Z)+s*v;if(x===Z)A.delete(k);else A.set(k,x);}return A;}
function mul(A,B){const R=new Map();for(const[i,u]of A)for(const[j,v]of B){const k=i+j,x=(R.get(k)||Z)+u*v;if(x===Z)R.delete(k);else R.set(k,x);}return R;}
const scale=(A,b)=>new Map([...A].map(([i,x])=>[i,x*b]).filter(([i,x])=>x));
const powers=(a,n)=>{const p=[id];for(let i=0;i<n;i++)p.push(mul(p[i],a));return p;};
const Fdata=[[[2,0,0,1,0],1],[[1,1,0,1,0],1],[[0,1,1,0,1],-1],[[1,0,1,1,0],1],[[1,0,0,1,1],1],[[1,0,0,2,0],1]];
const F=new Map(Fdata.map(([j,x])=>[enc(j),BigInt(x)])),L=max(F);
check(F.get(L)===O,"monic Segre relation");
const cubicTail=[...F].filter(([k])=>k!==L).map(([k,x])=>[k,-x]);
const divides=(k,t)=>W.every((_,i)=>digit(k,i)<=digit(t,i));
const powerCache=new Map();
function redmon(m){if(!divides(L,m))return new Map([[m,O]]);if(powerCache.has(m))return powerCache.get(m);
 const q=new Map();for(const[i,x]of cubicTail)add(q,redmon(m-L+i),x);powerCache.set(m,q);return q;}
const reduce=A=>{const f=new Map();for(const[m,x]of A)add(f,redmon(m),x);return f;};
const lin=is=>new Map(is.map(i=>[W[i],O]));
const planes=[
 ["01",[0],[0,1]],["02",[0,2],[0,1,2,3]],["03",[2],[0,1,2,3,4]],["04",[2,3],[0,2,3,4]],["05",[3],[3,4]],
 ["12",[2],[2,3]],["13",[0,2],[0,2,3,4]],["14",[0,1,2,3],[0,1,2,3,4]],["15",[1,3],[0,1,3,4]],["23",[0],[0,4]]
];
const pairings=(L)=>L.length?L.slice(1).flatMap((x,j)=>pairings(L.slice(1,j+1).concat(L.slice(j+2))).map(m=>[[L[0],x],...m])):[[]];
const sx=[new Map(),id,id,id,id,id], sy=[id,new Map(),id,...X.slice(0,3)];
const signature=A=>[...A].sort(([a],[b])=>a-b).map(([i,x])=>i+":"+x).join(",");
const bracket=(i,j)=>add(mul(sx[i],sy[j]),mul(sx[j],sy[i]),-O);
const evalM=m=>m.reduce((p,[i,j])=>mul(p,bracket(i,j)),id);
const pairBasis=[[[0,1],[2,3],[4,5]],[[0,1],[2,5],[3,4]],[[0,3],[1,2],[4,5]],[[0,5],[1,2],[3,4]],[[0,5],[1,4],[2,3]]];
const target=pairBasis.map(evalM),all=pairings([0,1,2,3,4,5]);
function subst(A){const C=new Map();for(const[m,x]of A){let f=id;for(let i=0;i<5;i++)for(let j=0;j<digit(m,i);j++)f=mul(f,target[i]);add(C,f,x)}return C;}
check(subst(F).size===0,"literal integral cubic in original bracket coordinates");
for(const [e,a,b] of planes){
 const ims=new Set(all.filter(m=>m.some(([i,j])=>""+i+j===e)).map(m=>signature(evalM(m))));
 const aa=signature(subst(lin(a))),bb=signature(subst(lin(b)));
 check(aa!==bb&&ims.has(aa)&&ims.has(bb),"labelled plane "+e);
}
function gcd(a,b){if(a<Z)a=-a;if(b<Z)b=-b;while(b){let r=a%b;a=b;b=r;}return a;}
function prim(A){let g=Z;for(const x of A.values()){g=gcd(g,x);if(g===O)break;}if(g>O)for(const[k,x]of A)A.set(k,x/g);return A;}
function rank(n,q,modes=planes){
 let rr=0,reductions=0,maxTerms=0,cols=0,maxBits=0;
 const mat=new Map(),monomials=mon(q).filter(x=>!divides(L,x));
 for(const [e,aa,bb] of modes){
  const u=powers(lin(aa),n-q),v=powers(lin(bb),n-q);
  for(let j=0;j<=n-q;j++){const gen=mul(u[j],v[n-q-j]);
   for(const z of monomials) {
    cols++;let r=reduce(new Map([...gen].map(([k,x])=>[k+z,x])));
    while(r.size){
     const l=max(r);maxTerms=Math.max(maxTerms,r.size);
     const x=r.get(l),row=mat.get(l);
     if(!row){r=prim(r);if(r.get(l)<Z)r=scale(r,-O);mat.set(l,r);rr++;maxBits=Math.max(maxBits,r.get(l).toString(2).length);break}
     const y=row.get(l),g=gcd(x,y);r=add(scale(r,y/g),row,-x/g);prim(r);reductions++;
    }
   }
  }
 }
 const ambient=mon(n).filter(x=>!divides(L,x)).length;
 check(ambient===((n+1)**3+n+1)/2,"ambient degree");
 return {n,q,ambient,rank:rr,survives:ambient-rr,cols,reductions,maxTerms,maxBits};
}
const cases=[[1,0],[2,0],[3,0],[4,0],[3,1],[4,1],[5,1],[6,1],[7,1],[8,1],[5,2],[6,2],[7,2],[8,2],[9,2],[10,2],[11,2]];
const out=cases.map(([n,q])=>rank(n,q));
const expected=[5,15,24,35,34,64,111,153,198,238,111,175,260,369,472,576,667];
check(out.every((a,i)=>a.rank===expected[i]),"characteristic-zero rank table");
const cuts=[["02"],["04"],["01"],["23"],["01","23"]];
const expectedSub=[547,551,508,554,467];
const sub=cuts.map((keys,i)=>{
 const f=rank(10,2,planes.filter(([e])=>!keys.includes(e)));
 check(f.rank===expectedSub[i],"exact characteristic-zero subfamily "+keys.join(","));
 return {removed:keys,...f};
});
console.log({out,sub});