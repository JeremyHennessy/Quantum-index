const P=1000003;
const mod=x=>((x%P)+P)%P;
const pow=(b,e)=>{let z=1;b=mod(b);for(;e;e>>=1,b=mod(b*b))if(e&1)z=mod(z*b);return z};
function rank(rows,N){
  rows=rows.map(r=>r.slice());let k=0;
  for(let j=0;j<N&&k<rows.length;j++){
    const q=rows.findIndex((r,i)=>i>=k&&r[j]);if(q<0)continue;
    [rows[k],rows[q]]=[rows[q],rows[k]];
    const z=pow(rows[k][j],P-2);
    for(let i=k+1;i<rows.length;i++){
      const b=mod(rows[i][j]*z);
      for(let l=j;l<N;l++)rows[i][l]=mod(rows[i][l]-b*rows[k][l]);
    }k++;
  }return k;
}
let checks=0, cases=0;
const ck=x=>{checks++;if(!x)throw Error("assertion "+checks);};
const E=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]], opp=[[0,5],[1,4],[2,3]];
for(let a=0;a<=6;a++)for(let b=0;b<=6;b++)for(let c=0;c<=6;c++)for(let d=0;d<=6;d++){
  const g=[a,b,c,d],sum=a+b+c+d;if(sum%2)continue;const s=sum/2;
  const forced=E.map(([i,j])=>Math.max(0,g[i]+g[j]-s));
  const r=a-forced[0]-forced[1]-forced[2];
  const mon=[];
  for(let x=0;x<=a;x++)for(let y=0;y<=a-x;y++){
    const z=a-x-y,h=c+d-b+x-y-z;
    if(h%2)continue;
    const cd=h/2,bc=c-y-cd,bd=d-z-cd;
    const m=[x,y,z,bc,bd,cd];
    if(cd<0||bc<0||bd<0||x+bc+bd!==b)continue;
    mon.push(m);
  }
  const pts=Array.from({length:9},(_,i)=>[0,1,2,i+3]);
  const obs=m=>pts.map(p=>E.reduce((x,[l,j],i)=>mod(x*pow(p[j]-p[l],m[i])),1));
  const vals=mon.map(obs);
  ck(rank(vals,9)===Math.max(0,r+1));
  let cg=0;for(let j=0;j<=Math.max(a+b,c+d);j++)if(j>=Math.abs(a-b)&&j<=a+b&&j>=Math.abs(c-d)&&j<=c+d&&(j+a+b)%2===0&&(j+c+d)%2===0)cg++;
  ck(cg===Math.max(0,r+1));if(r<0)continue;
  for(let ix=0;ix<15;ix++){
    const cut=E.map((_,i)=>((ix*13+i*i*7+i*g[(ix+i)%4]+i+sum)%11)<3?null:1+(ix*5+i*2+g[(ix+i)%4])%9);
    const res=opp.map(v=>Math.min(...v.filter(i=>cut[i]!==null).map(i=>Math.max(0,cut[i]-forced[i]))));
    const expected=Math.min(r+1,res.reduce((s,j)=>s+Math.max(0,r-j+1),0));
    const mask=mon.map(m=>m.some((e,i)=>cut[i]!==null&&e>=cut[i]));
    ck(rank(vals.filter((_,i)=>mask[i]),9)===expected);cases++;
  }
}
console.log({checks,cases});
