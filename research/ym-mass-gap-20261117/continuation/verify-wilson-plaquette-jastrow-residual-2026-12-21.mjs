let count=0;
function ck(x){if(!x)throw Error("failure at "+count);++count;}
for(let n=4;n<=24;n++){
 const hits=new Map(),pick=new Set();
 const key=(x,y,z,d)=>[x%n,y%n,z%n,d].join();
 for(let x=0;x<4*Math.floor(n/4);x+=4)for(let y=0;y<4*Math.floor(n/4);y+=4)for(let z=0;z<4*Math.floor(n/4);z+=4)pick.add(key(x,y,z,0));
 for(let x=0;x<n;x++)for(let y=0;y<n;y++)for(let z=0;z<n;z++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
   const X=[x,y,z],I=X.map((v,k)=>v+(k===i)),J=X.map((v,k)=>v+(k===j));
   const face=[key(...X,i),key(...J,i),key(...X,j),key(...I,j)].filter(e=>pick.has(e));ck(face.length<=1);
   for(const e of face)hits.set(e,(hits.get(e)||0)+1);
 }
 ck(pick.size===Math.floor(n/4)**3);
 for(const e of pick)ck(hits.get(e)===4);
 const P=3*n**3,M=pick.size;
 for(const [tr,dtr] of [[2,0],[0,-2],[-2,0]]){ck(2*(P-4*M)+4*M*tr===2*P+4*M*(tr-2));ck((4*dtr)**2===16*(4-tr**2));}
}
for(let den=1;den<=50;den++)for(let num=-500;num<=500;num++){
 const d=BigInt(den),x=BigInt(num),ad=d>x?d-x:x-d;
 ck(8n*ad>=4n*d||16n*x*x>=4n*d*d);
}
console.log(count);
