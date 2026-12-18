// Independent rational cofactor and finite-field Macaulay checks.
const mul=(a,b)=>{let c=Array(a.length+b.length-1).fill(0);a.forEach((v,i)=>b.forEach((w,j)=>c[i+j]+=v*w));return c;};
const f=[[1,1],[4,1],[9,1]], coeff=[5,-8,3]; // 16 times Fourier numerators
const N=[0,0,0];
for(let i=0;i<3;i++)mul(...f.filter((_,j)=>j!==i)).forEach((v,k)=>N[k]+=v*coeff[i]);
if(N.join()!=[120,0,0].join())throw Error('cofactor');
if(5-8+3!==0 || 5-4/32+1/243<=0)throw Error('moments');
function mons(d,m){if(m===1)return [[d]];return Array.from({length:d+1},(_,k)=>mons(d-k,m-1).map(v=>[k,...v])).flat();}
const p=101, mod=x=>(x%p+p)%p;
function checked(n,target){
  const edges=[];for(let i=1;i<=4;i++)edges.push([-1,i],[0,i]);
  if(n>=10)edges.push([1,2],[1,3]);if(n>=11)edges.push([-1,0]);
  for(let d=0;d<=6;d++){
    const vs=mons(d,5),idx=new Map(vs.map((v,k)=>[v.join(),k])),bs=new Map();
    if(d>=2)for(const [a,b] of edges)for(const v of mons(d-2,5)){
      const r=Array(vs.length).fill(0);
      const add=(is,w)=>{const z=v.slice();for(const i of is)z[i]++;r[idx.get(z.join())]+=w;};
      add([b,b],1);if(a>=0){add([a,a],1);add([a,b],-2);}
      for(let k=0;k<r.length;k++){
        r[k]=mod(r[k]);if(!r[k])continue;
        const z=bs.get(k);
        if(!z){let t=1;while(mod(t*r[k])!==1)t++;bs.set(k,r.map(x=>mod(x*t)));break;}
        const t=r[k];for(let j=k;j<r.length;j++)r[j]=mod(r[j]-t*z[j]);
      }
    }
    if(vs.length-bs.size!==(target[d]||0))throw Error('rank '+n+' '+d);
  }
}
checked(8,[1,5,7,4,1]);checked(10,[1,5,5,1]);checked(11,[1,5,4,1]);
console.log('PASS: rational cofactor, signed moments, 21 independent graded ranks modulo 101');
