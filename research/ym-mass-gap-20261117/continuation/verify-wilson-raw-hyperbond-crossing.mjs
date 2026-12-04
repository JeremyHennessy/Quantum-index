// Exact finite Q8 and positive-factor switching checks. Run with Node.js.
const ck=(x,msg)=>{if(!x)throw Error(msg);};
const Q=[[1,0,0,0],[-1,0,0,0],[0,1,0,0],[0,-1,0,0],[0,0,1,0],[0,0,-1,0],[0,0,0,1],[0,0,0,-1]];
const qmul=([a,b,c,d],[w,x,y,z])=>[a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w];
const adj=([a,b,c,d])=>[a,-b,-c,-d], loop=arr=>arr.reduce(qmul,Q[0]);
const faces=[[0,1,2,3],[3,4,5,6]];
let seed=71, raw=0, switched=0, planar=0;
const q=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Q[(seed>>>20)%8];};
for(let n=0;n<256;n++){
 const u=Array.from({length:7},q),v=Array.from({length:7},q);
 const own=loop(v.slice(0,4))[0], seen=new Set;
 for(const h of Q){const first=qmul(adj(h),v[0]),last=qmul(v[3],h);
  ck(loop([first,v[1],v[2],last])[0]===own,"unchanged original");
  seen.add(loop([first,u[1],u[2],u[3]]).join());
 }
 ck(seen.size===8,"single hybrid factor is Haar");raw++;
 const W=(face,s)=>{let a=[],b=[];for(const j of face){const f=(s>>j)&1;a.push(f?v[j]:u[j]);b.push(f?u[j]:v[j]);}
 return 2**(2+loop(a)[0]+loop(b)[0]);};
 const min=faces.map(f=>Math.min(...Array.from({length:128},(_,s)=>W(f,s))));
 let left=0,right=0;for(let s=0;s<128;s++){
  const diff=(i)=>(((s>>i)&1)?-1:1)*(u[i][0]-v[i][0]);
  const D=diff(0)*diff(6), cand=faces.map((f,i)=>W(f,s)-min[i]);left+=D*W(faces[0],s)*W(faces[1],s);right+=D*cand[0]*cand[1];
  for(let j=0;j<3;j++){const mask=j&1?15:1;
   const joint=(s)=>faces.reduce((z,f,i)=>z*(((j>>i)&1)?W(f,s)-min[i]:min[i]),1);
   ck(joint(s)===joint(s^mask),"occupied components flip");
   switched++;
  }
 }
 ck(left===right,"signed two-point localization");
}
const P=[],D=[];
for(let y=0;y<3;y++)for(let x=0;x<2;x++){P.push([x+3*y,x+1+3*y]);D.push([y===0?4:x+2*(y-1), y===2?5:x+2*y]);}
for(let x=0;x<3;x++)for(let y=0;y<2;y++){P.push([x+3*y,x+3*(y+1)]);D.push(x===1?[2*y,2*y+1]:[-1,-1]);}
function path(edges,starts,ends,use){
 const visited=new Set(starts),q=[...starts];
 while(q.length){const v=q.pop();if(ends.includes(v))return true;
  edges.forEach(([a,b],j)=>{if(!use(j)||a<0)return;const d=a===v?b:b===v?a:-1;if(d>=0&&!visited.has(d)){q.push(d);visited.add(d);}});
 }
 return false;
}
for(let s=0;s<4096;s++){
 const op=path(P,[0,3,6],[2,5,8],j=>(s>>j)&1), closed=path(D,[4],[5],j=>!((s>>j)&1));
 ck(op!==closed,"planar crossing duality");planar++;
}
console.log({raw,switched,planar});
