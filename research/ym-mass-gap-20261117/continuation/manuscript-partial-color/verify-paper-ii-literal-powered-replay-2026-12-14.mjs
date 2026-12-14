// node verify-paper-ii-literal-powered-replay-2026-12-14.mjs [251] [all|q3|q4|q5]
// Reconstruct ordinary directional differentiation, retaining both normals through the fixture.
// No use of the earlier factorial and convolution rank code.
function buildReplay(p,group="all"){
const ck=(x,s)=>{if(!x)throw Error(s)};
ck(Number.isInteger(p)&&p>47&&p<=1009&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(j=>p%j),"prime 48..1009");
const mul=Array.from({length:p},(_,i)=>Uint16Array.from({length:p},(_,j)=>i*j%p));
const neg=Uint16Array.from({length:p},(_,i)=>i?p-i:0);
const inv=Uint16Array.from({length:p},(_,i)=>i?mul[i].indexOf(1):0);
function add(M,k,v){if(!v)return;const a=(M.get(k)||0)+v,w=a>=p?a-p:a;if(w)M.set(k,w);else M.delete(k)}
function ranker(size){
 const row=new Uint16Array(size), piv=new Array(size);let rank=0,minor=1,h=2166136261,entries=0;
 return {put(col){row.fill(0);let max=-1;for(const [k,v] of col){row[k]=v;max=Math.max(max,k);entries++}
   for(let i=max;i>=0;i--){const v=row[i];if(!v)continue;const b=piv[i];
    if(!b){
       const inds=[],vals=[];const ii=mul[inv[v]];
       for(let j=0;j<=i;j++)if(row[j]){inds.push(j);vals.push(ii[row[j]])}
       piv[i]=[new Uint32Array(inds),new Uint16Array(vals)];rank++;minor=mul[minor][v];
       h=Math.imul(h^(i+1),16777619)>>>0;return
    }
    const vv=mul[neg[v]],ix=b[0],av=b[1];
    for(let j=0;j<ix.length;j++){const k=ix[j],z=row[k]+vv[av[j]];row[k]=z>=p?z-p:z}
   }
 },result:()=>({rank,selectedMinorUpToSign:minor,pivotOrderFingerprint:h,entries})}
}
function one(q,n,de,ep,kind){
 const s=q+1,A=s-de,B=s-ep,m=n-q,P=m+de,da=n+2*de,d=n-A-2*s-B;
 const S=2*(2*s+A+B)+2,SS=S*S,dd=d+1;
 const enc=(k,u,v)=>k*SS+u*S+v;
 const decode=g=>{const v=g%S,u=Math.floor(g/S)%S,k=Math.floor(g/SS);return[k,u,v]};
 // Each direction is the two coefficient terms [multiplicative constant, added u, added v].
 const U=[1,1,0],V=[1,0,1],K=[1,0,0],Z=[0,0,0];
 const dirs=kind==="P1"?[[A,K,Z],[s,K,U],[s,K,V],[B,Z,K]]:
                       [[s,K,Z],[s,Z,K],[B,K,K],[A,V,U]];
 const images=[];
 for(let k=0;k<=n;k++){
   let a=new Map([[enc(k,0,0),1]]),deg=n;
   for(const [count,l,r] of dirs)for(let i=0;i<count;i++){
      const b=new Map;for(const [g,c] of a){const [x,u,v]=decode(g);
        if(l[0]&&x<deg)add(b,enc(x,u+l[1],v+l[2]),mul[c][deg-x]);
        if(r[0]&&x>0)add(b,enc(x-1,u+r[1],v+r[2]),mul[c][x]);
      }a=b;deg--
   }
   ck(deg===d,"residual degree");images[k]=[...a].map(([g,c])=>[...decode(g),c])
 }
 // Literal expansion by successively multiplying one more bracket X0Y1-X1Y0.
 let bracket=[1];for(let h=0;h<m;h++){
    const b=Array(h+2).fill(0);for(let k=0;k<=h;k++){
       b[k]=(b[k]+bracket[k])%p;b[k+1]=(b[k+1]+neg[bracket[k]])%p
    }bracket=b
 }
 const nrmOut=kind==="P1"?2*n+de-ep-2*B:da+2*A;
 const sigs=[[1,1],[-1,1],[1,-1],[-1,-1]],rs=sigs.map(()=>ranker(dd*dd*P)); let columns=0;
 for(let j=0;j<=q;j++)for(let i=0;i<=j;i++){
   const merged=new Map;
   for(let k=0;k<=m;k++){
      const bc=mul[bracket[k]];
      for(const [x,a,b,ax] of images[i+k])for(const [y,c,f,by] of images[j+m-k]){
        const key=((x*dd+y)*S+a+c)*S+b+f;add(merged,key,bc[mul[ax][by]])
      }
   }
   const initialTotal=kind==="P1"?n+q+de-ep-i-j:da;
   for(let u=Math.min(P-1,Math.floor(initialTotal/2));u>=Math.max(0,initialTotal-P+1);u--){
      let v=initialTotal-u;const col=new Map;
      for(const [k,c] of merged){const [xy,aa,bb]=decode(k);let uu=u+aa,vv=v+bb;
        if(uu>=P||vv>=P)continue;
        const x=Math.floor(xy/dd),y=xy%dd;
        ck(uu+vv+(kind==="P1"?x+y:0)===nrmOut,"omitted exponent must be determined");
        add(col,xy*P+uu,c)
      }
      for(let l=0;l<4;l++){const [sx,su]=sigs[l];if((i===j&&sx<0)||(u===v&&su<0))continue;columns++;const tx=(m%2?-sx:sx), r=new Map; for(const [key,value] of col){ const X0=Math.floor(key/P),u0=key%P;let X=Math.floor(X0/dd),Y=X0%dd,U=u0,V=nrmOut-(kind==="P1"?X+Y:0)-U,sg=1;if((X===Y&&tx<0)||(U===V&&su<0))continue;if(X>Y){[X,Y]=[Y,X];sg*=tx;}if(U>V){U=V;sg*=su;}add(r,(X*dd+Y)*P+U,sg>0?value:neg[value]); }rs[l].put(r);}
   }
 }
 const direct=Array.from({length:(q+1)**2},(_,k)=>kind==="P0"?da:n+q+de-ep-Math.floor(k/(q+1))-k%(q+1)).reduce((sum,a)=>sum+Math.max(0,Math.min(a,P-1)-Math.max(0,a-P+1)+1),0);ck(direct===columns,"sector count");const sectors=rs.map(x=>x.result());return {columns,rank:sectors.reduce((a,b)=>a+b.rank,0),sectors}
}
const rows=[];
for(let q=3;q<=5;q++)if(group==="all"||group==="q"+q)for(let n=8*q;n<8*q+8;n++)for(let d=0;d<=q;d++)for(let e=0;e<=q;e++){
 if(n>=Math.max(7*q+6-2*d,6*q+Math.max(d,e)+4))continue;
 const p0=one(q,n,d,e,"P0"),p1=one(q,n,d,e,"P1");
 ck(p0.rank===p0.columns&&p1.rank===p1.columns,"defect at "+[q,n,d,e]+" "+JSON.stringify([p0,p1]));
 rows.push({input:[q,n,d,e],p0,p1});
}
ck(rows.length===({all:37,q3:21,q4:10,q5:6})[group],"inventory");return {p,group,rows};
}

// node verify-paper-ii-literal-powered-replay-2026-12-14.mjs [251] [all|q3|q4|q5]
// Reconstruct ordinary directional differentiation, retaining both normals through the fixture.
// No use of the earlier factorial, convolution, or symmetric orbit rank code.
function buildReplayUnsplit(p,group="all"){
const ck=(x,s)=>{if(!x)throw Error(s)};
ck(Number.isInteger(p)&&p>47&&p<=1009&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(j=>p%j),"prime 48..1009");
const mul=Array.from({length:p},(_,i)=>Uint16Array.from({length:p},(_,j)=>i*j%p));
const neg=Uint16Array.from({length:p},(_,i)=>i?p-i:0);
const inv=Uint16Array.from({length:p},(_,i)=>i?mul[i].indexOf(1):0);
function add(M,k,v){if(!v)return;const a=(M.get(k)||0)+v,w=a>=p?a-p:a;if(w)M.set(k,w);else M.delete(k)}
function ranker(size){
 const row=new Uint16Array(size), piv=new Array(size);let rank=0,minor=1,h=2166136261,entries=0;
 return {put(col){row.fill(0);let max=-1;for(const [k,v] of col){row[k]=v;max=Math.max(max,k);entries++}
   for(let i=max;i>=0;i--){const v=row[i];if(!v)continue;const b=piv[i];
    if(!b){
       const inds=[],vals=[];const ii=mul[inv[v]];
       for(let j=0;j<=i;j++)if(row[j]){inds.push(j);vals.push(ii[row[j]])}
       piv[i]=[new Uint32Array(inds),new Uint16Array(vals)];rank++;minor=mul[minor][v];
       h=Math.imul(h^(i+1),16777619)>>>0;return
    }
    const vv=mul[neg[v]],ix=b[0],av=b[1];
    for(let j=0;j<ix.length;j++){const k=ix[j],z=row[k]+vv[av[j]];row[k]=z>=p?z-p:z}
   }
 },result:()=>({rank,selectedMinorUpToSign:minor,pivotOrderFingerprint:h,entries})}
}
function one(q,n,de,ep,kind){
 const s=q+1,A=s-de,B=s-ep,m=n-q,P=m+de,da=n+2*de,d=n-A-2*s-B;
 const S=2*(2*s+A+B)+2,SS=S*S,dd=d+1;
 const enc=(k,u,v)=>k*SS+u*S+v;
 const decode=g=>{const v=g%S,u=Math.floor(g/S)%S,k=Math.floor(g/SS);return[k,u,v]};
 // Each direction is the two coefficient terms [multiplicative constant, added u, added v].
 const U=[1,1,0],V=[1,0,1],K=[1,0,0],Z=[0,0,0];
 const dirs=kind==="P1"?[[A,K,Z],[s,K,U],[s,K,V],[B,Z,K]]:
                       [[s,K,Z],[s,Z,K],[B,K,K],[A,V,U]];
 const images=[];
 for(let k=0;k<=n;k++){
   let a=new Map([[enc(k,0,0),1]]),deg=n;
   for(const [count,l,r] of dirs)for(let i=0;i<count;i++){
      const b=new Map;for(const [g,c] of a){const [x,u,v]=decode(g);
        if(l[0]&&x<deg)add(b,enc(x,u+l[1],v+l[2]),mul[c][deg-x]);
        if(r[0]&&x>0)add(b,enc(x-1,u+r[1],v+r[2]),mul[c][x]);
      }a=b;deg--
   }
   ck(deg===d,"residual degree");images[k]=[...a].map(([g,c])=>[...decode(g),c])
 }
 // Literal expansion by successively multiplying one more bracket X0Y1-X1Y0.
 let bracket=[1];for(let h=0;h<m;h++){
    const b=Array(h+2).fill(0);for(let k=0;k<=h;k++){
       b[k]=(b[k]+bracket[k])%p;b[k+1]=(b[k+1]+neg[bracket[k]])%p
    }bracket=b
 }
 const nrmOut=kind==="P1"?2*n+de-ep-2*B:da+2*A;
 const rr=ranker(dd*dd*P);let columns=0;
 for(let j=0;j<=q;j++)for(let i=0;i<=q;i++){
   const merged=new Map;
   for(let k=0;k<=m;k++){
      const bc=mul[bracket[k]];
      for(const [x,a,b,ax] of images[i+k])for(const [y,c,f,by] of images[j+m-k]){
        const key=((x*dd+y)*S+a+c)*S+b+f;add(merged,key,bc[mul[ax][by]])
      }
   }
   const initialTotal=kind==="P1"?n+q+de-ep-i-j:da;
   for(let u=Math.min(P-1,initialTotal);u>=Math.max(0,initialTotal-P+1);u--){
      let v=initialTotal-u;const col=new Map;
      for(const [k,c] of merged){const [xy,aa,bb]=decode(k);let uu=u+aa,vv=v+bb;
        if(uu>=P||vv>=P)continue;
        const x=Math.floor(xy/dd),y=xy%dd;
        ck(uu+vv+(kind==="P1"?x+y:0)===nrmOut,"omitted exponent must be determined");
        add(col,xy*P+uu,c)
      }
      columns++;rr.put(col)
   }
 }
 return {columns,...rr.result()}
}
const rows=[];
for(let q=3;q<=5;q++)if(group==="all"||group==="q"+q)for(let n=8*q;n<8*q+8;n++)for(let d=0;d<=q;d++)for(let e=0;e<=q;e++){
 if(n>=Math.max(7*q+6-2*d,6*q+Math.max(d,e)+4))continue;
 const p0=one(q,n,d,e,"P0"),p1=one(q,n,d,e,"P1");
 ck(p0.rank===p0.columns&&p1.rank===p1.columns,"defect at "+[q,n,d,e]+" "+JSON.stringify([p0,p1]));
 rows.push({input:[q,n,d,e],p0,p1});
}
ck(rows.length===({all:37,q3:21,q4:10,q5:6})[group],"inventory");return {p,group,rows};
}

if(typeof process!=="undefined") console.log(JSON.stringify((process.argv[4]==="unsplit"?buildReplayUnsplit:buildReplay)(Number(process.argv[2]||251),process.argv[3]||"all")));
