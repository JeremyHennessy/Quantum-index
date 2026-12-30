from math import comb, factorial
from fractions import Fraction as F
from itertools import product
import numpy as np
# All q/h, safe z-root strip depths and central spin k: verify actual
# allowed low total-spin count >= negative pair-magnetic support.
n=0;n2=0
for q,h,z in product(range(8,161),range(8),range(1,4)):
    r=q+1;E=5*q+h-3;K=3*q+h-3;Np=11*q+h+3
    k=np.arange(q+3*r+1,dtype=np.int64)
    for C in range(1,(2*q-10)//(z+1)+1):
        omega=K-2*C;T=3*K-2*z*C-4
        assert omega>0 and T<Np
        B=np.maximum(0,(np.minimum(2*k+E,T)-np.maximum(np.abs(2*k-E),omega))//2+1)
        assert np.all(B>=np.minimum(k,q+C))
        n+=len(k)
        J=np.arange(omega,T+1,2,dtype=np.int64)
        a0=np.maximum(0,(J-K)//2+1);ac=np.maximum(0,(J-K)//2+C+1)
        assert np.all((3-z)*a0+z*ac<=J+1) and np.all((K+J)//2-C>=0)
        n2+=len(J)
print('exact root independent Jacobi capacities',n,'unequal-root directness budgets',n2,flush=True)
# Two-root fixed fused spinor derivative survivor rows and binomial minor:
n=0
for q,h,s in product(range(8,301),range(8),range(0,1)): # all s checked within q
    r=q+1;n0=8*q+h;m=n0-q
    for s in range(2*q+1):
        first=s+q+2;last=n0-2*r
        lo=max(0,s-q);hi=min(q,s);size=hi-lo+1
        assert last-first+1>=size and 0<=first-lo<=m
        n+=1
print('exact two-root derivative survivor/minor indices',n,flush=True)
# Direct exact Jacobi polynomial Vandermonde: choose simple integer tridiagonal
# with strictly nonzero offdiagonal and verify recurrence monic and determinant
# at arbitrary distinct angular-momentum eigenvalue labels (monic polynomials).
def poly(a,x):
    v=0
    for c in reversed(a):v=v*x+c
    return v
def mulmon(a,b): # (x-b)a
    return [(-b*a[0])]+[a[i-1]-b*a[i] for i in range(1,len(a))]+[a[-1]]
def det(a):
    a=[row[:] for row in a];n=len(a);d=1
    for i in range(n):
        j=next(j for j in range(i,n) if a[j][i])
        if i!=j:a[i],a[j]=a[j],a[i];d=-d
        v=a[i][i];d*=v
        a[i]=[x/v for x in a[i]]
        for j in range(i+1,n):
            w=a[j][i];a[j]=[x-w*y for x,y in zip(a[j],a[i])]
    return d
for l in range(1,16):
    ps=[[1]]
    if l>1:ps.append([2,1])
    for i in range(1,l-1):
        a=mulmon(ps[-1],i*i+3)
        for j,c in enumerate(ps[-2]):a[j]-=(i+1)**2*c
        assert a[-1]==1
        ps.append(a)
    xs=[F(J*(J+2),4) for J in range(2,2*l+1,2)]
    mat=[[poly(a,x) for x in xs]for a in ps]
    v=F(1)
    for i in range(l):
        for j in range(i+1,l):v*=xs[j]-xs[i]
    assert det(mat)==v
print('exact monic recurrence Vandermonde',15,flush=True)
# exact finite dimension of full literal input and removed strips plus automatic local band.
for q in [32,64,128,256,512]:
 h=0;m=7*q+h;N=9*q+h+1;E=5*q+h-3;K=2*m-N;C=q//2-3;eps=m%2
 D=R=DL=RL=0
 for j in range(q+1):
    for J in range(abs(E-2*j),E+2*j+1,2):
        M=(K+J)//2
        a0=max(0,J-M+1);aC=max(0,J-M+C+1)
        assert 3*aC<=J+1
        dim=J+1-3*a0;removed=3*(aC-a0)
        D+=dim;R+=removed
        if J<=6*q+5-eps:DL+=dim;RL+=removed
 print('quotient size check',q,D/q**3,R/q**3,DL/q**3,RL/q**3)
# exact Riemann integral densities with polynomial antiderivatives
def integ(a,b,coeff):
    return sum(F(c,i+1)*(b**(i+1)-a**(i+1)) for i,c in enumerate(coeff))
half=F(1,2)
removed=integ(F(0),half,[0,3,F(-3,2)])+integ(half,F(1),[F(3,8),F(3,2)])
local_removed=integ(F(0),half,[0,3,F(-3,2)])+integ(half,F(1),[F(9,8)])
assert removed==F(17,16) and local_removed==F(7,8)
# total density integrated: ∫low u + ∫high (15-u)/2, with 1/2 spacing.
full=integ(F(0),F(1),[0,10,F(-3,2)])
local=integ(F(0),half,[0,10,F(-3,2)])+integ(half,F(1),[F(19,8),5,-1])
assert full==F(9,2) and local==F(95,24)
print('exact removed full/local coefficients',removed,local_removed)
