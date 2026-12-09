"""Structural exact checks and finite numerical diagnostics, not a proof of infrared decay."""
from collections import defaultdict
from fractions import Fraction as F
from math import cos, exp, expm1, pi, sin, prod
from random import Random

def mul(a, b):
    r = defaultdict(F)
    for i,x in a.items():
        for j,y in b.items():
            r[i+j] += x*y
    return {i:x for i,x in r.items() if x}

def der(a):
    return {i-1:i*x for i,x in a.items() if i}
def sub(a,b):
    return {i:a.get(i,0)-b.get(i,0) for i in a.keys()|b.keys()
            if a.get(i,0)!=b.get(i,0)}
def val(a,r):
    return sum(x*r**i for i,x in a.items())

counts = 0
rng = Random(2245)
for _ in range(16):
    q = [F(rng.randrange(1,15),4) for _ in range(4)]
    D = {0:F(1)}
    for s in q:
        D = mul(D,{0:1,1:s-2,2:1})
    G={2:1,4:-1}
    A=sub(mul(der(G),D),mul(G,der(D)))
    for m in (9,10,11,12,13,19,64,129):
        full=sub(mul(der(mul({0:1,m:-1},G)),D),
                 mul(mul({0:1,m:-1},G),der(D)))
        sparse=sub(mul(A,{0:1,m:-1}),mul(mul(G,D),{m-1:m}))
        assert sparse==full and len(full)<=25
        for r in (F(1,4),F(2,3),F(7,8),F(99,100)):
            assert val(full,r)==(1-r**m)*val(A,r)-m*r**(m-1)*val(G,r)*val(D,r)
            counts+=1

def gram(X,Y):
    return [[sum(x.conjugate()*y for x,y in zip(a,b))
             for b in zip(*Y)] for a in zip(*X)]
def hs2(X):
    return int(sum(x.real**2+x.imag**2 for row in X for x in row))
# Complex integers held in exactly represented finite Gaussian-integer range.
nested = 0
for n in range(2,15):
    for _ in range(12):
        E=sorted(rng.randrange(-4,5) for _ in range(n))
        X=[[complex(rng.randrange(-5,6),rng.randrange(-5,6)) for _ in E] for __ in E]
        for c in (-3,-1,0,1,4):
            Y=[[X[i][j] if E[j]-E[i]>c else 0 for j in range(n)] for i in range(n)]
            U,V=gram(Y,Y),gram(Y,X)
            # Support is nested with column energy; using rows i,j, choose E[i]<=E[j].
            assert all(U[i][j]==V[i][j] for i in range(n) for j in range(n) if E[i]<=E[j])
            assert hs2(U)<=2*hs2(V)
            assert hs2(U)<=4*hs2(gram(X,X))
            nested+=1

def profile(s,m):
    x=s/m
    r=exp(-x)
    D=prod(expm1(-x)**2+r*4*sin(pi*l/m)**2 for l in range(1,5))
    return (-expm1(-s))*(-expm1(-2*x))*r*r/(2*D*m**7)
scales=0
for s in (.01,.1,1,2,7,8*pi,50,100,1000):
    limit = -expm1(-s)*s/prod(s*s+4*pi*pi*l*l for l in range(1,5))
    for m in (9,16,64,256,4096,2**20):
        val_here=profile(s,m)
        assert 0 < val_here < 1
        if m==2**20: assert abs(val_here/limit-1) < .002
        scales+=1

budget=0
for eta in (F(1,4),F(1),F(3,2),F(5)):
    for j in range(1,160):
        q=(7+eta)*j/2
        m=-(-q.numerator//q.denominator)
        assert 2*m-7*j >= eta*j  # squared rare price and original L^7 gain
        budget+=1
print(f"{counts} exact derivative checks; {nested} nested Gram checks; {scales} scale diagnostics; {budget} exact mark budgets")
