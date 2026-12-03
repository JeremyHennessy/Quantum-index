// Exact incidence, gauge-chart, factorial and rational exponent checks; no Wilson sampling or numerical spectrum.
function verify(){
 const ok=(p,m)=>{if(!p)throw Error(m)};
 let faces=0,edges=0,charts=0,chartEdges=0,bessel=0,casimir=0,ratios=0;
 const dimsList=[[4,4,4,4],[5,7,3,4],[8,6,3,3],[3,5,4,5],[6,4,5,3]];
 for(const n of dimsList)for(const m of [-2,-1,0,1,2]){
   const d=n[0]*n[1],mod=x=>((x%d)+d)%d;
   const shift=(x,i,s=1)=>x.map((v,j)=>j===i?(v+s+n[j])%n[j]:v);
   const key=(x,i)=>x.join(",")+":"+i;
   const phase=(x,i)=>mod(i===1?m*x[0]:i===0&&x[0]===n[0]-1?-m*n[0]*x[1]:0);
   const all=[];for(let a=0;a<n[0];a++)for(let b=0;b<n[1];b++)for(let c=0;c<n[2];c++)for(let e=0;e<n[3];e++)all.push([a,b,c,e]);
   const inc=new Map();
   for(const x of all)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
     const list=[[x,i,1],[shift(x,i),j,1],[shift(x,j),i,-1],[x,j,-1]];
     const p=mod(list.reduce((s,[y,u,sign])=>s+sign*phase(y,u),0));
     ok(p===mod(i===0&&j===1?m:0),"seam plaquette phase");
     for(const [y,u,sign] of list){const k=key(y,u),v=inc.get(k)||{count:0,byPhase:new Map()};v.count++;v.byPhase.set(p,(v.byPhase.get(p)||0)+sign);inc.set(k,v);}
     faces++;
   }
   ok(inc.size===4*all.length,"every link included");
   for(const v of inc.values()){ok(v.count===6,"six incidences");ok([...v.byPhase.values()].every(c=>c===0),"exact derivative cancellation");edges++;}
   for(let i=0;i<n[0];i++)for(let j=0;j<n[1];j++){
     const g=new Map([["0,0",0]]),wrap=(x,k)=>((x%n[k])+n[k])%n[k];
     const diff=(u,v,k)=>mod(phase([wrap(i+u,0),wrap(j+v,1),0,0],k)-(k===1?m*u:0));
     for(let u=0;u<2;u++)g.set((u+1)+",0",mod(g.get(u+",0")+diff(u,0,0)));
     for(let u=0;u<3;u++)for(let v=0;v<2;v++)g.set(u+","+(v+1),mod(g.get(u+","+v)+diff(u,v,1)));
     for(let u=0;u<3;u++)for(let v=0;v<3;v++)for(let k=0;k<2;k++){
       let a=u+Number(k===0),b=v+Number(k===1);if(a>=3||b>=3)continue;
       ok(mod(g.get(a+","+b)-g.get(u+","+v))===diff(u,v,k),"local gauge difference");chartEdges++;
     }
     charts++;
   }
 }
 const fac=n=>{let s=1n;for(let j=2;j<=n;j++)s*=BigInt(j);return s};
 for(let n=1;n<=32;n++)for(let k=0;k<=40;k++){ok(fac(k+1)*fac(n+1)<=fac(k+n+1),"Bessel coefficient comparison");bessel++;}
 for(let r=4;r<=4096;r++){ok((r+1)*(r+3)<=4*r*(r+2),"Casimir-weighted grade tail monotonicity");casimir++;}
 // Rational scaling illustrations only, not actual Wilson spectra.
 for(let q=2n;q<=128n;q*=2n)for(let h=1n;h<=8n;h++)for(let v of [1n,27n,216n]){
   const top=2n*q**4n-h, bottom=2n*h*v*q;
   ok(top>0n&&top*2n*h*v>=bottom*q**3n,"required commutator amplitude exponent");
   ok(top**2n*4n*h*h*v*v>=q**6n*bottom**2n,"squared weight obstruction exponent");
   ratios++;
 }
 return {torusFixtures:dimsList.length*5,exactPlaquettePhaseChecks:faces,exactLinkStationarityChecks:edges,localChartChecks:charts,localGaugeEdgeChecks:chartEdges,besselCoefficientChecks:bessel,casimirTailChecks:casimir,rationalScalingFixtures:ratios};
}
console.log(JSON.stringify(verify(),null,2));
