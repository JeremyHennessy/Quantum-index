// Check exact third logarithmic coefficient and genuine resonant transitions.
const A=n=>4n*n*n-1n;
const first=n=>-A(n);
const second=n=>A(n)*(A(n)-8n);
const third=n=>-A(n)*(A(n)-8n)*(A(n)-24n);
const l3=n=>third(n)-3n*first(n)*second(n)+2n*first(n)**3n; // denominator 3072
let checks=0,hits=0;
for(let n=1n;n<=128n;n++){
 const h=n*n-1n;
 if(l3(n)-l3(1n)!==128n*h*h-576n*h)throw Error('fixed-label expansion');
 checks++;
}
const bins=new Map();
for(let n=1n;n<=64n;n++)for(let m=n;m<=64n;m++){
 const v=n*n+m*m;const x=bins.get(v)||[];
 for(const [i,j] of x){
  const rem=l3(n)+l3(m)-l3(i)-l3(j);
  if(rem===0n||rem!==-256n*(n*n*m*m-i*i*j*j))throw Error('unordered resonance');
  hits++;checks++;
 }
 x.push([n,m]);bins.set(v,x);
}
if(l3(1n)+l3(7n)-2n*l3(5n)!==48n*3072n)throw Error('selected split');
checks++;
// Independent multiplication of Laurent characters and Haar projection:
// coefficient at exponent zero minus coefficient at exponent two.
const ch=n=>new Map(Array.from({length:n+1},(_,i)=>[n-2*i,1]));
function prod(a,b){const r=new Map();for(const [i,x] of a)for(const [j,y] of b)r.set(i+j,(r.get(i+j)||0)+x*y);return r}
for(let n=0;n<=20;n++)for(let m=0;m<=20;m++)for(let j=0;j<=10;j++){
 const z=prod(prod(ch(n),ch(m)),ch(j));
 const actual=(z.get(0)||0)-(z.get(2)||0);
 const pred= n+m>=j&&j>=Math.abs(n-m)&&(n+m+j)%2===0?1:0;
 if(actual!==pred)throw Error('Haar/Fusion');
 checks++;
}
console.log(JSON.stringify({checks,hits}));
