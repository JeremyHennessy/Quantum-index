"""Exact finite checks for the restricted analytic proof; no Wilson measure simulation."""
from fractions import Fraction as F
from itertools import combinations, product
from random import Random

def face(x, i, j, n):
    def shift(k):
        y = list(x)
        y[k] = (y[k] + 1) % n
        return tuple(y)
    return ((x, i), (shift(i), j), (shift(j), i), (x, j))

rng = Random(221230)
masks = 0
for n, nt in ((3, 4), (4, 8), (5, 3), (6, 4)):
    all_faces = [face(x, i, j, n) for x in product(range(n), repeat=3)
                 for i, j in combinations(range(3), 2)]
    for density in (1, 2, 5):
        for time in range(nt):
            loads = {}
            W = F(0)
            for f in all_faces:
                w = F(rng.randrange(density+1), density)
                W += w
                for e in f:
                    loads[e] = loads.get(e, F(0)) + w
            assert max(loads.values()) <= 4
            assert sum(loads.values()) == 4 * W
            masks += 1

def mul(a, b):
    x, y, z, w = a
    X, Y, Z, W = b
    return (x*X-y*Y-z*Z-w*W, x*Y+y*X+z*W-w*Z,
            x*Z-y*W+z*X+w*Y, x*W+y*Z-z*Y+w*X)

def inv(q):
    return q[:1]+tuple(-x for x in q[1:])

def cube_point():
    u = [F(rng.randrange(-4, 5), rng.randrange(1, 6)) for _ in range(3)]
    s = sum(x*x for x in u)
    return ((1-s)/(1+s), *(2*x/(1+s) for x in u))

def hol(qs):
    q = (1,0,0,0)
    for x in qs:
        q = mul(q, x)
    return q

chords = 0
for _ in range(256):
    left, mid = ([cube_point() for _ in range(4)] for __ in range(2))
    for orient in ((0,0,0,0),(0,0,1,1),(1,0,1,0),(1,1,1,1)):
        a = [inv(x) if o else x for x,o in zip(left,orient)]
        b = [inv(x) if o else x for x,o in zip(mid,orient)]
        cost = 1-hol(a)[0] + sum(1-mul(inv(x),y)[0] for x,y in zip(mid,left))
        assert 1-hol(b)[0] <= 5*cost
        chords += 1

def matmul(A,B):
    return [[sum(x*y for x,y in zip(row,col)) for col in zip(*B)] for row in A]

def chain(A,n):
    d=len(A)
    out=[[int(i==j) for j in range(d)] for i in range(d)]
    while n:
        if n&1: out=matmul(out,A)
        A=matmul(A,A); n//=2
    return out

def tr(A):
    return sum(row[i] for i,row in enumerate(A))

pages=0
for d in range(3,13):
    p=F(1,d)
    S=[[F(i==j,2)+p/2 for j in range(d)] for i in range(d)]
    T=matmul(S,S)
    q=[p*p+(1-p)*(i==0) for i in range(d)]
    L=matmul(S,[[q[i]*x for x in row] for i,row in enumerate(S)])
    assert all(0<L[i][j]<T[i][j] for i,j in product(range(d), repeat=2))
    for n in (1,2,3,4,6,8,12):
        Z=1+(d-1)*F(1,4)**n
        assert tr(chain(T,n)) == Z
        assert tr(matmul(L,chain(T,n-1))) == p*Z
        assert tr(chain([[p*x for x in row] for row in T],n)) == p**n*Z
        assert tr(chain(L,n)) >= ((1-p)*(F(1,4)+3*p/4))**n
        pages+=1

# Rational two-coordinate reduction on span{e1, sum_{i>1}ei}, plus scalar complement.
thresholds=0
for m in range(2,65):
    d=2**m; p=F(1,d)
    s=[[F(1,2)+p/2,(d-1)*p/2],[p/2,F(1,2)+(d-1)*p/2]]
    q=[p*p+1-p,p*p]
    L=matmul(s,[[q[i]*x for x in row] for i,row in enumerate(s)])
    for n in (m,m+1,2*m):
        Z=1+(d-1)*F(1,4)**n
        exact=tr(chain(L,n))+(d-2)*(p*p/4)**n
        assert Z<2 and exact > Z*F(1,16)**n
        if m>=4: assert exact > Z*p**n
        thresholds+=1
print(f"{masks} weighted mask ledgers; {chords} exact noncommuting chords; {pages} rational transfer pages; {thresholds} large-dimension thresholds")
