// Actual checkerboard line deletion in noncompact Gaussian lattice Maxwell.
const abs=Math.abs, check=(b,s)=>{if(!b)throw Error(s)}, dot=(x,y)=>x.reduce((r,a,i)=>r+a*y[i],0);
function cg(A,b) {
  let x=new Float64Array(b.length), r=b.slice(), p=r.slice(), rr=dot(r,r);
  for(let k=0;k<160 && rr>1e-22;k++){
    const q=A(p), den=dot(p,q); check(den>0,"positive on the range"); const a=rr/den;
    for(let i=0;i<x.length;i++){x[i]+=a*p[i];r[i]-=a*q[i];}
    const z=dot(r,r);
    for(let i=0;i<x.length;i++)p[i]=r[i]+z/rr*p[i];
    rr=z;
  }
  check(rr<1e-20,"range solve"); return x;
}
let schur=0, off=0, heat=0, gauge=0;
for(const n of [4,6]){
  const V=n**4, B=4*V, pairs=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
  const shift=(x,j,k=1)=>{const s=n**j,i=Math.floor(x/s)%n;return x+s*((i+k+n)%n-i);};
  const flags=Array.from({length:B},(_,j)=>j%4===1 && (Math.floor((j>>2)/n**2)%n+Math.floor((j>>2)/n**3)%n)%2===0);
  const zero=()=>new Float64Array(B);
  const dst=(x,j)=>4*shift(x,j);
  const rows=Array.from({length:V},(_,x)=>pairs.map(([i,j])=>[4*x+i,dst(x,i)+j,dst(x,j)+i,4*x+j]));
  const qq=b=>{const o=zero();for(const s of rows)for(const [i,j,k,l] of s){const v=b[i]+b[j]-b[k]-b[l];o[i]+=v;o[j]+=v;o[k]-=v;o[l]-=v;}return o;};
  const restrict=(b,selected)=>b.map((v,i)=>flags[i]===selected?v:0);
  const inv=Array.from({length:n},(_,t)=>Array.from({length:n},(_,k)=>{const w=2*Math.PI*k/n;return Math.cos(w*t)/(6-2*Math.cos(w))/n;}).reduce((a,b)=>a+b,0));
  const solveD=b=>{const a=zero();for(let x=0;x<V;x+=n)if(flags[4*x+1])for(let t=0;t<n;t++){let z=0;for(let j=0;j<n;j++)z+=inv[(t-j+n)%n]*b[4*(x+j)+1];a[4*(x+t)+1]=z;}return a;};
  const lift=b=>{const z=restrict(b,false),w=solveD(qq(z));return z.map((v,i)=>v-w[i]);};
  const S=b=>restrict(qq(lift(b)),false);
  const face=(x,r)=>{const b=zero(),[i,j,k,l]=rows[x][r];b[i]=b[j]=1;b[k]=b[l]=-1;return b;};
  for(const x of [0,n**3+2*n**2]) {
    for(let k=0;k<6;k++){
      const b=face(x,k), u=cg(qq,b), z=solveD(b), Qz=qq(z), E=restrict(b.map((v,i)=>v-Qz[i]),false);
      const trial=cg(S,E), ref=lift(trial).map((v,i)=>v+z[i]);
      for(const y of [0,2*n**2,n**3+2*n**2])for(let j=0;j<6;j++){
        const a=face(y,j);check(abs(dot(a,u)-dot(a,ref))<1.5e-9,"exact-coordinate Schur");
        if(Math.floor(y/n**2)%n===2 && x===0){check(abs(dot(a,z))<1e-10,"disjoint selected time lines");off++;}
        schur++;
      }
      if(k===0 && x===0) {
        const grad=zero();for(let y=0;y<V;y++)for(let j=0;j<4;j++)grad[4*y+j]=Math.sin(shift(y,j)*.23)-Math.sin(y*.23);
        check(dot(S(grad),S(grad))<1e-16 && abs(dot(E,grad))<1e-11,"retained gauge null"); gauge++;
        // Direct ODE Taylor versus positive-Poisson uniformization.
        const T=0.21, M=16, change=(a,b,c)=>a.map((v,i)=>v+c*b[i]);
        const y0=trial;let P=y0.slice(), w=y0.slice();
        for(let j=1;j<=40;j++){w=S(w).map(v=>-T*v/j);P=change(P,w,1);}
        let q=y0.slice(), prob=Math.exp(-M*T), Vv=q.map(v=>prob*v);
        for(let j=1;j<=60;j++){q=change(q,S(q),-1/M);prob*=M*T/j;Vv=change(Vv,q,prob);}
        check(P.every((v,i)=>abs(v-Vv[i])<2e-10),"same-law heat expansion");heat++;
      }
    }
  }
}
console.log(JSON.stringify({schur,off,heat,gauge}));
