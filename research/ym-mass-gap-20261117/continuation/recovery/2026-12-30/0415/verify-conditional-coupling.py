"""Exact coupling/Chernoff algebra and quaternion relative-predictor bounds; no Wilson simulation."""
import math
import numpy as np
rng=np.random.default_rng(20260415);n=0
c0=-math.log((1+math.exp(-1))/2);assert c0>.25;n+=1
# Minorization for arbitrary positive backward messages and bounded kernels on cap.
for _ in range(250):
 K=rng.uniform(.01,1,(2,10));h=rng.lognormal(size=10)
 P=K*h;P=P/P.sum(1,keepdims=True)
 nu=h/h.sum()
 assert np.min(P-(K.min()/K.max())*nu)>=-1e-13;n+=1
# Two-copy conditional covariance identity: explicit finite kernels and starts.
for _ in range(100):
 P=rng.uniform(.1,1,(4,4));P/=P.sum(1,keepdims=True);p=rng.uniform(.1,1,4);p/=p.sum()
 A=rng.normal(size=4);B=rng.normal(size=4);d=P@B
 cov=(p*(A*d)).sum()-(p*A).sum()*(p*d).sum()
 c=sum(p[i]*p[j]*(A[i]-A[j])*(d[i]-d[j])/2 for i in range(4) for j in range(4))
 assert abs(cov-c)<1e-13;n+=1
# Exact relative predictor norm bound
for _ in range(1000):
 C=rng.normal(size=(4,4));C/=np.linalg.norm(C,axis=1)[:,None]
 U=rng.normal(size=4);U/=np.linalg.norm(U);q=rng.normal(size=4);q-=q.mean()
 h=1-C@U;S=C.sum(0);hat=S/np.linalg.norm(S)
 assert np.linalg.norm(U-hat)**2<=2*sum(h)+1e-13
 assert np.linalg.norm(q@C)**2<=2*np.dot(q,q)*sum(h)+1e-13;n+=2
print('PASS',n,'coupling, martingale and relative predictor algebra checks')
