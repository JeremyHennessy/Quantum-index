let checks=0, pairs=0, tails=0;
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const R=(a,b=1n)=>{let g=gcd(a,b);return [a/g,b/g]};
const add=(x,y)=>R(x[0]*y[1]+y[0]*x[1],x[1]*y[1]);
const mul=(x,y)=>R(x[0]*y[0],x[1]*y[1]);
const eq=(x,y)=>x[0]*y[1]===y[0]*x[1];
const le=(x,y)=>x[0]*y[1]<=y[0]*x[1];
const require=(b)=>{if(!b)throw Error('exact verification failed')};
for(let w=1n;w<=57n;w++)for(let h=1n;h<=43n;h++){
 const s=[1n,2n,3n].reduce((z,k,i)=>add(z,R([5n,-8n,3n][i]*w, w*w+k*k*h*h)),R(0n));
 const u=R(w, (w*w+h*h)*(w*w+4n*h*h)*(w*w+9n*h*h));
 require(eq(s,mul(R(120n*h**4n),u)));
 require(le(R(0n),u)&&le(u,R(1n,w**5n)));
 if(w>=h)require(le(R(1n,100n*w**5n),u));
 const larger=R(w,(w*w+(h+1n)**2n)*(w*w+4n*(h+1n)**2n)*(w*w+9n*(h+1n)**2n));
 require(le(larger,u)); checks++;
}
for(let d=2n;d<=21n;d++)for(let c=1n;c<d;c++)for(let k=0n;k<=17n;k++)for(let b=0n;b<=5n;b++){
 const a=b+3n, e=b+1n, v=k*k*d*d;
 const m=R((a-b),1n+k*k);
 const n=add(R((a-e)*c*c,c*c+v),R((e-b)*(d-c)**2n,(d-c)**2n+v));
 require(le(n,m)); if(k===0n)require(eq(n,m)); pairs++;
}
for(let m=1n;m<=14n;m++){
 let sum=R(0n);for(let j=2n**m;j<2n**(m+1n);j++){sum=add(sum,R(1n,2n**m));tails++;}
 require(eq(sum,R(1n)));
}
console.log(JSON.stringify({checks,pairs,tails}));
