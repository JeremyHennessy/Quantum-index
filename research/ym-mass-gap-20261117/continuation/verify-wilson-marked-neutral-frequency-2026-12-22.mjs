// Reproducible internal arithmetic controls; no dependencies.
let count=0;
function check(c,label){count++;if(!c) throw Error(label)}
for(const L of [6,8,10,12]){
  const q=(x,i)=>x.slice(0,i).reduce((a,b)=>a+b,0)%2;
  for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)
  for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
    const v=[x,y,z],vi=v.slice(),vj=v.slice();
    vi[i]=(vi[i]+1)%L;vj[j]=(vj[j]+1)%L;
    check((q(v,i)+q(vi,j)+q(vj,i)+q(v,j))%2===1,'wrapped center cochain');
  }
}
// Exact budget DP: arbitrary link changes, grouped by total absolute change,
// signed active change and exact remainder; any actual path is a subset.
for(const m of [1,2,3,4,5]){
  const D=2*m*m+4*m+1,budget=4*m;
  let layer=Array.from({length:budget+1},()=>new Set());layer[0].add('0,0');
  for(let e=0;e<8+budget;e++){
    const active=e<8;
    const next=layer.map(s=>new Set(s));
    for(let b=0;b<budget;b++)for(const item of layer[b]){
      const [u,r]=item.split(',').map(Number);
      for(let d=active?-m:1;d<=m;d++){
        if(!d || b+Math.abs(d)>budget)continue;
        next[b+Math.abs(d)].add([u+(active?d:0),r+d*d+(active?0:2*d)].join(','));
      }
    }layer=next;
  }
  for(let b=0;b<=budget;b++)for(const item of layer[b]){
    const [u,r]=item.split(',').map(Number);
    check(r>=b && r<2*D,'positive residual below main step');
    check((2*D*u+r===0)===(b===0),'return requires identical labels');
  }
}
// Diagonal exact energy basis: W is a rank-one projection rotated by a
// rational tangent-half-angle u=(1/h)^4; analyze both scales g² and g^6.
for(let h=2n;h<=150n;h++){
  const d=h**4n, den=d*d+1n;
  const v=[d*d-1n,2n*d]; // W_ij=v_i v_j / den²
  check(v[0]**2n+v[1]**2n===den**2n,'rational projection');
  const e=71n, denE=h**6n;
  for(const freq of [denE/(h*h),1n]){
    const E=[e*denE,e*denE+freq];
    const c01=(E[0]-E[1])*v[0]*v[1];
    const c10=(E[1]-E[0])*v[1]*v[0];
    check(c01===-c10 && c10===freq*v[0]*v[1],'exact commutator');
    // Bound [A,W] ≤ 2 g^6 in each off-diagonal entry.
    check(c10<=2n*den*den,'commutator at sixth order');
    // Exact marked pair with J=0 and the full stationary -E term included.
    const s01=(3n*(E[0]+E[1]-2n*e*denE)-2n*e*denE)*v[0]*v[1];
    check(s01!==0n,'mark of stationary term not thrown out');
    if(freq*h*h===denE){
      const abs=s01<0n?-s01:s01;
      check(abs*h**4n<=4n*e*denE*den*den,'positive quadratic window amplitude');
    }else check(freq*h*h<denE,'below-window near tie excluded');
  }
}
console.log(JSON.stringify({checks:count,passed:true}));
