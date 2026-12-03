// Check the numerical feedback coefficient on the explicit closed tube.
let n=0,max=0;
for(let i=0;i<=1024;i++){
 const d=i/4096,s=Math.sqrt(1-2*d*d),c=(d/s+d/s**2)/(1-d/s);
 if(c>=.8||1/(s-d)>=2)throw Error("explicit frame coefficient");
 max=Math.max(max,c);n+=2;
}
console.log(n+" tube coefficient checks; maximum "+max+".");
