// Node >=18: no dependencies. Six true carriers; dimensions alone don't prove rank.
const edges=['Xa','Ya','Xb','Yb','Xc','Yc','Xd','Yd','ab','ac','XY'];
const slots=[...'XYabcd'];
function matchings(i=0,used=new Set(),m=[]){
 if(i===edges.length)return [m];
 const [u,v]=edges[i],out=matchings(i+1,used,m);
 return used.has(u)||used.has(v)?out:out.concat(matchings(i+1,new Set([...used,u,v]),[...m,edges[i]]));
}
const match=matchings(), counts=[0,0,0,0];
for(const m of match)counts[m.length]++;
function check(x,n){if(!x)throw Error(n);}
check(counts.join()==='1,11,22,4','literal matching count');
function pop(x){let n=0;for(;x;x&=x-1)n++;return n;}
const sign=i=>i%2?-1n:1n;
const max=(x,y)=>x>y?x:y;
const addVec=(v,w,s)=>v.map((x,i)=>x+s*w[i]);
function degree(n,d,e,m,q){const w={X:n,Y:n,a:n+2n*d,b:n,c:n,d:n+2n*e};
 for(const [u,v] of m){const p=n-q+((u==='a'||v==='a')?d:0n)+((u==='d'||v==='d')?e:0n);w[u]-=p;w[v]-=p;}
 return slots.map(c=>w[c]);
}
function dimCube(r){let caps=r.map(x=>x+1n),H=caps.reduce((a,b)=>a+b)/2n,z=0n;
 for(let S=0;S<64;S++){let t=H;for(let i=0;i<6;i++)if(S>>i&1)t-=caps[i];if(t>0n)z+=sign(pop(S))*(t-t**3n);}
 check(z%12n===0n,'singlet integrality');return z/12n;
}
// Separate dynamic Clebsch-Gordan weight strings; no alternating binomial formula.
const memo=new Map();
function cg(R){const r=R.map(Number).sort((a,b)=>b-a),k=r.join();if(memo.has(k))return memo.get(k);
 let v=[1n];for(const l of r){const p=[0n,0n];for(let i=0;i<v.length;i++)p.push(p[i]+v[i]);const f=Array(v.length+l).fill(0n);
  for(let j=0;j<f.length;j++){let lo=Math.abs(l-j),hi=Math.min(l+j,v.length-1);if(lo<=hi){hi-=((hi-lo)&1);f[j]=p[hi+2]-p[lo];}}
  v=f;
 }memo.set(k,v[0]);return v[0];
}
let grades=0,terms=0;
for(let n=8n;n<=63n;n++){const q=n/8n;
 for(let d=0n;d<=q;d++)for(let e=0n;e<=q;e++){
  let a=0n,b=0n;
  for(const m of match){let r=degree(n,d,e,m,q),x=dimCube(r),y=cg(r);
   check(x===y,'independent Clebsch-Gordan multiplicities');a+=sign(m.length)*x;b+=sign(m.length)*y;terms++;
  }
  check(a===b&&a>0n&&a<=dimCube(degree(n,d,e,[],q)),'quotient');grades++;
 }
}
function agg(ms){const O=new Map();
 for(const m of ms){
  const d=[[8,0,0],[8,0,0],[8,2,0],[8,0,0],[8,0,0],[8,0,2]];
  for(const [u,v] of m){const w=[7,+(u==='a'||v==='a'),+(u==='d'||v==='d')];
   for(const i of [u,v]){let j=slots.indexOf(i);d[j]=addVec(d[j],w,-1);}
  }
  const H=d.reduce((s,x)=>addVec(s,x,1),[0,0,0]).map(x=>x/2);
  for(let k=0;k<64;k++){let L=H;for(let i=0;i<6;i++)if(k>>i&1)L=addVec(L,d[i],-1);
    let key=L.join();O.set(key,(O.get(key)||0n)+sign(pop(k)+m.length));
  }
 }return [...O].filter(([,v])=>v);
}
const mono=(a,b,c)=>new Map([[16*a+b,BigInt(c)]]);
function add(a,b,c=1n){const r=new Map(a);for(const[k,x]of b){const y=(r.get(k)||0n)+c*x;if(y)r.set(k,y);else r.delete(k);}return r;}
function mul(a,b){let p=new Map();for(const[i,x]of a)for(const[j,y]of b)p=add(p,new Map([[i+j,x*y]]));return p;}
function pow(a,n){let r=mono(0,0,1);for(let i=0;i<n;i++)r=mul(r,a);return r;}
const sum=l=>l.reduce((p,[i,j,c])=>add(p,mono(i,j,c)),new Map());
const aff=(a,b,c)=>sum([[0,0,a],[1,0,b],[0,1,c]]);
function deriv(a,j){let p=new Map();for(let[k,x]of a){const n=j?k%16:k>>4;if(n)p.set(k-(j?1:16),x*BigInt(n));}return p;}
function eq(a,b){return add(a,b,-1n).size===0;}
const F0=sum([[0,0,2239],[1,0,327],[0,1,315],[2,0,165],[1,1,114],[0,2,9],[3,0,1],[2,1,27],[1,2,15],[0,3,13]]);
const D0=sum([[0,0,3072],[1,0,384],[0,1,384],[2,0,-144],[1,1,96],[0,2,-144],[3,0,2],[2,1,6],[1,2,6],[0,3,2]]);
function group(ms,ordinary,expectedCross){const data=agg(ms);let p=new Map(),cross=[];
 for(const [k,w] of data){const[a,b,c]=k.split(',').map(Number);const lo=a+Math.min(0,b)+Math.min(0,c),hi=a+Math.max(0,b)+Math.max(0,c);
  if(lo>=0)p=add(p,pow(aff(a,b,c),3),-w);else if(hi>0)cross.push(k+':'+w);}
 check(eq(p,ordinary)&&cross.sort().join('|')===expectedCross.sort().join('|'),'symbolic chambers');return data.length;
}
const affineTypes=[group(match,F0,['0,-1,1:-12','0,1,-1:-12','-1,1,1:5','1,-1,-1:5']),group([[]],D0,['0,-1,1:-6','0,1,-1:-6'])];
const tri=[[[0,0],[2,0],[1,1]],[[0,0],[0,2],[1,1]],[[2,2],[2,0],[1,1]],[[2,2],[0,2],[1,1]]];
function fall(a,b){let r=1n;for(let i=0;i<b;i++)r*=BigInt(a-i);return r;}
const mins=[];let coefficients=0;
for(let i=0;i<tri.length;i++){const sx=i%2?-1:1,sy=i<2?-1:1;
 const h=pow(aff(0,sx,-sx),3),k=pow(aff(-sy,sy,sy),3),
       F=add(add(F0,h,12n),k,-5n),D=add(D0,h,6n);
 const [[x,y],[bx,by],[cx,cy]]=tri[i],X=aff(x,bx-x,cx-x),Y=aff(y,by-y,cy-y);
 for(let j=0;j<2;j++){
  let t=add(mul(deriv(F,j),D),mul(F,deriv(D,j)),-1n),p=new Map();
  for(const [k,w]of t){let a=k>>4,b=k%16;check(a+b<=5,'derivative degree');p=add(p,mul(pow(X,a),pow(Y,b)),w*2n**BigInt(5-a-b));}
  let min=null;
  for(let r=0;r<=5;r++)for(let s=0;s<=5-r;s++){
   let B=0n;for(const[k,w]of p){let a=k>>4,b=k%16;if(a<=r&&b<=s)B+=w*fall(r,a)*fall(s,b)*fall(5-a-b,5-a-b);}
   check(B>0n,'strict Bernstein coefficient');min=min===null||B<min?B:min;coefficients++;
  }mins.push(String(min));
 }
}
const expected=['740229120','423198720','703549440','598671360','4445199360','423198720','703549440','2323906560'];
check(mins.join()===expected.join(),'positive minima');
// Direct fused-count third finite differences at independently chosen scaling rays.
const ev=(p,x,y,L)=>[...p].reduce((s,[k,w])=>{let a=k>>4,b=k%16;return s+w*x**BigInt(a)*y**BigInt(b)*L**BigInt(3-a-b);},0n);
const abs=x=>x<0n?-x:x;
const values=(x,y,L)=>[ev(F0,x,y,L)+12n*abs(x-y)**3n-5n*abs(x+y-L)**3n,ev(D0,x,y,L)+6n*abs(x-y)**3n];
const rays=[[0n,0n,1n],[1n,0n,1n],[0n,1n,1n],[1n,1n,1n],[1n,2n,3n],[2n,3n,4n],[1n,1n,3n],[3n,1n,4n]];
for(const [x,y,L]of rays){const v=Array.from({length:4},(_,i)=>{
 let k=BigInt(40+i),n=k*L*8n, q=k*L,d=k*x,e=k*y;
 // Triple assignment with independent fusion counts.
 const top=cg(degree(n,d,e,[],q));let z=0n;for(const m of match)z+=sign(m.length)*cg(degree(n,d,e,m,q));return [z,top];
 });for(let j=0;j<2;j++)check(2n*(v[3][j]-3n*v[2][j]+3n*v[1][j]-v[0][j])===values(x,y,L)[j],'asymptotic coefficient by fused differences');}
check(values(0n,0n,1n).join()==='2234,3072'&&values(1n,1n,1n).join()==='3220,3664','sharp endpoints');
console.log(JSON.stringify({grades,terms,matchings:counts,affineTypes,rays:rays.length,coefficients,mins,min:'1117/1536',max:'805/916'}));
