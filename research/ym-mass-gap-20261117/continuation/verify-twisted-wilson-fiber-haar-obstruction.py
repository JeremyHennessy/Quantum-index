#!/usr/bin/env python3
"""Checks for the twisted Wilson edge-Haar obstruction; no sampling or deps."""
from collections import Counter
from fractions import Fraction as Q
from itertools import combinations, product
from math import expm1, factorial, log, log1p
from random import Random

I = (1, 0, 0, 0)
ZERO = (0, 0, 0, 0)
G3, G4 = (0, 1, 0, 0), (0, 0, 0, 1)

def times(q, r):
    a, b, c, d = q
    w, x, y, z = r
    return (a*w-b*x-c*y-d*z, a*x+b*w+c*z-d*y,
            a*y-b*z+c*w+d*x, a*z+b*y-c*x+d*w)

def conj(q):
    a,b,c,d = q
    return (a,-b,-c,-d)

def add(*qs):
    return tuple(map(sum,zip(*qs)))

def norm2(v):
    return sum(x*x for x in v)

def fixture(n, base, mu, root):
    dims = (base, base, n, n)
    def step(s, a):
        r=list(s); r[a]+=1
        if a>=2:
            r[a]%=dims[a]
        return tuple(r)
    def flat(s,a):
        if a>=2 and s[a]==n-1:
            return G3 if a==2 else G4
        return I
    focuses = {(root+(y,z),mu) for y,z in product(range(n), repeat=2)}
    occurrences = Counter()
    tested = 0
    for k in range(2):
        rng = Random(93465 + 29*n + 17*base + mu + k)
        vs={key:(0,*(rng.randrange(-5,6) for _ in range(3))) for key in sorted(focuses)}
        total = 0
        for s in product(*(range(d) for d in dims)):
            for a,b in combinations(range(4),2):
                sa,sb=step(s,a),step(s,b)
                if sa[a]>=dims[a] or sb[b]>=dims[b]:
                    continue
                links=((s,a,1),(sa,b,1),(sb,a,-1),(s,b,-1))
                bp = -1 if (a,b)==(2,3) and s[2:]==(n-1,n-1) else 1
                p0,p1,p2 = I,ZERO,ZERO
                support=[]
                for origin,dr,sign in links:
                    f0=flat(origin,dr)
                    if sign<0:
                        f0=conj(f0)
                    vv=vs.get((origin,dr))
                    if vv is None:
                        f1,f2=ZERO,ZERO
                    else:
                        assert f0==I
                        f1=vv if sign>0 else conj(vv)
                        f2=(-norm2(vv),0,0,0)
                        support.append(norm2(vv))
                        if not k:
                            occurrences[(origin,dr)]+=1
                    pair=times(p1,f1)
                    p2,p1,p0=add(times(p2,f0),pair,pair,times(p0,f2)),add(times(p1,f0),times(p0,f1)),times(p0,f0)
                assert p0==(bp,0,0,0)
                hess = -bp*p2[0]
                assert hess==norm2(p1)
                assert 0<=hess<=len(support)*sum(support)
                total+=hess
                tested+=1
        assert total<=24*sum(norm2(v) for v in vs.values())
    assert set(occurrences)==focuses and max(occurrences.values())<=6
    return tested

def mul_mat(a,b):
    return [[sum(i*j for i,j in zip(row,col)) for col in zip(*b)] for row in a]

def inv(a):
    n=len(a)
    w=[list(map(Q,row))+[Q(i==j) for j in range(n)] for i,row in enumerate(a)]
    for i in range(n):
        q=next(j for j in range(i,n) if w[j][i])
        w[i],w[q]=w[q],w[i]
        t=w[i][i]
        w[i]=[v/t for v in w[i]]
        for j in range(n):
            if j!=i:
                t=w[j][i]
                w[j]=[x-t*y for x,y in zip(w[j],w[i])]
    return [row[n:] for row in w]

def plus(a,b,sgn=1):
    return [[x+sgn*y for x,y in zip(r,s)] for r,s in zip(a,b)]

def schur():
    rng=Random(7504)
    checked=0
    for n in range(3,10):
        for d in range(1,n):
            for _ in range(3):
                j=[[rng.randrange(-4,5) for _ in range(n)] for _ in range(n)]
                K=plus(mul_mat(j,list(zip(*j))),[[int(i==k) for k in range(n)] for i in range(n)])
                B=[a[:d] for a in K[:d]]
                E=[a[d:] for a in K[:d]]
                D=[a[d:] for a in K[d:]]
                Cee=[a[:d] for a in inv(K)[:d]]
                ET=list(zip(*E))
                Binv=inv(B)
                assert Cee==inv(plus(B,mul_mat(mul_mat(E,inv(D)),ET),-1))
                term=mul_mat(Binv,E)
                correction=mul_mat(mul_mat(term,inv(plus(D,mul_mat(ET,term),-1))),list(zip(*term)))
                assert plus(Cee,Binv,-1)==correction
                checked+=1
    return checked

def sine_series(M):
    # With x=t^2, S(x)=sin(t)/t. Solve S'(x)=S(x)(log S)'(x).
    s=[Q((-1)**k,factorial(2*k+1)) for k in range(M+1)]
    lg=[Q(0)]*(M+1)
    for k in range(1,M+1):
        lg[k]=s[k]-sum((j*lg[j]*s[k-j] for j in range(1,k)), Q(0))/k
    bs=[-2*a for a in lg[1:]]
    assert bs[:4]==[Q(1,3),Q(1,90),Q(2,2835),Q(1,18900)]
    # Independent derivative recurrence: u=t*cot(t), t*u'=u-u^2-t^2.
    u=[Q(1)]
    for k in range(1,M+1):
        uk=(-int(k==1)-sum((u[j]*u[k-j] for j in range(1,k)), Q(0)))/(2*k+1)
        u.append(uk)
        assert bs[k-1]==-uk/k>0
    return M

def scales():
    for beta in (1,2,13,900):
        for n in (2,5,40,800,100000):
            got=-expm1(-1.5*n*n*log1p(1/(36*beta)))
            assert 0<got<=1
    assert -expm1(-1.5*10000**2*log1p(1/(36*log(10000))))>0.99999
    assert -expm1(-1.5*2**2*log1p(1/(36*10**8)))<1e-8
    assert log(2)/2-1/4>0
    return 23

if __name__=="__main__":
    checks=sum(fixture(n,b,mu,r) for n in (2,3,4,6) for b in (3,4)
               for mu in (0,1) for r in ((0,0),(1,1)))
    print(f"PASS {checks} signed flat twisted plaquette Hessian certificates; "
          f"{schur()} exact Schur pairs; {sine_series(12)} exact log-Haar terms; "
          f"{scales()} limit-arithmetic checks.")
