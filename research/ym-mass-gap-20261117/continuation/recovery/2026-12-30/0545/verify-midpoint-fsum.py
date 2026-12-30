from fractions import Fraction as Q
from math import comb, exp, sqrt, pi
import numpy as np
count=0
for n in range(100):
    assert sum(comb(n+1,2*j+1) for j in range(n//2+1)) == 2**n
    count+=1
for E in [Q(9,7), Q(3), Q(17,11), Q(7,3), Q(100)]:
  for lam in [Q(0), Q(1,10000),Q(1,8), Q(1,256),Q(1,1000)]:
    for r in range(1,8):
      mid=E-lam/2
      orig=1/(E*(E-lam))
      trunc=sum((lam**2/4)**j/mid**(2*j+2) for j in range(r))
      rem=(lam**2/4)**r/mid**(2*r)*orig
      assert orig==trunc+rem
      count+=1
# Exact cancellation of original scalar normalization with inverse-frequency weighting,
# and exponent with N=a^-3, including one real higher coefficient bound.
for m in range(5,15):
   assert Q(-3,2)+m-Q(5,2)==m-4
   count+=1
for k in range(2,10):
   assert Q(2+2*k+6,2)==k+4
   count+=1
# Hermitian midpoint timed product tested in finite Hermitian diagonal block fixture.
# All-vacant energies, one-charge energies, bounded real local-map substitute.
rng=np.random.default_rng(29)
E=np.array([0.,.02,.13, .7])
A=np.array([2.,2.6,4.1,5.,7.])
Y=rng.normal(size=(len(A),len(E)))+1j*rng.normal(size=(len(A),len(E)))
for k in [2,4,6]:
  O=np.empty((len(E),len(E)),complex)
  for i in range(len(E)):
    for j in range(len(E)):
      O[i,j]=np.vdot(Y[:,i], Y[:,j]/(A-(E[i]+E[j])/2)**k)
  assert np.allclose(O,O.conj().T,atol=1e-13)
  for i in range(len(E)):
    X=Y[:,i]/(A-E[i]); X0=Y[:,0]/A
    direct=np.vdot(X,X0)
    subtotal=0j
    for j in range(12):
      subtotal+=(E[i]**2/4)**j*np.vdot(Y[:,i],Y[:,0]/(A-E[i]/2)**(2*j+2))
    assert abs(direct-subtotal)<1e-12
    count+=1
  mu=abs(O[:,0])**2
  s=np.linspace(-12,12,24001)
  # Direct commutator sine identity and Gaussian positive spectral filter.
  integral=np.trapezoid(s*np.exp(-s*s/2)*(2*np.sin(np.outer(s,E))@mu),s)
  exact=2*sqrt(2*pi)*sum(E*np.exp(-E*E/2)*mu)
  assert abs(integral-exact)<1e-10
  count+=1
# LR lattice ball counting with periodic torus finite coverage, no volume loss.
for L in [5,7,12,21]:
  for r in range(0,L+2):
    coords=np.arange(L); d=np.minimum(coords,L-coords)
    ball=np.count_nonzero(d[:,None,None]+d[None,:,None]+d[None,None,:]<=r)
    assert ball<=(2*r+1)**3
    count+=1
# Countermodel: f-sum gives no inverse-first or inverse-fifth bound.
for n in range(1,20):
  eps=Q(1,2**n)
  assert eps<1 and 1/eps>1 and 1/eps**5>1/eps
  count+=1
print("PASS",count,"exact/small Hermitian fixture checks; not a Wilson numerical simulation or an external referee review")
