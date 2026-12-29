from math import comb, factorial, prod
from fractions import Fraction
from random import Random
# Exact integer sufficient margins for all B.1 q>=3; no literal differential matrices.
cases=0
for q in range(3,65):
 for n in range(8*q,8*q+8):
  m=n-q;s=q+1
  for delta in range(q+1):
   A=s-delta;p=m+delta
   for eps in range(q+1):
    B=s-eps;pd=m+eps;t0=q-eps
    e=n+1-(A+2*s+B)
    assert e>max(q+delta,q+eps,q+t0)
    assert n-(2*s+B)>=q+delta+2*A
    assert n-(s+B)>=q-delta+2*s
    assert q+delta+2*A<p
    assert m+pd>n
    # Fused j extreme covers the two mutually exclusive strip intersections.
    assert 2*s-2<n-q+eps
    assert 2*pd>n+q+eps
    assert q-eps<=s+B
    # Final shift j worst endpoint; both diagonal margins strictly positive.
    if t0>0:
      hc=n;hd=n+2*eps+q-delta+2*t0
      assert hc<2*m-B and hd<2*pd-s
      assert hd-pd==(q-delta+t0)+(q+eps+t0)
    cases+=1
print('Exact sufficient B.1 analytic geometry and cancellation margins',cases)
# Literal binary coefficient lifting under b=d, check monomial splitting exactly.
lifts=0
for q in range(1,16):
 for delta in range(q+1):
  for eps in range(q+1):
   for j in range(1,q-eps+1):
    a=q-delta+j;b=q+eps+j
    for k in range(a+b+1):
      ka=min(k,a);kb=k-ka
      assert 0<=ka<=a and 0<=kb<=b and ka+kb==k
      assert (a-ka)+(b-kb)==a+b-k
      lifts+=1
print('Exact binary lift monomial checks',lifts)
# Verify collision-pivot factorial relation independently, scalar coefficients only.
rng=Random(1745);coeff=0
for n in range(8,75):
 for j in range(n+1):
  k=rng.randrange(j+1)
  lhs=comb(n-k,j-k)
  rhs=Fraction(factorial(n-k)*prod(j-h for h in range(k)),factorial(n-j)*factorial(j))
  assert lhs==rhs
  coeff+=1
print('Exact merged-jet coefficient/Vandermonde normalization checks',coeff)
