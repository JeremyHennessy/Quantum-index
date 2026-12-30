import numpy as np
from itertools import product
from math import comb
checks=0
# Check exact line-plaquette combinatorics and all 3L² disjoint wrap lines.
for L in range(3,9):
 sites=list(product(range(L),repeat=3))
 def sh(x,i):return tuple((v+int(j==i))%L for j,v in enumerate(x))
 def linekey(x,i):return (i,tuple(v for j,v in enumerate(x) if j!=i))
 for x in sites:
  for i,j in ((0,1),(0,2),(1,2)):
   keys=[linekey(x,i),linekey(sh(x,j),i),linekey(x,j),linekey(sh(x,i),j)]
   assert len(set(keys))==4;checks+=1
 keys={}
 for x in sites:
  for i in range(3):keys[linekey(x,i)]=keys.get(linekey(x,i),0)+1
 assert len(keys)==3*L*L and all(v==L for v in keys.values());checks+=1
# Scalar maximum-principle barrier check.
for kap, t, c in product((1.,3.,20.,100.),(.01,.1,.5,1.,3.),(.01,1.,4.,12.)):
 C=np.sqrt(3*c)+1
 y=-kap*(3/t+C)
 assert y*y/(3*kap)-c*kap>3*kap/(t*t);checks+=1
# Exact representation Casimir identity on complex spin-j matrices.
rng=np.random.default_rng(73)
for n in range(1,31):
 j=n/2; m=np.arange(j,-j-1,-1); plus=np.zeros((n+1,n+1))
 for k in range(1,n+1):plus[k-1,k]=np.sqrt(j*(j+1)-m[k]*(m[k]+1))
 minus=plus.T
 A=[1j*(plus+minus),plus-minus,2j*np.diag(m)]
 assert np.allclose(sum(a.conj().T@a for a in A),n*(n+2)*np.eye(n+1),atol=1e-10);checks+=1
# Plancherel bound: compute partial diagnostic, analytic proof controls the infinite tail.
n=np.arange(1,10000,dtype=float);lam=n*(n+2);d=n+1
for kap in (1.,5.,20.,100.):
 C=12.;base=1+lam/(C*kap)
 for L in (4,8,16,50,200,1000):
  direct=np.sum(d*d*np.exp(-L*np.log(base)))
  bound=(1+3/(C*kap))**(-L/2)*np.sum(d*d*base**(-2))
  assert direct<=bound*(1+1e-12);checks+=1
print('PASS',checks,'actual lattice loop combinatorics, barrier, Casimir and partial Plancherel checks; no numerical Wilson vacuum')
