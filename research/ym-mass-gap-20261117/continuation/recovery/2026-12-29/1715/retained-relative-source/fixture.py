from fractions import Fraction as Q
from math import factorial
import math, json
exact=0;numeric=0
# termwise Bessel factorial inequalities
for n in range(1,251):
 for m in range(20):
  assert Q(factorial(m+1),factorial(m+n+1))<=Q(1,factorial(n+1))
  assert Q(1,m+n+2)<=Q(1,n+2)
  exact+=2
# independent positive series ratios at finite β (avoid huge high-label underflow via normalized scaled I)
def scaledI(n,b):
 t=1.;s=1.
 for m in range(1,150):
  t*=b*b/(4*m*(m+n));s+=t
  if t<1e-20:s+=0;break
 return s
for b in (.01,.1,.5,1.,1.9):
 for n in range(0,101):
  r=b/(2*(n+2))*scaledI(n+2,b)/scaledI(n+1,b)
  l=b-n-b*r
  assert -n-1e-12<=l<=b-n+1e-12
  logratio=n*math.log(b/2)-math.lgamma(n+2)+math.log(scaledI(n+1,b)/scaledI(1,b))
  assert logratio<=n*math.log(b/2)-math.lgamma(n+2)+1e-12
  if n: assert abs(l)<=b+(-logratio)/math.log(2/b)+1e-12
  numeric+=3
# Jensen low band entropy scalar check
import random
rng=random.Random(1715)
for _ in range(1000):
 xs=[rng.random() for j in range(12)];w=[rng.random() for j in xs]; Z=sum(w);Y=sum(a*b for a,b in zip(w,xs))
 lhs=sum(-a*b*math.log(b) for a,b in zip(w,xs));rhs=Y*math.log(Z/Y)
 assert lhs<=rhs+1e-12
 numeric+=1
print(json.dumps({"exact_checks":exact,"numeric_checks":numeric},indent=2))
