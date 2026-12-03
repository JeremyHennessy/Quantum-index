"""Exact gauge multiplicities and Schur inequalities on the complete 2x2 open patch."""
from collections import Counter
from fractions import Fraction as F
from itertools import product

vertices=list(product(range(3),repeat=2))
edges=[(a,(a[0]+di,a[1]+dj)) for a in vertices for di,dj in ((1,0),(0,1))
       if a[0]+di<3 and a[1]+dj<3]
assert len(edges)==12
incident=[[i for i,e in enumerate(edges) if v in e] for v in vertices]
flip=[int(a[1]==b[1] and a[1]%2==0) for a,b in edges]

def inv_mult(labels):
    # Tensor successively by V_n; count copies of V_0.
    parts=Counter({0:1})
    for n in labels:
        nxt=Counter()
        for k,m in parts.items():
            for j in range(abs(k-n),k+n+1,2):
                nxt[j]+=m
        parts=nxt
    return parts[0]

result=Counter()

def enumerate_shell(labels, E):
    if len(labels)==len(edges):
        mult=1
        for ix in incident:
            mult*=inv_mult([labels[i] for i in ix])
            if not mult:return
        result[(E,sum(n*b for n,b in zip(labels,flip))%2)]+=mult
        return
    for n in range(5):
        cost=n*(n+2)
        if E+cost>24:break
        enumerate_shell(labels+[n],E+cost)

enumerate_shell([],0)
assert all(E>=18 for (E,p) in result if E and not p)
assert all(E>=24 for (E,p) in result if E!=12 and p)
assert result == {(0,0):1, (12,1):4, (18,0):4, (24,0):5, (24,1):4}
print(sorted(result.items()))

def check(t,s,g):
    bb=18-s-F(16*t*t)/(24-s)
    margin=(12-s)*bb-F(7*t*t,4)
    assert s<12 and bb>0 and margin>0
    # E_0 <= (12 - sqrt(144+4 t^2))/2; strict lower bound for s-E_0.
    assert 0<2*(g-s)+12
    assert (2*(g-s)+12)**2 < 144+4*t*t
    print(t,s,margin,g)
check(3,F(67,10),F(740,100))
check(4,F(71,25),F(405,100))
