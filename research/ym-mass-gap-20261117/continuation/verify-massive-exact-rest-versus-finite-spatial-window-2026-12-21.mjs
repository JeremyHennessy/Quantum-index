// Smoke checks for the explicit energy threshold, scaling profile, and limits.
let exact=0,num=0;const eq=x=>{if(!x)throw new Error("exact "+exact);exact++}, ok=x=>{if(!x)throw new Error("numerical "+num);num++};
for(let n=2n;n<44n;n++)for(let s=1n;s<n;s++)for(let r=1n;r<24n;r++){
 // On the allowed polar boundary E_phys=(A-w)/2, with
 // A=q*sqrt(1+4m²/(q²-w²)); clear the denominator in
 // (q²-w²)*(2E+w)² = q²*(q²-w²+4m²).
 const Q=n*n,S=s*s,R=r*r,D=Q-S,N=Q*(D+4n*R);
 eq(N===Q*D+4n*Q*R);
 eq((D+4n*R)*Q>D*S);
 eq(N*D-4n*Q*R*D===Q*D*D);
}
const M=1.7,B=0.8, bose=e=>1/Math.expm1(B*e);
const de=(w,q)=>.5*(q*Math.sqrt(1+4*M*M/(q*q-w*w))-w);
for(let i=1;i<35;i++)for(let j=1;j<28;j++){
 const q=.25+i/3,w=q*j/29, E=de(w,q),p=Math.sqrt(E*E-M*M);
 const z=(2*E*w+w*w-q*q)/(2*p*q);
 ok(Math.abs(Math.abs(z)-1)<1e-7);ok(E+w>M&&E>=M);
 const inf=M/Math.sqrt(1-(w/q)**2);
 ok(Math.abs(de(w/1e6,q/1e6)-inf)<w/1e6+1e-9);
}
function acc(f,a,b,k){let s=0;for(let i=0;i<k;i++)s+=f(a+(i+.5)*(b-a)/k);return s*(b-a)/k;}
// Gaussian Fourier profile used only for this numerical test.
function profile(z){return acc(s=>s*acc(q=>q*Math.exp(-q*q)*bose(M/Math.sqrt(1-(s/q)**2)),s,10,420),z,2*z,200)}
let zeroSlope=1.5*.5*bose(M);
for(const z of [.001,.005,.01])ok(Math.abs(profile(z)/z**2-zeroSlope)<.003);
ok(profile(.3)>0);ok(profile(3)<profile(.3)/100);
console.log({exact,numerical:num});
