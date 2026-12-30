let cases=0,highClosed=0,exceptions=0;function ck(x,msg){if(!x)throw Error(msg)};for(let q=11;q<=120;q++)for(let h=0;h<8;h++){let n=8*q+h,r=q+1,E=n-3*r,L=n-5*r,s=2*q+1,b=E-r;
for(let t=Math.max(0,6-h);t<=s;t++){let c=2*(s-t)+2*r,lo=2*q+8-h,hi=b+c-2*r;ck(hi===n-2*t-2,"simplify");
for(let La of [lo,hi]){if(lo>hi)continue;let Jlo=Math.max(n-La,La-n+6*r),Jhi=Math.min(2*E,n+La),num=Math.floor((Jhi-Jlo)/2)+1;ck(Math.floor(num/2)>=q+1,["rows",q,h,t,La,Jlo,Jhi]);cases++;}
let kmin=4*q+h-t-3,amin=L-2*q;ck(kmin+amin>2*(s-t),["degree",q,h,t]);
if(t>=Math.ceil((q+7-h)/2))for(let j=0;j<=q;j++){let a=L-2*j;if(a>=r)highClosed++;else{exceptions++;ck(h<=5&&q-j<=(5-h)/2,["exception",q,h,t,j]);}}
}}
console.log("PASS endpoint checks",cases,"high-t closed anchor cases",highClosed,"bounded top-anchor exceptions",exceptions);
const pairs=[[9,320],[31,192],[91,480]];if(pairs[0][0]*pairs[1][1]*pairs[2][1]+pairs[1][0]*pairs[0][1]*pairs[2][1]!==pairs[2][0]*pairs[0][1]*pairs[1][1])throw Error("integral");
console.log("Exact remaining low-t integral 9/320+31/192=91/480 PASS");
