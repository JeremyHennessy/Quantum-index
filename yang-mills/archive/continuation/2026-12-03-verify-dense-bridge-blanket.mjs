import assert from 'node:assert/strict';
let n=0;
for(let m=1;m<=8;m++)for(let a=1;a<=30;a++){
 const r=.01*a+.55, masks=1<<m;
 const x=Array.from({length:masks},(_,k)=>Math.sin(k+2*a)),y=Array.from({length:masks},(_,k)=>Math.cos(2*k+a));
 x[0]=0;y[0]=0; // exclude all-constant Walsh mode
 const weight=k=>r**k.toString(2).replaceAll('0','').length;
 let cov=0,xx=0,yy=0;
 for(let k=1;k<masks;k++){cov+=weight(k)*x[k]*y[k];xx+=x[k]**2;yy+=y[k]**2;}
 assert.ok(Math.abs(cov)<=r*Math.sqrt(xx*yy)+1e-12);
 for(let k=1;k<masks;k++)assert.ok(1-weight(k)**2>=1-r*r-1e-12);
 n+=masks;
}
for(let M=2;M<=60;M++){
 let sf=0,sg=0,c=0;
 for(let j=1;j<=M;j++){
 const f=j*j/M**2-((j-1)/M)**2,g=(1-(j-1)/M)**3-(1-j/M)**3;
 sf+=f;sg+=g;c+=Math.sqrt(f*g);
 }
 assert.ok(c<=Math.sqrt(sf*sg)+1e-12);n++;
}
console.log(n);
