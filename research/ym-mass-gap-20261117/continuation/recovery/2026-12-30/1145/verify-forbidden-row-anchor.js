let checks=0,assert=x=>{if(!x)throw Error("fail "+checks);checks++};
for(let q=11;q<=128;q++)for(let h=0;h<=7;h++){
 let r=q+1,n=8*q+h,E=n-3*r,L=n-5*r,s=2*q+1;
 for(let j=0;j<=Math.floor((L-r-1)/3);j++)for(let t of [0,s]){
  let a=L-2*j,D=s-t+j;assert(D>=0&&D<=L);
  for(let F of [0,Math.min(j,D),Math.min(2*j,D)]){
   let H=Math.min(j,F)-Math.max(0,F-j)+1;assert(a-(F+r-j)>=H);
   const k=D-F,v=k+r,A=F+r-j;assert(v>=r&&v>=Math.max(0,D-2*j)&&v>=D+2*r-j-A&&v<=D+r);
  }
 }
}
const p=1000003,mod=x=>((x%p)+p)%p,inv=x=>{let a=x,b=p,u=1,v=0;while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}return mod(u)};
let fac=[1];for(let i=1;i<=200;i++)fac[i]=mod(fac[i-1]*i);let choose=(n,k)=>k<0||k>n?0:mod(mod(fac[n]*inv(fac[k]))*inv(fac[n-k]));
let ranks=[];
for(let [q,h,j,t] of [[11,0,5,0],[11,6,7,0],[11,7,7,5],[14,3,8,2],[16,7,10,0]]){
 let n=8*q+h,r=q+1,E=n-3*r,L=n-5*r,a=L-2*j,m=n-j,D=2*q+1-t+j;
 let cols=[];for(let i=0;i<=j;i++)for(let y=0;y<=j;y++)if(D-i-y>=0&&D-i-y<=E)cols.push([i,y,D-i-y]);
 let basis=new Map(),nr=0;
 for(let A=0;A<a&&basis.size<cols.length;A++)for(let C=0;C<=L&&basis.size<cols.length;C++){
  let B=m+D-2*r-A-C;if(B<0||B>E)continue;
  let row=cols.map(([i,y,k])=>{let v=0;for(let p1=0;p1<=r;p1++){let p2=C+2*r-k-p1;if(p2<0||p2>r)continue;let x=A+p1,b=B+p2;if(x<0||x>n||b<0||b>n)continue;let z=mod(mod(choose(m,x-i)*choose(r,p1))*choose(r,p2));z=mod(mod(z*fac[x])*fac[n-x]);z=mod(mod(z*fac[b])*fac[n-b]);v=mod(v+((x-i+p1+p2)%2?-z:z));}return v;});
  for(let c=0;c<cols.length;c++)if(row[c]){
   if(basis.has(c)){let rr=basis.get(c),v=row[c];for(let k=c;k<cols.length;k++)row[k]=mod(row[k]-v*rr[k]);}
   else{let v=inv(row[c]);for(let k=c;k<cols.length;k++)row[k]=mod(row[k]*v);basis.set(c,row);break;}
  }nr++;
 }
 assert(basis.size===cols.length);ranks.push({q,h,j,t,rank:basis.size,columns:cols.length,rows:nr});
}
console.log(JSON.stringify({checks,ranks,scope:"exact anchor endpoint and direct modular raw output rank; analytic triangular proof applies all admitted grades"}));
