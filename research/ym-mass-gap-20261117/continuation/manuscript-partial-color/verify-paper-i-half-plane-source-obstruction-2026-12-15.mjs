let checks=0;const ok=(b,m)=>{if(!b)throw Error(m);checks++};
const X=[0,1,2,3],Y=[0,1,2,3];
for(const L of [8,16]){
 const n=L**4, sites=Array.from({length:n},(_,a)=>X.map((_,i)=>Math.floor(a/L**i)%L));
 const mv=(x,i,d=1)=>x.map((b,j)=>i===j?(b+d+L)%L:b);
 const pla=(p,i,j)=>p.join(',')+':'+i+j;
 const s=p=>(p[0]+p[1])%2?-1:1,u=p=>p[3]%2?-1:1;
 const A=(p,i)=>i<2?(i===0?1:-1)*s(p)*(3+2*u(p)):0; // 24 times edge cochain
 const edit=new Set(sites.filter(x=>x[3]%2===0).map(x=>pla(x,0,1)));
 const witnesses=new Map();let faces=0;
 for(const x of sites)if(x[3]%2===0){
  const lo=x[1]%2?mv(x,3,-1):x;
  const cube=[pla(lo,0,1),pla(mv(lo,3),0,1),pla(lo,0,3),pla(mv(lo,1),0,3),pla(lo,1,3),pla(mv(lo,0),1,3)];
  ok(cube.filter(f=>edit.has(f)).join()===pla(x,0,1),"single exposed face");
  cube.forEach((f,i)=>{const c=(witnesses.get(f)||0)+1;witnesses.set(f,c);ok(c<=(i>=4?2:1),"cube overlap")});
 }
 const amplitudes=[0,0,0];
 for(const x of sites)for(const i of X)for(const j of Y.filter(v=>v>i)){
  const d=A(mv(x,i),j)-A(x,j)-A(mv(x,j),i)+A(x,i), t=Math.abs(d);
  const edited=edit.has(pla(x,i,j));
  ok(edited?t===20:t===4||t===0,"oriented periodic curl");
  amplitudes[t===20?2:t===4?1:0]++;faces++;
 }
 ok(amplitudes[2]===n/2&&amplitudes[1]===5*n/2&&faces===6*n,"exact costs");
}
for(const L of [8,16,24])for(const a of X)for(const b of X)for(const c of Y)for(const d of Y){
 const e=k=>2-2*Math.cos(2*Math.PI*k/L),m=e(a*L/4)+e(b*L/4),w=e(c*L/4),v=e(d*L/8);
 const q=x=>m===0?0:m/(m+w+x);
 const eigen=(q(v)+q(4-v))/2;
 ok(eigen<=5/6+1e-12,"folded Fourier maximum");
}
for(const x of [[0,0],[Math.PI/5,0],[.3,0],[.03,0],[.003,0]].map(v=>v[0])){
 const v=x=>2*Math.sin(x/2)**2;
 ok(v(5*x)<=25*v(x)+1e-14,"all-amplitude endpoint guard");
}
for(const p of [1,2,1250/477,4,5,5.9,5.99]){
 const q=x=>2*Math.sin(x/2)**2,x=0.001;
 ok(q(5*x)+5*q(x)>p*5*q(x),"strict compact obstruction inside p<6");
}
console.log(checks+" arithmetic checks passed");