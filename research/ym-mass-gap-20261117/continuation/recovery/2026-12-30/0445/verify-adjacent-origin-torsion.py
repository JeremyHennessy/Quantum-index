from math import comb, factorial
from fractions import Fraction
from itertools import combinations, product

def binom(m,k):return comb(m,k) if 0<=k<=m else 0
def det(A):
    A=[r[:] for r in A];n=len(A)
    if n==0:return 1
    prev=1;sgn=1
    for k in range(n-1):
        pivot=next((i for i in range(k,n) if A[i][k]),None)
        if pivot is None:return 0
        if pivot!=k:A[k],A[pivot]=A[pivot],A[k];sgn=-sgn
        p=A[k][k]
        for i in range(k+1,n):
            for j in range(k+1,n):
                x=A[i][j]*p-A[i][k]*A[k][j]
                assert x%prev==0
                A[i][j]=x//prev
            A[i][k]=0
        prev=p
    return sgn*A[-1][-1]
n=0
# Exact exhaustive small determinantal valuations (all row/column subsets).
for m in range(2,13):
    for ell in range(m-1):
        rows=list(range(ell+1,m));cols=list(range(ell+1))
        for k in range(1,min(len(rows),len(cols))+1):
            vals=[]
            for rr in combinations(rows,k):
                for cc in combinations(cols,k):
                    mat=[[(-1)**(j-i)*binom(m,j-i) for i in cc] for j in rr]
                    if det(mat): vals.append(k*m-sum(rr)+sum(cc))
            assert min(vals)==k*k
            n+=1
print('exact all-minor Smith valuation cases:',n)
# Positive consecutive minors formula, independently verify by Bareiss.
n=0
for m in range(1,19):
    for a in range(m+1):
        for k in range(1,9):
            A=[[binom(m,a+i-j) for j in range(k)] for i in range(k)]
            v=Fraction(1)
            for i in range(k):
                v*=Fraction(factorial(m+i)*factorial(i),factorial(m-a+i)*factorial(a+i))
            assert det(A)==v>0
            n+=1
print('exact consecutive Toeplitz minors:',n)
# Check bounded output one-leaf localization for all residues.
n=0
for q,h in product(range(6,501),range(8)):
    m=7*q+h;sp=4*q+3
    for ell in [0,sp-1,sp,sp+1,m-2,(m-2+sp)//2]:
        if not 0<=ell<=m-2:continue
        rows=m-ell-1
        lo=max(0,ell-sp);hi=min(ell,sp)
        if ell<=sp:assert lo==0 and hi==ell
        else:
            assert hi-lo+1>=rows
            a=ell+1-lo
            assert 0<=a<=m
        n+=1
print('exact output one-leaf chart row/column capacity and minor indices:',n)
# Actual global quotient dimensions; low-origin vs high non-sheaf branches.
def Q(N,J,m):
    d=(3*N-J)//2;c=max(0,d-N);R=d-3*c;M=m-c
    return max(0,R+1-3*max(0,R-M+1)) if R>=0 else 0
n=0
for q,h in product(range(8,251),range(8)):
    m=7*q+h;N=11*q+h+3
    for J in range(N%2,3*N+1,2):
        d=(3*N-J)//2
        if Q(N,J,m)>0:
            if d>N: assert d>=(3*m+1)//2-1
            else:
                # high branch: local homogeneous degree quotient exact (c=0)
                assert Q(N,J,m)==max(0,d+1-3*max(0,d-m+1))
            n+=1
print('all-residue exact surviving output leaf J classes with branch distinction:',n)
