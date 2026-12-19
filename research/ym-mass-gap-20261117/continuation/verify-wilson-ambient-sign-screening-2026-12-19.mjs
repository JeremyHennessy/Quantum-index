// Combinatorial checks for the annealed Wilson conditional-sign argument.
let checks=0;const ok=x=>{if(!x)throw Error("check "+checks);checks++};
const pop=x=>{let a=0;for(;x;x&=x-1)a++;return a};
const W=4, id=(x,y)=>((y+W)%W)*W+(x+W)%W, bit=(s,i)=>(s>>i)&1;
function agreement(s){
 let c=0;for(let y=0;y<W;y++)for(let x=0;x<W;x++){
  const t=bit(s,id(x,y));c+=+(t===bit(s,id(x+1,y)))+ +(t===bit(s,id(x,y+1)));
 }return c
}
for(let s=0;s<65536;s++)for(let dim=0;dim<2;dim++)for(let k=0;k<W;k++){
 let a=0,b=0,cross=0;
 for(let y=0;y<W;y++)for(let x=0;x<W;x++){
  const j=dim===0?x:y, u=((j-k+W)%W)<W/2;
  const r=(2*k-1-j+W*2)%W, t=bit(s,id(x,y)),v=bit(s,dim===0?id(r,y):id(x,r));
  a|=(u?t:v)<<id(x,y); b|=(u?v:t)<<id(x,y);
  if((j-k+W)%W===0||(j-k+W)%W===W/2)cross+=+(t!==v)
 }
 ok(pop(a)+pop(b)===2*pop(s));
 // Each cut adjacency was counted once above.
 ok(agreement(a)+agreement(b)===2*agreement(s)+2*cross);
}
// Edges play the role of plaquettes, vertices the role of incidence edges.
// First loop contractible, other two carry equal nonzero winding.
const ends=[[0,1],[1,2],[2,0],[3,4],[4,5],[5,3],[6,7],[7,8],[8,6],[2,3],[5,6]];
const H=(1<<3)|(1<<6), C=[0,7,504,511], M=1<<ends.length;
const adj=ends.map(([a,b])=>ends.reduce((m,[c,d],i)=>m|((a===c||a===d||b===c||b===d)?1<<i:0),0));
function part(d,p){let r=1<<p;for(;;){let n=r;for(let i=0;i<ends.length;i++)if(bit(r,i))n|=(d&adj[i]);if(n===r)return r;r=n}}
function boundary(x){return ends.reduce((r,[a,b],i)=>bit(x,i)?r^(1<<a)^(1<<b):r,0)}
function weight(x){let w=1n;for(let i=0;i<ends.length;i++)w*=bit(x,i)?BigInt(1+i%5):7n;return w}
for(let eta=0;eta<M;eta++){
 const ds=C.map(c=>c^eta);
 for(const d of ds)for(const e of ds){
  ok(boundary(d)===boundary(e));
  const dif=d^e;
  for(let p=0;p<ends.length;p++)if(bit(dif,p)){
   const c=part(dif,p);ok(boundary(c)===0);
   if(pop(c&H)%2===0){
    ok(ds.includes(d^c)&&ds.includes(e^c));ok(weight(d)*weight(e)===weight(d^c)*weight(e^c));
    for(let q=0;q<ends.length;q++)if(bit(dif,q)&&!bit(c,q)){
     const f=(x,y)=>(bit(x,p)-bit(y,p))*(bit(x,q)-bit(y,q));
     ok(f(d,e)===-f(d^c,e^c));
    }
   }
  }
 }
}
for(let m=1;m<=20000;m++){
 const k=3072;ok(2*k*Math.ceil(m/k)>=k+m);
}
console.log(checks);
