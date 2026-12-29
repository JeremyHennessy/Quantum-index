from fractions import Fraction as F
import math
checks=0
# Positive diagonal finite operator control: normalized repeated norm to Nth power is ordinary fraction.
for m in range(1,101):
 for N in (m,2*m,4*m):
  d=2**m
  target=F(1,d)
  # ratio=2^(-m/N), compare with 1/2 without floating roots.
  assert target>=F(1,2)**N; checks+=1
  if N==m: assert target==F(1,2)**N;checks+=1
  else: assert target>F(1,2)**N;checks+=1
# Hölder exponent matching fixed period.
for N in range(2,201):
 for ell in range(1,N//2+1):
  assert F(1,2*N)+F(2*ell-1,2*N)==F(ell,N);checks+=1
print('Exact repeated rarity and Schatten exponent checks:',checks)
