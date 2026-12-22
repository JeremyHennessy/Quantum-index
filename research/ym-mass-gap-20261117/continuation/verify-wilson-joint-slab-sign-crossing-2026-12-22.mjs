let checks=0;const ok=x=>{if(!x)throw Error("check "+(checks+1));checks++};
const t=[0,1,2,3,4,5,6,7,8],intervals=[];
for(let a=0;a<8;a++)for(let b=a+1;b<=8;b++)intervals.push([a,b]);
for(const [a,b] of intervals)for(const [c,d] of intervals)for(const [e,f] of intervals){
 const l=[2,3,5],I=[[a,b],[c,d],[e,f]];
 const via=t.slice(0,-1).reduce((acc,v)=>acc+I.reduce((n,[s,z],i)=>n+(s<=v&&v<z?l[i]*l[i]:0),0),0);
 const direct=I.reduce((n,[s,z],i)=>n+(z-s)*l[i]*l[i],0);
 ok(via===direct);
}
let sum=0n;const den=32n*(2n**32n);
for(let n=1n;n<=128n;n++){const c=(n+3n)/4n;sum+=2n**(32n-c);ok(8n*sum<den);ok(2n*c<=((n+1n)/2n)+2n);}
console.log(checks+" exact multi-clock and witness checks");
