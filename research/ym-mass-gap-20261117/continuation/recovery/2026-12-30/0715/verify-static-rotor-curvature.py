import numpy as np
from scipy.linalg import eigh_tridiagonal
from math import cos,sqrt
from fractions import Fraction
# Exact HO polynomial moments for normalized odd half-line ground x exp(-x²/2).
fourth=Fraction(15,4)
c0=-Fraction(1,2)-fourth/24
assert c0==-Fraction(21,32)
# radial SU2 class basis sin((n+1)theta)/sin(theta). K=2T.
def contact(k,c,nmax):
 n=np.arange(nmax+1,dtype=float)
 t=n*(n+2)/(2*k)
 val,psi=eigh_tridiagonal(t+k*c,np.full(nmax,-k*c/2),select='i',select_range=(0,0),tol=1e-13)
 return 2*np.dot(t,psi[:,0]**2)
for k in [32,64,128,256,512,1024,2048,4096]:
 c=2+2*cos(1/sqrt(k))
 u=contact(k,4,1024);v=contact(k,c,1024)
 u2=contact(k,4,2048);v2=contact(k,c,2048)
 err=max(abs(u-u2),abs(v-v2));assert err<3e-9
 # leading absolute and relative coefficients
 coeff=k*(u-3);delta=k*(v-u)
 print(f"kappa={k:4d} k*(aligned-3)={coeff:.12f} k*(mismatch-aligned)={delta:.12f} trunc_check={err:.2e}")
 if k>=1024:
  assert abs(coeff+21/16)<.005
  assert abs(delta+3/8)<.005
print("PASS radial truncation diagnostics (not rigorous eigenvalue proof), two static strengths and exact harmonic coefficient")
