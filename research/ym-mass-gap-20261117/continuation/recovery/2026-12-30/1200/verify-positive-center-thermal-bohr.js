let checks=0,assert=x=>{if(!x)throw Error("check "+checks);checks++},samples=[];
for(let n of [2,3,4,8,16,32,64,128,256]){
 const e=1/(n*n),d=1/n**5,g=1,c=3,B=1,r=Math.hypot(e,d),H=Array.from({length:4},()=>Array(4).fill(0));
 function edge(i,j,w){assert(w>0);H[i][i]+=w;H[j][j]+=w;H[i][j]-=w;H[j][i]-=w}
 // state q0+,q0-,q1+,q1-
 edge(0,2,(g+d)/2);edge(1,3,(g+d)/2);edge(0,3,(g-d)/2);edge(1,2,(g-d)/2);edge(0,1,(c-e-g)/2);edge(2,3,(c+e-g)/2);
 let u=[[1,1,0,0],[0,0,1,1],[1,-1,0,0],[0,0,1,-1]];
 const expected=[[g,-g,0,0],[-g,g,0,0],[0,0,c-e,-d],[0,0,-d,c+e]];
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){let v=u[i].reduce((a,x,k)=>a+x*H[k].reduce((s,y,l)=>s+y*u[j][l],0),0)/2;assert(Math.abs(v-expected[i][j])<1e-12)}
 const Z=1+Math.exp(-2*B*g)+2*Math.exp(-B*c)*Math.cosh(B*r),w=2*Math.exp(-B*c)*Math.sinh(B*r)/Z*(d/r)**2;
 samples.push({n,inv4:w/(2*r)**4,scaledInv5:e*w/(2*r)**5,inv5:w/(2*r)**5});
}
console.log(JSON.stringify({checks,samples,scope:"four state positive graph character blocks/Bohr formula numerical asymptotic; exact analytic algebra above"}));
