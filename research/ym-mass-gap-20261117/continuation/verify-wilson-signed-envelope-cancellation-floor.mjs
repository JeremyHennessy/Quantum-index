// Verify the finite eight-orientation inequalities with exact integer weights.
let seed=1729, checks=0;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>16)%n};
for(let i=0;i<32768;i++){
 const u=Array.from({length:8},()=>rand(1024)).sort((a,b)=>b-a), [M]=u,S=u.slice(1).reduce((a,b)=>a+b,0),Z=M+S;
 for(const c of [0,rand(2048),u[1],M,M+1,Math.floor((u[1]+M)/2)]){
   const R=u.reduce((a,b)=>a+Math.abs(b-c),0),A=8*c+R;
   if(R<M+6*c-S||A<Z+14*c-2*S||A<16*c-Z)throw Error("lower bound");
   if(u[1]<=c&&c<=M&&R!==M+6*c-S)throw Error("sharpness");
   let O=0;for(let j=0;j<8;j++)for(let k=j+1;k<8;k++)O+=Math.min(u[j],u[k]);
   if(S>O)throw Error("overlap");
   checks++;
 }
}
console.log(checks+" exact orbit inequalities");
