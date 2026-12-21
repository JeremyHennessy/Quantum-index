import assert from 'node:assert/strict';
let checks=0;
const check=(c,info)=>{checks++;assert.ok(c,JSON.stringify(info));};
const kernel=(beta,faces=1,minJ=0)=>{
 const t=faces/(2*beta),cut=Math.max(minJ+1,Math.ceil(Math.sqrt(90/t))+2);
 let s=0;for(let j=minJ;j<=cut;j++)s+=(j+1)**2*Math.exp(-t*j*(j+2));return s;
};
for(let k=0;k<=56;k++){
 const beta=2**(k/4), t=1/(2*beta), value=kernel(beta);
 const integral=Math.exp(t)*Math.sqrt(Math.PI)*(1/(4*t**1.5)+1/Math.sqrt(Math.PI)/t+1/(2*Math.sqrt(t)));
 check(value<=integral,[beta,value,integral]);
 check(integral<8*beta**1.5,[beta,integral]);
 for(let min=1;min<=8;min++){
  const lower=(min+1)**2*Math.exp(-3*min*(min+2)/beta), got=kernel(beta,6,min);
  check(got>=lower,[beta,min,got,lower]);
  check(got<kernel(beta,6),[beta,min,got]);
 }
}
for(const beta of [2**12,2**16,2**20,2**24])for(const P of [81,192,375,648]) {
 const minLog=-P*Math.log(8*beta**1.5);
 check(minLog>-.01*beta*P,[beta,P,minLog]);
 const j=2;
 const shellLog=2*Math.log(j+1)-3*j*(j+2)/beta+minLog;
 check(shellLog>-.01*beta*(P-6),[beta,P,shellLog]);
}

console.log(checks + ' finite numerical checks passed');
