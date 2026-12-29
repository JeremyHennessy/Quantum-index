from fractions import Fraction as F
from collections import defaultdict,Counter
from itertools import product
import random,math
random.seed(1615)
checks=0
def ck(x):
 global checks
 assert x
 checks+=1
def dot(a,b):return sum((x*y for x,y in zip(a,b)),F(0))
# Unnormalized rational physical vector coordinates, arbitrary sector multiplicities.
for _ in range(400):
 dims=[random.randint(1,4) for _ in range(random.randint(3,8))]
 labs=[i for i,n in enumerate(dims) for _ in range(n)]
 p=[F(random.randint(-5,5)) for _ in labs]
 if not dot(p,p):continue
 v=[F(random.randint(-5,5)) for _ in labs]
 k=dot(p,v)/dot(p,p)
 v=[x-k*y for x,y in zip(v,p)]
 if not dot(v,v):continue
 ps=defaultdict(F)
 for i,l in enumerate(labs):ps[l]+=p[i]**2/dot(p,p)
 pstar=max(ps.values())
 normA=2*dot(v,v)*dot(p,p)
 ck(dot(v,p)==0)
 for K in range(len(dims)):
  r=sum((v[i]*p[j]-p[i]*v[j])**2 for i,j in product(range(len(labs)),repeat=2) if abs(labs[i]-labs[j])<=K)/normA
  q=sum((v[i]*p[j])**2 for i,j in product(range(len(labs)),repeat=2) if abs(labs[i]-labs[j])<=K)/(dot(v,v)*dot(p,p))
  ck(q<=min(1,(2*K+1)*pstar))
  ck(r<=min(1,2*(2*K+1)*pstar))
# Clebsch-Gordan tensor rank and exact finite crossing bandwidth.
for n in range(40):
 for j in range(20):
  for m in range(abs(n-j),n+j+1,2):ck(abs(n-m)<=j)
 for K in range(13):
  a={n}
  for _ in range(K):a={m for j in a for m in [j,j+1,j-1] if m>=0}
  ck(all(abs(n-m)<=K for m in a))
# Exact aligned classical label covariance and missing center variance.
for _ in range(600):
 p=[F(random.randint(1,50)) for _ in range(8)];p=[x/sum(p)for x in p]
 mA=[];mB=[];cov=[];var=[]
 for l in range(8):
  a=[F(random.randint(-7,7)) for _ in range(5)];b=[F(random.randint(-7,7)) for _ in range(5)]
  w=[F(random.randint(1,10)) for _ in range(5)];w=[x/sum(w)for x in w]
  ma=dot(w,a);mb=dot(w,b);mA.append(ma);mB.append(mb)
  cov.append(sum(s*x*y for s,x,y in zip(w,a,b))-ma*mb)
  var.append(sum(s*x*x for s,x in zip(w,a))-ma*ma)
 expectedAB=sum(p[i]*(cov[i]+mA[i]*mB[i])for i in range(8))
 trueCov=expectedAB-dot(p,mA)*dot(p,mB)
 sectorCov=dot(p,[a*b for a,b in zip(mA,mB)])-dot(p,mA)*dot(p,mB)
 ck(trueCov==dot(p,cov)+sectorCov)
 trueVar=sum(p[i]*(var[i]+mA[i]**2)for i in range(8))-dot(p,mA)**2
 ck(trueVar==dot(p,var)+dot(p,[a*a for a in mA])-dot(p,mA)**2)
 ck(sum(x*x for x in p)<=max(p));ck(sum(x**3 for x in p)<=max(p)**2)
# Weighted Haar cap exponent and anti-concentration count arithmetic.
ck(F(1)-F(3,2)==-F(1,2))
for kappa in [100,1000,10000,100000]:
 for a in range(0,12):
  for num in range(1,10):
   delta=F(num,100);end=F(a)+2*delta
   count=sum(F(n*(n+2),kappa)>=a and F(n*(n+2),kappa)<=end for n in range(int(math.sqrt((a+1)*kappa))+2))
   # Width of sqrt interval bounds count; add two endpoint rounding margins.
   ck(count<=math.sqrt(float(2*delta*kappa))+2)
print(f'{checks:,} exact rational source-relative, representation shift and aligned covariance checks (last integer count compared with scalar width)')
