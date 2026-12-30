"""Separate finite-dimensional compression algebra and analytic scaling diagnostics; not a Wilson run."""
import math
import numpy as np
from scipy.linalg import expm, polar
checks=0
# Product cutoff and gradient support, connected animal count in a cycle.
rng=np.random.default_rng(1330)
def rho(x):return np.clip(4*(x-.5),0,1)
for n in [8,16,32]:
 m=3
 sets=[[(i+j)%n for j in range(m)]for i in range(n)]
 for _ in range(100):
  h=rng.uniform(0,1,n)
  chi=np.prod([1-np.prod(rho(h[s])) for s in sets])
  if not any(min(h[s])>=.5 for s in sets):assert chi==1
  if any(min(h[s])>=.75 for s in sets):assert chi==0
  if chi>0:assert all(min(h[s])<1 for s in sets)
  checks+=3
# An embedded Dirichlet/compression finite-matrix analogy: choose subspace
# almost containing the low band and independently bound off-block with residual.
for eps in [1e-2,1e-3,1e-4]:
 D=np.diag([0.,.2,1.,1.4,2.])
 P=np.eye(5)[:,:2]; Z=np.column_stack([(np.eye(5)[:,0]+eps*np.eye(5)[:,3])/np.sqrt(1+eps*eps),np.eye(5)[:,1],np.eye(5)[:,2]])
 DO=Z.T@D@Z
 J,_=polar(Z.T@P)
 b=.7
 residual=np.linalg.norm(DO@J-J@np.diag([0,.2]),2)
 assert np.linalg.norm(Z@J-P,2)<=2*eps
 W=np.linalg.svd(J.T,full_matrices=True)[2][2:].T
 assert np.linalg.eigvalsh(W.T@DO@W).min()>=b*(1-eps*eps)
 for t in [0.1,1,10,100]:
  err=np.linalg.norm(Z@expm(-t*DO)@Z.T-expm(-t*D),2)
  assert err<=4*(eps+t*residual+math.exp(-t*b/2))
  checks+=1
# All-power rare bound asymptotic: log animal overhead sublinear, choose growing A.
for L in [100,10000,10**8,10**16,10**32]:
 logN=3*math.log(L);kap=math.log(L);A=math.log(math.e+math.log(L));m=math.ceil(A*logN/math.sqrt(kap))
 assert m*math.exp(-math.log(L))<1
 checks+=1
# Harmonic correlated pair saving, Fourier Jensen (three transverse/color multiplier).
d=2-(math.sqrt(3)+math.sqrt(5))/2
assert d>0
assert 2*(9-3*math.sqrt(6))>3
for L in [4,8,16,32,64]:
 k=2*np.pi*np.arange(L)/L
 x=4*np.sin(k/2)**2
 v=x[:,None,None]+x[None,:,None]+x[None,None,:]
 assert abs(v.mean()-6)<1e-12
 assert 3*np.sqrt(v).mean()<=3*math.sqrt(6)+1e-12
 checks+=2
print('PASS',checks,'cutoff support, compression, refinement scaling, harmonic/Jensen diagnostics')
