from math import comb,prod
from itertools import combinations,permutations
from collections import defaultdict
import sympy as sp
P=1000003
def fall(n,k):
 return prod(range(n-k+1,n+1)) if 0<=k<=n else 0
def ch(n,k):return comb(n,k) if 0<=k<=n else 0
def rank(A,n):
 A=[[x%P for x in row]for row in A];r=0
 for c in range(n):
  i=next((i for i in range(r,len(A))if A[i][c]),None)
  if i is None:continue
  A[i],A[r]=A[r],A[i];inv=pow(A[r][c],-1,P);A[r]=[(x*inv)%P for x in A[r]]
  for i in range(r+1,len(A)):
   v=A[i][c]
   if v:A[i]=[(a-v*b)%P for a,b in zip(A[i],A[r])]
  r+=1
 return r
checks=0
for q in range(1,6):
 for h in range(8):
  n=8*q+h;m=n-q;s=q+1
  blocks=defaultdict(list)
  for i in range(q+1):
   for j in range(q+1):
    for r in range(s,m):blocks[r+i-j].append((i,j,r))
  for w,cols in blocks.items():
   rows=[]
   # independent direct detector expansion via derivative factorials
   raw=defaultdict(lambda:[0]*len(cols))
   for ix,(i,j,r) in enumerate(cols):
    for k in range(m+1):
     for g in range(s+1):
      rp=r+g;x=i+k-g;y=j+k
      if 2*s<=rp<m and 0<=x<=n-2*s and 0<=y<=n-2*s:
       c=(-1)**k*ch(m,k)*ch(s,g)*fall(i+k,g)*fall(n-i-k,2*s-g)*fall(n-j-k,2*s)
       raw[(rp,x,y)][ix]+=c
   for rp in range(2*s,m):
    d=w-rp
    if not (-2*q-1<=d<=q):continue
    low=max(q,-d);high=min(n-2*s,n-2*s-d)
    assert high-low+1>=q+1;checks+=1
    for y in range(low,high+1):
     x=y+d
     # compare coefficients after exact row factorial cancellation, avoiding rational division
     for k,(i,j,r) in enumerate(cols):
      gg=rp-r
      left=raw[(rp,x,y)][k]
      from math import factorial
      poly=(-1)**(y-j)*ch(s,gg)*fall(y+i-j,i)*fall(n-y-i+j,q-i)
      numerator=factorial(m)*factorial(n-y)*poly
      denominator=factorial(x)*factorial(n-2*s-x)*factorial(n-2*s-y)
      assert left*denominator==numerator;checks+=1
   assert rank(list(raw.values()),len(cols))==len(cols);checks+=1
   if q<=2 and h in (0,7):
    assert sp.Matrix(list(raw.values())).rank()==len(cols);checks+=1
  # shift existence all blocks
  for w,cols in blocks.items():
   A=min(r for i,j,r in cols);B=max(r for i,j,r in cols)
   v=max(0,2*s-A)
   assert 0<=v<=s and 2*s<=A+v<=B+v<=m-1;checks+=1
E=[(0,2),(0,3),(2,3),(1,4),(1,5),(4,5),(0,1),(2,4)]
mc=tuple(sum(len({v for e in es for v in e})==2*k for es in combinations(E,k))for k in range(4))
assert mc==(1,8,14,2);checks+=1
orbit={tuple(sorted(tuple(sorted((p[a],p[b])))for a,b in E))for p in permutations(range(6))}
assert len(orbit)==180;checks+=1
print('PASS',checks,'detector expansion/factorial cancellation, row count, modular ranks, low exact rational ranks, orbit/matching assertions')
