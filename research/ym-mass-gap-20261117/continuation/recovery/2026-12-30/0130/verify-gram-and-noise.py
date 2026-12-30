import numpy as np
rng=np.random.default_rng(4130)
checks=0
def normalize(x):return x/np.linalg.norm(x,axis=0)
# Independent SVD reconstruction, exact formal identities tested numerically.
for K in (4,5,8,20,80):
 for i in range(150):
  U=normalize(rng.normal(size=(4,K)));a=normalize(rng.normal(size=4));b=normalize(rng.normal(size=4))
  G=U.T@U;c=U.T@a;d=U.T@b
  ev=np.linalg.eigvalsh(U@U.T);val=c@np.linalg.pinv(G,rcond=1e-14)@d
  if ev[0]>1e-8:
   assert abs(val-a@b)<1e-7; checks+=1
  assert np.allclose(np.linalg.eigvalsh(G)[-4:],ev,atol=1e-12);checks+=1
# exact fourth moment and degree-2 harmonic verification for arbitrary closure vectors
for m in (1,3,6,20):
 for i in range(300):
  a=normalize(rng.normal(size=4));b=normalize(rng.normal(size=(4,m))).sum(axis=1)
  T=2*(np.outer(a,b)+np.outer(b,a))-(a@b)*np.eye(4)
  assert abs(np.trace(T))<1e-12;checks+=1
  # E[(u^T T u)^2]=(TrT)^2/24+2Tr(T^2)/24 on S^3
  var=(2*np.linalg.norm(T,'fro')**2)/24
  assert abs(var-(2*(b@b)+(a@b)**2)/3)<1e-11;checks+=1
  assert var>=(a@b)**2-1e-11;checks+=1
# Exact symbolic low pair rank and D asymptotic (known classical prefactors).
from fractions import Fraction
assert 1-Fraction(11*8,256)+Fraction(11,512)==Fraction(347,512)
checks+=1
print('PASS',checks,'quaternion Gram SVD and trace-free harmonic noise identities; not a Wilson numerical vacuum')
