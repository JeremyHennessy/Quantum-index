// Exact Racah computation in twice-spin units on the 3-1-3 theta graph.
const abs=x=>x<0n?-x:x;
const gcd=(x,y)=>{x=abs(x);y=abs(y);while(y)[x,y]=[y,x%y];return x||1n};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}if(!b)throw Error('zero denominator');const d=gcd(a,b);return [a/d,b/d];};
const add=([a,b],[c,d])=>Q(a*d+c*b,b*d), mul=([a,b],[c,d])=>Q(a*c,b*d);
const eq=([a,b],[c,d])=>a*d===b*c;
let checks=0;const check=(x,m)=>{if(!x)throw Error(m);checks++;};
const fact=[1n];const F=n=>{if(n<0||n%1)throw Error('bad factorial '+n);while(fact.length<=n)fact.push(fact.at(-1)*BigInt(fact.length));return fact[n];};
const triangle=(a,b,c)=>Math.min(a,b,c)>=0 && (a+b+c)%2===0 && Math.abs(a-b)<=c && c<=a+b;
function sixsq(a,b,c,d,e,f){
 const tris=[[a,b,c],[a,e,f],[d,b,f],[d,e,c]];
 if(tris.some(x=>!triangle(...x)))return Q(0);
 let delta=Q(1);
 for(const [h,i,j] of tris)delta=mul(delta,Q(F((h+i-j)/2)*F((h-i+j)/2)*F((-h+i+j)/2),F((h+i+j)/2+1)));
 const bot=tris.map(t=>t.reduce((u,v)=>u+v)/2),top=[(a+b+d+e)/2,(a+c+d+f)/2,(b+c+e+f)/2];
 let sum=Q(0);
 for(let z=Math.max(...bot);z<=Math.min(...top);z++)sum=add(sum,Q((z%2?-1n:1n)*F(z+1),bot.reduce((h,t)=>h*F(z-t),1n)*top.reduce((h,t)=>h*F(t-z),1n)));
 return mul(delta,mul(sum,sum));
}
const w2=(a,b,c,x,y)=>{const u=sixsq(a,b,c,y,x,1);return mul(Q(BigInt(a+1)*BigInt(b+1)*BigInt(x+1)*BigInt(y+1)),mul(u,u));};
const K2=([a,b,c])=>3*a*(a+2)+b*(b+2)+3*c*(c+2);
function moves(u){const [a,b,c]=u,out=[];for(const s of [-1,1])for(const t of [-1,1]){
 if(triangle(a+s,b+t,c))out.push([[a+s,b+t,c],w2(a,b,c,a+s,b+t)]);
 if(triangle(a,b+t,c+s))out.push([[a,b+t,c+s],w2(c,b,a,c+s,b+t)]);
}return out;}
for(let a=0;a<34;a++){
 const b=3*a+4;
 for(let r=0;r<=a;r++){const c=a+b-2*r;
 const num=BigInt(b-r)*BigInt(a-r+1);
 check(eq(w2(a,b,c,a+1,b-1),Q(num*num,BigInt(a+1)*BigInt(b+1)*BigInt(a+2)*BigInt(b))),'closed-square vs Racah');
 }
}
for(let a=0;a<24;a++)for(let b=0;b<35;b++)for(let c=Math.abs(a-b);c<=a+b;c+=2)
 check(moves([a,b,c]).filter(([v,p])=>K2(v)===K2([a,b,c])&&p[0]!==0n).length<=1,'matching');
function self(u){return moves(u).filter(([v])=>K2(v)!==K2(u)).reduce((s,[v,m])=>add(s,mul(m,Q(2,K2(u)-K2(v)))),Q(0));}
const u=[0,4,4],v=[1,3,4],shell=[];
for(let a=0;a<7;a++)for(let b=0;b<10;b++)for(let c=0;c<7;c++)if(triangle(a,b,c)&&K2([a,b,c])===96)shell.push([a,b,c]);
check(shell.length===4,'entire E=48 shell');
for(let i=0;i<4;i++)for(let jx=0;jx<4;jx++)if(i!==jx){
 check(moves(shell[i]).filter(([w])=>K2(w)!==96).every(([w])=>moves(w).every(([v])=>v.join()!=shell[jx].join())),'second-order shell compression diagonal');
}
const A=self(u),B=self(v),delta=add(A,mul(Q(-1),B));
check(delta[0]!==0n,'nonzero signed source');
console.log({checks,A:A.join('/'),B:B.join('/'),delta:delta.join('/'),w2:w2(...u,v[0],v[1]).join('/'),shell});

