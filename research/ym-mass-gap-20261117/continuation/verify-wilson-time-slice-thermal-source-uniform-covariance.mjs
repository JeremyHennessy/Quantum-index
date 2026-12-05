// Reproducible diagnostics for rooted gauge words, incidence and Gaussian scalars.
import assert from "node:assert/strict";
const I=[1,0,0,0],inv=([a,b,c,d])=>[a,-b,-c,-d],norm=x=>Math.hypot(...x);
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const ex=x=>{const l=norm(x);return [Math.cos(l),...x.map(y=>y*(l?Math.sin(l)/l:1))];};
const sub=(a,b)=>a.map((v,i)=>v-b[i]);const add=(a,b)=>a.map((v,i)=>v+b[i]);
let gauge=0, linear=0, incidence=0, eig=0, weighted=0;
for(let q=1;q<=24;q++){
  for(let j=0;j<q;j++)for(let i=0;i<q;i++){
    // Use distinct blocks for q+1 rungs, q bottoms, q tops.
    const row=k=>new Map([[q+1+k,1],[k,-1],[k+1,1],[2*q+1+k,1]]);
    const u=row(i),v=row(j);
    const d=[...u].reduce((s,[k,x])=>s+x*(v.get(k)||0),0);
    assert.equal(d,i===j?4:(Math.abs(i-j)===1?-1:0));
    incidence++;
  }
  for(let n=1;n<=15;n++)for(const scale of [0.001,0.00003,0.02]){
    const vec=(e,k)=>[Math.sin(k+e+n),Math.cos(e*k+n/3),Math.sin(e+2*k-n)].map(x=>scale*x);
    let h=I;
    for(let i=0;i<q;i++){
      const Q=vec(1,i),X=vec(2,i),bottom=vec(3,i),r0=vec(4,i),r1=vec(4,i+1);
      const hl=mul(h,ex(r0)),nh=mul(h,ex(bottom)),hr=mul(nh,ex(r1));
      const g=mul(mul(mul(inv(hl),ex(Q)),hr),inv(ex(X)));
      const rebuilt=mul(mul(mul(hl,g),ex(X)),inv(hr));
      assert.ok(norm(sub(rebuilt,ex(Q)))<5e-13);
      gauge++;
      const L=add(sub(Q,X),add(bottom,sub(r1,r0)));
      assert.ok(norm(sub(g.slice(1),L))<12*(i+5)**2*scale**2);
      linear++;h=nh;
    }
  }
  for(let j=1;j<=q;j++){
    const C=4-2*Math.cos(j*Math.PI/(q+1)),A=0.5+1/C,B=1/C,G=Math.sqrt(A*A-B*B),r=B/(A+G);
    assert.ok(C>=2&&C<=6&&r<=2-Math.sqrt(3)+1e-15&&Math.abs((1/(A+G))/(1-r*r)-1/(2*G))<1e-14);
    eig++;
    for(let m=0;m<=100;m++){
      const parts=[Math.sqrt(m*(m-1)),2*m+1,Math.sqrt((m+1)*(m+2))];
      assert.ok(norm(parts)*r**m<=4*(m+2)*r**m);
      weighted++;
    }
  }
}
console.log(JSON.stringify({gauge,linear,incidence,eig,weighted}));
