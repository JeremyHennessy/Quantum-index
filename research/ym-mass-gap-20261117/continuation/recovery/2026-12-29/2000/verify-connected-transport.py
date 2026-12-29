import numpy as np
from math import sqrt
from itertools import combinations
from collections import defaultdict
rng=np.random.default_rng(1234)
checks=0
# Actual SU(2) quaternion scalar mismatch and weighted connected-set inequality.
def mul(a,b):
 return np.r_[a[0]*b[0]-np.dot(a[1:],b[1:]),a[0]*b[1:]+b[0]*a[1:]+np.cross(a[1:],b[1:])]
for m in [1,2,4,8,20]:
 for rep in range(80):
  u=rng.normal(size=(m,4));u/=np.linalg.norm(u,axis=1)[:,None]
  g=rng.normal(size=(m,4));g/=np.linalg.norm(g,axis=1)[:,None]
  z=np.array([mul(x,y) for x,y in zip(g,u)])
  E=1-g[:,0];H=1-u[:,0];diff=u[:,0]-z[:,0]
  assert np.all(np.abs(diff)<=E+2*np.sqrt(E*H)+1e-13);checks+=m
  q=rng.uniform(-1,1,m)
  assert abs(q@diff)<=np.max(np.abs(q))*(E.sum()+2*sqrt(E.sum()*H.sum()))+1e-12;checks+=1
# Periodic edge adjacency exact incidence and degree bound.
for L in [3,4,6]:
 edges=defaultdict(list);faces=[]
 def step(x,i):
  y=list(x);y[i]=(y[i]+1)%L;return tuple(y)
 for x in np.ndindex((L,L,L)):
  for i,j in combinations(range(3),2):
   k=len(faces);faces.append((x,i,j))
   for e in [(x,i),(step(x,i),j),(step(x,j),i),(x,j)]: edges[e].append(k)
 a=[set() for _ in faces]
 for k in edges:
  assert len(edges[k])==4;checks+=1
  for f in edges[k]:a[f].update(set(edges[k])-{f})
 for neighbors in a:assert len(neighbors)<=12;checks+=1
# Sylvester separation and explicit dyadic crossing arithmetic fixtures.
for delta in [0,.0001,.03,.5,1]:
 for B in [max(2*delta,.001),2,10,100]:
  ep=rng.uniform(0,delta,4);eq=rng.uniform(B,2*B,6);Y=rng.normal(size=(6,4))
  X=Y/(eq[:,None]-ep)
  assert np.linalg.norm(eq[:,None]*X-X*ep-Y)<1e-9;checks+=1
  assert np.linalg.norm(X,2)<=np.linalg.norm(Y,2)/(B-delta)+1e-10;checks+=1
for kap in [1,4,100,10000]:
 for delta in [0,.000001,.001,.1,.5]:
  B0=max(2*delta,.0001);s=0
  for i in range(80):
   B=B0*2.**i
   s+=min(kap**-2*((1+delta)**3/B+delta*(1+B)**3/B**2),(1+delta)/B)
  assert s<=100*(kap**-2/B0+sqrt(delta)/kap);checks+=1
print("PASS",checks,"quaternion mismatch, incidence, Sylvester and dyadic fixture assertions; not Wilson ensemble simulation.")
