let checks=0;
function ok(v){if(!v)throw Error("check "+checks);checks++}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),norm=a=>Math.sqrt(dot(a,a));
function moments(t){
 // Independent quadrature in y=t(1-z), with y=x^2 to regularize the endpoint.
 const dx=Math.sqrt(Math.min(2*t,64))/18000;let z=0,m=0,e=0;
 for(let j=0;j<18000;j++){const x=(j+.5)*dx,y=x*x,w=2*y*Math.sqrt(Math.max(0,2-y/t))*Math.exp(-y);z+=w;m+=w*y;e+=w*y*y}
 m/=z;e/=z;return [(1-m/t)/t,(e-m*m)/(t*t)];
}
const betas=[32,64,128,256,512,1024];
for(const b of betas)for(let mode=0;mode<2;mode++){
 const X=mode===0?[2,-2,0,0,0,0]:[2,2,-2,-2,0,0];
 for(let probe=0;probe<25;probe++){
   const s=X.map((x,j)=>{const r=[x+.12*Math.sin(probe*2+j*3),.12*Math.cos(probe*2+j*7),.12*Math.sin(probe+j)];const t=norm(r)/Math.sqrt(b);return [Math.cos(t),...r.map(y=>t?Math.sin(t)*y/(t*Math.sqrt(b)):0)]});
   const S=s[0].map((_,i)=>s.reduce((sum,x)=>sum+x[i],0)),r=norm(S),n=S.map(x=>x/r),t=b*r;
   const [A,B]=moments(t),i=dot(s[0],n),j=dot(s[1],n), cov=b*b*(A*(dot(s[0],s[1])-i*j)+B*i*j);
   ok(Math.abs(norm(n)-1)<1e-12);ok(Math.abs(t*t*B-1.5)<.03);ok(mode?cov>.4:cov<-.4);
 }
}
function adj(l,u){let d=0;for(let i=0;i<4;i++){let x=Math.abs(l[i]-u[i]);x=Math.min(x,8-x); d+=x}return d}
for(let axis=0;axis<4;axis++){const O=[0,0,0,0],opp=[];for(let i=0;i<4;i++)if(i!==axis)for(const sign of [1,-1]){const z=[...O];z[i]=(z[i]+8+sign)%8;opp.push(z)}for(let i=0;i<6;i++){ok(adj(opp[i],O)===1);for(let j=i+1;j<6;j++)ok(adj(opp[i],opp[j])===2)}}
console.log(JSON.stringify({checks,chartProbes:betas.length*2*25}));
