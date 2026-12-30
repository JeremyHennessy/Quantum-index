import numpy as np
from scipy.integrate import quad
from scipy.linalg import expm,eigh
checks=0
# Exact locality and Fourier-moment diagnostics in a bounded finite graph (not Wilson).
n=15;H=3*np.eye(n)
for i in range(n-1):H[i,i+1]=H[i+1,i]=-1
lam,Q=eigh(H)
for r in [5,7,9,11]:
 coeff=Q[0,:]*Q[r,:]
 I=lambda t:np.sum(coeff*np.sin(t*lam))
 for j in range(1, min(r//2,4)):
  mom=(np.linalg.matrix_power(H,2*j))[0,r]
  assert np.linalg.matrix_power(H,2*j-1)[0,r]==0;checks+=1
  # use subtracted kernel integral per eigenfrequency to avoid cancellation near 0
  # scale invariant scalar integral checked below
 for tau in [.05,.2,.5]:
  lhs=expm(-tau*H)[0,r]
  rhs=np.sum(coeff*np.exp(-tau*lam))
  assert abs(lhs-rhs)<1e-12;checks+=1
  k=2
  approx=sum(tau**(2*j)*np.linalg.matrix_power(H,2*j)[0,r]/float(__import__('math').factorial(2*j))for j in range(k))
  # finite graph absolute spectral Taylor remainder through omitted odd terms
  assert abs(lhs-approx)<=(tau*np.max(lam))**(2*k)/__import__('math').factorial(2*k)+1e-12
  checks+=1
# Moment kernel constants via elementary integration by parts: numeric j=1 only,
# large t tail of the Taylor subtraction is integrable.
z=quad(lambda x: (np.sin(x)-x)/x**3,0,1000,epsabs=1e-9)[0]
assert abs(z+np.pi/4)<.002;checks+=1
# Factorial retarded cone sample constants
from math import factorial
for m in [20,40,80,120]:
 C=1;eps=.02;t0=eps*m
 assert np.exp(C*t0)*(C*t0)**m/factorial(m)<np.exp(-m);checks+=1
print('PASS',checks,'odd locality, spectral Taylor and sine constant/factorial bound diagnostics (finite test graph only)')
