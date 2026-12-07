let n=0;const ok=(x,l)=>{if(!x)throw Error(l);n++};
function* perm(a){if(!a.length){yield [];return;}for(let i=0;i<a.length;i++)for(const v of perm(a.filter((_,j)=>j!==i)))yield [a[i],...v];}
const z=[-32,-31,0,1,27,35], ps=(k)=>z.reduce((s,v)=>s+v**k,0);
ok(ps(1)===0&&ps(3)===0&&ps(2)!==0&&ps(5)!==0,'tuple');
const psx=[...perm(z)];ok(psx.length===720,'number');
const has=d=>d>=0 && (d%2===0||d>=5);
const hist=Array(16).fill(0);
const q=1009;
for(let i=0;i<psx.length;i++){
 let pool=z.slice(),prod=1,degree=0;const ord=[];
 for(const a of psx[i]){const idx=pool.indexOf(a), below=pool.slice(0,idx);degree+=idx;ord.push(below);pool.splice(idx,1);for(const b of below)prod=(prod*(a-b))%q;}
 hist[degree]++;ok(prod!==0,'triangular diagonal');
 for(let j=0;j<i;j++){
   let found=false;
   for(let k=0;k<6;k++)if(ord[k].includes(psx[j][k])){found=true;break;}
   ok(found,'triangular zero');
 }
}
const expected=[1,5,14,29,49,71,90,101,101,90,71,49,29,14,5,1];
ok(JSON.stringify(hist)===JSON.stringify(expected),'Artin degrees');
const rank=d=>hist.reduce((a,b,j)=>a+(has(d-j)?b:0),0);
ok(rank(18)===719&&rank(19)===720,'rank');
const sign=a=>{let n=0;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)n+=a[i]>a[j]?1:0;return n%2?-1:1;};
const delta=a=>{let p=1n;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)p*=BigInt(a[j]-a[i]);return p;};
let test=0n;
for(const a of psx){test+=BigInt(sign(a))*delta(a)*BigInt(ps(2)**2); }
ok(test===720n*delta(z)*BigInt(ps(2)**2)&&test!==0n,'alternating witness');
console.log(n+' exact checks',rank(18),rank(19));
