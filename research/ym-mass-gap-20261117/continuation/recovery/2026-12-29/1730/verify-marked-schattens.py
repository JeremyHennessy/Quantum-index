from fractions import Fraction as F
from itertools import product
import random,math
r=random.Random(1730);n=0
# Exact half-shared spatial sign/weight primitive inequality for arbitrary bond patterns.
for L in range(4,11):
 for j in range(100):
  w=[F(r.randrange(-5,6),r.randrange(1,6)) for _ in range(L)]
  yz=[(w[i-1]+w[i])/2 for i in range(L)]
  assert sum(y*y for y in yz)<=sum(x*x for x in w);n+=1
  assert max(map(abs,yz))<=max(map(abs,w));n+=1
# Rational cosh proxy exact product sign expansion: e^(sA_i) is arbitrary positive rational.
for m in range(1,8):
 for j in range(50):
  a=[F(r.randrange(1,12),r.randrange(1,12)) for _ in range(m)]
  l=math.prod((x+1/x)/2 for x in a)
  rr=sum(math.prod(x if z else 1/x for x,z in zip(a,eps)) for eps in product([0,1],repeat=m))/2**m
  assert l==rr;n+=1
# Actual analogue finite positive symmetric kernels and arbitrary real symmetric marks.
import sympy as S
for L in (4,6,8):
 for j in range(5):
  d=3
  # transfer positive definite and positive entries, source sign symmetric.
  U=S.Matrix([[r.randrange(1,6) for _ in range(d)] for _ in range(d)])
  T=U*U.T+S.eye(d)
  A=S.Matrix([[r.randrange(-4,5) for _ in range(d)] for _ in range(d)])
  M=S.Matrix(d,d,lambda i,j:T[i,j]*(A[i,j]+A[j,i]))
  assert S.trace(M**L)>=0;n+=1
  absM=M.applyfunc(abs)
  assert S.trace(M**L)<=S.trace(absM**L);n+=1
  for k in range(1,L+1):
   if L%k or (L//k)%2:continue
   m=L//k
   # trace of sparse cyclic marked product, direct ring summation only d^L≤6561.
   mat=S.trace((M*T**(k-1))**m)
   assert mat>=0;n+=1
   assert mat<=S.trace((absM*T**(k-1))**m);n+=1
# Exact rational scales for harmonic region, plus inequalities in floating real.
for j in range(1000):
 x=r.uniform(-20,20); s=10**r.uniform(-2,-.2);u=r.uniform(0,10)
 assert abs(x)<=math.cosh(s*x)/s+1e-12;n+=1
 if abs(x)>u:
  assert abs(x)<=2/s*math.exp(-s*u)*math.cosh(2*s*x)+1e-12;n+=1
 I=10**r.uniform(-5,3);limit=10**r.uniform(-4,3);D=math.sqrt(I)+1/limit
 u=D*r.uniform(1,200);ss=min(u/(8*I),limit)
 assert ss*ss*I<=ss*u/8+1e-8
 assert 1/ss<=8*D+1e-8;n+=2
print("Exact sign expansion, cyclic trace and real tail checks:",n)
