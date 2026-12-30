from fractions import Fraction as F
from itertools import combinations,product
import math,random
r=random.Random(3030);checks=0
def ck(x):
 global checks
 assert x
 checks+=1
# all-cut exact combinatorics on six half-links.
subs=[set(x) for n in range(1,6) for x in combinations(range(6),n)]
cuts=[s for s in subs if 0 in s]
ck(len(cuts)==31)
for i,j in combinations(range(6),2):ck(sum((i in s)!=(j in s) for s in cuts)==16)
# Gauss-compatible scalar component checks verify quadratic sum tensor for 3 components.
for _ in range(100):
 J=[[r.randrange(-7,8) for c in range(3)] for i in range(5)];J.append([-sum(j[c] for j in J) for c in range(3)])
 ck(sum(sum(sum(J[i][c] for i in S)**2 for c in range(3)) for S in cuts)==8*sum(sum(x*x for x in j) for j in J))
# exact radial Q, q ratio, null.
for n in range(51):
 for l in range(n+1):
  a=F((n-l+1)*(n+l+2),4*(n+1)*(n+2))
  b=F((n-l)*(n+l+1),4*n*(n+1)) if n else F(0)
  q=2*(a-b);exp=F(1,2) if n==0 else F(l*(l+1),n*(n+1)*(n+2))
  ck(q==exp);ck(q>=0)
  if n and l:
   up=F(l*(l+1),(n+1)*(n+2)*(n+3));ck(up/q==F(n,n+3))
# moving-level fusion exact by finite small enumeration
for K in range(1,55):
 for n in range(K+1):
  m=min(n,K-n)
  ordinary=0;reduced=0
  for a,b,c in product(range(m+1),repeat=3):
   if a<=b+c and b<=a+c and c<=a+b:
    ordinary+=1;reduced+=int(a+b+c<=K)
  D=((m+1)**3+(m+1))//2
  ck(ordinary==D);ck(reduced==D-(math.comb(3*m-K+2,3) if 3*m>K else 0))
# Relative shell identity under finite exact matrix toy with positive λ and arbitrary R.
for _ in range(180):
 n=5;lam=sorted(F(r.randrange(0,31),7) for i in range(n));c=F(1,3);R=[[F(0) for j in range(n)] for i in range(n)]
 for i in range(n):
  for j in range(i,n):R[i][j]=R[j][i]=F(r.randrange(-7,8),5)
 for i,j in product(range(n),repeat=2):
  omega=lam[i]-lam[j]
  B=sum(R[i][k]*lam[k]*R[k][j] for k in range(n));A=sum(R[i][k]*(lam[k]-lam[j])*R[k][j] for k in range(n));Q=lambda a,b:(lam[a]-lam[b])*R[a][b]
  ck(A==B-lam[j]*sum(R[i][k]*R[k][j] for k in range(n)))
  L=F(2);h=F(1,7)
  fout=lambda s:s**3/(L*L+s*s)
  rL=lambda s:s/(L*L+s*s)
  lhs=sum(R[i][k]*fout(lam[k]-lam[j])*R[k][j] for k in range(n))
  rhs=sum(-Q(i,k)*rL(lam[k]-lam[j])*Q(k,j)+omega*R[i][k]*rL(lam[k]-lam[j])*Q(k,j) for k in range(n))
  ck(lhs==rhs)
  # fixed external center signed return and low/high filter equality
  f=lambda x:x*(L*L/(L*L+x*x)-h*h/(h*h+x*x))
  ck(sum(R[i][k]*f(lam[k]-lam[j])*R[k][j] for k in range(n))==A-lhs-sum(R[i][k]*(lam[k]-lam[j])*h*h/(h*h+(lam[k]-lam[j])**2)*R[k][j] for k in range(n)))
# Hardy completing-square exact coefficients.
ck(-F(1,4)+2*F(1,16)==-F(1,8));ck(F(1,2)-F(1,16)==F(7,16))
print(f'{checks} exact rational/discrete structural checks passed; no continuum inference')
