// Different finite physical basis/prime, plus exact characteristic-zero binomial determinants.
const ck=(v,m)=>{if(!v)throw Error(m)};
function fact(n){let z=1n;for(let i=2;i<=n;i++)z*=BigInt(i);return z}
function bin(n,r){if(r<0||r>n)return 0n;return fact(n)/(fact(r)*fact(n-r));}
function det(A){
 const M=A.map(r=>r.slice());let old=1n,sign=1n;
 for(let k=0;k<M.length-1;k++){
   if(!M[k][k]){const j=M.findIndex((r,i)=>i>k&&r[k]);if(j<0)return 0n;[M[k],M[j]]=[M[j],M[k]];sign=-sign;}
   const p=M[k][k];
   for(let i=k+1;i<M.length;i++){
    for(let j=k+1;j<M.length;j++){
     const x=p*M[i][j]-M[i][k]*M[k][j];ck(x%old===0n,"Bareiss integrality");M[i][j]=x/old;
    }
    M[i][k]=0n;
   }
   old=p;
 }
 return sign*M.at(-1).at(-1);
}
let blocks=0,rows=0;
for(let h=0;h<360;h++){
 const ax=1+h%7,bx=1+(h*3+1)%8,ay=1+(h*4+2)%6,by=1+(h*5+4)%9;
 const p=Math.max(bx,ay)+Math.max(ax,by)+h%4;
 const u=h%5,v=(h*7+2)%7;
 const t=Math.max(bx,ay)+(h%3===0?p-Math.max(ax,by)-Math.max(bx,ay):0);
 for(let w=0;w<=u+v;w++){
  const ij=[];for(let i=0;i<=u;i++)if(w-i>=0&&w-i<=v)ij.push([i,w-i]);
  const selected=ij.map(([i,j])=>[i+t,j+p-t]);
  for(const [x,y] of selected){ck(x>=bx&&x<=p+u-ax&&y>=by&&y<=p+v-ay,"simultaneous collision rectangle");rows++;}
  const B=selected.map(([x])=>ij.map(([i])=>bin(p,x-i)));
  const d=det(B);
  let num=1n,den=1n;
  for(let i=0;i<B.length;i++){num*=fact(p+i)*fact(i);den*=fact(t+i)*fact(p-t+i);}
  ck(d>0n&&d*den===num,"shifted rectangular block determinant product");
  blocks++;
 }
}
const P=65537;
const mm=x=>((x%P)+P)%P;
const pw=(x,y)=>{let z=1;while(y>0){if(y%2)z=(z*x)%P;x=(x*x)%P;y=Math.floor(y/2);}return z;};
const edges=[];for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)edges.push([a,b]);
const id=(a,b)=>edges.findIndex(([x,y])=>x===Math.min(a,b)&&y===Math.max(a,b));
const standard=d=>{
 const n=d.reduce((a,b)=>a+b,0)/2,out=[];
 function rec(i,left,A){
  if(i===6){
   if(left)return;
   const up=[],down=[];
   for(let k=0;k<6;k++){for(let j=0;j<A[k];j++)up.push(k);for(let j=A[k];j<d[k];j++)down.push(k);}
   const e=new Uint8Array(edges.length);
   for(let j=0;j<n;j++){if(up[j]>=down[j])return;e[id(up[j],down[j])]++;}
   out.push(e);return;
  }
  for(let q=0;q<=Math.min(left,d[i]);q++)rec(i+1,left-q,[...A,q]);
 }
 rec(0,n,[]);return out;
};
function points(N){
 let z=19177;const next=()=>{z^=z<<13;z^=z>>>17;z^=z<<5;return (z>>>0)%P;};
 return Array.from({length:N},()=>[[1,0],[0,1],[1,1],[1,next()],[1,next()],[1,next()]]);
}
function rankCase(n,q,parts,checks){
 const m=n-q,ps=points(n===4?120:400);
 const values=ps.map(sp=>edges.map(([i,j])=>{
   const x=mm(sp[i][0]*sp[j][1]-sp[i][1]*sp[j][0]); const v=[1];for(let k=1;k<=n;k++)v.push((v[k-1]*x)%P);return v;
 }));
 const piv=new Map();
 function put(v){
  for(let i=0;i<v.length;i++){
   if(v[i]===0)continue;
   if(!piv.has(i)){const d=pw(v[i],P-2);for(let j=i;j<v.length;j++)v[j]=(v[j]*d)%P;piv.set(i,v);return}
   const row=piv.get(i),d=v[i];for(let j=i;j<v.length;j++)v[j]=mm(v[j]-d*row[j]);
  }
 }
 const R=(n+1)*(q+1)**2-q*(q+1)*(q+2)/2;
 const out=[];
 for(let k=0;k<parts.length;k++){
  for(const chosen of parts[k]){
    const match=Array.isArray(chosen)?chosen:[chosen],d=Array(6).fill(n);
    for(const edge of match){const [a,b]=edges[edge];d[a]-=m;d[b]-=m;}
    const cols=standard(d),J=(q+1)**2+q*(q+1)*(2*q+1)/3;
    ck(cols.length===(match.length===1?R:J),"actual cut or two-chord overlap tableaux");
    for(const e of cols){for(const edge of match)e[edge]+=m;const col=Uint32Array.from(values,row=>{
      let z=1;for(let i=0;i<edges.length;i++)if(e[i])z=(z*row[i][e[i]])%P;return z;
    });put(col);}
  }
  out.push(piv.size);if(checks[k]!==null)ck(piv.size===checks[k],"original finite physical span");
 }
 return out;
}
const spokes=[0,1].flatMap(i=>[2,3,4,5].map(j=>id(i,j))),xy=id(0,1),ab=id(2,3),cd=id(4,5);
const q0=rankCase(4,0,[spokes,[xy],[ab]],[28,33,35]);
const q1=rankCase(9,1,[spokes,[xy],[ab]],[224,261,278]);
const testJ0=rankCase(4,0,[spokes,[[ab,cd]]],[28,29]);
const testJ1=rankCase(9,1,[spokes,[[ab,cd]]],[224,230]);
const two0=rankCase(4,0,[spokes,[ab,cd],[xy]],[28,33,37]);
const two1=rankCase(9,1,[spokes,[ab,cd],[xy]],[224,264,294]);
ck(two0[2]-two0[1]===4&&two1[2]-two1[1]===30,"two-chord modular consistency with proved characteristic-zero marginal");
console.log({blocks,rows,q0,q1,testJ0,testJ1,two0,two1});
