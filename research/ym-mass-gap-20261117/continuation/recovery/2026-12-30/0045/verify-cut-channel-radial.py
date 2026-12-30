from fractions import Fraction as F
import math,random,itertools
import numpy as np
import scipy.linalg as sl
r=random.Random(4500);checks=0
def ck(x):
 global checks
 assert x
 checks+=1
# exact random unequal-label fusion paths with zero-leg removal, path adjacency and lower Racah entry.
def paths(n):
 if not n:return [()]
 cur=[(0,)]
 for s in n:
  cur=[h+(j,) for h in cur for j in range(abs(h[-1]-s),h[-1]+s+1,2)]
 return [h for h in cur if h[-1]==0]
count=0;edges=0
for _ in range(500):
 n=[r.randrange(0,9) for i in range(6)];n=[a for a in n if a]
 P=paths(n)
 if not P:continue
 count+=1;I=set(P);seen={P[0]};stack=[P[0]]
 while stack:
  h=stack.pop()
  for i in range(2,len(h)-2):
   for step in [-2,2]:
    G=list(h);G[i]+=step;G=tuple(G)
    if G not in I:continue
    if step==2:
     # larger intermed e=G_i/2, neighbors h_{i-1},h_{i+1}; carrier labels n_{i-1},n_i
     a,b,c,d,e=[F(v,2) for v in [h[i-1],n[i-1],n[i],h[i+1],G[i]]]
     num=((a+b+1)**2-e**2)*(e**2-(a-b)**2)*((c+d+1)**2-e**2)*(e**2-(c-d)**2)
     ck(num/(4*e*e*(4*e*e-1))>=F(3,4));edges+=1
    if G not in seen:seen.add(G);stack.append(G)
 ck(seen==I)
print(f'{count} unequal-label nonempty graphs, {edges} admissible upward graph edges')
# exchange domination per pair of labels
for n in range(1,80):
 for a,b in itertools.combinations(range(n+1),2):
  ck(abs((-1)**(n-a)-(-1)**(n-b))<=abs((2*a+1)-(2*b+1)))
# frozen conditional radial sequence, diagnostic not proof
for kap in [100,400,1600,6400]:
 N=math.ceil(10*math.sqrt(kap));j=np.arange(1,N+1);T=(j*j-1)/(2*kap);d=T+kap;off=np.full(N-1,-kap/2)
 vals,vec=sl.eigh_tridiagonal(d,off,select='i',select_range=(0,2));u=vec[:,0];v=vec[:,1]
 gap=vals[1]-vals[0];w=np.dot(v,T*u)**2
 q=(kap**1.5/2)*u[0]**2 # Q/√κ
 ck(abs(gap-2)<.01);ck(abs(w-3/8)<.003);ck(abs(q-2/math.sqrt(math.pi))<.01)
 print(f'kappa={kap}: frozen gap={gap:.10f}, scalar weight={w:.10f}, Q/sqrt(kappa)={q:.10f}')
# cold equal-V config force ratios; choose sin²θ_B=sin⁴θ_A exactly by rational s_A².
for k in range(2,40):
 x=F(1,k*k);y=x*x
 ck(2*y==2*x*x)
 QA=16*x*(1-x);QB=4*(1+(1-2*y))
 ck(QA<QB)
print(f'{checks} structural and frozen-rotor finite numerical checks passed; no continuum Wilson inference')
