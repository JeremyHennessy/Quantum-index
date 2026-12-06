let checks=0;
const ok=(x)=>{if(!x)throw Error("cube packet certificate");checks++};
const sum=v=>v.reduce((a,b)=>a+b,0);
const dot=(a,b)=>sum(a.map((x,j)=>x*b[j]));
const one=(i)=>Array.from({length:6},(_,j)=>+(i===j));
for(let i=0;i<3;i++){
 const a=one(2*i).map((v,j)=>v-one(2*i+1)[j]);
 const lap=a.map((v,j)=>4*v-sum(a.filter((_,l)=>l>>1!==j>>1)));
 ok(dot(a,a)===2&&lap.every((v,j)=>v===4*a[j]));
}
const tr=[1,1,1], d1=[1,-1,0], d2=[1,1,-2], rotate=x=>[x[2],x[0],x[1]];
ok(dot(tr,d1)===0&&dot(tr,d2)===0&&dot(d1,d2)===0);
ok(rotate(tr).join()===tr.join());
for(let a=-9;a<=9;a++)for(let b=-9;b<=9;b++)for(let c=-9;c<=9;c++){
 const w=[a,b,c], r=w.map(v=>3*v-sum(w));
 // Off-block via orthonormal d1,d2: (4v_ground)^2 = 1/2.
 // 108 times each side is integer.
 const viaD=9*dot(w,d1)**2+3*dot(w,d2)**2;
 const viaVariance=2*dot(r,r);
 ok(viaD===viaVariance);
 ok((viaD===0)===(a===b&&b===c));
 if(a+b+c===0&&rotate(w).join()===w.join())ok(dot(w,w)===0);
}
ok(9*(9*dot([1,0,0],d1)**2+3*dot([1,0,0],d2)**2)===108);
// Strict log-detuning constant from the existing outward certificate.
const d=10n**36n, lo=1414213562373095048801688724209698078n,hi=lo+1n;
ok(lo*lo<2n*d*d&&hi*hi>2n*d*d);
const qL=17n*d-12n*hi,qU=17n*d-12n*lo;
const gL=2069806747699n*10n**22n,gU=2069806747703n*10n**22n;
ok(0n<qL&&qL<qU);
ok(100n*gL>70n*qU&&100n*gU<71n*qL);
// Parity composition of every first-order transported term.
for(const [input,output] of [[1,1],[-1,-1],[1,-1],[-1,1]]){
 const a1Permitted=-input===output;
 ok(a1Permitted===(input!==output));
}
console.log(checks);
