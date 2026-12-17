// Quaternion trace identities, angular variance and exact plaquette incidence.
const ok=(x,m)=>{if(!x)throw Error(m)};
const dot=(x,y)=>x.reduce((a,v,j)=>a+v*y[j],0);
const sc=(x,a)=>x.map(q=>q*a),sub=(x,y)=>x.map((q,i)=>q-y[i]);
const unit=x=>sc(x,1/Math.sqrt(dot(x,x)));
const axes=[[0,1,0,0],[0,0,1,0],[0,0,0,1]];
const left=([a,b,c,d],[p,q,r,s])=>[a*p-b*q-c*r-d*s,a*q+b*p+c*s-d*r,a*r-b*s+c*p+d*q,a*s+b*r-c*q+d*p];
const q=(n)=>unit(Array.from({length:4},(_,i)=>Math.sin(n*(i+2)*.371)+Math.cos((n+23)*(i+1)*.508)));
let trace=0,fit=0,geom=0;
for(let t=1;t<=6144;t++){
 const [u,s,w,x]=[q(t),q(t+13),q(2*t+1),q(t+231)];
 const a=axes.map(k=>left(k,s)),b=axes.map(k=>left(k,w));
 const g=a.reduce((v,n,i)=>v+dot(u,n)*dot(u,b[i]),0);
 ok(Math.abs(g-(dot(s,w)-dot(u,s)*dot(u,w)))<1e-12,"longitudinal trace");
 ok(Math.abs(a.reduce((v,n,i)=>v+dot(n,b[i]),0)-3*dot(s,w))<1e-12,"full trace");
 const excess=axes.reduce((v,k)=>v+dot(left(k,sub(s,w)),sub(x,s))**2,0);
 const D=1-dot(s,x),E=1-dot(w,x);
 ok(excess<=8*(D+E)**2+1e-12,"difference debit");
 trace+=2;fit++;
}
for(let L of [6,8,10])for(let x=0;x<L;x++)for(let y=0;y<L;y++)if((x+y)%2===0){
 const mod=j=>(j+L)%L;
 const u=[mod(x-1),y],v=[mod(x+1),y];
 const neigh=([i,j])=>[[mod(i-1),j],[mod(i+1),j],[i,mod(j-1)],[i,mod(j+1)]].map(a=>a.join(","));
 const a=neigh(u),b=neigh(v);ok(a.filter(k=>b.includes(k)).join("")===[x,y].join(","),"one common line");geom++;
}
const rows=[];
for(const beta of [4,8,16,32,64,128]){
 const k=6*beta,N=32768;let z=0,m=0,tan=0;
 for(let i=0;i<N;i++){const th=Math.PI*(i+.5)/N,t=Math.cos(th),w=Math.exp(k*(t-1))*Math.sin(th)**2;z+=w;m+=w*t;tan+=w*(1-t*t)/3;}
 ok(Math.abs(tan/z-(m/z)/k)<2e-14,"tangential variance identity");
 rows.push([beta,3*beta*tan/z]);
}
console.log(JSON.stringify({trace,fit,geom,rows}));
