"""Independent algebraic/numerical diagnostics, not simulation of Wilson law."""
from fractions import Fraction as F
from itertools import permutations,product
import random,math
import mpmath as mp
mp.mp.dps=65
rng=random.Random(202612292100)
checks=0
def check(x):
 global checks
 assert x
 checks+=1
# Residual form identity for local Gauss six fields, complex quadratic form.
for _ in range(600):
 v=[complex(rng.randrange(-30,31),rng.randrange(-30,31)) for _ in range(6)]
 A=sum(int(abs(z)**2+0.5) for z in v)
 S=sum(v); B=round(abs(S)**2)
 C=sum(round(abs(v[i]-v[j])**2) for i in range(6) for j in range(i+1,6))
 check(6*A-B==C)
# Exact adjoint matrix central-increment diagnostic. Use 24 signed proper
# permutations of coordinate axes: conjugation-invariant law with atom I.
def mm(A,B):
 return tuple(tuple(sum(A[i][k]*B[k][j] for k in range(3)) for j in range(3)) for i in range(3))
def tr(A):return tuple(zip(*A))
def det(A):
 return sum(A[0][p[0]]*A[1][p[1]]*A[2][p[2]]*(-1)**sum(p[i]>p[j] for i in range(3) for j in range(i+1,3)) for p in permutations(range(3)))
I=tuple(tuple(int(i==j) for j in range(3)) for i in range(3))
G=[]
for p in permutations(range(3)):
 for s in product((-1,1),repeat=3):
  g=tuple(tuple(s[i] if j==p[i] else 0 for j in range(3)) for i in range(3))
  if det(g)==1:G.append(g)
check(len(G)==24)
for g in G:
 for h in G:check(mm(mm(g,h),tr(g)) in G)
# finite central law 1/2 at identity + 1/2 uniform; exact E[R]=I/2.
law=[(g,F(1,48)+(F(1,2) if g==I else 0)) for g in G]
check(sum(p for g,p in law)==1)
for i,j in product(range(3),repeat=2):
 check(sum(p*g[i][j] for g,p in law)==F(int(i==j),2))
# Right increments: relative inverse orientation depends only interval.
for g,h,k in product(G[:8],repeat=3):
 check(mm(tr(mm(g,h)),g)==tr(h))
 check(mm(tr(mm(mm(g,h),k)),mm(g,h))==tr(k))
def dot(a,M,b):return sum(a[i]*M[i][j]*b[j] for i in range(3) for j in range(3))
for _ in range(40):
 a,b,c,d=[[rng.randrange(-4,5) for _ in range(3)] for j in range(4)]
 cross=sum(p*q*dot(a,tr(g),b)*dot(c,tr(h),d) for g,p in law for h,q in law)
 check(cross==F(sum(x*y for x,y in zip(a,b))*sum(x*y for x,y in zip(c,d)),4))
# Overlap cannot factor even at one anchor: squared identical interval.
overlap=sum(p*g[0][0]**2 for g,p in law)
check(overlap==F(2,3));check(overlap>F(1,4))
# Triangle exact spectral formula, checked against independent nested
# quadrature and analytic upper bound (not numerical continuum).
for gam in map(mp.mpf,['0.01','0.2','1','3']):
 for c in [gam,2*gam,7*gam]:
  for w in [mp.mpf(0),gam/11,gam/2,-gam/3]:
   for T in [1/gam,4/gam,9/gam,32/gam]:
    full=1/(c*(c-w))
    if w==0: cut=(1-(1+c*T)*mp.exp(-c*T))/c**2
    else: cut=((1-mp.exp(-(c-w)*T))/(c-w)-(1-mp.exp(-c*T))/c)/w
    # independent integral in s after explicitly integrating t bounds
    q=mp.quad(lambda s: mp.exp(-(c-w)*s)*(-mp.expm1(-c*(T-s)))/c,[0,T])
    check(abs(cut-q)<mp.mpf('1e-55')*(1+abs(q)))
    if w==0: tail=(1+c*T)*mp.exp(-c*T)/c**2
    else: tail=(mp.exp(-(c-w)*T)/(c-w)-mp.exp(-c*T)/c)/w
    check(abs(full-cut-tail)<mp.mpf('1e-55')*(1+abs(full)))
    rate=gam-max(w,0)
    upper=(1+rate*T)*mp.exp(-rate*T)/rate**2
    check(0<=tail<=upper*(1+mp.mpf('1e-55')))
    check(abs(mp.exp(-T*w)*cut - mp.exp(-T*w)*(full-tail))<mp.mpf('1e-55')*(1+abs(q)))
# Random invariant tensor formula, independent CG loops.
def tensor(A,n):
 B={}
 for j,v in A.items():
  for k in range(abs(j-n),j+n+1,2): B[k]=B.get(k,0)+v
 return B
for n in range(1,65):
 A={0:1};AA=[]
 for j in range(6):
  A=tensor(A,n);AA.append(A)
 D=((n+1)**3+n+1)//2
 check(AA[5].get(0)==D)
 q=n//8;K=n//4
 R=sum(AA[3].get(2*i,0) for i in range(q+1))
 check(R==(n+1)*(q+1)**2-q*(q+1)*(q+2)//2)
 R3=sum(v*v for j,v in AA[2].items() if j<=K)
 check(R3==sum((j+1)**2 for j in range(n%2,K+1,2)))
 check(sum(AA[2][j]**2 for j in AA[2])==D)
 for i in range(n+1):
  mi=AA[3].get(2*i,0)
  check(mi==(n+1)*(2*i+1)-3*i*(i+1)//2)
  check(mi<=(n+1)*(2*i+1))
# Explicit leading constants; exact normalized ratios converge.
check(2*(F(1,8)**2-F(1,2)*F(1,8)**3)==F(15,512))
check(F(1,4)**3/3==F(1,192))
n=3200000;q=n//8;K=n//4;D=((n+1)**3+n+1)//2
R=(n+1)*(q+1)**2-q*(q+1)*(q+2)//2
R3=sum((j+1)**2 for j in range(n%2,K+1,2))
check(abs(F(R,D)-F(15,512))<F(1,100000))
check(abs(F(R3,D)-F(1,192))<F(1,100000))
# Complex Hermitian real quadratic contraction of a real skew matrix vanishes.
for _ in range(300):
 A=[[rng.randrange(-5,6) for j in range(3)] for i in range(3)]
 K=[[A[i][j]-A[j][i] for j in range(3)] for i in range(3)]
 w=[complex(rng.randrange(-6,7),rng.randrange(-6,7)) for j in range(3)]
 check(sum(w[i].conjugate()*K[i][j]*w[j] for i in range(3) for j in range(3)).real==0)
print(f'PASS {checks} independent checks: residual form, central increment & overlap control, charged triangle, CG/Haar cutoff constants, skew-Hessian contraction')
