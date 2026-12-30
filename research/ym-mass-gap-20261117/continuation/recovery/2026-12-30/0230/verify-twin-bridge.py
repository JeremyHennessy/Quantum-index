from math import comb,prod
from itertools import combinations,permutations
import sympy as sp
def fall(n,k):return prod(range(n-k+1,n+1))
def choose(n,k):return comb(n,k) if 0<=k<=n else 0
def bareiss(A):
    A=[list(r) for r in A];n=len(A);d=1
    for k in range(n-1):
        p=A[k][k]
        assert p!=0
        for i in range(k+1,n):
            for j in range(k+1,n):
                a=A[i][j]*p-A[i][k]*A[k][j];assert a%d==0;A[i][j]=a//d
        d=p
    return A[-1][-1]
checks=0
for q in range(1,23):
 for h in range(8):
  n=8*q+h;m=n-q;s=q+1
  assert m>=3*s;checks+=1
  for L in range(1,q+2):
   # Positive Toeplitz determinant, independently from alternating-signed differentiation.
   A=[[choose(m,s+i-j)for j in range(L)]for i in range(L)]
   d=bareiss(A);assert d>0;checks+=1
   # Closed determinant product via exact factorial ratio, separate sanity check.
   from fractions import Fraction
   expected=Fraction(1)
   for i in range(L):
    from math import factorial
    expected*=Fraction(factorial(m+i)*factorial(i),factorial(s+i)*factorial(m-s+i))
   assert expected==d;checks+=1
  for i in range(q+1):
   for j in range(q+1):
    u=i+s;v=j+s
    assert u>=s and n-u>=2*s and n-v>=2*s
    assert fall(u,s)*fall(n-u,2*s)*fall(n-v,2*s)>0;checks+=2
# small full expanded coefficient detector check directly (q=1,2,3)
for q in range(1,4):
 n=8*q;m=n-q;s=q+1
 cs=[(i,j)for i in range(q+1)for j in range(q+1)]
 A=[]
 for i,j in cs:
  u=i+s;v=j+s;fac=fall(u,s)*fall(n-u,2*s)*fall(n-v,2*s)
  A.append([(-1)**(u-i0)*choose(m,u-i0)*fac if u-i0==v-j0 else 0 for i0,j0 in cs])
 assert sp.Matrix(A).det()!=0;checks+=1
E=[(0,2),(0,3),(2,3),(1,4),(1,5),(4,5),(0,1),(0,4)]
mc=tuple(sum(len({v for e in edges for v in e})==2*k for edges in combinations(E,k))for k in range(4))
assert mc==(1,8,13,2);checks+=1
orbits={tuple(sorted(tuple(sorted((p[a],p[b])))for a,b in E))for p in permutations(range(6))}
assert len(orbits)==180;checks+=1
print('PASS',checks,'independent exact integer Toeplitz/factorial and full detector/matching/orbit assertions')
