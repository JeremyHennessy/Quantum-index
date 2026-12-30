from fractions import Fraction as F
from itertools import product
from math import factorial
import numpy as np
n=0
# Exact integral factors, cross coefficient and power cancellation.
for E in [F(1,10**12),F(1,7),F(3),F(21,2)]:
 for a,b in product([F(-4,3),F(0),F(1,9),F(7,2)],repeat=2):
  direct=E**-5*(a+E**2*b/4)**2
  combined=F(factorial(4),24)*a*a*E**-5+F(factorial(2),4)*a*b*E**-3+b*b/(16*E)
  assert direct==combined and direct>=0;n+=1
for k,l,p in [(2,2,4),(2,4,2),(4,4,0)]:
 assert 2+k+l+p+1==11 and k+l+p-2+2+1==9;n+=1
# Signed polynomial time kernel not PSD (positive only after spectral integration).
for s in [F(1,4),F(1),F(10)]:
 assert (s**4/24)*(F(1,16))-(s**2/8)**2<0;n+=1
# Analytic spectral Fourier derivatives: 2E/(E²+xi²) -> inverse third sign.
for E in [F(1,100),F(1,2),F(2),F(7)]:
 assert F(2,E)*(-F(2,E**2))==-4/E**3
 n+=1
# Fixed strong-electric scalar projection coefficients cannot be affine in 1/E.
f=lambda E: F(1,6*E**3)+F(1,72*E**2)+F(1,432*E)
x=[F(1,e) for e in [16,12,9]];y=[f(e) for e in [16,12,9]]
slope1=(y[1]-y[0])/(x[1]-x[0]);slope2=(y[2]-y[1])/(x[2]-x[1])
assert slope1<slope2;n+=1
print("PASS",n,"exact signed inverse5, error powers, Ward Fourier and scalar-projection coefficient checks")
# Finite Hermitian matrix test: low charge return by A−lambda/2 vs integral
rng=np.random.default_rng(11)
for _ in range(10):
 A=np.array([1.2,2.3,4.,6.]);D=np.array([0.,.02,.06,4.]);Y=rng.normal(size=(4,4))
 lam=D[1:3];O={}
 for k in [2,4]:
  v=np.array([np.dot(Y[:,i],Y[:,0]/(A-D[i]/2)**k) for i in [1,2]])
  # Numerical check of safe low P backwards phase only.
  t=np.linspace(0,50,10001)
  vals=np.exp(-np.outer(t,A))@np.array([Y[:,i]*Y[:,0] for i in [1,2]]).T
  rhs=np.trapezoid(t[:,None]**(k-1)/factorial(k-1)*np.exp(np.outer(t,lam)/2)*vals,t,axis=0)
  assert np.max(abs(v-rhs))<2e-4
  O[k]=v
 r0=24
 exact=np.sum(np.exp(-lam*r0)*lam**-5*(O[2]+lam**2*O[4]/4)**2)
 calc=np.sum(np.exp(-lam*r0)*(lam**-5*O[2]**2+.5*lam**-3*O[2]*O[4]+lam**-1*O[4]**2/16))
 assert np.isclose(exact,calc)
print('PASS 10 finite Hermitian safe low-projection Laplace and signed combination diagnostics; not Wilson simulation')
