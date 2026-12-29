from itertools import combinations, product, permutations
from math import comb, factorial, prod
from fractions import Fraction
# Exact scope scalar inequalities for all admissible q,n,raises in this range.
checks=0
for q in range(1,65):
 for n in range(8*q,8*q+8):
  m=n-q;s=q+1
  for delta in range(q+1):
   A=s-delta;p=m+delta
   for eps in range(q+1):
    B=s-eps
    assert 3*s <= n+1
    assert 2*q+1<p
    assert n-3*s+1>2*q and n-2*s+1>2*q
    assert m>=2*s
    checks+=1
print('Actual Appendix C integer margins',checks)
# Rectangle rank formula geometric sufficiency independently enumerate index starts.
rects=0
for m in range(8):
 for I in range(-3,4):
  for J in range(I,I+6):
   for L in range(-3,8):
    for U in range(L,L+6):
     h=max(0,min(U-L+1,J-I+1,J+m-L+1,U-I+1))
     possible=[k for k in range(1,min(U-L+1,J-I+1)+1)
          if any(0<=r-c<=m for r in range(L,U-k+2) for c in range(I,J-k+2))]
     assert h==max(possible,default=0)
     rects+=1
print('Exact rectangle start feasibility / rank-bound interval checks',rects)
# Independent small determinant validation of the classical shifted minor,
# not the physical rank matrices.
def det(a):
    a=[[Fraction(z) for z in row] for row in a];n=len(a);d=Fraction(1)
    for i in range(n):
        j=next((j for j in range(i,n) if a[j][i]),None)
        if j is None:return 0
        if j!=i:a[i],a[j]=a[j],a[i];d=-d
        v=a[i][i];d*=v
        for j in range(i+1,n):
            if a[j][i]:
                z=a[j][i]/v
                for k in range(i,n):a[j][k]-=z*a[i][k]
    return d
minor=0
for m in range(0,12):
 for t in range(m+1):
  for h in range(1,7):
    a=[[comb(m,t+i-j) if 0<=t+i-j<=m else 0 for j in range(h)] for i in range(h)]
    expected=prod(Fraction(factorial(m+j)*factorial(j),factorial(t+j)*factorial(m-t+j)) for j in range(h))
    assert det(a)==expected>0
    minor+=1
print('Classical small shifted Pascal determinants including t=0,m',minor)
# Actual graph matching orbits and signs (no physical ranks).
E=tuple([a+b for a in 'XY' for b in 'abcd']+['ab','ac','XY'])
MS=[frozenset(m) for k in range(4) for m in combinations(E,k) if len(set(''.join(m)))==2*k]
assert len(MS)==38
def relabel(e,perm):
    return next(f for f in E if set(f)==set(perm.get(i,i) for i in e))
orbit=0
for swapX,swapb in product([False,True],repeat=2):
    p={}
    if swapX:p.update(X='Y',Y='X')
    if swapb:p.update(b='c',c='b')
    for N in MS:
      if frozenset(relabel(e,p) for e in N)!=N:continue
      for M in MS:
        if not M<=N or frozenset(relabel(e,p) for e in M)!=M:continue
        D=sorted(N-M);sigma=[D.index(relabel(e,p)) for e in D]
        inv=sum(sigma[i]>sigma[j] for i in range(len(D)) for j in range(i+1,len(D)))
        seen=set();orb=0
        for i in range(len(D)):
          if i in seen:continue
          orb+=1;j=i
          while j not in seen:seen.add(j);j=sigma[j]
        assert (-1)**(len(D)+inv)==(-1)**orb
        orbit+=1
print('Actual fixed-matching interval orientation vs orbit-sign checks',orbit)
# Abstract graph-pattern negative control: full tuple exact; subfamily defect.
# C1=[Xa,Xb,Xc,Yd.e1,Yd.e2]; three matching inclusion columns
D2=[[1,0,0],[0,1,0],[0,0,1],[-1,0,-1],[0,-1,-1]]
D1=[[1,0,1,1,0],[0,1,1,0,1]]
assert all(sum(D1[i][k]*D2[k][j] for k in range(5))==0 for i in range(2) for j in range(3))
assert det([r[:3] for r in D2[:3]])==1
assert det([[D1[0][i] for i in (0,1)],[D1[1][i] for i in (0,1)]])==1
assert sum(a*b for a,b in zip(D1[0][:3],[1,1,-1]))==0
assert sum(a*b for a,b in zip(D1[1][:3],[1,1,-1]))==0
print('Graph-supported toy: full rank 2, three pair boundary columns, exact; Xi triple has H1=1.')
