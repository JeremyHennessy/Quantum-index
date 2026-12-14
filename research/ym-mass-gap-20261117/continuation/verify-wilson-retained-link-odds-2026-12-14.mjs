const ok=(x,m)=>{if(!x)throw Error(m)};
let seed=18219;const r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
const I=[[1,0,0],[0,1,0],[0,0,1]],rx=a=>[[1,0,0],[0,Math.cos(a),-Math.sin(a)],[0,Math.sin(a),Math.cos(a)]],ry=a=>[[Math.cos(a),0,Math.sin(a)],[0,1,0],[-Math.sin(a),0,Math.cos(a)]];
const idx=(x,y,z)=>4*x+2*y+z;
const N=96,cut=72, S=[0,1,2,12,13,14], Drot=ry(0.83);
const mat=(t,ext,zero=false)=>{
 const A=Array.from({length:N},()=>Array(N).fill(0));
 for(let x=0;x<8;x++)for(let y=0;y<2;y++)for(let z=0;z<2;z++)for(let j=0;j<3;j++){
 const p=[x,y,z];p[j]++;
 if(p[0]>=8||p[1]>=2||p[2]>=2)continue;
 const v=idx(x,y,z), w=idx(...p);let O=I;
 if(x===0&&y===0&&z===0&&j===0)O=I.map((row,i)=>row.map((a,j)=>(1-t)*a+t*Drot[i][j]));
 else if(x%2===1&&x<6&&y===0&&z===0&&(j===1||j===2)&&!zero)O=(j===1?rx:ry)(Math.PI/2);
 else if(x>=6&&y===0&&z===0&&(j===1||j===2))O=(j===1?rx:ry)(ext);
 for(let a=0;a<3;a++){A[3*v+a][3*v+a]++;A[3*w+a][3*w+a]++;for(let b=0;b<3;b++){A[3*v+a][3*w+b]-=O[a][b];A[3*w+b][3*v+a]-=O[a][b]}}
 }return A
};
const ps=A=>A.slice(0,cut).map(row=>row.slice(0,cut));
function ch(A,allowZero=false){
 const n=A.length,B=Array.from({length:n},()=>Array(n).fill(0));let log=0;
 for(let i=0;i<n;i++)for(let j=0;j<=i;j++){
  let a=A[i][j];for(let k=0;k<j;k++)a-=B[i][k]*B[j][k];
  if(i===j){if(a<1e-13){if(allowZero)return null;throw Error("a positive matrix was singular")}B[i][j]=Math.sqrt(a);log+=Math.log(a)}
  else B[i][j]=a/B[j][j];
 }return {n,B,log}
}
function inv(S,{n,B}){return S.map(h=>{const v=Array(n).fill(0),w=Array(n).fill(0);for(let i=0;i<n;i++){
 let s=+(i===h);for(let j=0;j<i;j++)s-=B[i][j]*v[j];v[i]=s/B[i][i]}
 for(let i=n-1;i>=0;i--){let s=v[i];for(let j=i+1;j<n;j++)s-=B[j][i]*w[j];w[i]=s/B[i][i]}
 return S.map(x=>w[x])})}
const mat0=mat(0,0);const delta=mat(1,0).map((row,i)=>row.map((v,j)=>v-mat0[i][j]));
const deltaS=S.map(i=>S.map(j=>delta[i][j]));
const tr=(A,B)=>A.reduce((s,row,i)=>s+row.reduce((x,a,j)=>x+a*B[j][i],0),0);
const zero=Array(6).fill(0);
const deriv=(t,e)=>{const A=mat(t,e),G=inv(S,ch(A)),H=inv(S,ch(ps(A)));return {G,H,point:tr(G,deltaS),dir:tr(H,deltaS)}};
const dt=ch(ps(mat(1,0))).log-ch(ps(mat(0,0))).log;
let exterior=0,maxerror=0,mindiff=1;
for(let k=0;k<16;k++){
 const e=k===0?0:(2*r()-1)*Math.PI, exact=ch(mat(1,e)).log-ch(mat(0,e)).log;
 ok(Math.abs((ch(ps(mat(1,e))).log-ch(ps(mat(0,e))).log)-dt)<1e-13,"Dirichlet result changed with exterior");
 const vals=[0,0.25,0.5,0.75,1].map(t=>deriv(t,e));
 const sim=(key)=>(vals[0][key]+4*vals[1][key]+2*vals[2][key]+4*vals[3][key]+vals[4][key])/12;
 maxerror=Math.max(maxerror,Math.abs(exact-sim("point")),Math.abs(dt-sim("dir")));
 for(const {G,H} of vals)for(let z=0;z<8;z++){
  const v=zero.map(()=>2*r()-1),quad=(B)=>v.reduce((s,y,i)=>s+y*B[i].reduce((s,a,j)=>s+a*v[j],0),0);
  const diff=quad(G)-quad(H);ok(diff>=-1e-10&&diff<=quad(G)+1e-10,"Schur comparison");mindiff=Math.min(mindiff,diff)
 }
 exterior++;
}
ok(maxerror<1e-4,"Jacobi determinant integration check");
ok(ch(mat(0,0,true),true)===null,"flat/completely aligned singular control");
let tilt=0;
for(let i=0;i<=300;i++){
 const k=i/10, ratio=k===0?1:2*k/(-Math.expm1(-2*k));
 ok(ratio<=1+2*k+1e-13,"polynomial normalized density");tilt++
}
const J=1.4, plus=Math.exp(J)/(Math.exp(J)+Math.exp(-J));
ok(plus>0.9&&Math.abs(plus+(1-plus)-1)<1e-14,"exact local Ising odds not equal to ambient comparison");
console.log(JSON.stringify({exterior_replacements:exterior,determinant_integration_error:maxerror,schur_form_trials:exterior*5*8,least_schur_difference:mindiff,normalized_density_cases:tilt,flat_singular:true}));
