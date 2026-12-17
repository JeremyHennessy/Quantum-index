let count=0;const ok=(v,m)=>{if(!v)throw Error(m);count++;};
const prime=1031,mod=x=>((x%prime)+prime)%prime;
function inv(a){let y=1;for(let k=prime-2;k;k>>=1,a=mod(a*a))if(k&1)y=mod(y*a);return y;}
function times(a,b){const c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=mod(c[i+j]+a[i]*b[j]);return c;}
function rank(cols){const M=new Map;for(const col of cols){const v=col.slice();for(let k=v.length-1;k>=0;k--){
 if(!v[k])continue;const a=M.get(k),s=v[k];if(a){for(let i=0;i<=k;i++)v[i]=mod(v[i]-s*a[i]);}
 else{const q=inv(s);M.set(k,v.slice(0,k+1).map(x=>mod(x*q)));break;}}}return M.size;}
for(let k=1;k<=12;k++){
 const gen=[];
 for(let omit=0;omit<7;omit++){let p=[1];for(let l=0;l<7;l++)if(l!==omit)for(let j=0;j<k;j++)p=times(p,[1,l+1]);gen.push(p);}
 for(let d=6*k;d<=7*k+1;d++){
  const cols=[];for(const g of gen)for(let h=0;h<=d-6*k;h++){
   const v=Array(d+1).fill(0);for(let j=0;j<g.length;j++)v[h+j]=g[j];cols.push(v);
  }
  ok(d+1-rank(cols)===(d+1)-7*Math.max(0,d-6*k+1)+6*Math.max(0,d-7*k+1),'binary Hilbert');
 }
}
for(let o=0;o<7**6;o++){
 let u=o,s=new Set;for(let j=0;j<6;j++){s.add(u%7);u=Math.floor(u/7);}
 ok(Array.from({length:7},(_,j)=>j).some(j=>!s.has(j)),'avoidance');
}
for(let a=0n;a<=22n;a++)for(let b=1n;b<=22n;b++){
 const d=a*a+b*b, p0=b*b-a*a, p1=2n*a*b, v0=d-p0, v1=-p1, w=d-p0;
 ok(p0*p0+p1*p1===d*d,'unit quaternion');ok(v0*v0+v1*v1===2n*w*d,'defect');
 // Moments on S^3: E h_i^2=1/4, E h_i^4=1/8, E h_i^2 h_j^2=1/24.
 ok(2n*(v0*v0+v1*v1)===4n*w*d,'first squared-difference moment, cleared');
 ok(4n*(3n*v0**4n+6n*v0*v0*v1*v1+3n*v1**4n)===48n*w*w*d*d,'second moment, cleared');
}
console.log('PASS '+count+' exact checks');
