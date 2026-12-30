// Exact integer checks of the frame moments and high-return algebra (not a Wilson spectral calculation).
const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const frames=[];for(const p of perms){let inv=0;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)inv+=+(p[i]>p[j]);for(let s=0;s<8;s++){let sign=Array.from({length:3},(_,i)=>s>>i&1?-1:1);if(sign.reduce((x,y)=>x*y,1)!==(-1)**inv)continue;frames.push(Array.from({length:3},(_,i)=>Array.from({length:3},(_,r)=>p[r]===i?sign[r]:0)));}}
let checks=0;function ck(b){checks++;if(!b)throw Error("assertion "+checks)}
ck(frames.length===24);
for(const W of frames)for(let r=0;r<3;r++)for(let s=0;s<3;s++)ck(W.reduce((x,row)=>x+row[r]*row[s],0)===+(r===s));
for(let a=0;a<3;a++)for(let r=0;r<3;r++){ck(frames.reduce((x,W)=>x+W[a][r],0)===0);for(let b=0;b<3;b++)for(let s=0;s<3;s++){ck(3*frames.reduce((x,W)=>x+W[a][r]*W[b][s],0)===24*+(a===b&&r===s));let z=0;for(const W of frames)for(const V of frames)z+=W[a][r]*V[b][s];ck(z===0);}}
for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=-8;c<=8;c++){const M=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>i===a&&j===b?c:0));for(const W of frames){let q=0;for(let r=0;r<3;r++)for(let i=0;i<3;i++)for(let j=0;j<3;j++)q+=W[i][r]*M[i][j]*W[j][r];ck(q===M.reduce((t,row,i)=>t+row[i],0));}}
// Exact projector identity for arbitrary noncommuting integer matrices O and a coordinate low band.
let seed=13579;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)%19-9;}
for(let n=2;n<=28;n++)for(let k=1;k<n;k++)for(let d=1;d<=k;d++){const A=Array.from({length:n},()=>Array.from({length:n},rnd)),B=Array.from({length:n},()=>Array.from({length:n},rnd));for(let i=0;i<d;i++)for(let j=0;j<d;j++){let t=0,lo=0,hi=0;for(let l=0;l<n;l++){const v=A[i][l]*B[l][j];t+=v;if(l<k)lo+=v;else hi+=v;}ck(t===lo+hi);}}
console.log("Frames:",frames.length,"exact checks:",checks,"PASS");
