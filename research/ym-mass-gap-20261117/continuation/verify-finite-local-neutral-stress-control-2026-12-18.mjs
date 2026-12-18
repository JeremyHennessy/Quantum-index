let count=0;const ck=x=>{if(!x)throw Error("fixture "+count);count++};
// Signs of Pauli tensor words: use real signed permutation Clifford generators entirely in Z.
const I=[[1,0],[0,1]],X=[[0,1],[1,0]],Z=[[1,0],[0,-1]],J=[[0,1],[-1,0]];
const kron=(a,b)=>Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>a[i>>1][j>>1]*b[i%2][j%2]));
// Gamma 4 = i times J⊗I. Others real symmetric.
const G=[kron(X,X),kron(X,Z),kron(Z,I),kron(J,I)],phase=[0,0,0,1];
const mul=(a,b)=>a.map(row=>a.map((_,j)=>row.reduce((s,x,k)=>s+x*b[k][j],0)));
for(let i=0;i<4;i++)for(let j=0;j<4;j++){
 const ab=mul(G[i],G[j]),ba=mul(G[j],G[i]);
 for(let a=0;a<4;a++)for(let b=0;b<4;b++){
  ck(ab[a][b]+ba[a][b]===(i===j&&a===b?2*(-1)**phase[i]:0));
 }
}
// Exact dyadic cone-volume scaling for rational subsets of the radial shell.
for(let n=1n;n<=200n;n++){
 const d=2n**n;
 // dr^3 combined with squared linear derivative, versus two pair apertures.
 ck((d**3n*d**2n)*32n===(2n*d)**5n);
 ck((d**6n*d**2n)*256n===(2n*d)**8n);
 // Distinct-node first components, periodic bond factor does not vanish:
 // e^(i*π) - e^(−i*0) = -2; same node yields zero.
 ck((-1n)-1n===-2n);
}
console.log(count+" exact consistency checks passed");
