
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
function f(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}if(!a)return[0n,1n];const g=gcd(a,b);return[a/g,b/g];}
const a=(x,y)=>f(x[0]*y[1]+x[1]*y[0],x[1]*y[1]),neg=x=>f(-x[0],x[1]),s=(x,y)=>a(x,neg(y)),p=(x,y)=>f(x[0]*y[0],x[1]*y[1]),d=(x,y)=>f(x[0]*y[1],x[1]*y[0]),sum=y=>y.reduce(a,f(0)),fmt=x=>x[1]===1n?String(x[0]):x.join("/");
const mat=(m,n,fn)=>Array.from({length:m},(_,i)=>Array.from({length:n},(_,j)=>fn(i,j)));
const tr=X=>X[0].map((_,j)=>X.map(r=>r[j]));
const mm=(X,Y)=>mat(X.length,Y[0].length,(i,j)=>sum(X[i].map((x,k)=>p(x,Y[k][j]))));
const ms=(X,Y)=>mat(X.length,X[0].length,(i,j)=>s(X[i][j],Y[i][j]));
const scale=(X,r)=>X.map(row=>row.map(x=>p(x,r)));
const I=m=>mat(m,m,(i,j)=>f(Number(i===j)));
function rref(M,n=M[0].length){
 M=M.map(r=>r.slice());let k=0;const piv=[];
 for(let j=0;j<n&&k<M.length;j++){
  let q=M.findIndex((row,i)=>i>=k&&row[j][0]);if(q<0)continue;
  [M[k],M[q]]=[M[q],M[k]];const z=M[k][j];M[k]=M[k].map(x=>d(x,z));
  for(let i=0;i<M.length;i++)if(i!==k&&M[i][j][0]){const u=M[i][j];M[i]=M[i].map((x,l)=>s(x,p(u,M[k][l])));}
  piv.push(j);k++;
 }return[M,piv];
}
function inv(M){let N=M.length;const [R,P]=rref(M.map((r,i)=>r.concat(I(N)[i])),N);if(P.length!==N)throw Error("singular");return R.map(r=>r.slice(N));}
function nullspace(M){const [R,P]=rref(M);const free=M[0].map((_,i)=>i).filter(i=>!P.includes(i));return mat(M[0].length,free.length,(i,j)=>P.includes(i)?neg(R[P.indexOf(i)][free[j]]):f(Number(i===free[j])));}
const e=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]];
const parity=n=>(String(n.toString(2)).match(/1/g)?.length??0)%2;
const E=e.map(([u,v])=>parity(u)?[v,u]:[u,v]);
const J=mat(12,5,(i,j)=>f(Number(i===[5,8,9,10,11][j])));
const D=mat(12,7,(i,j)=>f(Number(E[i][0]===j+1)-Number(E[i][1]===j+1)));
const rows=[];
for(const [u,v] of [[1,2],[1,4],[2,4]])for(const b of [0,7^(u|v)]){
 const cyc=[b,b^u,b^u^v,b^v]; const row=new Array(12).fill(0);
 for(let i=0;i<4;i++){const [x,y]=[cyc[i],cyc[(i+1)%4]];const j=E.findIndex(([u,v])=>u===x&&v===y||u===y&&v===x);row[j]=E[j][0]===x?1:-1;}
 rows.push(row.map(x=>f(x)));
}
const BR=mm(rows,J),Q=mm(tr(BR),BR),G=mm(mm(inv(mm(tr(D),D)),tr(D)),J),S=ms(mm(tr(J),J),mm(mm(tr(J),D),G));
const U=nullspace(ms(Q,scale(S,f(4))));
const BS=mm(mm(tr(U),S),U);
const BH=scale(mm(mm(tr(U),ms(I(5),scale(mm(tr(G),G),f(4)))),U),f(2,3));
const det=X=>X.length===1?X[0][0]:sum(X[0].map((v,j)=>p(j%2?neg(v):v,det(X.slice(1).map(r=>r.filter((_,k)=>k!==j))))));
const b0=det(BH),b1=det(ms(BH,BS)),bm=det(ms(BH,scale(BS,f(-1)))),b3=neg(det(BS));
const b2=s(d(a(b1,bm),f(2)),b0),bl=s(d(s(b1,bm),f(2)),b3);
const coeff=[b0,bl,b2,b3].map(x=>d(x,b3));
if(JSON.stringify(coeff.map(fmt))!==JSON.stringify(['-64/27','4/9','4','1'])) throw Error('unexpected characteristic polynomial'); console.log(coeff.map(fmt));
