const P=1009,md=a=>((a%P)+P)%P,inv=a=>{let p=P,b=1,c=0;while(p){let q=Math.floor(a/p);[a,p]=[p,a-q*p];[b,c]=[c,b-q*c]}return md(b)},fac=[1];for(let i=1;i<500;i++)fac[i]=md(fac[i-1]*i);
const C=(n,k)=>md(md(fac[n]*inv(fac[k]))*inv(fac[n-k])),fall=(n,k)=>k>n?0:md(fac[n]*inv(fac[n-k]));
function put(M,i,j,k,v){if(!v)return;let key=i+","+j+","+k,vv=md((M.get(key)||0)+v);if(vv)M.set(key,vv);else M.delete(key)}
function direct(M,axis,r){let N=new Map;for(let [key,v]of M){let [i,j,k]=key.split(",").map(Number),a=axis==="x"?i:j;if(a<r)continue;put(N,i-(axis==="x"?r:0),j-(axis==="y"?r:0),k,md(v*fall(a,r)))}return N}
function mixed(M,axis,dX,dA,r){for(let h=0;h<r;h++){let N=new Map;for(let[key,v]of M){let [i,j,k]=key.split(",").map(Number),a=axis==="x"?i:j;
 put(N,i,j,k,md(md(v*(dX-h-a))*(dA-h-k)));
 put(N,i-(axis==="x"?1:0),j-(axis==="y"?1:0),k-1,md(-md(v*a)*k));
 }M=N}return M}
function stats(M){let min=Infinity,yi=Infinity,kmin=Infinity;for(let key of M.keys()){let[i,j,k]=key.split(",").map(Number);min=Math.min(min,i+j);yi=Math.min(yi,j);kmin=Math.min(kmin,k)}return{normal:min,y:yi,k:kmin}}
let checks=0,rows=[];for(let q of[11,16,23])for(let t of[0,Math.floor(q/4),Math.floor(q/2)]){
 let h=6,n=8*q+h,r=q+1,E=n-3*r,m=n-q,M=new Map;
 for(let z=0;z<=m;z++)for(let l=0;l<=t;l++)put(M,t+z,m-z+l,r+l,md((z+t+l)%2?-md(C(m,z)*C(t,l)):md(C(m,z)*C(t,l))));
 let X=mixed(direct(M,"x",2*r),"x",n-2*r,E,r),Y=mixed(direct(X,"y",2*r),"y",n-2*r,E-r,r),a=stats(X),b=stats(Y);
 if(a.normal!==m+t-3*r||a.k!==0||b.normal!==m-5*r+t||b.y!==0)throw Error(JSON.stringify({q,t,a,b}));checks+=4;rows.push({q,t,pre:a,full:b});
}
console.log(JSON.stringify({checks,rows,scope:"explicit actual-source negative controls, exact sparse polynomial derivatives mod1009"}));
