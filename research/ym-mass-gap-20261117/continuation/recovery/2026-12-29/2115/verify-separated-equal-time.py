"""Exact finite algebra and adversarial comparisons, not Wilson simulation."""
import sympy as s
from itertools import permutations,combinations,product
from fractions import Fraction as F
import random,math
rng=random.Random(2115)
checks=0
def check(x):
 global checks
 assert bool(x)
 checks+=1
I=s.eye(2); H0=s.diag(0,1);phi=s.Matrix([1,0])
for k in range(1,5):
 for _ in range(24):
  vs=[]
  for i in range(k):
   A=s.Matrix([[rng.randrange(-3,4) for j in range(2)] for l in range(2)])
   vs.append(A.T*A+(i+1)*I)
  def D(S):return H0+sum((vs[i] for i in S),s.zeros(2))
  # Each path integral assembled from successive charged resolvents.
  ket=[]
  for p in permutations(range(k)):
   v=phi;S=[]
   for j in p:
    S.append(j);v=D(S).inv()*vs[j]*v
    check(D(S).is_positive_definite)
   ket.append(v)
  total=sum(ket,s.zeros(2,1))
  check(total==phi)
  raw=(total.T*total)[0]
  cross=sum((a.T*b)[0] for a in ket for b in ket)
  check(raw==cross==1)
  B=s.Matrix([[2,1],[1,-1]])
  mixed=sum((a.T*B*b)[0] for a in ket for b in ket)
  check(mixed==(phi.T*B*phi)[0])
# Noncommuting cross force source when a two-charge interaction changes
# Y_j after J_i. Omitting that dependency is not the separated formula.
V1=s.diag(2,3);V2=s.Matrix([[3,1],[1,2]]);W=s.diag(4,1);D12=H0+V1+V2+W
wrong=D12.inv()*(V1*(H0+V2).inv()*V2*phi+V2*(H0+V1).inv()*V1*phi)
check(wrong!=phi)
right=D12.inv()*((V1+W)*(H0+V2).inv()*V2*phi+(V2+W)*(H0+V1).inv()*V1*phi-W*phi)
check(right==phi)
# Translation of integration domains: each ordering of positive and negative
# force times covers distinct orthants; tie case measure zero.
for k in [2,3,4,5,6]:
 for _ in range(30):
  ts=rng.sample(range(1,100),k)
  p=tuple(sorted(range(k),key=ts.__getitem__))
  gaps=[ts[p[0]]]+[ts[p[j]]-ts[p[j-1]] for j in range(1,k)]
  check(all(t>0 for t in gaps))
  check(all(sum(gaps[:j+1])==ts[p[j]] for j in range(k)))
# Finite decorated RP comparator on 4-cycle: exact Ising disagreement weights,
# auxiliary x laws, local centered linear response vs square response.
for w in [F(1,2),F(1,10),F(1,100),F(1,1000)]:
 Z=sum(w**sum(z[i]!=z[(i+1)%4] for i in range(4)) for z in product([-1,1],repeat=4))
 Ez=F(0);C=F(0);pbad=F(0);sq=F(0)
 for z in product([-1,1],repeat=4):
  p=w**sum(z[i]!=z[(i+1)%4] for i in range(4))/Z
  Ez+=p*z[0];C+=p*z[0]*z[2]
  if len(set(z))>1:pbad+=p
  sq+=p*F(3+z[0],2)*F(3+z[2],2)
 check(Ez==0);check(C>=1-2*pbad)
 check(sq-F(9,4)==C/4)
 check(pbad<=(1+w)**4-1)
# Hermite reciprocity exact weight polynomials via multiset DP.
def sym_counts(n,r):
 # coefficients h_r(1,z,...,z^n)
 a=[[0]*(n*r+1) for i in range(r+1)];a[0][0]=1
 for i in range(n+1):
  for k in range(1,r+1):
   for t in range(i,n*r+1):
    a[k][t]+=a[k-1][t-i]
 return a[r]
def inv(n,r):
 a=sym_counts(n,r);t=n*r//2
 return 0 if n*r%2 else a[t]-(a[t-1] if t else 0)
for n in range(1,81):
 a=sym_counts(n,6);b=sym_counts(6,n)
 check(a==b)
 if n>=2:
  check(inv(6,n)>=inv(6,n-2))
# Fischer factor in seven complex variables, nonzero and positive.
for d in range(30):
 for k in range(1,30):check(2*k*(2*d+7+2*k-2)>0)
print(f'PASS {checks} checks: separated charged-resolvent matrix algebra, cross-commutator failure, integration orderings, decorated local control, Hermite/Fischer dimensions')
