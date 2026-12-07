let exact=0,numeric=0;
const ok=(a,m)=>{if(!a)throw Error(m);};
const modes=[[1n,7n],[5n,5n]];
const pow=(v,k)=>v.reduce((t,x)=>t+x**BigInt(k),0n);
ok(pow(modes[0],2)===50n&&pow(modes[1],2)===50n,"quadratic match"); exact++;
ok(pow(modes[0],4)-pow(modes[1],4)===1152n,"quartic nonmatch");exact++;
for(let q=2n;q<=61n;q++)for(let p=1n;p<q;p++)for(let j=1n;j<q;j++){
 // r_a=p/q, r_b=j/q. Multiply the four temporal paths by p*q.
 const direct=p*q+q*j-p*j-q*q;
 ok(direct===(p-q)*(q-j),"annihilation/creation temporal factor");exact++;
 ok(direct<0n,"opposite sign vs creation");exact++;
}
let before,results=[];
for(const h of [127,255,511,1023,2047,4095]){
 const m=h+1, x=Math.PI/(2*m);
 const items=modes.map(([k,l])=>{
   const a=Number(k),b=Number(l), da=2*Math.sin(a*x),db=2*Math.sin(b*x);
   const d=da*da+db*db, e=2*Math.asinh(Math.sqrt(d)/2);
   const ux=-db/Math.sqrt(d),uy=da/Math.sqrt(d);
   // Orient mode so curl at the box center is positive.
   const sx=Math.sin(a*Math.PI/2),sy=Math.sin(b*Math.PI/2);
   const orient=Math.sign(sx*sy), z=1/Math.sqrt(m);
   const edge=(i)=>Math.sqrt(2/m)*Math.sin(i*Math.PI/2);
   const corner=(i)=>Math.sqrt(2/m)*Math.cos(i*Math.PI*(m-1)/(2*m));
   const c=(da*uy-db*ux)*edge(a)*edge(b)*z*orient;
   return {e,c,v:1/(2*Math.sinh(e)),x:ux*edge(a)*corner(b)*z*orient,y:uy*corner(a)*edge(b)*z*orient};
 });
 const [a,b]=items, delta=b.e-a.e, normDelta=delta*m**3;
 const spatial=a.c*b.c*(1+Math.exp(-delta))/2;
 const temporal=(a.x*b.x+a.y*b.y)*(-Math.expm1(-b.e))*(-Math.expm1(a.e));
 const val=Math.sqrt(2*a.v*b.v)*Math.exp(-2*a.e)*(spatial-temporal);
 const mass=Math.exp(-(h-2)*2*a.e)*val*val;
 const stripped=mass*m**8, fifth=mass/delta**5/m**7;
 ok(delta>0 && a.c>0&&b.c>0,"selected positive detuning");numeric++;
 ok(Math.abs(temporal/spatial)<0.01,"temporal smaller");numeric++;
 ok(Math.abs(normDelta/(48*Math.PI**3/Math.sqrt(50))-1)<0.02,"quartic detuning");numeric++;
 if(before && h>=511){ok(Math.abs(fifth/before-1)<0.13,"inverse-fifth scaling");numeric++;}
 before=fifth; results.push({h,normDelta,normAmplitude:val*m**4,stripped,fifth});
}
console.log(JSON.stringify({exact,numeric,last:results.at(-1)}));
