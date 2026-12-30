"""Exact algebraic sign bound, Ewald numerical illustration, nonzero-grid Hess diagnostic."""
import math, numpy as np
from scipy.special import erfc
p=math.pi
assert math.exp(p)>23 and (1+2/22)**3-1<.3
assert (-3*p+.6)/p**2<0
checks=2
u=np.arange(-7,8);r2=(u[:,None,None]**2+u[None,:,None]**2+u[None,None,:]**2).ravel();r2=r2[r2>0]
B=np.sum(np.exp(-p*r2)/r2)
A=np.sum(p/np.sqrt(r2)*erfc(np.sqrt(p*r2)))
lap=(-3*p+A+B)/p**2; lam=lap/3
assert 0<A<B<.3 and -3/p<=lap<=(-3*p+.6)/p**2; checks+=1
print('Ewald numerical ΔR, Hess axis',lap,lam)
errs=[]
for L in [8,16,32,64,128]:
 x=2*p*np.arange(L)/L
 c=np.cos(x);s=np.sin(x);v=2*((1-c)[:,None,None]+(1-c)[None,:,None]+(1-c)[None,None,:]);v[0,0,0]=np.inf
 root=np.sqrt(v)
 H=(c[:,None,None]/root - s[:,None,None]**2/root**3).sum()/L
 err=abs(H-lam); print(L,H,err)
 assert H<0;errs.append(err);checks+=1
assert errs[-1]<errs[0] and errs[-1]<.005; checks+=1
print('PASS',checks,'analytic sign and finite-grid numerical consistency checks')
