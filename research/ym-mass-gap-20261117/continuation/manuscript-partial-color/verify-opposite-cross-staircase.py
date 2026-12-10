#!/usr/bin/env python3
"""Finite exact checks of the two opposite-cross rectangular increment.

The rank fixtures combine actual four-spinor highest vectors by polarization
with explicit translation-invariant bracket witnesses, not just abstract columns. Matrices are exact in
two prime fields; they support, but are not the characteristic-zero proof.
"""
import math
from fractions import Fraction
from itertools import product
from functools import lru_cache
import numpy as np

P = 1000003
RX = RY = 0
def rank(vs,nrows=None):
    if not vs: return 0
    X=np.array(vs,dtype=np.int64).T.copy()
    a=0
    for j in range(X.shape[1]):
        opts=np.flatnonzero(X[a:,j])
        if not len(opts): continue
        k=a+int(opts[0]); X[[a,k]]=X[[k,a]]
        X[a,j:]=(X[a,j:]*pow(int(X[a,j]),-1,P))%P
        if a+1<X.shape[0]:
            X[a+1:,j:]=(X[a+1:,j:]-X[a+1:,j,None]*X[a,j:])%P
        a+=1
        if a==X.shape[0]: break
    return a
def add(A,B,m=1):
    R=dict(A)
    for k,w in B.items():
        v=(R.get(k,0)+m*w)%P
        if v: R[k]=v
        else: R.pop(k,None)
    return R
def mul(A,B):
    C={}
    for (i,j),u in A.items():
        for (k,l),v in B.items():
            if i+k<=RX and j+l<=RY:
                key=(i+k,j+l); C[key]=(C.get(key,0)+u*v)%P
    return {k:v for k,v in C.items() if v}
ONE={(0,0):1}; X={(1,0):1}; Y={(0,1):1}
def power(A,r):
    B=ONE
    while r:
        if r&1: B=mul(B,A)
        r//=2
        if r: A=mul(A,A)
    return B
def scale(A,m): return {k:v*m%P for k,v in A.items() if v*m%P}
def pol(s0,s1,j,z0,z1):
    ans={}
    for i in range(max(0,j-s1),min(s0,j)+1):
        ans=add(ans,mul(power(z0,i),power(z1,j-i)),math.comb(s0,i)*math.comb(s1,j-i))
    return scale(ans,pow(math.comb(s0+s1,j),-1,P))
def labels(a,b):
    return range(abs(a-b),a+b+1,2)
def highest(spins,J):
    """Highest V_{2J} coefficients after t1=0,t3=1,t0=v,t2=1+w.
    Pairs 02,13; all basis vectors include the unique 2J coupling.
    """
    a,b,c,d=spins
    z0,z1,z2,z3=X,{},add(ONE,Y),ONE
    h02=add(z2,z0,-1)
    out=[]
    for r,s in product(labels(a,c),labels(b,d)):
        if not abs(r-s)<=2*J<=r+s or (r+s)%2: continue
        ell=(r+s-2*J)//2
        i0,i1=(a+c-r)//2,(b+d-s)//2
        f={}
        for j in range(ell+1):
            f=add(f,mul(pol(a-i0,c-i0,j,z0,z2),
                        pol(b-i1,d-i1,ell-j,z1,z3)),(-1)**j*math.comb(ell,j))
        out.append(mul(power(h02,i0),f)) # [13]=1 in this chart
    return out
def vector(A,rx,ry):
    return [A.get((i,j),0) for i in range(rx+1) for j in range(ry+1)]

def info(n,K,J):
    q=K//2; k=K-((K-n)%2)
    U=(n+k)//2; m=n-q; r=n-U-1; d=n+q-J
    h=[max(0,min(q+1,r-d+b)) for b in range(q+1)]
    assert q+1<=J<=n-q-1 and r<=m and n-r>U and d>=2*q+1 and d<=n-1
    return q,r,d,h
def increment(n,K):
    return 2*sum(sum(info(n,K,J)[-1]) for J in range(K//2+1,n-K//2))
def ambient(n):return ((n+1)**3+(n+1))//2
def matching(n,q):
    return sum(min(n,a+b)-abs(a-b)+1 if min(a,b)<=q else
               max(0,min(q,a+b)-abs(a-b)+1) for a in range(n+1) for b in range(n+1))
def count3(n,q):return 3*(n-2*q-1)*(q+1)**2+(q+1)**3-math.comb(q+2,3)
def total(n,K):
    k=K-((K-n)%2);q=K//2
    return matching(n,q)+6*math.comb(k+3,3)+count3(n,q)+increment(n,K)
def delta(a):
    f=a*a/2-3*a**3/2
    return f if a<=Fraction(1,4) else f+Fraction(2,3)*(2*a-Fraction(1,2))**3
assert delta(Fraction(1,4))==Fraction(1,128)
assert delta(Fraction(1,3))==Fraction(1,324)
assert Fraction(1249,1536)-delta(Fraction(1,4))==Fraction(1237,1536)
assert Fraction(433,648)-delta(Fraction(1,3))==Fraction(431,648)
cases=[]
for n,K in [(29,9),(32,8),(33,8),(41,6),(46,10),(52,13),(63,15),(71,14),(79,20),(80,24),(91,29),(100,32)]:
    rows=[(J,info(n,K,J)) for J in range(K//2+1,n-K//2) if sum(info(n,K,J)[-1])]
    for j in dict.fromkeys([0,len(rows)//2,len(rows)-1]) if rows else []:
        cases.append((n,K,*rows[j]))
    assert total(n,K)<=ambient(n)
print("exact finite added ranks:",[(n,K,increment(n,K),total(n,K)) for n,K in [(29,9),(32,8),(40,10),(52,13),(80,24),(100,25),(160,40),(150,48)]])
binchecks=0; direct=0; oldcaps=0; achecks=0; staircase=0
for P in (1000003,1000033):
    for n in range(29,190):
        for K in (max(2,n//6), max(2,n//5),n//4,(9*n)//29,(n-4)//3):
            q=K//2; U=(n+K-((K-n)%2))//2
            for J in range(q+1,n-q):
                _,r,d,h=info(n,K,J)
                assert n-r>U and n-q>U and q+1<=J<n-q
                assert len(h)==q+1 and all(h[j]<=h[j+1] for j in range(q))
                # Every chosen v^a w^b D^{d-a-b} has the original allowable slot degrees.
                assert all(d-b<=n and d-(m-1)>=0 and d-b-m+1>=0
                           for b,m in enumerate(h) if m)
                staircase+=1
                if n<=99 and J in (n-q-1,n-q-2):
                    for b,m in enumerate(h):
                        if not m:continue
                        ii=range(d-b+1,d-b+m+1)
                        assert max(ii)<=r
                        vs=[[math.comb(n-q,i-a)%P for i in ii] for a in range(m)]
                        assert rank(vs)==m
                        binchecks+=1
            assert total(n,K)<=ambient(n)
            achecks+=1
    for n,K,J,(q,r,d,hs) in cases:
        RX,RY=r,q
        B=highest((n,q,n,q),J) # exact spin-coupled basis for the old opposite pair 13
        edge=power(add(add(ONE,Y),X,-1),n-q)
        C=[mul(edge,{(a,b):1}) for b,mb in enumerate(hs) for a in range(mb)]
        assert len(B)==(q+1)**2 and len(C)==sum(hs)
        assert rank([vector(A,r,q) for A in B+C])==len(B)+len(C)
        direct+=1
        assert rank([vector(A,q,q) for A in B])==(q+1)**2
        assert rank([vector(A,q,q) for A in B+C])==(q+1)**2
        oldcaps+=1
for a in (Fraction(1,6),Fraction(1,5),Fraction(1,4),Fraction(3,10),Fraction(1,3)):
    n=8400
    K=min(int(a*n),(n-4)//3)
    assert abs(Fraction(increment(n,K),ambient(n))-delta(a))<Fraction(1,2000)
print(f"{direct} actual polarized combined ranks and {oldcaps} exact old-rectangle obstructions; "
      f"{binchecks} exact binomial blocks, {staircase} original-degree and visibility checks, {achecks} exact integer count bounds")
