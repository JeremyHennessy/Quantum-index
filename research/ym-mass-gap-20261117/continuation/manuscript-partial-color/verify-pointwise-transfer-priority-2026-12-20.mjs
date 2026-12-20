// Exact Laurent-weight SU(2) marked-trace comparator; matrices use dyadic eigenvalues.
let checks=0;
const ok=b=>{if(!b)throw Error("identity "+checks);checks++};
const w=j=>Array.from({length:j+1},(_,k)=>j-2*k);
const integral=(a,b,c)=>{
 let m0=0,m2=0;for(const i of w(a))for(const j of w(b))for(const k of w(c)){
  const s=i+j+k;if(s===0)++m0;if(s===2)++m2;
 }return m0-m2;
};
for(let a=0;a<=14;a++)for(let b=0;b<=14;b++)for(let c=0;c<=14;c++)
 ok(integral(a,b,c)===Number(Math.abs(a-b)<=c&&c<=a+b&&(a+b+c)%2===0));
for(const n of [2,4,6])for(const E of [10,14,20])for(let N=2;N<=9;N++){
 let states=[];const D=BigInt(n+1),K=2*E*N+20;
 for(let i=0;i<=n+2;i++)for(let j=0;j<=n+2;j++){
  const A=i===n&&j===0,B=i===0&&j===n,zero=i===0&&j===0;
  states.push({i,j,A,B,zero,a:zero?0:A?E:B?2*E:K+3*(i+j),b:zero?0:B?E:A?2*E:K+3*(i+j)});
 }
 const S=(K+6*(n+2))*N;
 const val=e=>1n<<BigInt(S-e);
 const trace=(p)=>states.reduce((t,u)=>t+val(N*u[p]),0n);
 ok(trace("a")===trace("b"));
 const power=2n**BigInt(E*N);
 ok(val(E*N)===power*val(2*E*N));
 for(let r=1;r<N;r++){
  let arr=[];
  for(const p of ["a","b"]){
   let v=0n, core=0n;
   for(const a of states)for(const b of states)if(a.j===b.j){
    const z=integral(a.i,b.i,n);if(!z)continue;
    const v0=BigInt(z*z)*val(r*a[p]+(N-r)*b[p]);v+=v0;
    if((a.zero||a.A||a.B)&&(b.zero||b.A||b.B))core+=v0
   }
   const U=p==="a"?E:2*E;
   ok(core===val(U*r)+val(U*(N-r))+val(U*N));ok(v>=core);
   ok(v-core<=2n*D*D*val(K));
   arr.push(v);
  }
  ok(arr[0]*101n>=100n*arr[1]*(2n**BigInt(E*Math.min(r,N-r))));
 }
}
console.log(JSON.stringify({checks}));
