from fractions import Fraction as F
from itertools import product
from math import sin,pi,sqrt
from random import Random
# Exact geometry and local dot-product Gram fixture, not physical force samples.
rng=Random(1845);checks=0
for L in (3,4,5):
 sites=list(product(range(L),repeat=3)); N=len(sites);idx={s:i for i,s in enumerate(sites)}
 def step(s,i):return tuple((x+(j==i))%L for j,x in enumerate(s))
 edges=[(s,i) for s in sites for i in range(3)]
 ps=[(s,i,j) for s in sites for i in range(3) for j in range(i+1,3)]
 pe={e:[] for e in edges}; ef={};pf={}
 for s,i in edges:
  ef[s,i]={idx[s]:F(1,2),idx[step(s,i)]:F(1,2)}
 for s,i,j in ps:
  p=(s,i,j);a,b=step(s,i),step(s,j)
  pf[p]={idx[v]:F(1,4) for v in (s,a,b,step(a,j))}
  for e in ((s,i),(s,j),(a,j),(b,i)):pe[e].append(p)
 B=[[F(0) for _ in sites] for _ in sites]
 for e in edges:
  for p in pe[e]:
   for q in pe[e]:
    c=F(1,2)*(F(1) if p==q else F(2,5))
    for u in set(pf[p])|set(ef[e]):
     dt=pf[p].get(u,0)-ef[e].get(u,0)
     for v,w in pf[q].items():B[u][v]+=c*dt*w
 for i in range(N):
  assert sum(B[i])==0 and sum(B[j][i] for j in range(N))==0;checks+=2
  for j in range(N):assert B[i][j]==B[j][i];checks+=1
 for _ in range(5):
  f=[F(rng.randrange(-9,10),7) for s in sites];g=[F(rng.randrange(-9,10),11) for s in sites]
  a=sum(f[i]*B[i][j]*g[j] for i in range(N) for j in range(N))
  b=-sum(B[i][j]*(f[i]-f[j])*(g[i]-g[j]) for i in range(N) for j in range(N))/2
  assert a==b;checks+=1
  fp={p:sum(f[i]*w for i,w in a.items()) for p,a in pf.items()}
  for axes in [(0,1),(0,2),(1,2)]:assert sum(v for p,v in fp.items() if p[1:]==axes)==sum(f);checks+=1
  assert sum(v*v for v in fp.values())<=3*sum(v*v for v in f);checks+=1
for L in (8,16,32,64,128):
 k=2*pi/L;v=2*sin(k/2)
 assert v>=4/L and v/(k*k)>L/(3*pi);checks+=2
print("PASS",checks,"exact (plus 10 trigonometric comparator) structural mixed Ward and source profile checks; local dot products synthetic, analytic original-law proof separate.")
