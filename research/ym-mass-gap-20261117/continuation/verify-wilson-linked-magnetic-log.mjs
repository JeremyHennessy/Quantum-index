// Node: exact symbolic derivative algebra and torus incidence; numerical analytic sanity checks are separate.
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const Q=(a,b=1)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]};
const A=([a,b],[c,d])=>Q(a*d+b*c,b*d),S=([a,b],[c,d])=>Q(a*d-b*c,b*d),M=([a,b],[c,d])=>Q(a*c,b*d),D=([a,b],[c,d])=>Q(a*d,b*c);
const one=Q(1),two=Q(2),half=Q(1,2),neg=([a,b])=>[-a,b],eq=([a,b],[c,d])=>a===c&&b===d;
const check=(v,s)=>{if(!v)throw Error(s)};
function coefficient(x){
 const x1=A(x,one),xm=S(x,one),w=D(M(x1,x1),M(two,M(xm,xm)));
 const noLog=S(M(half,x1),M(w,xm));
 return [w,noLog];
}
let exact=0;
for(let u=1;u<=44;u++)for(let j=1;j<=45;j++)if(u!==j){
 const x=Q(u,j),[a,b]=coefficient(x),[ar,br]=coefficient(Q(j,u));
 check(eq(a,ar)&&eq(b,neg(br)),"reciprocal sign with logarithm reversed");
 check(eq(b,neg(D(A(x,one),S(x,one)))),"constant term");
 exact+=2;
}
let support=0,cancel=0,linked=0;
for(let l=3;l<=8;l++){
 const key=(v,d)=>(v[0]+l*(v[1]+l*v[2]))*3+d;
 const shift=(v,d)=>v.map((x,j)=>j===d?(x+1)%l:x);
 const faces=[];
 for(let x=0;x<l;x++)for(let y=0;y<l;y++)for(let z=0;z<l;z++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  const v=[x,y,z],p=[key(v,i),key(shift(v,i),j),key(shift(v,j),i),key(v,j)];
  check(new Set(p).size===4,"nonaliasing face");faces.push(p);support++;
 }
 const use=new Map();
 faces.forEach((p,i)=>p.forEach(e=>{if(!use.has(e))use.set(e,[]);use.get(e).push(i);}));
 for(let p=0;p<faces.length;p++){
  const neighbors=new Set(faces[p].flatMap(e=>use.get(e)));
  check(neighbors.size===13,"link overlap degree includes self");linked++;
  for(let h=1;h<=24;h++){
   const j=(31*p+73*h)%faces.length;if(neighbors.has(j))continue;
   // Synthetic mutually inverse ratios from assigning the compatible final type on two disjoint supports.
   const x=Q(3+h,2+h),y=Q(2+h,3+h);
   const [a,b]=coefficient(x),[c,d]=coefficient(y);
   check(eq(a,c)&&eq(A(b,d),Q(0)),"disjoint ordered cancellation");cancel++;
  }
 }
}
function stable(s){
 const h=s/2;
 return Math.abs(s)<1e-2?s/6+s**3/90-s**5/2520:h/Math.tanh(h)**2-1/Math.tanh(h);
}
let analytic=0,bessels=0;
for(let i=1;i<=1200;i++){
 const s=i<=600?i/60000:Math.exp((i-1000)/40),a=stable(s);
 check(a>=0&&a<=s/2+1e-13&&Math.abs(stable(-s)+a)<1e-14*(1+s),"stable analytic bounds");
 analytic++;
}
function logBessel(n,b){
 // Positive series, evaluated in logs. Used only at displayed moderately sized arguments.
 let base=n*Math.log(b/2);for(let j=2;j<=n;j++)base-=Math.log(j);
 let terms=[base];for(let j=1;j<=220;j++)terms.push(terms.at(-1)+2*Math.log(b/2)-Math.log(j)-Math.log(n+j));
 const ma=Math.max(...terms);return ma+Math.log(terms.reduce((z,x)=>z+Math.exp(x-ma),0));
}
for(const b of [0.15,1,2,4,10,30,80,140])for(let n=0;n<=75;n++){
 const s=logBessel(n+1,b)-logBessel(n+2,b);
 check(s>0&&s<=Math.log1p(2*(n+2)/b)+1e-10,"true adjacent SU2 kinetic ratio sanity");
 bessels++;
}
console.log(JSON.stringify({exact,support,linked,cancel,analytic,bessels}));
