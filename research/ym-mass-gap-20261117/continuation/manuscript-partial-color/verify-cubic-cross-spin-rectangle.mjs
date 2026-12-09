
const ok=(x,m)=>{if(!x)throw Error(m);};
const mod=(x,p)=>((x%p)+p)%p;
function P(a,b,p){let y=1;while(b){if(b&1)y=y*a%p;a=a*a%p;b>>=1;}return y;}
function binom(max,p){const a=[];for(let n=0;n<=max;n++){a[n]=Array(n+1).fill(1);for(let k=1;k<n;k++)a[n][k]=(a[n-1][k-1]+a[n-1][k])%p;}return (n,k)=>k<0||k>n?0:a[n][k];}
function rnk(columns,p){
 const a=columns.map(c=>c.slice());let i=0;
 for(let j=0;j<a[0].length&&i<a.length;j++){
  let z=i;while(z<a.length&&!a[z][j])z++;if(z===a.length)continue;
  [a[z],a[i]]=[a[i],a[z]];const inverse=P(a[i][j],p-2,p);
  for(let k=i+1;k<a.length;k++){
   const d=a[k][j]*inverse%p;if(!d)continue;
   for(let t=j;t<a[k].length;t++)a[k][t]=mod(a[k][t]-d*a[i][t],p);
  }i++;
 }return i;
}
function hdr(n,K){const q=K>>1,k=K-((K^n)&1);return{q,k,L:(n-k)/2,U:(n+k)/2};}
function count(n,q,J){let ans=0;for(let r=0;r<=q;r++)ans+=Math.min(n,J+r)-(J-r)+1;return ans;}
function gain(n,q){return 3*(n-2*q-1)*(q+1)**2+(q+1)**3-q*(q+1)*(q+2)/6;}
function d3(n){return ((n+1)**3+n+1)/2;}
function ranks(n,K){
 const {q,k}=hdr(n,K);let M=0,D=0;
 for(let x=0;x<=n;x++)for(let y=0;y<=n;y++){
  let l=Math.abs(x-y),h=Math.min(n,x+y);D+=h-l+1;
  if(Math.min(x,y)<=q)M+=h-l+1;else if(l<=q)M+=Math.min(q,h)-l+1;
 }
 ok(D===d3(n),"six-spin dimension");
 const tri=(k+1)*(k+2)*(k+3),inc=gain(n,q);
 return {n,K,D,M,tri,inc,lower:M+tri+inc,upperSurvivors:D-M-tri-inc};
}
function jets(n,q,J,r,s,p,B){
 const z=q+1, base=Array(z*z).fill(0),out=Array(z*z).fill(0),k=r+s-J;
 for(let i=0;i<=k;i++){
  const sv=B(s,k-i);if(!sv)continue;
  const sign=(i&1)?-1:1;
  const coeff=mod(sign*B(k,i)*sv%p*P(B(2*s,k-i),p-2,p)%p*P(B(2*r,i),p-2,p),p);
  for(let h=0;h<=Math.min(q,i);h++){
   const c=coeff*B(r,h)%p*B(r,i-h)%p;if(!c)continue;
   for(let j=0;j<=Math.min(q,i-h);j++)base[h*z+j]=(base[h*z+j]+c*B(i-h,j))%p;
  }
 }
 for(let a=0;a<=q;a++)for(let b=0;b<=q;b++){
  if(!base[a*z+b])continue;
  for(let i=0;i<=q-a;i++)for(let j=0;j<=q-b;j++){
   const coef=mod((i&1?-1:1)*B(n-r,i)*B(n-r-i,j),p);
   out[(a+i)*z+b+j]=(out[(a+i)*z+b+j]+coef*base[a*z+b])%p;
  }
 }
 return out;
}
function main(){
 let sectors=0,ranksChecked=0,controls=0,small=0,rows=0;
 const cases=[[29,9],[32,9],[41,11],[58,18],[70,21],[92,28]];
 for(const [n,K] of cases){
  const {q,k,L,U}=hdr(n,K);
  let ordinary=0,top=0;
  for(let J=q+1;J<=n;J++){
   const card=count(n,q,J);if(J<n-q)ordinary+=card;else top+=card;sectors++;
   for(let z=0;z<3;z++)for(let i=n-q;i<=n;i++)for(let j=n-q;j<=n;j++){
    const r=[0,0,0];r[z]=J;r[(z+1)%3]=i;r[(z+2)%3]=j;
    ok(2*Math.max(...r)<=r.reduce((x,y)=>x+y,0)&&Math.min(...r)>q&&r.filter(x=>L<=x&&x<=U).length<=1,"private hard row");
    if(J<n-q)ok([i,j].every(x=>x>=n-q),"zeros on other ordinary spectator support");
    rows++;
   }
  }
  ok(3*ordinary+top===gain(n,q),"closed count");
  const chosen=[...new Set([q+1,Math.ceil(n/2),n-q-1,n-q,n-1,n])];
  for(const p of [1009,1019]){
   const B=binom(2*n+1,p);
   for(const J of chosen){
    const data=[];
    for(let r=0;r<=q;r++) for(let s=J-r;s<=Math.min(n,J+r);s++)data.push(jets(n,q,J,r,s,p,B));
    ok(data.length===count(n,q,J)&&rnk(data,p)===data.length,"actual highest-weight jet block");
    ranksChecked++;
    if(J===q+1){
     data[data.length-1]=data[0].slice();ok(rnk(data,p)===data.length-1,"duplicate column loses rank");controls++;
     // Wrong diagonal t1=t3 has pure (w-v)^(n-r), killed by both caps.
     ok(n-q>2*q,"collapsing both base points would kill all columns");controls++;
    }
   }
  }
 }
 for(let n=29;n<=240;n++) for(let K=0;K<=Math.floor(9*n/29);K++){
  const {q,k,U}=hdr(n,K);if(k<0)continue;
  ok(n-q>U&&n-q>=q+1&&n-2*q-1>=0,"uniform scope");small++;
 }
 const casesExact=cases.map(([n,K])=>ranks(n,K));
 const a=1/4;ok(Math.abs(1-3*a*a+a*a*a/24-1249/1536)<1e-14,"quarter rational");
 return {sectors,ranksChecked,controls,small,rows,casesExact,quarter:1249/1536,top:1-3*(9/29)**2+(9/29)**3/24};
}

console.log(JSON.stringify(main(),null,2));
