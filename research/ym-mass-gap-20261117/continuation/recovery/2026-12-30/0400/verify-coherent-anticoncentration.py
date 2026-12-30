"""Exact Boolean-chain/mixture concentration checks; not Wilson simulations."""
import itertools,math,fractions
from fractions import Fraction as F
checks=0
for n in range(2,10):
 weights=[1+(i*i%7) for i in range(n)]
 sums=[]
 for bits in itertools.product((0,1),repeat=n): sums.append((sum(b*w for b,w in zip(bits,weights)),sum(bits)))
 for lo in range(sum(weights)+1):
  for R in [0,1,2,4]:
   fam=[rank for x,rank in sums if lo<=x<=lo+R]
   l=R+1
   assert sum((F(1,math.comb(n,r)) for r in fam),F(0))<=l
   assert len(fam)<=l*math.comb(n,n//2)
   checks+=2
# uniform template union exponent at fixed b, growing m
for m in [100,1000,10000]:
 p=.001
 logprob=m*math.log(2)+m/2*math.log(p)
 assert logprob<-m
 checks+=1
print('PASS',checks,'exact Boolean-chain and template bound checks')
