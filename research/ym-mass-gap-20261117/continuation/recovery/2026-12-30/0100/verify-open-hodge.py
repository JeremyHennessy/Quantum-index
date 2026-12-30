import numpy as np
from itertools import product,combinations
from math import sin,pi,sqrt
checks=0
# An independently constructed tensor cubical differential from vertices, edges, faces.
for L in range(2,6):
 v=list(product(range(L),repeat=3)); ve={x:i for i,x in enumerate(v)}
 e=[(x,i) for x in v for i in range(3) if x[i]<L-1]; ee={x:i for i,x in enumerate(e)}
 f=[(x,i,j) for x in v for i,j in combinations(range(3),2) if x[i]<L-1 and x[j]<L-1]
 d0=np.zeros((len(e),len(v))); d1=np.zeros((len(f),len(e)))
 def shift(x,i):
  y=list(x);y[i]+=1;return tuple(y)
 for z,(x,i) in enumerate(e):
  d0[z,ve[shift(x,i)]]=1;d0[z,ve[x]]=-1
 for z,(x,i,j) in enumerate(f):
  d1[z,ee[(shift(x,i),j)]]=1;d1[z,ee[(x,j)]]=-1
  d1[z,ee[(shift(x,j),i)]]=-1;d1[z,ee[(x,i)]]=1
 assert not np.any(d1@d0);checks+=1
 actual=np.linalg.eigvalsh(d1.T@d1);actual=actual[actual>1e-8]
 expect=sorted(sum((2*sin(pi*k/(2*L)))**2 for k in t) for t in v for _ in range(max(0,sum(k>0 for k in t)-1)))
 assert len(actual)==len(e)-len(v)+1==len(expect);checks+=1
 assert np.allclose(actual,expect,atol=1e-11);checks+=len(expect)
 print('L',L,'actual transverse rank',len(actual),'max frequency-square error',np.max(np.abs(actual-expect)))
# Large-R critical octave shells, exact continuum finite-box mode sum in float.
for R in (64,128,256,512):
 cap=int(R/pi); k=np.arange(1,cap+1,dtype=float)
 y,z=np.meshgrid(k,k,indexing='ij'); yz=y*y+z*z; summ=0.
 for i in k:
  r2=i*i+yz
  match=(r2>(R/(2*pi))**2)&(r2<=(R/pi)**2)
  summ+=np.sum(r2[match]**(-1.5))
 val=3/(32*pi**3)*summ
 target=3/(64*pi*pi)*np.log(2)
 print('R',R,'inverse-five octave',val,'limit',target,'relative difference',abs(val/target-1))
 assert abs(val/target-1)<0.13;checks+=1
print('PASS',checks,'cochain Hodge and octave checks; not a compact Wilson numerical simulation')
