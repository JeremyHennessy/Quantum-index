// Exact S3 path controls and finite SU2 representation arithmetic.
// S3 is a finite nonabelian control, not a continuum Yang--Mills model.
const eq=(a,b,label)=>{if(a!==b)throw Error(label+": "+a+" != "+b)};
const p=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const idx=new Map(p.map((x,k)=>[x.join(""),k]));
const m=p.map(x=>p.map(y=>idx.get(y.map(i=>x[i]).join(""))));
const iv=m.map(row=>row.indexOf(0));
const ch=p.map(x=>x.filter((y,i)=>i===y).length-1);
const cg=(g,x)=>m[m[g][x]][iv[g]];
const cm=(a,b)=>m[m[m[a][b]][iv[a]]][iv[b]];
const G=[0,1,2,3,4,5],X=G.flatMap(i=>G.map(j=>[i,j]));
const action=(g,x)=>[cg(g,x[0]),cg(g,x[1])];
const cor=(x,y)=>ch[m[x][iv[y]]];
const M=x=>2+ch[cm(x[0],x[1])];
const L=(x,y)=>M(x)*M(y)*(2+cor(x[0],y[0]))*(2+cor(x[1],y[1]));
const each=(n,A,f,s=[])=>{if(!n){f(s);return}for(const z of A)each(n-1,A,f,[...s,z])};
const prod=u=>u.reduce((g,v)=>m[g][v],0);
const rawF=(s,u)=>{const d=u.length,g=prod(u),h=prod(u.slice(1));return cor(s[0][0],cg(g,s[d][0]))-cor(s[0][1],cg(g,s[d][1]))+2*ch[cm(s[1][0],cg(h,s[d][1]))]};
const fixedF=s=>{const d=s.length-1;return cor(s[0][0],s[d][0])-cor(s[0][1],s[d][1])+2*ch[cm(s[1][0],s[d][1])]};
function raw(x,y,d,F){
 let Z=0,N=0;
 each(d-1,X,I=>each(d,G,u=>{const s=[x,...I,y];let w=1;for(let i=0;i<d;i++)w*=L(s[i],action(u[i],s[i+1]));Z+=w;N+=w*F(s,u)}));
 return [Z,N];
}
function seam(x,y,d,F){
 let Z=0,N=0;
 for(const g of G)each(d-1,X,I=>{const s=[x,...I,action(g,y)];let w=1;for(let i=0;i<d;i++)w*=L(s[i],s[i+1]);Z+=w;N+=w*F(s)});
 return [Z,N];
}
let seams=0;const signs=new Set();
for(const [d,B] of [[1,36],[2,17],[3,4]])for(let k=0;k<B;k++){
 const x=X[(11*k+8)%36],y=X[(17*k+1)%36];
 const r=raw(x,y,d,rawF),f=seam(x,y,d,fixedF);
 eq(r[0],f[0]*6**(d-1),"blank");eq(r[1],f[1]*6**(d-1),"signed");
 signs.add(Math.sign(f[1]));
 for(const g of G){const o=seam(action(g,x),y,d,fixedF);eq(o[1],f[1],"left signed invariance");eq(o[0],f[0],"left blank invariance")}
 seams++;
}
if(!signs.has(-1)||!signs.has(1))throw Error("not signed");
const x=X[8],y=X[19];
const one=(a,b)=>seam(a,b,1,fixedF)[1],blank=(a,b)=>seam(a,b,1,()=>1)[0];
let shifts=0;
for(let k=0;k<3;k++){
 const [den,N]=raw(x,y,3,(s,u)=>rawF(s.slice(k,k+2),u.slice(k,k+1)));
 let w=0;each(2,X,I=>{const s=[x,...I,y];let q=1;for(let j=0;j<3;j++)q*=j===k?one(s[j],s[j+1]):blank(s[j],s[j+1]);w+=q});
 eq(N,w,"shifted factorization");if(den<=0)throw Error("bad denominator");shifts++;
}
// Primitive temporal mark on one bond. The incorrect middle projection averages
// one factor of the traceless representation before gluing.
let genuine=0,wrong=0,plain=0;
for(const a of G)for(const b of G){
 const c=cor(a,b);genuine+=(2+c)*c;plain+=2+c;
 for(const g of G)wrong+=(2+c)*cor(a,m[g][b]);
}
eq(genuine,36,"genuine mark");eq(plain,72,"blank denominator");eq(wrong,0,"wrong singlet");
const Q=[[3,0,0,0],[0,3,0,0],[0,0,3,0],[0,0,0,3],[1,2,2,0],[2,1,0,-2],[0,-2,2,1]];
let quat=0;
for(const [a,b,c,d] of Q)for(const [e,f,g,h] of Q){
 const bar=[e,-f,-g,-h],real=[a,-b,-c,-d].map((v,i)=>v*bar[i]).reduce((x,y)=>x+y,0);
 eq(real,a*e+b*f+c*g+d*h,"quaternion coordinates");quat++;
}
const powers=[[1]];for(let i=1;i<=12;i++){
 const p=powers.at(-1),q=Array(i+1).fill(0);
 for(let j=0;j<p.length;j++){if(j)q[j-1]+=p[j];q[j+1]+=p[j]}powers.push(q);
}
let caps=0;
for(let l=0;l<=12;l++)for(let r=0;r<=12;r++){
 const actual=powers[l].flatMap((n,j)=>n&&powers[r][j]?[j]:[]);
 const expected=Array.from({length:Math.min(l,r)+1},(_,j)=>j).filter(j=>j%2===l%2&&j%2===r%2);
 eq(actual.join(","),expected.join(","),"two-sided cap and parity");caps++;
}
console.log(JSON.stringify({seams,endpoint_invariance:seams*6,shifts,genuine,wrong,quat,caps}));
