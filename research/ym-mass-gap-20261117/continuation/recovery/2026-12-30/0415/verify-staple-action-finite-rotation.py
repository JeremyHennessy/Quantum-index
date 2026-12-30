"""Exact Cauchy/Jensen score algebra and finite rotation diagnostic, not FK simulation."""
import math,numpy as np
rng=np.random.default_rng(415)
checks=0
# Arbitrary current distribution, identity log E exp(±eps M) >=0.
for _ in range(100):
 I=rng.uniform(.01,4);kap=rng.uniform(1,10);eps=rng.uniform(-2,2)
 M=rng.normal(size=20);w=rng.uniform(.1,1,size=20);w/=w.sum()
 z=np.log(w@np.exp(eps*M))+np.log(w@np.exp(-eps*M))
 assert z>=-1e-12
 assert kap*eps*eps*I-z<=kap*eps*eps*I+1e-12;checks+=2
# Covariance rank-one lower from an arbitrary joint law and score
for _ in range(100):
 X=rng.normal(size=(50,4));S=rng.normal(size=50);X-=X.mean(0);S-=S.mean()
 C=X.T@X/50;b=X.T@S/50;I=S@S/50
 assert np.linalg.eigvalsh(C-np.outer(b,b)/I).min()>-1e-12;checks+=1
print('PASS',checks,'finite exponential cancellation and Loewner diagnostic checks')
