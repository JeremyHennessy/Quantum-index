from fractions import Fraction as F
from itertools import combinations,permutations
import random
r=random.Random(2345)
checks=0
def check(t):
 global checks
 assert t
 checks+=1
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(A):
 n=len(A);return sum((-1)**sum(p[i]>p[j] for i in range(n) for j in range(i+1,n))*F(__import__('math').prod(A[i][p[i]] for i in range(n))) for p in permutations(range(n)))
def unit():
 p=[F(r.randrange(-5,6),r.randrange(1,7)) for _ in range(3)]
 s=dot(p,p);return ((1-s)/(1+s),)+tuple(2*x/(1+s) for x in p)
for _ in range(350):
 A=[unit() for i in range(4)]
 # rotation of U to first coordinate preserves reference Haar and determinant; exact all-pair computation.
 a=[x[0] for x in A];X=[x[1:] for x in A];alpha=dot(a,a)
 B=[[sum(x[i]*x[j] for x in X) for j in range(3)] for i in range(3)]
 c=[sum(a[k]*X[k][i] for k in range(4)) for i in range(3)]
 K=[tuple(a[i]*X[j][d]-a[j]*X[i][d] for d in range(3)) for i,j in combinations(range(4),2)]
 G=[[sum(x[i]*x[j] for x in K) for j in range(3)] for i in range(3)]
 check(G==[[alpha*B[i][j]-c[i]*c[j] for j in range(3)] for i in range(3)])
 d=det(A);check(det(G)==alpha**2*d*d)
 # PSD lower certificate via all principal minors.
 L=[[G[i][j]-(d*d/16 if i==j else 0) for j in range(3)] for i in range(3)]
 for k in (1,2,3):
  for I in combinations(range(3),k):check(det([[L[i][j] for j in I] for i in I])>=0)
# finite-matrix comparator with square epsilon rational
for j in range(1,50):
 s=F(1,2**j);eps=s*s
 for rr in [F(1,3),F(1,2),F(3,4)]:
  M=[[eps,s*rr],[s*rr,F(1)]];x=[F(1),-s/rr]
  b=[dot(M[i],x) for i in range(2)]
  check(b[0]==0);check(b[1]==s*(rr-1/rr));check(dot(b,b)==eps*(rr-1/rr)**2)
  check(det(M)==eps*(1-rr*rr))
  check(eps**-5>1)
# triangular prism dot products exact, no irrational coordinate evaluation.
def d(i,j):
 if i==j:return F(1)
 return F(3,4)*(F(1) if i%3==j%3 else -F(1,2))+F(1,4)*(1 if i//3==j//3 else -1)
for k in range(1,6):
 for I in combinations(range(6),k):
  check(sum(d(i,j) for i in I for j in I)>=F(1,4))
for i in range(3):check((1-d(i,3+(i+1)%3))/2==F(13,16))
print(f'{checks} exact rational structural checks passed; not continuum evidence')
# Separate exact wedge Gram lowering: e2(S) is sum squared pair wedges;
# for adaptive maximal pair d2² and determinant, G >= determinant²/(6*d2²) I.
for _ in range(150):
 A=[unit() for i in range(4)]
 a=[x[0] for x in A];X=[x[1:] for x in A]
 K=[tuple(a[i]*X[j][d]-a[j]*X[i][d] for d in range(3)) for i,j in combinations(range(4),2)]
 G=[[sum(x[i]*x[j] for x in K) for j in range(3)] for i in range(3)]
 d2sq=max(1-dot(A[i],A[j])**2 for i,j in combinations(range(4),2))
 dd=det(A)**2
 if d2sq==0: continue
 L=[[G[i][j]-(dd/(6*d2sq) if i==j else 0) for j in range(3)] for i in range(3)]
 for k in (1,2,3):
  for I in combinations(range(3),k): check(det([[L[i][j] for j in I] for i in I])>=0)
print(f'{checks} total exact structural checks passed')
