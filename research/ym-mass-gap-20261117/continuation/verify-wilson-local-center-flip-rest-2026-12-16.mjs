function verify(){
let n=0;const ck=x=>{if(!x)throw Error("check "+n);++n};
const parity=(x,d)=>x.slice(0,d).reduce((a,b)=>a+b,0)%2?-1:1;
for(const L of [2,4,6,8,10]){
 const f=(x,d)=>x.map((i,j)=>j===d?(i+1)%L:i);
 for(let i=0;i<L;i++)for(let j=0;j<L;j++)for(let k=0;k<L;k++)
  for(let d=0;d<3;d++)for(let e=d+1;e<3;e++){
   const x=[i,j,k],xp=f(x,d),yp=f(x,e);
   ck(parity(x,d)*parity(xp,e)*parity(yp,d)*parity(x,e)===-1);
  }
}
const X=[[0,1],[1,0]],Z=[[1,0],[0,-1]], multiply=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,v,k)=>s+v*b[k][j],0)));
const map=(a,fn)=>a.map((r,i)=>r.map((v,j)=>fn(v,i,j)));
const bracket=(a,b)=>{const ab=multiply(a,b),ba=multiply(b,a);return map(ab,(v,i,j)=>v-ba[i][j]);};
ck(JSON.stringify(multiply(multiply(Z,X),Z))===JSON.stringify(map(X,v=>-v)));
ck(JSON.stringify(bracket(Z,bracket(X,Z)))===JSON.stringify(map(X,v=>-4*v)));
for(let a=100;a<=200;a++){ // eta=g^(a/100)
 const target=600-a;
 for(let exponent of [1700-5*a,500+a,1500-3*a,1500-a])ck(exponent>=target);
}
return n;}
console.log(verify()+" exact checks passed");
