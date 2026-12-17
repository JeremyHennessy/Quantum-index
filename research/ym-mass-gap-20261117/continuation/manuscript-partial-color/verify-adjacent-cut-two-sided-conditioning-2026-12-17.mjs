import assert from 'node:assert/strict';
const P=65521, F=[1];
const mod=x=>((x%P)+P)%P;
const pow=(a,k)=>{let r=1;for(;k;k>>=1,a=mod(a*a))if(k&1)r=mod(r*a);return r};
const inv=a=>{assert(a);return pow(a,P-2)};
function f(i){assert(i>=0&&Number.isInteger(i));while(F.length<=i)F.push(mod(F.at(-1)*F.length));return F[i]}
function triangle(a,b,c){return mod(f(a+b-c)*f(a+c-b)%P*f(b+c-a)%P*inv(f(a+b+c+1)))}
function row(n,s,p,q){
 const a=[n+p,s+q,n+q,s+p],b=[n+s,n+p+q,s+p+q],L=Math.max(...a),H=Math.min(...b);let w=0;
 for(let z=L;z<=H;z++){let r=mod((z%2?-1:1)*f(z+1));
  for(const x of [...a.map(x=>z-x),...b.map(x=>x-z)])r=mod(r*inv(f(x)));
  w=mod(w+r);
 }
 return [w,L,H];
}
let fibers=0,weights=0,polys=0,tails=0;
for(let n=1;n<=28;n++)for(let s=Math.ceil(n/2);s<=2*n;s++){
 const j=n/2,J=s-j,l=Math.abs(n-s),h=Math.min(n,s),d=h-l+1;if(d<1)continue;
 const nodes=Array.from({length:d},(_,i)=>{const q=l+i;return q*(q+1)});
 let sum=0;const base=[];
 for(let q=l;q<=h;q++){
  const [v,L,H]=row(n,s,l,q);assert(L===H&&L===Math.max(n,s)+q&&v);
  const a=triangle(j,j,l),b=triangle(j,J,l),c=triangle(j,j,q),e=triangle(j,J,q);
  sum=mod(sum+mod(mod(mod(mod((2*l+1)*(2*q+1)*a)*b)*c)*e)*mod(v*v));
  base.push(v);weights++;
 }
 assert(sum===1);fibers++;
 const evalRows=[];
 for(let p=l;p<=h;p++){
  const m=p-l+1,vals=nodes.map((_,q)=>mod(row(n,s,p,q+l)[0]*inv(base[q])));
  const coeff=vals.slice(0,m);
  for(let k=1;k<m;k++)for(let z=m-1;z>=k;z--)coeff[z]=mod((coeff[z]-coeff[z-1])*inv(mod(nodes[z]-nodes[z-k])));
  assert(coeff.at(-1));polys++;
  for(let k=0;k<d;k++){let v=coeff.at(-1);for(let z=m-2;z>=0;z--)v=mod(coeff[z]+(nodes[k]-nodes[z])*v);assert(v===vals[k]);}
  evalRows.push(vals);
 }
 for(let m=1;m<=Math.floor(d/2);m++){
  const mat=evalRows.slice(0,m).map(r=>r.slice(d-m));
  for(let j=0;j<m;j++){let k=j;while(k<m&&!mat[k][j])k++;assert(k<m);[mat[k],mat[j]]=[mat[j],mat[k]];
   const a=inv(mat[j][j]);for(let i=j+1;i<m;i++){const g=mod(a*mat[i][j]);for(let k=j;k<m;k++)mat[i][k]=mod(mat[i][k]-g*mat[j][k]);}
  }tails++;
 }
}
console.log(JSON.stringify({fibers,weights,polys,tails}));
