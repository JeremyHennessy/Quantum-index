import assert from 'node:assert/strict';
// b=beta*h. Check symbolic x² expansion in z=1/beta,
// multiplying all intermediate polynomial coefficients by 8*h².
// Spherical moment algebra uses t=1-wz and m=1-3z/(2h)+3z²/(8h²).
const mul=(a,b)=>{const c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c;};
let symbolic=0, pairs=0;
for(let h=1n;h<=6n;h++)for(let w=0n;w<128n;w++){
 const scale=8n*h*h,t=[1n,-w], tt=mul(t,t), m=[scale,-12n*h,3n];
 // Verify after multiplying by common extra h, to avoid fractions in m/b.
 const a=mul(t,m), z=mul(tt.map((x,i)=>(i===0?1n:0n)-4n*x),m);
 const p=[scale,0n,0n].map((x,i)=>h*(x-2n*a[i]+scale*tt[i])+(i===0?0n:z[i-1]));
 assert(p[0]===0n&&p[1]===0n);
 assert(p[2]===8n*h**3n*w*w+40n*h*h*w+30n*h);symbolic++;
}
// Coherent equal-resultant families, in units B for 1-cos(theta).
for(let d=4n;d<=6n;d++)for(let B=1n;B<=64n;B++){
 const wa=[2n*B,2n*B,...Array(Number(d-2n)).fill(0n)];
 const wb=[B,B,B,B,...Array(Number(d-4n)).fill(0n)];
 const s=a=>a.reduce((x,y)=>x+y,0n);
 assert(s(wa)===s(wb));assert(s(wa.map(x=>x*x))===2n*s(wb.map(x=>x*x)));pairs++;
}
let slabFaces=0;
for(const nx of [4,6,8])for(const ny of [4,6,8])for(const nz of [4,6,8]){
 for(let x=0;x<nx;x++)for(let y=0;y<ny;y++)for(let z=0;z<nz;z++){
  const nbs=[[(x+1)%nx,y,z],[x,(y+1)%ny,z],[x,y,(z+1)%nz]];
  const b=(x+y+z)%2===0;
  for(const [X,Y,Z] of nbs){assert(b!==((X+Y+Z)%2===0));slabFaces++;}
 }
}
console.log({symbolic,pairs,slabFaces});
