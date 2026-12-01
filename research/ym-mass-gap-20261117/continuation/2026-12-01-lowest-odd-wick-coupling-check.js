
function coeff(b, modes=[[1,1],[1,2],[2,1]]) {
 const osc=modes.map(([k,l])=>{const d=4-2*Math.cos(k*Math.PI/(b+1))-2*Math.cos(l*Math.PI/(b+1)),o=2*Math.asinh(Math.sqrt(d)/2);return {d,s:Math.sqrt(d/(d+4)),r:Math.exp(-o),k,l};});
 const phi=(m,x,y)=>x>=0&&x<b&&y>=0&&y<b?2/(b+1)*Math.sin(m.k*Math.PI*(x+1)/(b+1))*Math.sin(m.l*Math.PI*(y+1)/(b+1)):0;
 const add=(a,c)=>a.map((v,i)=>v+c[i]),sc=(a,k)=>a.map(x=>x*k),z=()=>[0,0,0,0],a=(x,y)=>[...osc.map(m=>m.s*phi(m,x,y)),osc[0].s*osc[0].r*phi(osc[0],x,y)],yy=(x,y)=>[...osc.map(m=>m.s*m.r*phi(m,x,y)),osc[0].s*phi(osc[0],x,y)];
 const zz=(x,y,e)=>{const grad=m=>e===0?phi(m,x,y)-phi(m,x,y-1):phi(m,x-1,y)-phi(m,x,y);return [...osc.map(m=>m.s*(m.r-1)/m.d*grad(m)),osc[0].s*(1-osc[0].r)/osc[0].d*grad(osc[0])];};
 const aCol=[],gCol=[];let v0=0,v1=0,ab0=0,ab1=0;for(let y=0;y<b;y++){aCol[y]=[z()];for(let x=1;x<=b;x++)aCol[y].push(add(aCol[y][x-1],a(x-1,y)));}gCol[0]=z();for(let y=1;y<b;y++)gCol[y]=add(gCol[y-1],zz(0,y-1,1));
 const det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-b[0]*(a[1]*c[2]-a[2]*c[1])+c[0]*(a[1]*b[2]-a[2]*b[1]);
 const Y=[osc[0].s*osc[0].r,0,0,osc[0].s],P=[osc[0].s*osc[0].r,0,0],den=Math.sqrt(6*osc.reduce((t,m)=>t*m.s,1)),sqrt=Math.sqrt(osc[0].d);
 for(let y=0;y<b;y++){let g=gCol[y];for(let x=0;x<b;x++){const q=yy(x,y).map((v,j)=>v*(.5+.5/(j===3?osc[0].s:osc[j].s)));
 const ls=[zz(x,y,0),aCol[y][x+1],zz(x+1,y,1),sc(zz(x,y+1,0),-1),sc(zz(x,y,1),-1),sc(aCol[y][x],-1)];
 const put=(u,v,fac)=>{const c0=-6*fac*det(q,u,v)/den;const c1=6*fac*(phi(osc[0],x,y)*det(Y,u,v)-(q[3]*det(P,u,v)+u[3]*det(q,P,v)+v[3]*det(q,u,P)))/(sqrt*den);v0+=c0;v1+=c1;ab0+=Math.abs(c0);ab1+=Math.abs(c1);};
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(i!==1||j!==5)put(ls[i],ls[j],1);
 put(g,yy(x,y),2);g=add(g,zz(x,y,0));}}
 return {b,vac:v0,even:v1,absVac:ab0,absEven:ab1};
}

console.log([2,3,4,6,8,16,32,64,128].map(b=>coeff(b)));
