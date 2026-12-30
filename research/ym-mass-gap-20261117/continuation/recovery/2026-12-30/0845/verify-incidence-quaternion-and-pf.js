// Independent exact modular and structural checks, 08:45. Node-compatible.
const P=1009;function mod(x){return ((x%P)+P)%P}
function pow(x,n){let y=1;for(;n;n>>=1,x=mod(x*x))if(n&1)y=mod(y*x);return y}
function assert(x,m){if(!x)throw Error(m||"assertion")}
const f=[1];for(let i=1;i<=200;i++)f[i]=mod(f[i-1]*i);const inv=f.map(x=>pow(x,P-2));function ch(n,k){return k<0||k>n?0:mod(mod(f[n]*inv[k])*inv[n-k])}
function rank(a){let r=0;for(let j=0;j<a[0].length&&r<a.length;j++){let z=r;while(z<a.length&&!a[z][j])z++;if(z===a.length)continue;[a[z],a[r]]=[a[r],a[z]];const c=pow(a[r][j],P-2);for(let k=j;k<a[r].length;k++)a[r][k]=mod(a[r][k]*c);for(let z=r+1;z<a.length;z++)if(a[z][j]){const c=a[z][j];for(let k=j;k<a[z].length;k++)a[z][k]=mod(a[z][k]-c*a[r][k])}r++}return r}
let cases=0,full=0,struct=0;let groups=[];
for(let q of [4,8,16,17])for(let h of [0,6,7]){
let n=8*q+h,m=n-q,r=q+1,E=n-3*r,count=0,ff=0;
for(let F=0;F<=2*q;F++)for(let s=0;s<=2*r;s++){
 let p0=Math.max(0,s-r),q0=s-p0,L=Math.max(r+2*p0,F-q+2*r-2*q0),U=Math.min(n-2*r+2*p0,m+F-r-2*q0);
 let W=U-L+1,ilo=Math.max(0,F-q),ihi=Math.min(q,F),H=ihi-ilo+1;
 assert(W===5*q+h-2-Math.abs(F+1-2*s));assert(L>=ilo&&U<=m+ihi);struct+=2;
 if(W<=0)continue;let A0=L-r-2*p0,A1=U-r-2*p0,mat=[];
 for(let A=A0;A<=A1;A+=2){let B=m+F-2*r-2*s-A;assert(A>=0&&A<=E&&B>=0&&B<=E);let row=[];
 for(let i=ilo;i<=ihi;i++){let z=0;for(let p=Math.max(0,s-r);p<=Math.min(r,s);p++){let a=A+r+2*p,b=B+r+2*(s-p);if(a<0||a>n||b<0||b>n)continue;let w=mod(ch(r,p)*ch(r,s-p));for(let x of [f[a],f[n-a],f[b],f[n-b],ch(m,a-i)])w=mod(w*x);z=mod(z+w)}row.push(z)}mat.push(row)}
 let k=Math.min(H,Math.ceil(W/2));assert(rank(mat)===k,"rank "+[q,h,F,s]);cases++;count++;if(k===H){full++;ff++}
 if(q>=16){if(s<=2*r-3)assert(k===H);if(s===2*r-2)assert(k>=H-1);if(s===2*r-1)assert(k>=H-2);if(s===2*r)assert(W>=H)}
 let aa=L+2*(k-1),is=Math.max(ilo,aa-m-k+1);assert(is<=ihi-k+1&&is<=L&&aa-(is+k-1)<=m);struct++;
 }
 groups.push([q,h,count,ff]);
}
// Quaternion exact shape checks numerically (not proof); full incidence spectral factor algebra and e∞ bounds.
function quatMul(a,b){let [w,x,y,z]=a,[v,p,q,r]=b;return [w*v-x*p-y*q-z*r,w*p+x*v+y*r-z*q,w*q-x*r+y*v+z*p,w*r+x*q-y*p+z*v]}
function invq(a){return [a[0],-a[1],-a[2],-a[3]]}function near(a,b){assert(Math.abs(a-b)<1e-12)}
let quat=0;for(let z=1;z<=128;z++){let t=z/256,c=Math.cos(t),s=Math.sin(t),u=[c,s,0,0],v=[c,0,s,0],w=[c,0,0,s],pl=quatMul(quatMul(quatMul(u,v),invq(u)),invq(v));near(1-pl[0],2*s**4);let sts=[v,invq(v),w,invq(w)].map(j=>quatMul(quatMul(j,u),invq(j)));let sum=sts.reduce((a,b)=>a.map((x,i)=>x+b[i]),[0,0,0,0]);near(sum[0],4*c);near(sum[1],4*s*Math.cos(2*t));near(Math.hypot(...sum),4*Math.sqrt(1-4*s**4*c*c));quat++}
const results={cases,full,struct,groups,quat};if(typeof text==="function")text(results);else console.log(JSON.stringify(results,null,2));