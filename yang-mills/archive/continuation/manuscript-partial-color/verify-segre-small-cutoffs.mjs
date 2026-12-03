import assert from "node:assert/strict";
const P=101,mod=x=>((x%P)+P)%P,ids=[0,1,2,3,4,5],nodes=[];
for(let i=1;i<6;i++)for(let j=i+1;j<6;j++)nodes.push(ids.map(x=>[0,i,j].includes(x)?1:-1));
const matches=a=>a.length?a.slice(1).flatMap(b=>matches(a.filter(x=>x!==a[0]&&x!==b)).map(m=>[[a[0],b],...m])):[[]];
const comp=(k,d)=>d===1?[[k]]:Array.from({length:k+1},(_,i)=>comp(k-i,d-1).map(x=>[i,...x])).flat();
function planeRows(k,b){
 const V=comp(k,4),W=comp(k,3),B=k+1,code=([x,y,z])=>x+B*y+B*B*z,idx=new Map(W.map((z,i)=>[code(z),i])),out=[];
 for(const m of matches(ids)){
  const coord=ids.map(x=>m.map(([u,v])=>x===u?1:x===v?-1:0)), groups=new Map();
  nodes.forEach((p,i)=>{const q=m.map(([u,v])=>(p[u]+p[v])/2);if(q.every(x=>!x))return;const key=q.map(Math.abs).join("");const d=groups.get(key)||[];d.push([i,q]);groups.set(key,d);});
  assert.equal(groups.size,3);
  for(const [[i,q],[j,r]] of groups.values()){
   const rx=q.findIndex(x=>x),sign=(q[rx]*r[rx])**b,a=W.map(()=>new Uint8Array(10*V.length));
   for(const [z,g] of [[i,1],[j,sign]]){
    const l=[1,-1].flatMap(p=>{const [u,v,w]=ids.filter(x=>nodes[z][x]===p);return [u,v].map(t=>coord[t].map((x,y)=>x-coord[w][y]));});
    V.forEach((d,c)=>{
     let pol=new Map([[0,1]]);
     for(let h=0;h<4;h++)for(let e=0;e<d[h];e++){
      const t=new Map();for(const [u,x] of pol)for(let v=0;v<3;v++){const w=u+[1,B,B*B][v];if(l[h][v])t.set(w,mod((t.get(w)||0)+x*l[h][v]));}pol=t;
     }
     for(const [u,x] of pol)a[idx.get(u)][z*V.length+c]=mod(x*g);
    });
   }out.push(...a);
  }
 }
 return out;
}
function rank(a){
 const inv=[0];for(let q=1;q<P;q++){let v=1;while(mod(q*v)!==1)v++;inv[q]=v;}
 let r=0;for(let j=0;j<a[0].length;j++){
  let i=r;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;
  [a[r],a[i]]=[a[i],a[r]];
  const t=a[r],v=inv[t[j]],nz=[];for(let l=j;l<t.length;l++)if(t[l])nz.push([l,mod(t[l]*v)]);
  for(let h=r+1;h<a.length;h++){const q=a[h],c=q[j];if(c)for(const [l,u] of nz)q[l]=mod(q[l]-c*u);}
  r++;
 }
 return r;
}
const expected=[[10,10],[40,40],[100,100],[194,199],[350,350]];
for(let k=0;k<=4;k++)for(const b of [2,3])assert.equal(rank(planeRows(k,b)),expected[k][b-2]);
console.log("Five degree cases, both signs, exact ranks over GF(101).");
