const perm=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]], sign=[1,-1,-1,1,1,-1];
const pos=perm.map(p=>perm[0].map(c=>p.indexOf(c)));
function det(a){return perm.reduce((s,p,i)=>s+sign[i]*p.reduce((m,c,r)=>m*a[r][c],1),0);}
function coeff(a,b,C){
  const ans=[0,0,0,0];
  pos.forEach((l,i)=>pos.forEach((r,j)=>{
    for(let bits=0;bits<8;bits++){
      let u=sign[i]*sign[j], n=0;
      for(let c=0;c<3;c++){
        const active=(bits>>c)&1; n+=active;
        u*=active?C[l[c]][r[c]]:a[l[c]][c]*b[r[c]][c];
      }
      ans[n]+=u;
    }
  }));
  return ans;
}
function direct(a,b,C,t){
  let ans=0;
  pos.forEach((l,i)=>pos.forEach((r,j)=>{
    ans+=sign[i]*sign[j]*l.reduce((v,_,c)=>v*(a[l[c]][c]*b[r[c]][c]+t*C[l[c]][r[c]]),1);
  }));
  return ans;
}
function assertion(x,msg){if(!x)throw Error(msg);}
let count=0;
const I=[[1,0,0],[0,1,0],[0,0,1]], O=I.map(v=>v.map(()=>0));
for(let h=-30;h<=30;h++){
  const a=I.map(v=>v.map(x=>h*x)), c=coeff(a,a,I);
  assertion(c.join() === [h**6,3*h**4,6*h*h,6].join(),'three orders');
  assertion(coeff(O,O,I).join()===[0,0,0,6].join(),'centered only cubic');
  count+=2;
}
let state=632;
const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)>>>25)%9-4;
const matrix=()=>I.map(v=>v.map(()=>rnd()));
for(let i=0;i<300;i++){
  const a=matrix(),b=matrix(),L=matrix(),R=matrix(),C=L.map(l=>R.map(r=>l.reduce((s,x,k)=>s+x*r[k],0)));
  const c=coeff(a,b,C);
  assertion(c[0]===det(a)*det(b),'plateau');count++;
  for(let t=-4;t<=4;t++){
    assertion(direct(a,b,C,t)===c.reduce((s,x,n)=>s+x*t**n,0),'formal cross polarization');count++;
  }
}
for(let m=3;m<=90;m++){
  const p=2**(-m), v=m*p, plateau=144*m**3*p;
  assertion((1-p)+p*Math.pow(2,m)<=2,'uniform exp moment');
  assertion(Math.abs(plateau/v/144-m*m)<1e-9,'rare-event log squared ratio');
  count+=2;
}
console.log({checks:count});
