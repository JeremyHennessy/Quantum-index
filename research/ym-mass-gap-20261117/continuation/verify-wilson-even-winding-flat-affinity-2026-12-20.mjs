let count=0;
const check=(x,m)=>{if(!x)throw Error(m);count++};
const zero=[0n,0n,0n],e=[[1n,0n,0n],[0n,1n,0n],[0n,0n,1n]],add=(a,b)=>a.map((x,i)=>x+b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
const ws=[...e,add(e[0],e[1]),add(e[0],e[2]),add(e[1],e[2])];
const records=[[],...ws.map(w=>[w,w]),[e[0],e[1],add(e[0],e[1])]];
for(const r of records)check(r.reduce(add,zero).every(x=>x%2n===0n),"even");
for(const w of ws)check(w.some(x=>x%2n!==0n),"one strand does not survive");
const feature=(r,v)=>{
 const s=r.map(w=>dot(w,v)**2n),ss=s.reduce((a,b)=>a+b,0n);
 return [24n,-12n*ss,3n*ss*ss-2n*s.reduce((a,b)=>a+b*b,0n),ss];
};
const ab=(a,b)=>[a[0]*b[0],a[0]*b[1]+a[1]*b[0],a[0]*b[2]+a[1]*b[1]+a[2]*b[0]];
const sum=(a,b)=>a.map((x,i)=>x+b[i]);
const choices=[];
for(let a=-2n;a<=2n;a++)for(let b=-2n;b<=2n;b++)for(let c=-2n;c<=2n;c++)choices.push([a,b,c]);
for(const a of choices)for(const b of choices){
 const wa=records.map((_,i)=>BigInt(i+1)),A=records.map(r=>feature(r,a)),B=records.map(r=>feature(r,b));
 const reduce=(X,Y)=>X.map((x,i)=>ab(x,Y[i]).map(y=>y*wa[i])).reduce(sum,[0n,0n,0n]);
 const aa=reduce(A,A),bb=reduce(B,B),ac=reduce(A,B),aaBB=ab(aa,bb),acAC=ab(ac,ac);
 const delta=A.map((x,i)=>x[3]-B[i][3]),z=wa.reduce((s,v)=>s+v,0n),m=dot(delta,wa),s=dot(delta.map(x=>x*x),wa),varN=z*s-m*m;
 check(aaBB[0]===acAC[0]&&aaBB[1]===acAC[1],"no quadratic loss");
 check(4n*(aaBB[2]-acAC[2])===24n**4n*varN,"leading quartic determinant");
 const deg=a.every((x,i)=>x===b[i])||a.every((x,i)=>x===-b[i]);check((varN===0n)===deg,"Weyl equivalence only");
 const M=a.map((x,i)=>a.map((y,j)=>x*y-b[i]*b[j])),frob=M.flat().reduce((s,v)=>s+v*v,0n);
 const q=ws.map(w=>dot(w,M.map(row=>dot(w,row))));check(frob<=4n*dot(q,q),"six-word bound");
}
for(let L=4;L<=40;L++)for(const [a,b] of [[0,1],[0,2],[1,2]]){
 const at=[0,0,0],seen=new Set([at.join(",")]);
 for(let t=0;t<2*L;t++){at[t%2===0?a:b]++;const key=at.map(x=>x%L).join(",");check((t===2*L-1)===seen.has(key),"simple torus mixed loop");seen.add(key);}
 check(at[a]===L&&at[b]===L,"winding");
}
console.log(count+" exact checks");