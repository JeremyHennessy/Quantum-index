#!/usr/bin/env python3
"""Independent recoupling ranks and actual grade-dependent private suffix counts."""
from itertools import product
from functools import lru_cache
from math import comb
from random import Random
from collections import Counter

def cr(a,b):
    return tuple(range(abs(a-b),a+b+1,2))
def common(a,b,c,d,top=None):
    p=(a+b)%2
    if (c+d)%2!=p: return ()
    lo=max(abs(a-b),abs(c-d))
    hi=min(a+b,c+d)
    if top is not None: hi=min(hi,top)
    return tuple(range(lo,hi+1,2))
def arm_top(B,x,y,K):
    # B and y are the non-target pair in this rival arm.
    z=min(B+y,K)
    z-= (z-B-y)%2
    return x+z if z>=abs(B-y) else -1
def data(labels,K):
    P=[labels[i:i+2] for i in (0,2,4)]
    global_bound=max(labels)+K
    for i,(x,y) in enumerate(P):
        j,k=[h for h in range(3) if h!=i]
        (a,b),(c,d)=P[j],P[k]
        for A,B in product(cr(a,b),cr(c,d)):
            tx=common(A,x,B,y,K)
            ty=common(A,y,B,x,K)
            if not(tx or ty):continue
            rows=common(A,B,x,y)
            p=max(K,arm_top(B,a,b,K),arm_top(B,b,a,K),arm_top(A,c,d,K),arm_top(A,d,c,K))
            yield (i,A,B,x,y,rows,tx,ty,p,global_bound)

def local_missing(labels,K):
    deficit=global_deficit=total=local_count=0
    for _,A,B,x,y,rows,tx,ty,p,g in data(labels,K):
        full=len(tx)+len(ty)
        total+=full
        local_count+=1
        if min(A,B)<=K:
            deficit+=full
            global_deficit+=full
            continue
        available=sum(u>p for u in rows)
        original=sum(u>g for u in rows)
        deficit+=max(0,full-available)
        global_deficit+=max(0,full-original)
    return deficit,global_deficit,total,local_count

def ambient_match(labels,K):
    pq,pq1,pq2=(cr(*labels[i:i+2]) for i in (0,2,4))
    tot=main=0
    for x,y in product(pq,pq1):
        z=tuple(i for i in pq2 if abs(x-y)<=i<=x+y and (x+y+i)%2==0)
        tot+=len(z)
        main+=len(z) if min(x,y)<=K else sum(i<=K for i in z)
    return tot,main

# Wigner/Racah matrices after division by exactly shared positive diagonal row/column factors.
# First arm is bc|ad; for ac|bd exchange the first two sites, introducing the standard row parity.
def factorials(P):
    xs=[1]
    for j in range(1,650): xs.append(xs[-1]*j%P)
    return xs,[pow(j,-1,P) for j in xs]
def calc_racah(a,b,e,c,d,f,P,F,I):
    pairs=((a,b,e),(a,d,f),(c,b,f),(c,d,e))
    assert all((i+j+k)%2==0 and abs(i-j)<=k<=i+j for i,j,k in pairs)
    xs=[sum(x)//2 for x in pairs]
    ys=[(a+b+c+d)//2,(a+e+c+f)//2,(b+e+d+f)//2]
    v=0
    for z in range(max(xs),min(ys)+1):
        t=F[z+1]
        for q in xs:t=t*I[z-q]%P
        for q in ys:t=t*I[q-z]%P
        v+=(-1 if z%2 else 1)*t
    return v%P
def rank(mat,p):
    a=[r[:] for r in mat]
    rr=0
    for k in range(len(a[0]) if a else 0):
        pivot=next((z for z in range(rr,len(a)) if a[z][k]),None)
        if pivot is None:continue
        a[rr],a[pivot]=a[pivot],a[rr]
        inv=pow(a[rr][k],-1,p)
        pivotrow=[(x*inv)%p for x in a[rr]]
        for z in range(rr+1,len(a)):
            c=a[z][k]
            if c:a[z]=[(x-c*y)%p for x,y in zip(a[z],pivotrow)]
        rr+=1
        if rr==len(a):break
    return rr

def actual_rank(A,B,x,y,r0,cut_x,cut_y,p,F,I):
    mat=[]
    for e in r0:
        # bc is B,x, hence cut_y (A,y) with swapped matched pair support; other arm uses A,x.
        row=[calc_racah(A,B,e,x,y,f,p,F,I) for f in cut_y]
        sig=(-1 if ((A+B-e)//2)%2 else 1)
        row.extend(sig*calc_racah(B,A,e,x,y,f,p,F,I)%p for f in cut_x)
        mat.append(row)
    return rank(mat,p)

rng=Random(242610)
primes=[1009,1013]
fac={p:factorials(p) for p in primes}
trials=Counter()
for _ in range(2400):
    A,B,x,y=[rng.randint(0,36) for _ in range(4)]
    r=common(A,B,x,y)
    if not r:continue
    u=rng.randint(-1,70)
    rr=tuple(i for i in r if i>u)
    k1,k2=(rng.randint(-1,55) for _ in range(2))
    tx=common(A,x,B,y,k1);ty=common(A,y,B,x,k2)
    pred=min(len(rr),len(tx)+len(ty))
    if not pred: continue
    for p in primes:
        assert actual_rank(A,B,x,y,rr,tx,ty,p,*fac[p])==pred,(A,B,x,y,u,k1,k2,p)
        trials['prime recoupling rank']+=1
        if tx and ty:trials['two arms']+=1
        if len(tx)+len(ty)>len(rr):trials['oversubscribed']+=1

# Recompute rival eligibility directly rather than trusting the upper-support expression.
# Check the grade-dependent certification even on many tuples outside both global bounds.
examples=[]
for _ in range(420):
    a=rng.randrange(8,29)
    labels=tuple(a+rng.randrange(0,17) for j in range(6))
    if sum(labels)%2:continue
    m,M=min(labels),max(labels)
    for K in sorted(set([max(0,(2*m-M-4)//3),max(0,(2*m-M)//3),m//3])):
        de,gl,inc,count=local_missing(labels,K)
        trials['six-carrier cases']+=1
        if de==0 and gl>0:
            examples.append((labels,K,2*m-M-3*K,de,gl,inc,count,*ambient_match(labels,K)))
        P=[labels[i:i+2] for i in (0,2,4)]
        for i,A,B,x,y,rs,tx,ty,U,G in data(labels,K):
            trials['private suffix blocks']+=1
            j,k=[h for h in range(3) if h!=i]
            for J in rs[-3:]:
                if min(J,A,B)<=K or J<=U: continue
                grades={i:J,j:A,k:B}
                for v in (j,k):
                    q,s=[u for u in range(3) if u!=v]
                    a0,b0=P[v]
                    assert not common(grades[q],a0,grades[s],b0,K)
                    assert not common(grades[q],b0,grades[s],a0,K)
                    trials['independent rival checks']+=1
                if trials['actual private prime suffix ranks']<1400:
                    rr=tuple(z for z in rs if z>U); p=1009
                    assert actual_rank(A,B,x,y,rr,tx,ty,p,*fac[p])==min(len(rr),len(tx)+len(ty))
                    trials['actual private prime suffix ranks']+=1
# Test every occupied genuine suffix of the two explicit new theorem illustrations.
for labels,K,ambient,match,inc in (
    ((34,18,24,30,27,29),6,9177,413,448),
    ((25,24,22,23,13,17),4,4102,266,180),
):
    assert ambient_match(labels,K)==(ambient,match)
    got=0
    for _,A,B,x,y,rr,tx,ty,U,_ in data(labels,K):
        rr=tuple(z for z in rr if z>U)
        assert A>K and B>K
        for p in primes:
            assert actual_rank(A,B,x,y,rr,tx,ty,p,*fac[p])==len(tx)+len(ty)
            trials['explicit six-carrier example prime suffixes']+=1
        got+=len(tx)+len(ty)
    assert inc==got
assert examples
print(dict(trials),'strictly improved existing global-row certificates',len(examples))
print(*sorted(examples,key=lambda g:(g[2],-g[4]))[:9],sep='\n')
