from fractions import Fraction as F
from itertools import product
from math import factorial,log
import numpy as np
n=0
# Physical charge bottom shift width and IMS power exact exponents.
for j in range(1,25):
 assert (2*j+1)-(2*j-2)==3
 assert (2*j-2)+1==2*j-1
 assert F(1,2)*(2*j-1)+F(1,2)==j
 n+=1
for kap in [4,16,64,256]:
 gamma=F(7,5*kap);eps=F(1,kap**4)
 assert gamma**-4 * F(3,2*kap)*eps <= F(1,kap)*F(3,2)
 n+=1
# Variable threshold inverse moments: integrating distribution tail r^K,
# lambda ~ r^4 / kappa^2, upper bound low tail moment ratio.
for p,K in product(range(1,10),range(41,100)):
 assert F(K,K-4*p)>0
 n+=1
# Exponents for determinant heat splitting, time T=kappa^(1/4).
assert -F(1,2)+F(3,2)*F(1,4)==-F(1,8)
assert -F(1,2)*F(1,4)==-F(1,8)
# Direct finite positive-state midpoint two-return covariance identity
rng=np.random.default_rng(4)
for _ in range(20):
 E=np.array([0.,.00001,.3,1.,2.]);G=np.diag(E)
 v=rng.normal(size=(4,len(E)))
 A=np.array([.2,.5,2.,3.])
 t,t2,T=.4,.8,1.;r=1.9
 K=lambda t: v.T @ np.diag(np.exp(-t*A))@v
 a=K(t)[:,0];a[0]=0;b=K(t2)[:,0];b[0]=0
 left=a @ np.diag(np.exp(-E*(r-(t+t2)/2))) @ b
 f=a*np.exp(-E*(T-t)/2);g=b*np.exp(-E*(T-t2)/2)
 right=f @ np.diag(np.exp(-E*(r-T))) @ g
 assert np.allclose(left,right)
 n+=1
print("PASS",n,"fixed-scale IMS/shifted-charge and spectral midpoint checks, not Wilson numerical sampling")
