let checks=0,cases=0,closed=0,top=0,maxSteps=0;function assert(v){if(!v)throw Error("failed "+checks);checks++}
for(let q=11;q<=100;q++)for(let h=0;h<=7;h++){
 let n=8*q+h,r=q+1,E=n-3*r,L=n-5*r,s=2*q+1;
 for(let t=Math.max(0,6-h);t<Math.ceil((q+7-h)/2);t++)for(let j=0;j<=q;j++){
  let a=L-2*j,d=n-j-6*r,m=n-j,La=s-t+j,S=n-t-1,D0=L-r-j-1,
  alo=2*r-t-j-2,ahi=3*r-t-1, f=Math.min(2*j+1,Math.floor(D0/2)+1),steps=0;
  assert(alo<=a-1&&ahi>=r+j&&La>=2*j&&d>0&&a>0);
  assert(S-alo-E+d-1<=L&&S-ahi-E>=0);
  if(f>2*j){closed++;cases++;continue}
  while(steps++<=2*j+2){
   let Amax=Math.min(ahi,a+f-1);
   if(Amax>=alo){
    for(let A of [alo,Amax]){
     let Cmin=S-A-E,vmin=Cmin+r,vmax=La-f+r;
     assert(Cmin>=0&&Cmin+d-1<=L);assert(vmin===La+2*r-j-A);assert(vmax-vmin+1===A+j-q-f);assert(vmax-vmin+1<=d);
    }
   }
   let fnew=f;while(fnew<=2*j){
    let F=fnew,H=Math.min(j,F)-Math.max(0,F-j)+1;
    if(Amax-(F+r-j)+1<H)break;fnew++;
   }
   if(fnew===f)break;f=fnew;if(f>2*j)break;
  }
  if(D0>=j)assert(f===2*j+1);
  if(f>2*j)closed++;else{assert(D0<j);top++}
  maxSteps=Math.max(maxSteps,steps);cases++;
 }
}
console.log(JSON.stringify({checks,cases,closed,top,maxSteps,scope:"q11..100 exact triangular row validity and feedback recurrence; analytic proof all q admitted"}));
