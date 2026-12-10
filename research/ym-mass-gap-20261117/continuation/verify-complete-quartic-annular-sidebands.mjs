const ok=(b,msg)=>{if(!b)throw new Error(msg);};
const m=1;
function root(q,s,S,k){
 const w=Math.sqrt(q*q+s),A=w+q,M2=m*m+k*k,D=S-m*m-s;
 const disc=D*D-4*s*M2,R=Math.sqrt(disc),u=(D+R)/(2*A);
 return {w,A,M2,D,R,u,small:s>0?2*s*M2/(A*(D+R)):null};
}
const near=(x,y,t)=>Math.abs(x-y)<=t*Math.max(1,Math.abs(x),Math.abs(y));
let roots=0,smallTails=0,jacobian=0;
for(const q of [.25,.5,.8])for(const s of [-.04,-.004,-.0002,0,.0002,.004,.04])for(const S of [9,10,13,25,40])for(const k of [0,.2,1,3,6,12]){
 const {w,A,M2,D,R,u,small}=root(q,s,S,k),E=(u+M2/u)/2,p=(M2/u-u)/2;
 ok(near((E+w)**2-(p+q)**2-k*k,S,1e-11),"recover actual invariant mass");
 ok(near(E*E-p*p-k*k,m*m,1e-11),"incoming mass shell"); roots++;
 const h=1e-4,du=(root(q,s,S+h,k).u-root(q,s,S-h,k).u)/(2*h);
 ok(near(du,1/(A-s*M2/(A*u*u)),2e-8),"plus-branch Jacobian");
 const u0=u, ep=(u0+h+M2/(u0+h))/2, em=(u0-h+M2/(u0-h))/2;
 const pp=(M2/(u0+h)-u0-h)/2,pm=(M2/(u0-h)-u0+h)/2;
 ok(near(-(pp-pm)/(2*h)/((ep+em)/2),1/u,2e-7),"direct rapidity Jacobian");
 jacobian++;
 if(small!==null){
   const e=(small+M2/small)/2;
   ok(e>=A*D/(4*s),"small root is in high incoming tail");
   ok(near(A*small+s*M2/(A*small),D,1e-11),"small root equation");smallTails++;
 }
}
let inverse=0;
for (const q of [.25,.5,.8]) for(const s of [-.001,-.004,-.01,-.05]){
 const w=Math.sqrt(q*q+s);
 for(const dz of [0,1,18,900]){
   const k=.52,E=Math.hypot(m,k,dz),S=(E-w)**2-(dz-q)**2-k*k;
   if(S>=9){ok(E>=(8*m*m-s)/(2*(q-w))-1e-10,"reverse initial threshold");inverse++;}
 }
}
const j=(q,s)=>{const w=Math.sqrt(q*q+s),S=4+4*w+s;return Math.sqrt(1-4/S)/(2*w);};
const derivative=7*Math.sqrt(3)/4;
let limits=0;
for (const h of [2**-8,2**-9,2**-10,2**-11,2**-12,2**-13]){
 const g=j(.5,0),numeric=(j(.5,h)-2*g+j(.5,-h))/h**2;
 ok(near(numeric,derivative,3e-4),"explicit nonzero cubic coefficient");limits++;
}
ok(inverse>0,"nonempty spacelike reverse threshold test");
console.log(JSON.stringify({roots,jacobian,smallTails,inverse,limits,derivative},null,2));
