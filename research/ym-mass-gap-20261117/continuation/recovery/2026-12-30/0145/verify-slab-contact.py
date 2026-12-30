import numpy as np
from itertools import product,combinations
from math import exp,cos
checks=0
# Independent actual lattice conflict graph and row-sum/reachability checks.
for L in (3,4,5):
 x=list(product(range(L),repeat=3));e=[(s,i) for s in x for i in range(3)];ei={v:i for i,v in enumerate(e)}
 adj=np.zeros((len(e),len(e)))
 def shift(x,i):return tuple((a+(j==i))%L for j,a in enumerate(x))
 for s in x:
  for i,j in combinations(range(3),2):
   f=((s,i),(s,j),(shift(s,j),i),(shift(s,i),j))
   for u,v in combinations(f,2):adj[ei[u],ei[v]]=adj[ei[v],ei[u]]=1
 assert np.max(adj.sum(axis=1))<=12;checks+=len(e)
 eps=.0009;C=(exp(32*eps)-1)*adj; alpha=12*(exp(32*eps)-1)
 assert alpha<.5;checks+=1
 # Exact finite algebra graph resolvent approximated independently by geometric sum
 for e0 in (0,len(e)//3,len(e)-1):
  d=np.full(len(e),999,dtype=int);d[e0]=0
  for k in range(1,L*3):
   d=np.minimum(d,np.min(np.where(adj>0,d[None,:]+1,999),axis=1))
  z=np.eye(len(e))[e0];tot=z.copy()
  for k in range(1,24):
   z=z@C;tot+=z
  for r in range(1,min(7,L*2)):
   assert sum(tot[d>=r])<=alpha**r/(1-alpha)+1e-11;checks+=1
# Scalar Taylor remainder (finite exact algebra fixture, not a physical C(t)).
for L,kappa,omega in product((10,40,100),(3.,12.,30.),(.1,1.,8.)):
 a=1/L;tau=.0009/kappa
 ts=np.linspace(-2*a*tau,2*a*tau,1001);v=omega*ts
 # Use stable analytic upper test on moderate t; direct float error limited.
 rem=np.abs(np.cos(v)-1+v*v/2)
 assert np.all(rem<=v**4/24+2e-16);checks+=1
 assert np.isclose(a**-5*kappa**2*(a*tau)**5,kappa**2*tau**5);checks+=1
print('PASS',checks,'cofacial graph, Dobrushin row sum and contact remainder arithmetic')
