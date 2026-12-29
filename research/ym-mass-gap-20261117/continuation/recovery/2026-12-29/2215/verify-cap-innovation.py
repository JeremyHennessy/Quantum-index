from fractions import Fraction as F
from math import pi,sin,cos,exp,sqrt,log
from itertools import product
from random import Random
rng=Random(2215); checks=0
def ck(x):
 global checks
 assert x
 checks+=1
# Exact joint finite law: residual identity, conditional mean zero, contraction,
# mean-on-cap error. Different conditional laws and signs, including bad ext.
for trial in range(250):
 w=[[F(rng.randint(1,50)) for _ in range(7)] for _ in range(4)]
 v=[[F(rng.randint(-30,30),10) for _ in range(7)] for _ in range(4)]
 cap=[[rng.randrange(2)==0 for _ in range(7)] for _ in range(4)]
 good=[rng.randrange(2)==0 for _ in range(4)]
 for i in range(4):
  if not any(cap[i]): cap[i][0]=True
  if sum(w[i][j] for j in range(7) if cap[i][j])*2<sum(w[i]): good[i]=False
 W=sum(map(sum,w))
 def E(arr): return sum(w[i][j]*arr[i][j] for i in range(4) for j in range(7))/W
 def Q(arr):
  return [[arr[i][j]-sum(w[i][k]*arr[i][k] for k in range(7))/sum(w[i]) for j in range(7)] for i in range(4)]
 def norm2(arr): return E([[x*x for x in row] for row in arr])
 m=[sum(w[i][j]*v[i][j] for j in range(7) if cap[i][j])/sum(w[i][j] for j in range(7) if cap[i][j]) if good[i] else F(0) for i in range(4)]
 J=[[v[i][j]-m[i] if good[i] and cap[i][j] else F(0) for j in range(7)] for i in range(4)]
 bad=[[v[i][j] if not good[i] else F(0) for j in range(7)] for i in range(4)]
 rem=[[v[i][j]-m[i] if good[i] and not cap[i][j] else F(0) for j in range(7)] for i in range(4)]
 qv,qb,qr=Q(v),Q(bad),Q(rem)
 ck(Q(J)==J); ck(norm2(J)<=norm2(v)); ck(norm2(qb)<=norm2(bad)); ck(norm2(qr)<=norm2(rem))
 for i,j in product(range(4),range(7)): ck(qv[i][j]-J[i][j]==qb[i][j]+qr[i][j])
 for i in range(4):
  if good[i]: ck(m[i]**2<=2*sum(w[i][j]*v[i][j]**2 for j in range(7))/sum(w[i]))
# Actual Haar S3 cap volume shape, quantitative geometry in chosen chart.
for n in range(2,101):
 r=n/400
 vol=(r-sin(r)*cos(r))/pi
 ck(8*r**3/(3*pi**3)<=vol<=2*r**3/(3*pi))
 ck(1-cos(r)>=2*r*r/pi**2)
 ck(3*r<pi/2)
# Source-pair Cauchy in aggregate with no independence assumption.
for n in range(1,100):
 r=[F(rng.randint(0,20),7) for _ in range(n)]
 g=[F(rng.randint(0,20),11) for _ in range(n)]
 ck(sum(x*y for x,y in zip(r,g))**2<=sum(x*x for x in r)*sum(y*y for y in g))
# Illustrative positive exponents with arbitrary *fixture* constants; not calibrated Wilson.
for K in (10,30,80):
 for C in (1,3,5):
  c=F(1,5); eps=min(F(1,8*C),F(1,100)*K)
  ck(eps*C<F(1,4)); ck(eps<=F(K,100))
  alpha=min(F(1,2)-C*eps,c*eps); ck(alpha>0)
# Petz/pinching source-erasure two-level comparator, exact rational x=e^(−δs)
for v in range(2,60):
 x=F(v-1,v)
 for s,T in ((1,2),(2,5),(3,8)):
  source=(x**s+x**(T-s))/(1+x**T)
  ck(source>0); ck(source<=1)
# heat-bath product sign slow mode example algebra: exact fast part variance all signed q
for n in range(1,8):
 q=[F(rng.randint(-5,5),3) for _ in range(n)]
 vals=[sum(x*y for x,y in zip(q,st)) for st in product((-1,1),repeat=n)]
 ck(sum(vals)==0)
 ck(sum(x*x for x in vals)/2**n==sum(x*x for x in q))
print(f'PASS {checks} structural exact/geometry assertions; not Wilson simulation or constants calibration.')
# Actual all-negative central plaquette configuration on even torus.
for L in (2,4,6,8):
 def advance(x,i):
  y=list(x); y[i]=(y[i]+1)%L; return tuple(y)
 def z(x,i): return (-1)**sum(x[:i])
 for x in product(range(L),repeat=3):
  for i,j in ((0,1),(0,2),(1,2)):
   ck(z(x,i)*z(advance(x,i),j)*z(advance(x,j),i)*z(x,j)==-1)
# Kernel fixture for cap projection (not a gauge simulation), exact zero on frozen support.
for n in range(2,20):
 # cap indices 0..n-2; last outside; arbitrary probability weights
 w=list(range(1,n+1)); f=[F(0)]*(n-1)+[F(1)]
 m=sum(w[i]*f[i] for i in range(n-1))/sum(w[:-1])
 ck(all(f[i]-m==0 for i in range(n-1)))
 # centered same source overlaps positive mass
 p=F(w[-1],sum(w)); ck(p*(1-p)>0)
print(f'PASS {checks} total assertions including actual center configuration and frozen-cap control.')
