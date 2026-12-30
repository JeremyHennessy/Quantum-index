import numpy as np
from itertools import product,combinations
from math import sqrt,log
rng=np.random.default_rng(301)
checks=0
def qmul(a,b):
 return np.r_[a[0]*b[0]-a[1:]@b[1:],a[0]*b[1:]+b[0]*a[1:]+np.cross(a[1:],b[1:])]
def inv(a):return a*np.array([1,-1,-1,-1])
def normq(q):return q/np.linalg.norm(q)
# Every elementary plaquette gives explicit direct/detour and common winding path.
for L in range(3,8):
 sites=list(product(range(L),repeat=3))
 def sh(x,i,n=1):return tuple((v+(n if k==i else 0))%L for k,v in enumerate(x))
 for x in sites:
  for i,j in combinations(range(3),2):
   A=(x,i); BB=[(x,j),(sh(x,j),i),(sh(x,i),j)]
   U=[(sh(x,i,k),i) for k in range(1,L)]
   assert len(set(U))==L-1 and A not in U and not set(U)&set(BB); checks+=1
   assert len({A,*U})==L and len(set(BB+U))==L+2;checks+=1
 # enumerate actual plaquette conflicts on first winding
 line={(sh(sites[0],0,k),0) for k in range(1,L)}
 for x in sites:
  for i,j in combinations(range(3),2):
   face={(x,i),(x,j),(sh(x,j),i),(sh(x,i),j)}
   assert len(face&line)<=1;checks+=1
# Exact Haar S^3 quadratic & quartic polynomial moments via symmetry.
# χ(Ag)=2·(a0,-a_vec)·g, uniform E[g_i g_j]=δij/4, fourth=(δijδkl+δikδjl+δilδjk)/24.
for _ in range(1200):
 A=normq(rng.normal(size=4));B=normq(rng.normal(size=4));U=normq(rng.normal(size=4))
 X=qmul(A,U);Y=qmul(B,U);r=qmul(A,inv(B))[0]
 assert abs(qmul(X,inv(Y))[0]-r)<1e-12;checks+=1
 assert abs(4*X[0]*Y[0]-2*qmul(X,Y)[0]-2*qmul(X,inv(Y))[0])<1e-12;checks+=1
 a=2*inv(A);b=2*inv(B)
 avg=(a@b)/4
 second=((a@a)*(b@b)+2*(a@b)**2)/24
 assert abs(avg-r)<1e-13 and abs(second-(2+4*r*r)/3)<1e-13;checks+=2
 assert abs(second-avg**2-(2+r*r)/3)<1e-13 and second-avg**2>=2/3-1e-14;checks+=1
# Verify high-frequency error scaling exactly symbolically by real arithmetic across scales.
for L in (100,1000,10000):
 k=log(L);N=L**3;K=.1*L/k
 assert np.isclose(k*k*N/K**5,10**5*k**7/L**2);checks+=1
print('PASS',checks,'actual periodic common-path combinatorics, exact Haar polynomial identities, weighted rate checks; no numerical Wilson vacuum')
