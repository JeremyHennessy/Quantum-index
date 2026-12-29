import fs from "node:fs";
const z=JSON.parse(fs.readFileSync(new URL("./source-alternate-receipt.json",import.meta.url),"utf8"));
let exp=[];for(let q=1;q<=2;q++)for(let n=8*q;n<8*q+8;n++)for(let d=0;d<=q;d++)for(let e=0;e<=q;e++)if(n<Math.max(7*q+6-2*d,6*q+Math.max(d,e)+4))exp.push([q,n,d,e].join(","));
let sums=Array(4).fill(0), rs=Array(3).fill(0), checks=0;
let ids=z.rows.map(x=>[x.q,x.n,x.delta,x.eps].join(","));
if(JSON.stringify(exp)!==JSON.stringify(ids))throw Error("omission");
for(let row of z.rows){
 let [q,n,d,e]=[row.q,row.n,row.delta,row.eps],m=n-q,D=[n,n,n+2*d,n,n,n+2*e],W=[m+d,m,m,m+e,m+d,m,m,m+e,m+d,m+d,m];
 if(JSON.stringify(D)!==JSON.stringify(row.D)||JSON.stringify(W)!==JSON.stringify(row.W))throw Error("D/W");
 for(let k=1;k<=3;k++){if(row.ranks[k]+row.ranks[k+1]!==row.dims[k])throw Error("sat");rs[k-1]+=row.ranks[k];checks++}
 for(let k=0;k<4;k++)sums[k]+=row.dims[k];
 if(row.quot!==row.dims[0]-row.ranks[1]||row.H.some(x=>x!==0)||row.tr[0]!==row.quot||row.sectors.reduce((x,y)=>x+y)!==row.quot)throw Error("metadata");
}
console.log(JSON.stringify({count:ids.length,expected:exp.length,checks,sums,rs,maxD:Math.max(...z.rows.flatMap(r=>r.D)),adverse:{dims:z.adverse.dims,ranks:z.adverse.ranks,H:z.adverse.H}}));
