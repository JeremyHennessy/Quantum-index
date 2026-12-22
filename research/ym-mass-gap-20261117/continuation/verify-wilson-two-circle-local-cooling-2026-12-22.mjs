// Exact verification in elementary two different circles, lengths 4 and 5,
// common arc 0-1-2-3. Mark the normalized fine bridge (1,2).
const edges=n=>Array.from({length:n},(_,i)=>[i,(i+1)%n]);
const B=[4,5], E=B.map(edges), border=new Set([0,3]);
const each=(p,i)=>p>>i&1;
function weight(ix,x,f){
 let w=1n;for(let j=0;j<B[ix];j++){
  const [l,r]=E[ix][j];w*=BigInt(each(f,j)?1+Number(each(x,l)===each(x,r)):3);
 }return w;
}
const marked=x=>1+each(x,1)+2*each(x,2); // fine binary bridge mean = marked/5
let checks=0;function check(v,l){checks++;if(!v)throw Error(l)}
let common=0,closedSum=0n,full=0n,unsafe=0n;
for(let a=0;a<16;a++)for(let b=0;b<32;b++)
for(let f=0;f<16;f++)for(let g=0;g<32;g++){
 const seen=new Set([1,2]); for(let k=0;k<3;k++)for(let i=0;i<3;i++)
  if(each(f|g,i)&&(seen.has(i)||seen.has(i+1))){seen.add(i);seen.add(i+1)}
 const w=weight(0,a,f)*weight(1,b,g), delta=BigInt(marked(a)-marked(b));
 full+=w*delta;
 if([...border].some(x=>seen.has(x))){unsafe+=w*delta;continue}
 let x=a,y=b,u=f,v=g;
 for(const i of seen){if(each(x^y,i)){x^=1<<i;y^=1<<i;}}
 for(let i=0;i<3;i++)if(seen.has(i)&&seen.has(i+1)&&each(u^v,i)){u^=1<<i;v^=1<<i;}
 check(weight(0,x,u)*weight(1,y,v)===w,'varying-circle product weight preserved');
 check(BigInt(marked(x)-marked(y))===-delta,'fine bridge parameters and means exchanged');
 check((u|v)&7 ? ((u|v)&7)===((f|g)&7) : ((f|g)&7)===0,'common union fixed');
 common++;closedSum+=w*delta;
}
check(common>0&&closedSum===0n&&full===unsafe,'only boundary reach survives');
// Two independent geometric bounds; combined square-root debit.
for(let a=0;a<130;a++)for(let d=0;d<130;d++){
 const aBound=1n<<BigInt(2*a),dBound=1n<<BigInt(2*d),gm=1n<<BigInt(a+d);
 check((aBound>dBound?aBound:dBound)>=gm,'min decay bounded by geometric mean');
}
console.log(JSON.stringify({checks,common_switch_examples:common,passed:true}));
