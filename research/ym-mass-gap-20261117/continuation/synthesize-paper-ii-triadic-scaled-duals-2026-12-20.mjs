// Sparse dual synthesis on the degree-m balanced coefficient projection.
function synthesize(m){
 const mod=81, q=m/9, v=[0,1,2,3,4,5], B=10, E=Array.from({length:B},(_,i)=>i%2?m-q*(i>>1):q*(i>>1));
 const res=x=>Number((x%81n+81n)%81n),C=[];
 for(let d=0;d<=m;d++){let z=1n;C[d]=[];for(let k=0;k<=d;k++){C[d].push((d-k)%2?-z:z);z=z*BigInt(d-k)/BigInt(k+1);}}
 const encode=a=>a.reduce((s,x)=>s*B+x,0);
 function words(n){const result=[],a=[],counts=new Int8Array(5);
  function f(i){if(i===n){if(counts.every(z=>!z))result.push(a.slice());return;}
   for(let j=0;j<B;j++){a[i]=j;counts[j>>1]+=1-2*(j%2);f(i+1);counts[j>>1]-=1-2*(j%2);}} f(0);return result;
 }
 const raw4=words(4),raw6=words(6),r=raw6.length, index=new Map(raw6.map((a,i)=>[encode(a),i]));
 const pairs=v.flatMap(i=>v.slice(i+1).map(j=>[i,j]));
 function coefficient([x,y,z,w],k){
  const h=m-k;let t=0n;
  for(let a=Math.max(0,x-k,h-y);a<=Math.min(h,x,h-y+k);a++){
   const b=x-a,c=y-h+a,d=z-k+b;
   if(d>=0&&d<=h&&w===h-d+k-c)t+=C[h][a]*C[h][d]*C[k][b]*C[k][c];
  }return res(t);
 }
 const cache=Array.from({length:m+1},(_,k)=>Uint8Array.from(raw4,t=>coefficient(t.map(i=>E[i]),k)));
 const orig=[];
 const bc=E.map(i=>res(C[m][i]));
 for(const [i,j] of pairs){
   const I=raw4.map(u=>Uint16Array.from(E,(_,k)=>{const a=[];a[i]=k;a[j]=k^1;let t=0;for(let h=0;h<6;h++)if(h!==i&&h!==j)a[h]=u[t++];return index.get(encode(a));}));
   for(const c of cache){const a=new Uint8Array(r);for(let l=0;l<c.length;l++)if(c[l])for(let k=0;k<B;k++)a[I[l][k]]=c[l]*bc[k]%mod;orig.push(a);}
 }
 const target=Uint8Array.from(raw6,u=>{
   if(new Set(u).size!==6)return 0;
   let a=1n;for(let i=0;i<6;i++){if(u[i]%2===0)a*=C[m][E[u[i]]];for(let j=i+1;j<6;j++)if(u[i]>u[j])a=-a;}
   if(a%27n)throw Error("division");return res(a/9n);
 });
 let X=orig.map(a=>a.slice()), Y=target.slice(), P=[];
 for(let Q=mod;Q>1;Q/=3){
   const piv=[],D=[],mQ=new Uint8Array(2*Q*Q),shift=Q*Q;
   for(let j=0;j<mQ.length;j++)mQ[j]=j%Q;
   const red=a=>{for(const p of piv){const f=a[p.i];if(f)for(let j=0;j<p.I.length;j++){const k=p.I[j];a[k]=mQ[a[k]+shift-f*p.V[j]];}}};
   for(const a of X){
    red(a);let i=0;while(i<r&&a[i]%3===0)i++;
    if(i===r){D.push(a);continue;}let b=1;while(a[i]*b%Q!==1)b++;let I=[],V=[];
    for(let j=0;j<r;j++)if(a[j]){I.push(j);V.push(a[j]*b%Q);}piv.push({i,I:Uint16Array.from(I),V:Uint8Array.from(V)});
   }
   P.push(...piv);red(Y);const failure=Y.findIndex(x=>x%3);
   if(failure>=0){
    const coef=new Uint8Array(r);coef[failure]=1;
    for(let i=P.length-1;i>=0;i--){
     const p=P[i];let v=0;for(let j=0;j<p.I.length;j++)v=(v+coef[p.I[j]]*p.V[j])%mod;
     coef[p.i]=(coef[p.i]+mod-v)%mod;
    }
    const modulus=mod/Q*3, dot=a=>a.reduce((s,x,j)=>(s+x*coef[j])%modulus,0);
    if(orig.some(a=>dot(a))||!dot(target))throw Error("dual check");
    const witness=Array.from(coef,(c,i)=>c%modulus?[encode(raw6[i]),c%modulus]:null).filter(Boolean);
    return {m,cert:{modulus,value:dot(target),support:witness.length,witness}};
   }
   Y=Uint8Array.from(Y,x=>x/3);X=[];
   for(const a of D){red(a);let yes=false;for(let j=0;j<r;j++){if(a[j]%3)throw Error("deferred unit");a[j]/=3;yes||=!!a[j];}if(yes)X.push(a);}
 }
 return {m,cert:null};
}
console.log(JSON.stringify(process.argv.slice(2).map(Number).map(synthesize)));
