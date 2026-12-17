import assert from 'node:assert/strict';
const MOD=1009,mod=x=>(x%MOD+MOD)%MOD;
function inv(x){let y=1;for(let j=MOD-2;j;j>>=1){if(j&1)y=y*x%MOD;x=x*x%MOD}return y;}
function bin(n,k){let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a;}
function steps(a,cb,j=0,v=[]){if(a.some(x=>x<0))return;if(j===a.length){cb(v);return;}for(let k=0;k<=a[j];k++)steps(a,cb,j+1,[...v,k]);}
function cols(D,i,j,p,add){const d=D.map((x,k)=>x-(k===i||k===j?p:0));
steps(d,v=>{const col=new Map(); for(let k=0;k<=p;k++){
 const t=[...v];t[i]+=k;t[j]+=p-k;
 col.set(t.join(','),mod((k%2?-1:1)*bin(p,k)));
}add(col);});}
function mat(){const piv=new Map();return {add(v){
 while(v.size){let k=null;for(const q of v.keys())if(k===null||q<k)k=q;
 const x=v.get(k),row=piv.get(k);
 if(!row){const s=inv(x);for(const [q,y] of v)v.set(q,y*s%MOD);piv.set(k,v);return;}
 for(const [q,y] of row){const a=mod((v.get(q)||0)-x*y);if(a)v.set(q,a);else v.delete(q);}
 }},rank(){return piv.size;}};}
function ideal(D,m,p){
 const A=mat();for(const [i,j,k] of [[0,3,m],[1,3,m],[0,4,p],[1,4,p]])cols(D,i,j,k,A.add);return A;
}
let count=0,pos=0;
for(const [n,m,p] of [[2,2,2],[3,2,3],[3,3,2],[3,3,3]]){
 const B=n-p+1;
 for(let h=0;h<2*m-B;h++)for(let u=1;u<=3;u++)for(let v=1;v<=2*p;v++){
 const D=[n,n,u,h,v], lower=[n,n,u-1,h,v-1];
 const A=ideal(D,m,p),top=A.rank(),low=ideal(lower,m,p).rank();
 cols(D,2,4,1,A.add);
 const truth=lower.reduce((x,y)=>x*(y+1),1)-(A.rank()-top)-low;
 const want=p<=v&&v<2*p&&u+v>=2*p?(n-p+1)**2*(h+1)*(u+v-2*p+1):0;
 assert.equal(truth,want,JSON.stringify({n,m,p,h,u,v}));count++;if(truth)pos++;
 }}
console.log({grades:count,nonzero:pos});