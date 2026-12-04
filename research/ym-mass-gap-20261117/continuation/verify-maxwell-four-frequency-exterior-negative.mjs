const run=()=>{
let exact=0, numerical=0;
function ok(x){if(!x)throw Error("exact");exact++}
function near(x,y,t=2e-10){if(Math.abs(x-y)>t*Math.max(1,Math.abs(x),Math.abs(y)))throw Error("numeric "+[x,y]);numerical++}
for(let den=1n;den<=40n;den++)for(let s=0n;s<=4n*den;s++){
 ok(2n*(8n*den+s)>=3n*(4n*den+s));
}
ok(3n**4n===81n&&4n*2n**4n===64n&&81n>64n);
function cholesky(M){
 const n=M.length,L=Array.from({length:n},()=>new Float64Array(n));
 for(let i=0;i<n;i++)for(let j=0;j<=i;j++){let v=M[i][j];for(let k=0;k<j;k++)v-=L[i][k]*L[j][k];L[i][j]=i===j?Math.sqrt(v):v/L[j][j];}
 return L;
}
function quadratic(L,x){
 const n=L.length,y=new Float64Array(n);for(let i=0;i<n;i++){let t=x[i];for(let k=0;k<i;k++)t-=L[i][k]*y[k];y[i]=t/L[i][i];}
 return y.reduce((s,a)=>s+a*a,0);
}
const out=[];
for(const [X,Z,N] of [[4,4,9],[4,6,11],[6,4,16],[4,4,32]]){
 const P=(x,z,t)=>((x+X)%X)+X*((z+Z)%Z+Z*((t+N)%N));
 const pts=[],act=[];
 for(let t=0;t<N;t++)for(let z=0;z<Z;z++)for(let x=0;x<X;x++){
 const k=P(x,z,t);if(k===P(1,1,0))continue;
 pts.push([x,z,t]);if(!(x%2||z%2))act.push([x,z,t]);}
 ok(act.length*4===X*Z*N);
 const mat=(sel)=>{
 const ids=new Map(sel.map(([x,z,t],i)=>[P(x,z,t),i]));
 return sel.map(([x,z,t],i)=>{const row=new Float64Array(sel.length);row[i]=6;
 for(const dp of [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){
 const j=ids.get(P(x+dp[0],z+dp[1],t+dp[2]));if(j!==undefined)row[j]--;}
 return row;});
 };
 const L=cholesky(mat(pts)),A=cholesky(mat(act));const q=[],f=[],c=[];
 for(let k=1;k<=4;k++){
 const theta=2*Math.PI*k/N,w=2*(1-Math.cos(theta));q.push(w);
 const value=(mat,sel)=>[Math.cos,Math.sin].map(fn=>quadratic(mat,sel.map(([x,z,t])=>(-1)**(x+z)*fn(theta*t)/Math.sqrt(X*Z)))).reduce((a,b)=>a+b,0)/N;
 f.push(value(L,pts));c.push(value(A,act));near(f.at(-1),1/(8+w));near(c.at(-1),.25/(4+w));
 }
 const dd=(xx)=>-xx.reduce((s,v,i)=>s+v/q.reduce((p,b,j)=>i===j?p:p*(q[i]-b),1),0);
 const I=dd(f),IC=dd(c),IE=I-IC;
 near(I,q.reduce((s,x)=>s/(8+x),1));near(IC,q.reduce((s,x)=>s/(4+x),.25));
 if(!(IC/I>=81/64&&IE<0))throw Error("sign");
 out.push({X,Z,N,I,IC,IE});
}
return {exact,numerical,out};
};
console.log(run());
