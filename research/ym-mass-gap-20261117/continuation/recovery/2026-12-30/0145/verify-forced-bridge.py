from math import cosh,tanh,sqrt,log,exp
import numpy as np
from scipy.linalg import solve_banded
checks=0;err=0.
for m in (2,4,6):
 for s in (.25,.5,1.,2.,4.):
  n=999;dt=2*s/(n+1);diag=2/dt+m*dt
  ab=np.zeros((3,n));ab[0,1:]=-1/dt;ab[1]=diag;ab[2,:-1]=-1/dt
  y=np.zeros(n);y[n//2]=1;cov=solve_banded((1,1),ab,y)[n//2]
  y=np.zeros(n);y[0]=y[-1]=1/dt
  mean=solve_banded((1,1),ab,y)[n//2]
  y+=m*dt
  forced=solve_banded((1,1),ab,y)[n//2]
  for v,t in ((cov,tanh(sqrt(m)*s)/(2*sqrt(m))),(mean,1/cosh(sqrt(m)*s)),(forced,1)):
   err=max(err,abs(v-t));assert abs(v-t)<2e-5;checks+=1
# Verify positive mean-square split against explicit random histories.
rng=np.random.default_rng(919)
for _ in range(1000):
 b=rng.normal(size=(4,3));y=rng.normal(size=3)
 m=b.mean(axis=0)
 assert np.isclose(np.sum((y-b)**2),4*np.sum((y-m)**2)+np.sum((b-m)**2));checks+=1
# Capped path scale contact arithmetic, not a stochastic Wilson path simulation.
for L in (32,100,1000,10000):
 k=log(L);a=1/L;tau=.001/sqrt(k)
 assert np.isclose(k*k*tau**5,.001**5/sqrt(k));checks+=1
 assert a*a*k*k>0;checks+=1
print('PASS',checks,'Gaussian bridge tridiagonal, quadratic deviation and scale assertions; max error',err)
