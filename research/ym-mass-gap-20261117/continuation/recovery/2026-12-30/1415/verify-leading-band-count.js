
let checks=0,sets=0,gapMin=1e99;function ck(x){if(!x)throw Error("bad "+checks);checks++}
function Q(N,J,m){let d=(3*N-J)/2,c=Math.max(0,d-N),R=d-3*c,M=m-c;return Math.max(0,R+1-3*Math.max(0,R-M+1))}
for(let q=16;q<=192;q++)for(let h=0;h<8;h++){
 let n=8*q+h,r=q+1,E=n-3*r,N=n+r,NN=N+2*r,m=n-q;let src=[],tgt=[];
 for(let j=0;j<=q;j++){
  let S=0,T=0;
  for(let J=Math.abs(E-2*j);J<=E+2*j;J+=2){let v=Q(N,J,m),loc=Math.max(0,J-6*q-5);ck(v>=loc);S+=v-loc}
  let k=j+3*r;
  for(let J=Math.abs(E-2*k);J<=E+2*k;J+=2){if(J>=NN)continue;T+=Q(NN,J,m)}
  src.push(S);tgt.push(T)
 }
 let top=src[q]-tgt[q];ck(top>0);gapMin=Math.min(gapMin,top);
 let j0=Math.ceil(3*q/4),j1=0;while(2*(4*q-j1)**2>=23*q*q)j1++; 
 for(let lo of [j0,j1]){let s=src.slice(lo).reduce((a,b)=>a+b,0),t=tgt.slice(lo).reduce((a,b)=>a+b,0);ck(s>t)}
 sets++;
}
console.log("PASS",checks,"exact count assertions",sets,"moving-residue grades, min top gap",gapMin)
