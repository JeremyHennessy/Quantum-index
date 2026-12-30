const p=1009,md=x=>((x%p)+p)%p,inv=x=>{let a=x,b=p,u=1,v=0;while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}return md(u)};
const fac=[1];for(let i=1;i<300;i++)fac[i]=md(fac[i-1]*i);const ifac=fac.map(inv),C=(n,k)=>k<0||k>n?0:md(md(fac[n]*ifac[k])*ifac[n-k]);
function run(q,j,t,third){let h=6,n=8*q+h,r=q+1,E=n-3*r,L=n-5*r,s=2*q+1,m=n-j,D=s-t+j,S=n-t-1,a=L-2*j,d=n-j-6*r,rho=Math.max(0,2*q+h-7-2*j-t);
 let cols=[];for(let i=0;i<=j;i++)for(let y=0;y<=j;y++){let k=D-i-y;if(k>=0&&k<=E)cols.push([i,y,k])}
 let basis=new Map(),rows=0,processed=0;
 for(let A=0;A<=E;A++)for(let C0=Math.max(0,S-A-E);C0<=Math.min(L,S-A);C0++){let B=S-A-C0;if(!(A<a||C0<rho||(third&&B>E-d)))continue;
 rows++;if(basis.size===cols.length)continue;
 let row=cols.map(([i,y,k])=>{let v=0;for(let p1=0;p1<=r;p1++){let p2=C0+2*r-k-p1;if(p2<0||p2>r)continue;let x=A+p1,b=B+p2;if(x<0||x>n||b<0||b>n)continue;let z=md(md(C(m,x-i)*C(r,p1))*C(r,p2));z=md(md(z*fac[x])*fac[n-x]);z=md(md(z*fac[b])*fac[n-b]);v=md(v+((x-i+p1+p2)%2?-z:z));}return v;});
 for(let c=0;c<cols.length;c++)if(row[c]){
 if(basis.has(c)){let rr=basis.get(c),v=row[c];for(let k=c;k<cols.length;k++)row[k]=md(row[k]-v*rr[k]);}
 else{let v=inv(row[c]);for(let k=c;k<cols.length;k++)row[k]=md(row[k]*v);basis.set(c,row);break;}
 }processed++;
 }
 return {q,j,t,third,rows,processed,columns:cols.length,rank:basis.size,kernel:cols.length-basis.size}
}
let out=[];for(let a of [[16,13,0,false],[11,11,0,true],[16,13,4,true],[16,16,4,true],[24,20,0,true]])out.push(run(...a));
console.log(JSON.stringify({out,scope:"exact finite raw union forbidden-row rank mod1009; not all-grade or invariant kernel proof"}));
