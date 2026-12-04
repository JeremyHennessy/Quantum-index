// Node.js; exact algebra checks for signed diagonal scores and SVD differential.
const ck=(x,y)=>{if(!x)throw Error(y);};
const mul=([a,b,c,d],[w,x,y,z])=>[a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w];
const adj=([a,b,c,d])=>[a,-b,-c,-d],dot=(a,b)=>a.reduce((s,v,j)=>s+v*b[j],0);
const axis=[[0,1,0,0],[0,0,1,0],[0,0,0,1]];
let gaps=0, rayleigh=0,jacobians=0;
for(let a=0;a<=30;a++)for(let b=0;b<=a;b++)for(let c=0;c<=b;c++)for(const sign of [-1,1]){
 const D=[a,b,sign*c];
 const vals=[a+b+sign*c,a-b-sign*c,-a+b-sign*c,-a-b+sign*c].sort((x,y)=>y-x);
 ck(2*(vals[0]-vals[1])===4*(b+sign*c),"signed gap");gaps++;
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  const block=[D[j],-D[i],-D[i],D[j]];
  ck(Math.abs(block[0]*block[3]-block[1]*block[2])===Math.abs(D[j]**2-D[i]**2),"Jacobian block");jacobians++;
 }
}
for(let x=-8;x<=8;x++)for(let y=-8;y<=8;y++)for(let z=-8;z<=8;z++){
 const s=x*x+y*y+z*z, u=[1-s,2*x,2*y,2*z],N=(s+1)**2;
 for(const D of [[8,5,-3],[7,5,5],[4,4,-4],[8,0,0]]){
  const exact=axis.reduce((sum,a,j)=>sum+D[j]*dot(mul(mul(u,a),adj(u)),a),0);
  const closed=D.reduce((a,b)=>a+b,0)*N-2*((D[1]+D[2])*u[1]**2+(D[0]+D[2])*u[2]**2+(D[0]+D[1])*u[3]**2);
  ck(exact===closed,"quaternion score");rayleigh++;
 }
}
console.log({gaps,rayleigh,jacobians});
