
const P=65521;
const mod=x=>(x%P+P)%P;
function pow(x,k){let y=1;for(x=mod(x);k;k=Math.floor(k/2),x=x*x%P)if(k%2)y=y*x%P;return y}
function inv(x){if(!mod(x))throw Error('zero');return pow(x,P-2)}
const div=(a,b)=>mod(mod(a)*inv(b));let checks=0;
const ok=(v,msg)=>{if(!v)throw Error(msg);checks++};
for(let u=1;u<=35;u++)for(let v=1;v<=39;v++){
 const t=[null,2*u+9,5*v-7,7*u+13,13*v-17,11*u-19];
 if(new Set(t.slice(1)).size!==5)continue;
 const b=(i,j)=>mod(t[i]-t[j]);
 const X=div(b(1,2),b(1,3)),Y=div(b(1,2),b(1,5));
 const W=div(b(3,4)*b(1,5),b(4,5)*b(1,3));
 const A=div(mod(b(1,2)*b(3,4))*b(4,5),mod(b(1,4)*b(2,4))*b(3,5));
 const B=div(b(2,3)*b(4,5),b(2,4)*b(3,5));
 const C=div(1-Y,1-X),D=div(X-Y,1-X);
 ok(B===inv(1+C*W),'B fraction identity');
 ok(A===div(D*W,mod(1+W)*mod(1+C*W)),'A fraction identity');
}
function rank(a){const pairs=[];for(const b0 of a){const b=b0.slice();for(const [j,row] of pairs)if(b[j]){const c=b[j];for(let k=j;k<b.length;k++)b[k]=mod(b[k]-c*row[k]);}const j=b.findIndex(x=>x);if(j!==-1){const f=inv(b[j]);for(let k=j;k<b.length;k++)b[k]=b[k]*f%P;pairs.push([j,b]);}}return pairs.length;}
for(let s=0;s<=8;s++)for(let d=2*s;d<=3*s+5;d++)for(const C of [1,2,7,P-1]){
 const z=d+3*s+1,rows=[];
 for(let k=0;k<=d;k++)for(let t=0;t<=s;t++)for(let j=0;j<=s;j++){
   rows.push(Array.from({length:z},(_,w)=>mod(mod(pow(w,k+t)*pow(w+1,s-t))*pow(C*w+1,2*s-t-j))));
 }
 ok(rank(rows)===z,'common-denominator rank');
}
console.log('PASS '+checks+' bracket identity and rational-prefactor modular rank checks');
