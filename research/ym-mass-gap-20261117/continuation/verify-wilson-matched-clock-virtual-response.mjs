// Exact finite checks of the virtual magnetic response in the matched clock.
function ok(b,s){if(!b)throw Error(s);}
const Q=[];
for(let i=0;i<4;i++)for(const s of [-2,2])Q.push(Array.from({length:4},(_,j)=>j===i?s:0));
for(let m=0;m<16;m++)Q.push(Array.from({length:4},(_,j)=>m>>j&1?1:-1));
const find=p=>Q.findIndex(q=>p.every((v,i)=>v===q[i]));
const mult=(p,q)=>{const [a,b,c,d]=p,[e,f,g,h]=q;return[(a*e-b*f-c*g-d*h)/2,(a*f+b*e+c*h-d*g)/2,(a*g-b*h+c*e+d*f)/2,(a*h+b*g-c*f+d*e)/2];};
const n=Q.length,ix=Array.from({length:n},(_,i)=>i), lut=Q.map(p=>Q.map(q=>find(mult(p,q)))),
      cj=Q.map(([a,b,c,d])=>find([a,-b,-c,-d])),tr=Q.map(q=>q[0]),p=(u,v)=>lut[u][v];
let moments=0, haarProducts=0,geometry=0,rotations=0, energyCases=0;
for(let a=0;a<=4;a++)for(let b=0;b<=4-a;b++)for(let c=0;c<=4-a-b;c++)for(let d=0;d<=4-a-b-c;d++){
 const q=[a,b,c,d],s=Q.reduce((a,v)=>a+v.reduce((rs,g,i)=>rs*g**q[i],1),0);
 // Coordinates stored doubled, so the nonzero raw fourth moments are 2 or 2/3.
 const deg=q.reduce((a,b)=>a+b);let want=q.some(x=>x%2)?0:deg===0?24:deg===2?24:q.includes(4)?48:16;
 ok(s===want,"degree-four exact Haar quadrature");moments++;
}
for(const u of ix)for(const v of ix)ok(p(u,v)>=0,"unit quaternion closure");
for(const kind of ["A","B"]){
 let raw=0,projU=0,projV=0,projBoth=0;
 for(const a of ix)for(const b of ix){
  const u0=Array(n).fill(0),v0=Array(n).fill(0);let part=0;
  for(const u of ix)for(const v of ix){
   const vv=cj[v], r=tr[p(u,vv)];
   const mark=kind==="A"?tr[p(u,a)]*tr[p(v,b)]*r:tr[p(p(p(u,a),vv),b)]*r;
   raw+=mark*mark;u0[u]+=mark;v0[v]+=mark;part+=mark;haarProducts++;
  }
  projU+=v0.reduce((x,y)=>x+y*y,0);projV+=u0.reduce((x,y)=>x+y*y,0);projBoth+=part*part;
 }
 ok(raw===n**4&&4*projU===n**5&&4*projV===n**5&&16*projBoth===n**6,"same exact central Pauli overlap masses");
}
let raw=0,projected=0;
for(const a of ix)for(const b of ix){let m=0;for(const u of ix){const g=tr[p(u,a)]*tr[p(cj[u],b)];m+=g;raw+=g*g;haarProducts++;}projected+=m*m;}
ok(raw===n**3&&4*projected===n**4,"connected shared arc: weights 1/16 and 3/16");
const f0=tr.reduce((a,x)=>a+x*x,0),f2=tr.reduce((a,x)=>a+x**4,0);ok(f0===n&&f2===2*n,"identical-face split");
const N=7,sites=Array.from({length:N**3},(_,i)=>[i%N,Math.floor(i/N)%N,Math.floor(i/N**2)]);
const key=(u,d)=>u.join(",")+";"+d;
const plus=(u,d,i=1)=>u.map((v,e)=>e===d?(v+i+N)%N:v);
const face=(u,x,y)=>[key(u,x),key(plus(u,x),y),key(plus(u,y),x),key(u,y)];
const faces=sites.flatMap(u=>[[0,1],[0,2],[1,2]].map(([x,y])=>face(u,x,y)));
for(const u of sites.slice(0,7)) for(let x=0;x<3;x++)for(let y=0;y<3;y++)if(x!==y){
 const a=face(u,x,y),b=face(plus(u,x,2),x,y),mid=face(plus(u,x),x,y),A=new Set([...a,...b]),B=new Set([...A,...mid].filter(j=>!(A.has(j)&&mid.includes(j))));
 const compt=(r)=>faces.reduce((a,f)=>{a[f.filter(e=>r.has(e)).length]++;geometry++;return a;},[0,0,0,0,0]);
 const aa=compt(A),bb=compt(B);
 ok(A.size===8&&B.size===8&&aa.slice(1).join() ==="22,1,0,2"&&bb.slice(1).join()==="24,1,2,0","actual strip face classes");
 ok([...A].filter(e=>e.endsWith(";"+x)).length===4&&[...B].filter(e=>e.endsWith(";"+x)).length===6,"actual time-direction counts");rotations++;
}
for(let r=0;r<=4;r++)for(let t=0;t<=r;t++){
 ok((12-6*r+8*t===0)===(r===2&&t===0),"one magnetic mark cannot access other Casimir-24 branches");energyCases++;
}
const terms=[[[1,4,6]],[[1,16,3],[3,16,7]],[[6,64,4],[9,64,8]],[[1,16,-3],[3,16,9]],[[1,4,-6],[1,4,10]]];
const L=161280;const w=terms.map(ts=>ts.reduce((a,[p,u,e])=>{ok(L%(u*e)===0,"exact common denominator");return a+p*(L/(u*e));},0));
const gapdiff=2*(w[4]-w[3]-w[1]+w[0]);ok(gapdiff*420===-19*L,"nonzero exact virtual diagonal difference");
console.log(JSON.stringify({moments,haarProducts,geometry,rotations,energyCases,deltaNumerator:-19,deltaDenominator:420}));
