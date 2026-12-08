const S=[[36n,6n,6n],[6n,35n,1n],[6n,1n,35n]];
const wick=(ids)=>{if(ids.length===0)return 1n;let r=0n;for(let j=1;j<ids.length;j++)r+=S[ids[0]][ids[j]]*wick(ids.slice(1).filter((_,i)=>i!==j-1));return r;};
const ck=(x,m)=>{if(!x)throw Error(m)};
let tests=0;
for(let a=-5n;a<=5n;a++)for(let b=-5n;b<=5n;b++)for(let c=-5n;c<=5n;c++){
 const M=[[a,b,c],[b,c,a],[c,a,b]];
 const Q=(v,w)=>v.reduce((x,y,i)=>x+y*w.reduce((r,s,j)=>r+M[i][j]*s,0n),0n);
 const E=(tail)=>M.reduce((r,row,i)=>r+row.reduce((z,v,j)=>z+v*wick([i,j,...tail]),0n),0n);
 const t1=E([1,1])-E([])*S[1][1],t2=E([2,2])-E([])*S[2][2];
 const cum=E([1,1,2,2])-E([1,1])*S[2][2]-E([2,2])*S[1][1]-E([])*wick([1,1,2,2])+2n*E([])*S[1][1]*S[2][2];
 ck(t1===2n*Q(S[1],S[1])&&t2===2n*Q(S[2],S[2]),"singles");
 ck(cum===8n*S[1][2]*Q(S[1],S[2]),"joint");
 const q=S[1].map((z,i)=>z+S[2][i]);ck(Q(q,q)-Q(S[1],S[1])-Q(S[2],S[2])===2n*Q(S[1],S[2]),"polarization");tests++;
}
console.log({exactMatrixTests:tests});
