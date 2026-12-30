const p=1009,mod=x=>((x%p)+p)%p;function pow(a,k){let z=1;while(k){if(k&1)z=mod(z*a);a=mod(a*a);k>>=1}return z}
function qm(a,b){return [mod(a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3]),mod(a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2]),mod(a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1]),mod(a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0])]}const I=[1,0,0,0],A=[[0,1,0,0],[0,0,1,0],[0,0,0,1]];
function run(L,t){const E=3*L**3,idx=(x,y,z,d)=>3*((x+L)%L+L*((y+L)%L)+L*L*((z+L)%L))+d;let seed=123456789,x=Array.from({length:E},()=>[0,0,0].map(()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return mod(t*(seed%17-8))}));let Q=x.map(a=>{let s=mod(a.reduce((z,x)=>z+x*x,0)),d=mod(1+s);if(!d)throw Error("denominator");let v=pow(d,p-2);return [mod((1-s)*v),...a.map(x=>mod(2*x*v))]}),inv=Q.map(q=>[q[0],mod(-q[1]),mod(-q[2]),mod(-q[3])]),faces=[];
function face(x,y,z,i,j){let b=[x,y,z],bi=b.slice(),bj=b.slice();bi[i]++;bj[j]++;return [[idx(...b,i),1,+(j===0)],[idx(...bi,j),1,-(i===0)],[idx(...bj,i),-1,-(j===0)],[idx(...b,j),-1,+(i===0)]]}
for(let z=0;z<L;z++)for(let y=0;y<L;y++)for(let x=0;x<L;x++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)faces.push(face(x,y,z,i,j));
function data(f){let q=f.map(([e,s])=>s===1?Q[e]:inv[e]),sc=v=>v.reduce(qm,I)[0],d=f.map(([e,s],i)=>A.map(a=>s===1?qm(a,q[i]):qm(q[i],a).map(x=>mod(-x)))),g=[],h=[];for(let i=0;i<4;i++)for(let a=0;a<3;a++){let z=q.slice();z[i]=d[i][a];g.push(sc(z));let r=[];for(let j=0;j<4;j++)for(let b=0;b<3;b++){let w=q.slice();if(i===j)w[i]=f[i][1]===1?qm(A[a],qm(A[b],q[i])):qm(q[i],qm(A[b],A[a]));else{w[i]=d[i][a];w[j]=d[j][b]}r.push(sc(w))}h.push(r)}return {g,h}}
let results=[];for(let pair of [[0,1],[0,2],[1,2]]){let f=face(Math.floor(L/2),Math.floor(L/2),Math.floor(L/2),...pair),g=data(f).g,b=new Map(f.map(([e],i)=>[e,g.slice(i*3,i*3+3)])),sum=0;
for(let ff of faces){if(!ff.some(([e])=>b.has(e)))continue;let {h}=data(ff);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let [e,,d]=ff[i],[e2]=ff[j];if(!d||!b.has(e)||!b.has(e2))continue;for(let a=0;a<3;a++)for(let k=0;k<3;k++)sum=mod(sum+mod(d*b.get(e)[a])*mod(h[3*i+a][3*j+k]*b.get(e2)[k]));}}
results.push(sum)}
if(!results.some(x=>x))throw Error("zero");
console.log("L",L,"stereo scale mod p",t,"horizontal b=grad probe values",JSON.stringify(results))}
run(8,1);run(8,2);console.log("Exact compact physical principal-symbol nonzero PASS");
