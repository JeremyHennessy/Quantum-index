
const assert=(x,m)=>{if(!x)throw Error(m);};
const mod=(x,p)=>((x%p)+p)%p;
function pow(a,b,p){let t=1;while(b){if(b&1)t=t*a%p;a=a*a%p;b>>=1;}return t;}
function ff(x,j,p){if(j>x)return 0;let y=1;for(let i=0;i<j;i++)y=y*(x-i)%p;return y;}
function choose(n,k){let s=1;for(let i=1;i<=k;i++)s=s*(n-i+1)/i;return Math.round(s);}
function jet(n,J,r,t,p){
  let a=0;
  for(let u=0;u<=t;u++){
    const term=choose(t,u)%p*ff(r,t-u,p)%p*ff(n-r,u,p)%p*ff(J-r,u,p)%p*ff(n-J+r,t-u,p)%p;
    a=mod(a+((u&1)?-term:term),p);
  }
  return a;
}
function rec(n,J,q,t,p){
  const lambda=(n-t)*(n-t+1), M=J-n;
  let last=0, now=1, ans=[];
  for(let r=0;r<=J;r++){
    if(r<=q)ans.push(now);
    const d=M*(M+1)+(n-r)*(r+1)+(n-J+r)*(J-r+1);
    const residue=mod((lambda-d)*now-(n-J+r)*r*last,p);
    if(r===J){assert(residue===0,"terminal eigenvalue");break;}
    const u=mod((n-r)*(J-r),p);
    assert(u,"irreducible weight chart");
    last=now;now=residue*pow(u,p-2,p)%p;
  }
  return ans;
}
function rank(rows,p){
  const a=rows.map(r=>r.slice());let r=0;
  for(let i=0;i<a[0].length;i++){
    let j=r;while(j<a.length&&!a[j][i])j++; if(j===a.length)continue;
    [a[r],a[j]]=[a[j],a[r]];
    const d=pow(a[r][i],p-2,p);
    for(let j=r+1;j<a.length;j++){
      const v=a[j][i]*d%p;for(let k=i;k<a[j].length;k++)a[j][k]=mod(a[j][k]-v*a[r][k],p);
    }
    if(++r===a.length)break;
  }
  return r;
}
function qlk(n,K){const q=K>>1, k=K-((K^n)&1); return {q,k,L:(n-k)/2,U:(n+k)/2};}
function claimed(n,K){const{q,k}=qlk(n,K);return (q+1)*(3*(n-2*q-k-2)+q+1);}
function main(){
  let jets=0,ranks=0,controls=0,sector=0,rankCount=0;
  const settings=[[29,9],[30,9],[32,9],[38,11],[58,18],[86,26]];
  for(const [n,K] of settings){
    const {q,k,L,U}=qlk(n,K);
    const regular=Array.from({length:n+1},(_,j)=>j).filter(j=>j>q&&j<n-q&&(j<L||j>U));
    const top=Array.from({length:q+1},(_,t)=>n-t);
    assert(regular.length===n-2*q-k-2,"regular grade count");
    for(const J of regular.concat(top)){
      const row=(spect,t)=>{const z=[0,0,0];z[spect]=J;z[(spect+1)%3]=n;z[(spect+2)%3]=n-t;return z;};
      for(let t=0;t<=q;t++)for(let i=0;i<3;i++){
        const z=row(i,t);assert(Math.min(...z)>q&&z.filter(j=>j>=L&&j<=U).length===0,"nine-cut zero");
        assert(Math.max(...z)*2<=z.reduce((a,b)=>a+b,0),"triangle");
        for(let j=0;j<3;j++)if(j!==i&&!top.includes(J))assert(!regular.includes(z[j]),"other-family vanishing");
        sector++;
      }
      for(const p of [1009,1019]){
        const R=[];
        for(let t=0;t<=q;t++){
          const w=rec(n,J,q,t,p);
          const j0=jet(n,J,0,t,p);assert(j0,"endpoint transvectant");
          for(let r=0;r<=q;r++){assert(jet(n,J,r,t,p)===j0*w[r]%p,"independent transvectant");jets++;}
          R.push(w);
        }
        assert(rank(R,p)===q+1,"prefix rank");ranks++;
        if(q>0){R[q]=R[0];assert(rank(R,p)===q,"duplicate spectral row");controls++;}
      }
    }
    assert((3*regular.length+top.length)*(q+1)===claimed(n,K),"combined count");rankCount++;
  }
  for(let n=29;n<=240;n++)for(let K=0;K<=Math.floor(9*n/29);K++){
    const {k,q,L,U}=qlk(n,K);if(k<0)continue;
    assert(q<L&&n-q>U&&n-2*q-k-2>=0,"arithmetic prerequisites");
    rankCount++;
  }
  return {jets,ranks,controls,sector,rankCount,examples:settings.map(([n,K])=>[n,K,claimed(n,K)])};
}

console.log(JSON.stringify(main(),null,2));
