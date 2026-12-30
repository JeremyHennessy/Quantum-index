import math
import numpy as np
from scipy.linalg import expm
# finite-dimensional analogue Jensen for killed Dirichlet partition lower.
rng=np.random.default_rng(2026);checks=0
for n in [4,7,10]:
 for _ in range(20):
  Q,_=np.linalg.qr(rng.normal(size=(n,n)))
  lamb=np.arange(n)/n
  D=(Q*lamb)@Q.T
  k=n-1; R=np.eye(n)[:,:k]; A=R.T@D@R; chi=rng.uniform(0,1,k)
  T=np.diag(chi)@R.T
  for beta in [1,3,8]:
   X=T@Q; a=np.sum(X*X,axis=0); e=np.sum(X*(A@X),axis=0)
   jensen=np.sum(np.where(a>0,a*np.exp(-beta*e/a),0))
   assert jensen<=np.trace(expm(-beta*A))+1e-10
   checks+=1
# independent connected-set roughness union exponent and matching bound.
# graph deg <=12 => independent subset floor(s/26) for s cold ≥s/2.
C=2; eps=1e-200
for s in [30,100,1000,10000]:
 k=s//26; bound=s*math.log(2*12**2)+k*(math.log(C)+1.5*math.log(eps))
 assert bound<0;checks+=1
for L in [16,128,1024]:
 N=L**3;kap=math.log(L);logprob=(N//13)*(math.log(2)-.5*math.log(kap)-2*math.log(N))
 assert logprob+8*math.log(L)+2*math.log(kap)<-100;checks+=1
print('PASS',checks,'Jensen matrix analogue and roughness/source exponent diagnostics')
