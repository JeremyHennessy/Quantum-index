// Independent finite checks for the original-field Lp Wilson seam comparison.
const check = (c, note) => { if (!c) throw Error(note); };
const near = (a,b,tol,note) => check(Math.abs(a-b) <= tol, note+': '+a+' vs '+b);

let fourier=0;
for (const L of [4, 8, 16]) {
  const z=Array.from({length:L}, (_,k)=>4*Math.sin(Math.PI*k/L)**2);
  let prob=0, freq=0;
  for (const a of z) for (const b of z) for (const c of z) for (const d of z) {
    if (a+b+c+d===0) continue;
    prob+=(a+b)/(a+b+c+d); freq++;
  }
  const V=L**4;
  check(freq===V-1,'zero mode');
  near(prob/V,(V-1)/(2*V),2e-13,'coexact-coordinate leverage');
  fourier+=freq;
}

// Independent four-edge preimage, not the Fourier projector.
// p has axes (0,3); its coboundary support is a genuinely periodic compact path.
const L=8, V=L**4, sh=(i,axis)=>i+L**axis*((Math.floor(i/L**axis)%L===L-1)?1-L:1);
const e=new Map();
const key=(v,i)=>4*v+i;
e.set(key(0,0),1); e.set(key(sh(0,0),3),1);
e.set(key(sh(0,3),0),-1); e.set(key(0,3),-1);
const a=(v,i)=>e.get(key(v,i))??0;
const angles=[];
let mark;
for (let v=0;v<V;v++) for(let i=0;i<4;i++) for(let j=i+1;j<4;j++){
  const f=a(v,i)+a(sh(v,i),j)-a(sh(v,j),i)-a(v,j);
  if (v===0&&i===0&&j===3) mark=angles.length;
  angles.push(f);
}
check(angles[mark]===4,'single temporal face');
check(angles.reduce((s,x)=>s+x*x,0)===36,'sparse action norm');
check(angles.filter(x=>x===1||x===-1).length===20,'20 surrounding faces');
const wc=x=>2*Math.sin(x/2)**2;
let compact=0;
for(const t of [1/25,1/50,1/100,1/500,1/1000]) {
  // Selected temporal edit erases that face only; no edit to original coordinates.
  const s0=angles.reduce((s,f)=>s+wc(t*f),0), sh=s0-wc(4*t);
  for (const q of [2.26,2.3,2.5,3,4]){
    check((q-1)*s0-q*sh>0,'compact q obstruction');
    compact++;
  }
  check(s0-2*sh<0,'does not establish endpoint failure');
}

// Relative chord from actual noncommuting words, one or two edits by inverses.
let randstate=34079;
const rand=()=>((randstate=(Math.imul(1664525,randstate)+1013904223)>>>0)/2**32);
const normal=()=>{const x=Array.from({length:4},()=>2*rand()-1);const n=Math.hypot(...x);return x.map(t=>t/n)};
const inv=q=>[q[0],-q[1],-q[2],-q[3]];
function mul([a,b,c,d],[e,f,g,h]){
  return [a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
}
const w=q=>1-q[0];
let reverse=0;
for(let k=0;k<2048;k++){
  const [a,b,c,d,h,g]=Array.from({length:6},normal);
  const useSecond=k%2;
  const orig=[a,b,c,d].reduce(mul);
  const edited=(useSecond?[a,h,b,inv(g),c,d]:[a,h,b,c,d]).reduce(mul);
  const hi=useSecond?w(h)+w(g):w(h);
  check(w(orig)-w(edited)<=w(edited)+2*(1+useSecond)*hi+1e-12,'reverse chord original vs edited');
  reverse++;
}

// Full normalization scale for real Gaussian witness, evaluated independently
// by trapezoid against the normalized original law in x=sqrt(beta)*y.
let gaussian=0;
for(const b of [1,4,16,64,256,1024]) for(const kappa of [1.5,3,5]) for(const q of [1.1,1.4,1.9]){
  const ref=Math.sqrt(Math.PI/((1+kappa)*b));
  const expected=ref*(1-q/(1+kappa))**(-1/(2*q));
  const n=1600, cap=16;
  let s=0;
  for(let i=-n;i<=n;i++){
    const x=i*cap/n;
    s+=Math.exp(-(1-q/(1+kappa))*x*x)*cap/n/Math.sqrt(Math.PI);
  }
  near(ref*s**(1/q),expected,1e-11,'relative Gaussian witness');
  gaussian++;
}
console.log(JSON.stringify({fourier,compact,reverse,gaussian,threshold_sparse:9/4},null,2));
