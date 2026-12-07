// Scale bookkeeping controls, not simulations of compact SU(2).
let n=0;function ok(c,m){if(!c)throw Error(m);n++}
for(let h=3;h<=120;h++){
 const e=4*2*Math.sin(Math.PI/(2*h))**2;
 const a=2*Math.asinh(Math.sqrt(e)/2);
 const q=2/(2+e+Math.sqrt(e*(e+4)));
 ok(Math.abs(q-Math.exp(-a))<3e-15,'rate');
 ok(h*(1-q)>1&&h*(1-q)<5,'gap factor');
 let pl=0;for(let j=1;j<h;j++){const z=8*Math.sin(Math.PI*j/(2*h))**2;pl+=3*Math.log(2/(2+z+Math.sqrt(z*(z+4))))/2;}
 ok(pl>-5*h,'top lower bound');
}
for(const k of [1,2,4,8,16,32,64,128]){
 // Checked scale envelopes in L=log(beta), never form beta itself.
 const L=2**(16+k/4);const h=Math.max(2,Math.floor(L/(100*Math.log(L))));const cap=Math.sqrt(100*h*L);
 ok(3*h*Math.log(cap)+5*h+Math.log(h)+9*Math.log(1+cap)<L/8,'chart volume cost');
 ok(5*h-cap*cap/(8*h)<-L,'tail');
 ok(Math.log(h)+5*h<L/16,'normalized gap loss');
 ok(4*Math.log(h)<L/4,'source scale');
}
console.log(n+' numerical scale checks passed');
