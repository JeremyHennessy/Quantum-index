// Offline exact four-spinor fixture. Run with node; no dependencies.
const P=1009;
const inv=a=>{let y=1,k=P-2;while(k){if(k&1)y=y*a%P;a=a*a%P;k>>=1;}return y;};
const rank=(cols,rows)=>{const basis=new Map();
 for(const v0 of cols){const v=v0.slice();for(let j=0;j<rows;j++)if(v[j]){
  if(!basis.has(j)){const a=inv(v[j]);basis.set(j,v.map(x=>x*a%P));break;}
  const w=basis.get(j),a=v[j];for(let k=j;k<rows;k++)v[k]=(v[k]-a*w[k]%P+P)%P;
 }}
 return basis.size;
};
const channel=(x,y,z,w,K)=>{let lo=Math.max(Math.abs(x-y),Math.abs(z-w)),hi=Math.min(x+y,z+w);if((x+y+z+w)%2)return [0,0];const len=h=>Math.max(0,1+Math.floor((h-lo)/2));return [len(hi),len(Math.min(hi,K))];};
const max=(x)=>Math.max(0,x);
const check=(on,msg)=>{if(!on)throw Error(msg);};
let blocks=0,cases=0,columns=0,calibrations=0;
for(let n=3;n<=45;n++)for(let K=0;K<n;K++){
 if(3*(Math.floor(K/2)+1)>n-K+1)continue;
 cases++;
 for(let a=0;a<=2*n;a+=2)for(let b=0;b<=2*n;b+=2){
  const tests=[channel(a,b,n,n,K),channel(a,n,b,n,K),channel(a,n,b,n,K)];
  if(Math.max(tests[1][1],tests[2][1])===0)continue;
  const v=[a,b,n,n],partners=[[0,1,2,3],[0,2,1,3],[0,3,1,2]],d=v.slice();
  for(const [i,j,k,l] of partners){const t=(v[i]+v[j]-v[k]-v[l])/2;d[i]-=max(t);d[j]-=max(t);d[k]-=max(-t);d[l]-=max(-t);}
  const r=d[0];check(r>=n-K&&d.every(x=>x===r),"universal powers");
  const cols=[];
  for(let u=0;u<3;u++){const [i,j,k,l]=partners[u], q=max(Math.ceil((Math.min(v[i]+v[j],v[k]+v[l])-K)/2));
   const dim=max(r-q+1);check(tests[u][0]===r+1&&tests[u][1]===dim,"CG rank");
   if(!dim)continue;
   let choose=[1];for(let j=0;j<q;j++){const next=Array(choose.length+1).fill(0);choose.forEach((x,i)=>{next[i]=(next[i]+x)%P;next[i+1]=(next[i+1]+x)%P;});choose=next;}
   for(let t=0;t<dim;t++){const v=Array(r+1).fill(0);if(u===0)v[t+q]=1;else if(u===1)v[t]=1;else choose.forEach((x,j)=>v[t+j]=x);cols.push(v);}
  }
  check(rank(cols,r+1)===cols.length,"linear form powers not direct");
  blocks++;columns+=cols.length;
 }
}
// Negative control: the unrestricted binary claim fails when total jet budget exceeds dimension.
check(rank([[1,0],[0,1],[1,1]],2)===2,"oversubscribed jets");
console.log({cases,blocks,columns});
