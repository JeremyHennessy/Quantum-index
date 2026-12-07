// Independent rank of raw coefficient constraints, not constructed syzygies.
const P=65521, mod=x=>((x%P)+P)%P;
function power(a,n){let r=1;while(n){if(n&1)r=mod(r*a);a=mod(a*a);n>>=1;}return r;}
const choose=(n,k)=>{let z=1;if(n<k)return 0;for(let i=1;i<=k;i++)z=mod(mod(z*(n+1-i))*power(i,P-2));return z;};
function rank(rows,n){
 let r=0;for(let j=0;j<n;j++){
  let k=r;while(k<rows.length && !rows[k][j])k++;if(k===rows.length)continue;
  [rows[k],rows[r]]=[rows[r],rows[k]];const f=rows[r],v=power(f[j],P-2);
  for(let c=j;c<n;c++)f[c]=mod(v*f[c]);
  for(let i=r+1;i<rows.length;i++){const a=rows[i],w=a[j];if(w)for(let c=j;c<n;c++)a[c]=mod(a[c]-w*f[c]);}
  r++;
 }return r;
}
function points(q){return Array.from({length:q+1},(_,u)=>Array.from({length:q+1-u},(_,v)=>[u,v])).flat();}
let tests=0, cols=0, chart=0;
for(let q=1;q<=5;q++)for(let s=0;s<=Math.min(2,q);s++)for(let d=0;d<=3;d++)for(let J=0;J<=3;J++){
 const S=points(q), L=q+s+1, a=9*q+20,c=8*q+17;
 const all=[];for(let k=0;k<=d;k++)for(let j=0;j<=J;j++)
  for(const [u,v] of [...S,...S.map(([u,v])=>[a-k-u,c+k-v])])all.push([k,j,u,v]);
 const n=all.length, R=new Map(), add=(key,z,v)=>{if(!v)return;if(!R.has(key))R.set(key,new Int32Array(n));const r=R.get(key);r[z]=mod(r[z]+v);};
 for(const [z,[k,j,u,v]] of all.entries()){
  for(const [p,r] of points(L-1))add('jet:'+k+':'+j+':'+p+':'+r,z,mod(choose(u,p)*choose(v,r)));
  // Clear the common W denominator (1-X + (1-Y)W)^J.
  for(let w=0;w<=J-j;w++)for(let x=0;x<=J-w;x++)for(let y=0;y<=w;y++){
   const z0=mod(mod(choose(J-j,w)*choose(J-w,x))*choose(w,y));
   add('image:'+(k+w)+':'+(u+x)+':'+(v+y),z,(-1)**(x+y)*z0);
  }
 }
 const ker=n-rank([...R.values()],n),expected=J*d*(q-s)*(q-s+1)/2;
 if(ker!==expected)throw Error(JSON.stringify({q,s,d,J,ker,expected}));
 tests++;cols+=n;
}
// Full t0 chart, independently evaluated with literal brackets.
for(let f=0n;f<1200n;f++){
 const x=[f+1000n,2n,5n,11n+f,23n+2n*f,37n+4n*f];
 if(new Set(x).size<6)continue;
 const b=(i,j)=>x[i]-x[j];
 const xn=b(1,2)*b(0,3), xd=b(1,3)*b(0,2),yn=b(1,2)*b(0,5), yd=b(1,5)*b(0,2);
 const legn=b(0,1),legd=b(0,2);
 const Xn=b(1,2),Xd=b(1,3),Yn=b(1,2),Yd=b(1,5);
 if((xd-xn)*Xd*legd!==(Xd-Xn)*xd*legn)throw Error('full X');
 if((yd-yn)*Yd*legd!==(Yd-Yn)*yd*legn)throw Error('full Y');
 const cn=(yd-yn)*xd,cd=(xd-xn)*yd,dn=xn*yd-yn*xd,dd=(xd-xn)*yd;
 const wn=b(3,4)*b(1,5),wd=b(4,5)*b(1,3);
 const bn=b(2,3)*b(4,5),bd=b(2,4)*b(3,5);
 const an=b(1,2)*b(3,4)*b(4,5),ad=b(1,4)*b(2,4)*b(3,5);
 if(bn*(cd*wd+cn*wn)!==bd*cd*wd)throw Error('full B');
 if(an*(wd+wn)*(cd*wd+cn*wn)*dd!==ad*dn*wn*wd*cd)throw Error('full A');
 chart+=4;
}
console.log(JSON.stringify({tests,cols,chart}));
