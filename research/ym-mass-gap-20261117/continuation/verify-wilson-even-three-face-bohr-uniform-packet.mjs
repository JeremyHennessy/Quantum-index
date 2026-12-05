import assert from 'node:assert/strict';
const H=[[0n,1n,0n],[1n,1n,1n],[0n,1n,0n]];
const vs=[[1n,2n,1n],[1n,-1n,1n],[1n,0n,-1n]], es=[2n,-1n,0n];
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
let eig=0, source=0, parity=0;
for(let i=0;i<3;i++){
 const x=vs[i];
 H.forEach((r,j)=>{assert(dot(r,x)===es[i]*x[j]);eig++;});
 for(let j=0;j<i;j++){assert(dot(x,vs[j])===0n);eig++;}
}
// Doubled source compression diag(-1,2,-1) gives |amplitude|^2 = 1/2.
const p=vs[0],m=vs[1], D=[-1n,2n,-1n], pair=dot(p,m.map((x,i)=>x*D[i]));
assert(2n*pair**2n===4n*dot(p,p)*dot(m,m));source++;
// Exact character moments for spatial quartic: P=chi_1, f=(1-P²/4)².
// Character parity removes all offdiagonals; independent Haar diagonal is common.
const E=[1n,1n,2n,5n]; // moments E(P^(2k)), Catalan counts on a single loop
const ef=16n*E[0]-8n*E[1]+E[2], p2f=16n*E[1]-8n*E[2]+E[3];
assert(2n*ef+p2f===25n);source++;
// A band with common center character has no odd coefficients for a covariant source.
// Enumerate all paths of prescribed length in four parity-labeled states.
function path(at,n,sign,check){
 if(n===0){check(at,sign);return;}
 for(let j=0;j<4;j++)path(j,n-1,sign*((at<2)===(j<2)?0:1),check);
}
for(let len=1;len<=7;len++)path(0,len,1,(at,s)=>{
 if(at<2&&len%2){assert(s===0);parity++;}
});
console.log({eig,source,parity});
