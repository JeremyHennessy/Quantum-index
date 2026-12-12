// Independent finite checks for the strong-coupling collar majorant; not a Wilson spectrum simulation.
function need(x,m){if(!x)throw Error(m)}
const fact=n=>{let k=1;for(let i=2;i<=n;i++)k*=i;return k};
const shellCount=(L,t,w)=>{
 let n=0,k=2*Math.PI/L;for(let i=-L/2;i<L/2;i++)for(let j=-L/2;j<L/2;j++)for(let j3=-L/2;j3<L/2;j3++){
  const q=k*Math.hypot(i,j,j3);if(q>=.15&&q<=2.1&&Math.abs(q-t)<=w)n++;
 }
 return n/(L**3);
};
let shell=0,grade=0,geom=0,bessel=0,weights=0,max=0;
for(const L of [6,8,12,18,24,32])for(const t of [.16,.4,Math.log(1.5),.8,1.6,2.1]){
 for(const w of [0,.001,.01,.035,.15,.3]){
  const h=Math.sqrt(3)*Math.PI/L;
  const r0=Math.max(0,t-w-h),r1=t+w+h;
  const bound=(4*Math.PI/3)*(r1**3-r0**3)/(2*Math.PI)**3;
  const c=shellCount(L,t,w);
  need(c<=bound+1e-14,"disjoint grid cells must lie in thickened spherical shell");
  max=Math.max(max,c/(w+1/L));shell++;
 }
}
for(const L of [6,8,10]){
 const steps=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
 const o=[0,0,0], fmt=x=>x.join(","), point=(p,d)=>p.map((v,j)=>(v+d[j]+L)%L);
 const et=new Set();
 function visit(p,last,walk,edges,remaining){
  if(!remaining){if(fmt(p)===fmt(o)&&edges.size>=3){need(edges.size===4,"bare support cycle shorter than four");et.add([...edges].sort().join(";"));}return}
  for(let i=0;i<6;i++){
   if(last>=0&&i===(last^1))continue;
   const q=point(p,steps[i]);const k=[fmt(p),fmt(q)].sort().join("|");
   if(edges.has(k))continue;
   const E=new Set(edges);E.add(k);visit(q,i,[...walk,i],E,remaining-1);
  }
 }
 for(let n=1;n<=4;n++)visit(o,-1,[],new Set,n);
 need(et.size===12,"there are twelve distinct elementary loops through the root vertex");
 geom+=et.size;
}
function leading(n,b){
 function F(a){let x=1,y=1;for(let k=1;k<=30;k++){y*=b*b/(4*k*(a+k));x+=y;}return x}
 return Math.log(F(n+1)/F(1))
}
for(const b of [1,.1,.01,1e-4])for(let n=0;n<=30;n++){
 const e=leading(n,b);need(e<=1e-12&&e>=-b*b/4-1e-12,"Bessel correction bound");
 const sites=24, g=Math.max(n,4);
 if(b<=.01)need(b*b*sites**2*(b/2)**g/b**4<=1,"magnetic-to-kinetic budget in specified volume range");
 bessel++;
}
for(let g=0;g<=19;g++)for(let k=0;k<=g;k++){
 need(fact(k+1)*fact(g-k+1)<=fact(g+1)*(1+1e-12),"factorial partition bound");grade++;
}
for(const b of [1e-6,1e-12,1e-30])for(const N of [4,5,9,18])for(const L of [6,12,24]){
 let G=0,logfac=0,log= Math.log(2/b);
 while(logfac+Math.log(G+2)<=log/2){G++;logfac+=Math.log(G+1)}
 const x=(L**3)**.25*(b/2)**(N-1);
 if(G<4)continue;
 let finite=0;for(let g=4;g<=G;g++)finite+=(4*x)**g;
 const upper=(4*x)**4/(1-4*x);
 need(finite<=upper*(1+1e-12)||upper===0,"weighted grade shell budget");
 need(log-logfac>=log/2-1e-12,"different grade margin");
 weights++;
}
const result={shellGridCases:shell,exactRootCycles:geom,seriesControls:bessel,factorialControls:grade,weightedGradeControls:weights,maxGridRatio:max};
if(typeof console!=="undefined")console.log(JSON.stringify(result));
