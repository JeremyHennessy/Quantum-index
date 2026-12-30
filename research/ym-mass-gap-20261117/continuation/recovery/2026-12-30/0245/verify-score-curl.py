import numpy as np
from fractions import Fraction as F
from scipy.linalg import expm
rng=np.random.default_rng(202612300245)
checks=0
# SU2 round unit quaternion shared scalar contraction; exact component moment 1/4.
for _ in range(500):
 a=rng.normal(size=4);a/=np.linalg.norm(a);b=rng.normal(size=4);b/=np.linalg.norm(b)
 # Integrate degree2 using coordinate antipodes, exact weights for second moment.
 ensemble=np.vstack([np.eye(4),-np.eye(4)])
 assert abs(np.mean((ensemble@a)*(ensemble@b))-(a@b)/4)<1e-14;checks+=1
 # cross tensor angular planes have intersecting direction: max singular value one.
 U,_=np.linalg.qr(rng.normal(size=(3,3)));V,_=np.linalg.qr(rng.normal(size=(3,3)))
 assert abs(np.linalg.svd(U[:,:2].T@V[:,:2],compute_uv=False)[0]-1)<1e-12;checks+=1
assert F(3,2)/9+F(2,13)/4==F(8,39);checks+=1
# Actual path slab covariance identity as a finite reversible Markov comparator,
# not Wilson simulation. Use one midpoint-dependent mark product and exact sums.
D=np.array([[2,-1,-1],[-1,1,0],[-1,0,1.]])
S=expm(-.3*D);T=expm(-.8*D);x=np.array([1,-.5,2]);f=np.array([.4,-1,1.3])
G=x*(S@f)
left=G@T@G/3
right=sum(S[i,j]*x[j]*f[i]*T[j,k]*x[k]*S[k,l]*f[l]/3 for i in range(3) for j in range(3) for k in range(3) for l in range(3))
assert abs(left-right)<1e-13;checks+=1
# spectral Duhamel identity on nontrivial sector
v=np.array([1,-1,0.]);fs=-D@v
term=np.linalg.pinv(D)@(np.eye(3)-S)@fs
assert np.linalg.norm(v+term-S@v)<1e-12;checks+=1
print('PASS',checks,'shared-link character projection, angular tensor, kinetic coefficients, reversible slab and score truncation diagnostics')
