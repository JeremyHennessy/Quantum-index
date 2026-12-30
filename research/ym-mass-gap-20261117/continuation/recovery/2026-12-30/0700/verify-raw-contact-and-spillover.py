from itertools import combinations
from math import comb
from fractions import Fraction as F
import sympy as s

# Analytic endpoint contact for 1D oscillator; x=exp(gamma*h),
# z=exp(-gamma*r), exact rational arithmetic on hyperbolics.
x,z,g,k,A,B=s.symbols('x z gamma kappa A B', positive=True)
sh=(x-1/x)/2; ch=(x+1/x)/2
alpha=g*ch/sh; beta=g/sh
mu=(A+B)/(2*ch); var=1/(2*k*alpha)
prod=alpha**2*var+(alpha*mu-beta*A)*(alpha*mu-beta*B)
assert s.factor(prod-(alpha/(2*k)-beta**2*(A-B)**2/4))==0
cross=z*(2-x**2-x**-2)/(2*k*g)
cov=beta**4*cross**2/8
assert s.factor(cov-g**2*z**2/(2*k**2))==0
# Mean and physical kinetic insertion weight.
assert s.factor(alpha/(2*k)-beta**2*(1-x**-2)/(4*k*g)-g/(2*k))==0
# Contact vs future multiplication score-square sign follows X*X phi / phi.
u=s.symbols('u',real=True)
phi=s.exp(-k*g*u*u/2)
assert s.simplify(-s.diff(phi,u,2)/(k*k*phi)-(g/k-g*g*u*u))==0
# exact Gaussian conditional exterior kinetic tracking spectrum.
w,y=s.symbols('w y',positive=True)
gamma=6-w
assert s.factor(y*gamma**2/((y+6)**2*(y+w))-(-w/(y+w)+w/(y+6)+6*gamma/(y+6)**2))==0
# sphere coefficient for one real scalar, spectral E=2omega.
assert F(1,4)*F(1,32)==F(1,128)
# shifted delay integral
lam=s.symbols('lambda',positive=True)
t=s.symbols('t',nonnegative=True)
assert s.integrate(t**4*s.exp(-lam*t)/24,(t,0,s.oo))==lam**-5
print('PASS 7 exact symbolic Gaussian/contact/normalization identities')

# Independent rational spillover audit.
checks=0
for a in range(1,6):
 for Q in range(1,7):
  M=2*a+Q
  C=s.Matrix([[(-1)**(i-l)*comb(M,i-l) for i in range(a,M)] for l in range(a)])
  A=C[:,:a]; B=C[:,a:]
  T=-A.inv()*B
  for sz in range(1,min(a,Q)+1):
   for rr in combinations(range(a),sz):
    for cc in combinations(range(Q),sz):
     assert T.extract(rr,cc).det()!=0,(a,Q,rr,cc)
     checks+=1
  # Cross-check full arbitrary distinct columns using independent exact determinants.
  for cols in combinations(range(a+Q),a):
   assert C[:,list(cols)].det()!=0
print('PASS',checks,'exact spillover minors and full replacement determinants')
M=6;a=2
C=s.Matrix([[(-1)**(i-l)*comb(M,i-l) for i in range(a,M)] for l in range(a)])
assert -C[:,:a].inv()*C[:,a:]==s.Matrix([[s.Rational(5,3),-2],[2,s.Rational(-9,5)]])
print('PASS explicit two-pivot counterexample')

# Exact blind sector count; representative all residues and sample target slots.
def count(q,h):
 n=8*q+h;m=n-q;r=q+1;E=n-3*r;N=n+r;C=q//2-3;K0=2*m-(n+3*r)-2*C
 d=0
 for j in range(q+1):
  for J in range(E-2*j,min(E+2*j,6*q+5-m%2)+1,2):
   M0=m-C-(N-J)//2;a=max(0,J-M0+1)
   d+=max(0,M0-2*a-max(K0,1,M0-J)+1)
 return d
for q in [16,32,64,128,256,512,1024]:
 vals=[count(q,h) for h in range(8)]
 print('blind',q,min(vals),max(vals))
# Explicit target nonpivot check including equality D=K0.
ct=0
for q in [16,17,23,32,64,128]:
 for h in range(8):
  n=8*q+h;m=n-q;r=q+1;C=q//2-3;Np=n+3*r;K0=2*m-Np-2*C
  for D in range(K0,4*q+10):
   for Jp in range(Np%2,Np+1,2):
    M0=(K0+Jp)//2;a=max(0,Jp-M0+1)
    i=(K0-2*D+Jp)//2
    assert not (2*a<=i<=min(Jp,M0-1)),(q,h,D,Jp,i,M0,a)
    ct+=1
print('PASS',ct,'exact impossible same-valuation target positions')
assert F(3,8)+F(47,48)==F(65,48)
print('PASS exact Riemann density integral 65/48')
