from fractions import Fraction as F
from math import factorial,prod,comb
checks=0
for r in range(1,51):
 E=lambda k:2*k*(k+2)
 c=F(0)
 for k in range(1,r+1):
  den=prod(E(j)for j in range(1,k+1))*prod(E(r)-E(l)for l in range(k,r))
  c+=F((-1)**(r-k)*k,den*2**r)
 expected=F(1,2**(2*r-1)*factorial(2*r+1))
 assert c==expected and c>0;checks+=1
 s=sum((-1)**(r-k)*comb(r,k)*k*prod(k+j for j in range(3,r+2))for k in range(r+1))
 assert s==factorial(r);checks+=1
print('PASS',checks,'exact rational extremal-chain coefficients and monic finite differences (r=1..50)')
