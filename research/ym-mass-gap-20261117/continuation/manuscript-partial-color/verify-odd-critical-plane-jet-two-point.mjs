// Run: node verify-odd-critical-plane-jet-two-point.mjs
let checked=0, equality=0;
const perm=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
for(const p of [1009,1013]){
 const mod=x=>((x%p)+p)%p;
 const pow=(a,b)=>{let r=1;for(a=mod(a);b;b>>=1,a=mod(a*a))if(b&1)r=mod(r*a);return r;};
 const inv=a=>{if(!mod(a))throw Error("zero pivot");return pow(a,p-2);};
 const zero=(x,label)=>{if(mod(x))throw Error(label+" "+mod(x));};
 for(const den of [1,2,7,13])for(let m=1;m<=12;m++){
   const alpha=inv(den), rows=[];
   for(let a=m;a>=0;a--)for(let b=a;b>=0;b--){const c=2*m-a-b;if(c>=0&&c<=b)rows.push([a,b,c]);}
   const idx=new Map(rows.map((x,i)=>[x.join(),i]));
   const L=rows.map(()=>rows.map(()=>0));
   const orb=v=>[...new Set(perm.map(q=>q.map(i=>v[i]).join()))].map(s=>s.split(",").map(Number));
   rows.forEach((v,k)=>{
     const pieces=orb(v);
     for(const a of pieces){
       const i=idx.get(a.join());
       if(i!==undefined)L[i][k]+=alpha*a.reduce((s,x)=>s+x*x,0);
     }
     for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)for(const a of pieces)if(a[i]>a[j]){
       const d=a[i]-a[j];
       for(let t=0;t<=d;t++){
         const b=[...a];b[i]-=t;b[j]+=t;
         const row=idx.get(b.join());
         if(row!==undefined)L[row][k]+=d*(t===0||t===d?1:2);
       }
     }
   });
   const lambda=mod(2*alpha*m*m+2*m), coeff=[1];
   zero(L[0][0]-lambda,"top eigen");
   for(let i=1;i<rows.length;i++){
     for(let j=i+1;j<rows.length;j++)zero(L[i][j],"dominance triangularity");
     coeff.push(mod(coeff.reduce((s,x,j)=>mod(s+mod(L[i][j])*x),0)*inv(lambda-L[i][i])));
   }
   let mass=0,X=0,Y=0;
   rows.forEach((v,i)=>orb(v).forEach(a=>{
      mass=mod(mass+coeff[i]); X=mod(X+coeff[i]*a[0]**2); Y=mod(Y+coeff[i]*a[0]*a[1]);
   }));
   let hook=1;
   for(let a=0;a<m;a++)hook=mod(mod(hook*mod(3+alpha*a))*inv(1+alpha*a));
   zero(mass-hook,"monic hook");
   const F3=mod(3*mod((alpha+1)*Y-X)+2*m*mass), F2=mod(3*m*mod(alpha*m+1));
   zero(F3-mass*m*mod(alpha*m+1),"three-cell test");
   if(m===1){zero(F2-F3,"smallest case equality");equality++;}
   checked++;
 }
}
console.log(JSON.stringify({exactModularCases:checked,smallestCaseEqualities:equality}));
