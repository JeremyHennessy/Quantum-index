function test(){
const stats=[],L=44,dx=1/8,coef=3/(128*Math.PI**2),occ=e=>{const b=Math.exp(-e);return b/(-Math.expm1(-e))**2;};
function limit(u){let z=0;const ds=1/128;for(let i=0;i<52/ds;i++){const y=(i+.5)*ds,e=u/2+y;z+=ds*(y*(y+u))**4*occ(e);}return coef*z;}
function plane(N,u){const q=u/N,P=2*Math.sin(q/2);let z=0;
 for(const pz of [-q/2,Math.PI-q/2]){const Z=4*Math.sin(pz/2)**2;
  for(let i=0;i<L/dx;i++){const X=4*Math.sin((i+.5)*dx/(2*N))**2;
   for(let j=0;j<L/dx;j++){const Y=4*Math.sin((j+.5)*dx/(2*N))**2,r=Math.sqrt(X+Y+Z),e=2*Math.asinh(r/2),sh=r*Math.sqrt(1+r*r/4);
    z+=X**2*(X+Y)**2/(4*sh)*occ(N*e);
   }
  }
 }
 return z*(q/P)*4*dx*dx*N**7/(2*Math.PI)**3;
}
const origin=limit(0),closed=Math.PI**6/10;if(Math.abs(origin/closed-1)>1e-9)throw Error("constant");
for(const u of [.125,1,3,6]){const b=limit(u);let last=Infinity;
 for(const N of [24,48,96,192,384]){const a=plane(N,u),rel=Math.abs(a/b-1);if(!(rel<last))throw Error("nonconverging");last=rel;stats.push([u,N,a,b,rel]);}
 if(last>8e-4)throw Error("scaling: "+last);
}
return {origin,closed,stats};}
console.table(test().stats);
