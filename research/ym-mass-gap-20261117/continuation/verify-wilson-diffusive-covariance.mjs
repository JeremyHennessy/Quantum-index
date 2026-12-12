// Independent arithmetic checks for the signed Wilson Witten bound.
// Run: node verify-wilson-diffusive-covariance.mjs. No compact-law simulation.
const ok=(c,m)=>{if(!c)throw Error(m)}
let seed=35293
const roll=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
const mult=(a,b)=>[
 a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],
 a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],
 a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],
 a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]]
const inv=q=>q.map((x,i)=>i?-x:x)
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0)
const axis=i=>Array.from({length:4},(_,j)=>+(j===i+1))
const neg=q=>q.map(x=>-x)
const q0=[1,0,0,0], mulAll=as=>as.reduce(mult,q0)
const Q=[]
for(let j=0;j<4;j++)for(const s of [-2,2]) Q.push(Array.from({length:4},(_,i)=>i===j?s:0))
for(let mask=0;mask<16;mask++)Q.push(Array.from({length:4},(_,i)=>(mask>>i)&1?1:-1))
let Hess=0, spectral=0
for(let trial=0;trial<240;trial++){
 const qs=Array.from({length:4},()=>Q[roll(Q.length)])
 const sg=[1,1,-1,-1].map(s=>trial%2?s:-s)
 const plain=qs.map((q,i)=>sg[i]===1?q:inv(q))
 for(let e=0;e<4;e++) for(let f=e+1;f<4;f++){
   const A=[]
   for(let i=0;i<3;i++){
     const row=[]
     for(let j=0;j<3;j++){
       const term=plain.slice()
       for(const [l,b] of [[e,axis(i)],[f,axis(j)]])
         term[l]=sg[l]===1?mult(plain[l],b):mult(neg(b),plain[l])
       const x=-mulAll(term)[0]
       const vary=(a,b)=>plain.map((q,l)=>{
         if(l!==e&&l!==f)return q
         let z=l===e?axis(i):axis(j)
         z=z.map(v=>v*(l===e?a:b)*sg[l])
         let id=[1+z[0],z[1],z[2],z[3]]
         return sg[l]===1?mult(q,id):mult(id,q)
       })
       // Four exact parity samples isolate the mixed coefficient.
       const odd=(mulAll(vary(1,1))[0]-mulAll(vary(1,-1))[0]-
                  mulAll(vary(-1,1))[0]+mulAll(vary(-1,-1))[0])/4
       ok(x===-odd,"mixed derivative parity")
       row.push(x);Hess++
     }
     A.push(row)
   }
   // A 3x3 submatrix of a scaled orthogonal quaternion multiplication.
   // Independently recover the missing real-input column with the same insertion.
   const col=A.map((_,i)=>{
     const t=plain.slice(),b=axis(i)
     t[e]=sg[e]===1?mult(plain[e],b):mult(neg(b),plain[e])
     t[f]=sg[f]===1?plain[f]:neg(plain[f])
     return -mulAll(t)[0]
   })
   for(let i=0;i<3;i++)for(let j=0;j<3;j++)
     ok(dot(A[i],A[j])+col[i]*col[j]===(i===j?256:0),"Hessian block norm")
   spectral++
 }
}
let incidence=0
for(const N of [3,4,5]){
 const V=N**4, ind=a=>((a[0]*N+a[1])*N+a[2])*N+a[3]
 const at=i=>Array.from({length:4},(_,j)=>Math.floor(i/N**(3-j))%N)
 const st=(a,j)=>a.map((x,i)=>i===j?(x+1)%N:x)
 const counts=Array(V*4).fill(0), adj=Array.from({length:V*4},()=>new Set())
 for(let x=0;x<V;x++)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
   const p=[4*x+i,4*ind(st(at(x),i))+j,4*ind(st(at(x),j))+i,4*x+j]
   ok(new Set(p).size===4,"no repeated link")
   for(const e of p){counts[e]+=3;for(const f of p)if(f!==e)adj[e].add(f)}
 }
 for(let e=0;e<counts.length;e++){ok(counts[e]===18&&adj[e].size<=18,"row debit");incidence++}
}
let weighted=0
for(let n=4;n<=40;n+=2)for(let t=0;t<80;t++){
 const signs=Array.from({length:n},()=>roll(2)?1:-1)
 const w=Array.from({length:n},(_,i)=>1n<<BigInt(Math.min(i,n-i)))
 const v=Array.from({length:n},()=>BigInt(roll(17)-8))
 let q=0n,target=0n,base=0n,m=0n
 for(let i=0;i<n;i++){
   const j=(i+1)%n,s=BigInt(signs[i]),u=v[i],z=v[j]
   const w4=2n*w[i]/w[j]+2n*w[j]/w[i] // 4 cosh
   q+=4n*(u*u+z*z)-2n*s*u*z*w4
   base+=4n*(u-s*z)**2n
   target+=-2n*s*u*z*(w4-4n)
   m+=u*u
 }
 ok(q-base===target&&q>=-2n*m,"weighted signed quadratic form")
 weighted++
}
// Two deterministic quadratic comparisons against the true four-dimensional
// discrete transverse Maxwell dispersion. Trace factorization is exact;
// exponentials are numerical, so these support only the analytical estimates.
let maxwell=0
const ratios=[]
for(const N of [16,32,64,128,256,512,1024]){
 const times=[1,2,4,8,16,32,64,128,256,512,1024].filter(T=>64*T<=N*N)
 for(const T of times){
   const one=Array.from({length:N},(_,m)=>Math.exp(-8*T*Math.sin(Math.PI*m/N)**2))
   const fact=3*((one.reduce((s,x)=>s+x,0)/N)**4-N**(-4))
   const scaled=T*T*fact
   ratios.push(scaled)
   ok(scaled>0.004&&scaled<0.006,"nonzero Maxwell T^-2 trace")
   if(N===16 || (N===32 && T===8)){
     let count=0
     for(const a of one)for(const b of one)for(const c of one)for(const d of one)count+=a*b*c*d
     ok(Math.abs(3*(count-1)/N**4-fact)<1e-10,"four dimensional direct sum")
   }
   maxwell++
 }
}
const q=(T,r,K)=>Math.min(r/2,r*r/(8*K*T))
let opt=0
for(const T of [.1,1,4,30,1000])for(const r of [1,5,30,121,1000])for(const K of [1,18]){
 const u=Math.min(1,r/(4*K*T))
 ok(-u*r+2*K*T*(Math.cosh(u)-1)<=-q(T,r,K)+1e-12,"conjugation optimization")
 opt++
}
console.log(JSON.stringify({mixedDerivativeChecks:Hess,mixedFullBlockChecks:spectral,incidenceRows:incidence,signedConjugationForms:weighted,maxwellChecks:maxwell,maxwellScaledTraceRange:[Math.min(...ratios),Math.max(...ratios)],distanceTimeChecks:opt}))
