#!/usr/bin/env python3
"""Exact characteristic-zero small/quarter checks of the collided raising-operator
formulation. Pair/triple soft spaces use permuted noncrossing bases, with
independent derivative coefficient rows for the small cases. No all-grade claim.
"""
from collections import defaultdict
from functools import lru_cache
from fractions import Fraction as Q
from itertools import combinations
from math import factorial
E=tuple(combinations(range(6),2))
IX={e:i for i,e in enumerate(E)}
Z=(0,)*15
def add(a,b):
    return tuple(x+y for x,y in zip(a,b))
def change(a,minus,plus):
    r=list(a)
    for e in minus:r[IX[e]]-=1
    for e in plus:r[IX[e]]+=1
    return tuple(r)
@lru_cache(None)
def nc(d):
    """LIFO paths, for ordered labelled factors."""
    out=[]
    def go(i,stk,a):
        if i==6:
            if not stk:out.append(a)
            return
        for c in range(min(len(stk),d[i])+1):
            r=list(a)
            for j in stk[len(stk)-c:]:r[IX[j,i]]+=1
            go(i+1,stk[:len(stk)-c]+(i,)*(d[i]-c),tuple(r))
    go(0,(),Z)
    return tuple(out)
@lru_cache(None)
def straighten(a):
    for i,j,k,l in combinations(range(6),4):
        if a[IX[i,k]] and a[IX[j,l]]:
            b=straighten(change(a,((i,k),(j,l)),((i,j),(k,l))))
            c=straighten(change(a,((i,k),(j,l)),((i,l),(j,k))))
            r=defaultdict(int,b)
            for m,v in c.items():r[m]+=v
            return dict(r)
    return {a:1}
def soft(d,S,K,idx):
    order=tuple(S)+tuple(i for i in range(6) if i not in S)
    s=len(S)
    for a in nc(tuple(d[i] for i in order)):
        if sum(a[IX[i,j]] for i in range(s) for j in range(s,6))>K:continue
        b=[0]*15;sgn=1
        for (i,j),v in zip(E,a):
            u,w=order[i],order[j]
            if u>w:u,w=w,u;sgn*=(-1)**v
            b[IX[u,w]]=v
        yield {idx[m]:sgn*v for m,v in straighten(tuple(b)).items()}
class Space:
    def __init__(self):self.p={}
    def add(self,r):
        r={k:Q(v) for k,v in r.items() if v}
        while r:
            k=max(r)
            if k not in self.p:
                v=r[k];self.p[k]={j:x/v for j,x in r.items()}
                return True
            v=r[k]
            for j,x in self.p[k].items():
                y=r.get(j,0)-v*x
                if y:r[j]=y
                elif j in r:del r[j]
        return False
    def __len__(self):return len(self.p)
def dot(a,b):
    if len(a)>len(b):a,b=b,a
    return sum(v*b.get(k,0) for k,v in a.items())
def nullspace(space,D):
    for k in range(D):
        if k in space.p:continue
        v={k:Q(1)}
        for j,row in sorted(space.p.items()):
            a=-sum(x*v.get(i,0) for i,x in row.items() if i!=j)
            if a:v[j]=a
        yield v
@lru_cache(None)
def expand(a):
    pol={(0,)*6:1}
    for (i,j),v in zip(E,a):
        for _ in range(v):
            r=defaultdict(int)
            for b,x in pol.items():
                c=list(b);c[j]+=1;r[tuple(c)]+=x
                c=list(b);c[i]+=1;r[tuple(c)]-=x
            pol={b:x for b,x in r.items() if x}
    return pol
def derivative(p,S,k):
    for _ in range(k):
        q=defaultdict(int)
        for a,v in p.items():
            for i in S:
                if a[i]:
                    b=list(a);b[i]-=1;q[tuple(b)]+=v*a[i]
        p={a:v for a,v in q.items() if v}
    return p
def monomial_pair_rows(basis,S,k):
    """Columns paired against (sum x_i, i in S)^k times degree N-k monomials.
    Independent multinomial expansion, no derivative call."""
    from math import comb
    choices=[]
    def multi(j,r,ex,coeff):
        if j==len(S):
            if not r:choices.append((tuple(ex),coeff))
            return
        for t in range(r+1):
            ex[S[j]]=t;multi(j+1,r-t,ex,coeff*comb(r,t))
        ex[S[j]]=0
    multi(0,k,[0]*6,1)
    rows=defaultdict(lambda:defaultdict(int))
    for i,a in enumerate(basis):
        for mon,v in expand(a).items():
            scale=v
            for x in mon:scale*=factorial(x)
            for delta,c in choices:
                if all(x>=y for x,y in zip(mon,delta)):
                    b=tuple(x-y for x,y in zip(mon,delta))
                    rows[b][i]+=c*scale
    return rows
def multiplicity(d,j):
    if j>sum(d) or (sum(d)-j)%2:return 0
    a=[1]
    for v in d:
        b=[0]*(len(a)+v)
        for i,c in enumerate(a):
            for t in range(v+1):b[i+t]+=c
        a=b
    k=(sum(d)-j)//2
    return a[k]-(a[k-1] if k else 0)
def cutdim(d,S,K):
    return sum(multiplicity(tuple(d[i] for i in S),j)*multiplicity(tuple(d[i] for i in range(6) if i not in S),j) for j in range(K+1))
PAIRS=E
TRIPLES=tuple((0,)+t for t in combinations(range(1,6),2))
GRAPHS={
 "11":tuple(e for e in E if e not in {(2,5),(3,4),(3,5),(4,5)}),
 "12":tuple(e for e in E if e not in {(0,1),(2,3),(4,5)}),
 "13-adj":tuple(e for e in E if e not in {(0,1),(0,2)}),
 "13-disj":tuple(e for e in E if e not in {(0,1),(2,3)}),
 "14":tuple(e for e in E if e!=(0,1)),
 "15":E,
 "all25":E+TRIPLES}
def test(d,K,dual):
    basis=nc(d);idx={m:i for i,m in enumerate(basis)};D=len(basis)
    assert D==multiplicity(d,0)
    cuts=[(i,) for i in range(6)]+list(PAIRS+TRIPLES)
    spaces={}
    for S in cuts:
        U=list(soft(d,S,K,idx));sp=Space()
        assert len(U)==cutdim(d,S,K)
        for r in U:assert sp.add(r)
        spaces[S]=U
        if dual:
            der=defaultdict(dict)
            for i,a in enumerate(basis):
                for b,v in derivative(expand(a),S,K+1).items():der[b][i]=v
            pair=monomial_pair_rows(basis,S,K+1)
            # Explicit equality in the actual apolar pairing, including factorial.
            for b in set(der)|set(pair):
                F=1
                for t in b:F*=factorial(t)
                assert {i:F*v for i,v in der[b].items() if v}=={i:v for i,v in pair[b].items() if v}
            im=Space()
            for r in pair.values():im.add(r)
            assert len(im)==D-len(U)
            assert all(not dot(r,u) for r in im.p.values() for u in U)
            # Nullspace of each dual principal ideal recovers actual low range.
            ker=list(nullspace(im,D))
            assert len(ker)==len(U)
            for r in ker:assert not sp.add(r)
    results=[]
    for key,G in GRAPHS.items():
        total=Space()
        for S in G:
            for r in spaces[S]:total.add(r)
        results.append((key,D-len(total)))
    assert results[-1][1]<=results[-2][1]
    print(d,K,"ambient",D,"survivors",results,"all-cut actual rank / pairings",dual,flush=True)
for d,K in [((1,)*6,0),((2,)*6,0),((3,)*6,0),((3,)*6,1),((2,2,4,2,2,4),1)]:
    test(d,K,True)
for n in (8,9):
    test((n,)*6,n//4,False)
print("PASS: exact rank and pairing checks")
