// Node replay: geometry, Z2 stripe, and the bridge contraction (finite controls).
function verify() {
  let geometry=0, stripe=0, bridge=0;
  const check=(x,msg)=>{if(!x)throw Error(msg)};
  const norm=x=>Math.hypot(...x);
  const ray=x=>Math.hypot(Math.min(x[0],0),...x.slice(1));
  for(let x=-8;x<=8;x++) for(let y=-8;y<=8;y++) for(let z=-8;z<=8;z++) {
    const s=[x/2,y/2,z/2,0]; if(norm(s)>4)continue;
    for(let a=-4;a<=4;a++) for(let b=-4;b<=4;b++) for(let c=-4;c<=4;c++) {
      const t=[a/2,b/2,c/2,0]; if(norm(t)>2)continue;
      const v=s.map((x,i)=>x+t[i]), d=norm(v)-v[0], lo=Math.max(0,ray(s)-2)**2/12;
      check(d+1e-12>=lo,'ray deficit');
      if(s[0]<=-2.5) check(v[0]<=-.5,'conditional center flip');
      geometry++;
    }
  }
  for(let N=4;N<=14;N++) for(let k=2;k<=N-2;k++){
    const z=(p,i)=>i===0 && p[1]<k ? -1:1;
    const add=(p,i,step=1)=>p.map((v,j)=>j===i?(v+step+N)%N:v);
    const w=(p,i,j)=>z(p,i)*z(add(p,i),j)*z(add(p,j),i)*z(p,j);
    let neg=0;
    for(let x=0;x<N;x++) for(let y=0;y<N;y++) for(let zz=0;zz<N;zz++)
      for(let i=0;i<3;i++){
        const p=[x,y,zz];let dot=0;
        for(let j=0;j<3;j++)if(i!==j)dot+=w(p,i,j)+w(add(p,j,-1),i,j);
        check(dot>=0,'all link staples parallel or zero');
        neg+=i===0 && w(p,0,1)<0 ? 1:0;stripe++;
      }
    check(neg===2*N*N,'stripe negative count');stripe++;
  }
  // Separate reversible controls; stationary mass w_i and flux w_i P_ij.
  for(let a=1;a<=9;a++)for(let b=1;b<=9;b++)for(let c=1;c<=9;c++){
    const J=[[4+a,a,b],[a,4+b,c],[b,c,4+c]];
    const w=J.map(v=>v.reduce((s,x)=>s+x,0));
    const P=J.map((v,i)=>v.map(x=>x/w[i]));
    for(let k=0;k<3;k++){
      let e=0,N=0;
      for(let i=0;i<3;i++){
        N+=w[i]*P[i][k]**2;
        for(let j=0;j<3;j++){
          const d=P[i].reduce((s,x,l)=>s+x*P[l][j],0);
          e=Math.max(e,P[i][k]*P[k][j]/d);
        }
      }
      check(N<=e*w[k]+1e-10,'bridge absolute transfer contraction');
      check(1-P[k][k]**2>=1-e-1e-10,'killed transfer');
      bridge+=2;
    }
  }
  return {geometry,stripe,bridge,total:geometry+stripe+bridge};
}
console.log(JSON.stringify(verify()));
