#!/usr/bin/env python3
"""Independent exact rational small-grade check of the capped Pluecker presentation.
Not a computation of the full fixed resolution or an all-grade proof."""
from itertools import combinations
from functools import lru_cache
from fractions import Fraction as Q

EDGES=tuple(combinations(range(6),2))
IDX={e:i for i,e in enumerate(EDGES)}
ZERO=(0,)*15
def plus(a,b): return tuple(x+y for x,y in zip(a,b))
def em(*es):
    a=list(ZERO)
    for e in es:a[IDX[e]]+=1
    return tuple(a)
@lru_cache(None)
def monomials(d):
    if min(d)<0 or sum(d)%2:return ()
    out=[]
    def visit(i,rem,a):
        if i==6:
            if not any(rem):out.append(tuple(a))
            return
        def step(j,left):
            if j==6:
                if not left:
                    old=rem[i];rem[i]=0
                    visit(i+1,rem,a);rem[i]=old
                return
            k=IDX[i,j];cap=min(left,rem[j])
            for x in range(cap+1):
                a[k]=x;rem[j]-=x
                step(j+1,left-x)
                rem[j]+=x
            a[k]=0
        step(i+1,rem[i])
    visit(0,list(d),list(ZERO))
    return tuple(out)
def rank(rows):
    piv={}
    for row in rows:
        r={k:Q(v) for k,v in row.items() if v}
        while r:
            k=max(r)
            if k not in piv:
                v=r[k];piv[k]={j:x/v for j,x in r.items()}
                break
            v=r[k]
            for j,x in piv[k].items():
                y=r.get(j,0)-v*x
                if y:r[j]=y
                elif j in r:del r[j]
    return len(piv)
@lru_cache(None)
def bracket(a):
    p={(0,)*6:1}
    for (i,j),exp in zip(EDGES,a):
        for _ in range(exp):
            r={}
            for t,c in p.items():
                x=list(t);x[i]+=1;x=tuple(x)
                y=list(t);y[j]+=1;y=tuple(y)
                r[x]=r.get(x,0)+c;r[y]=r.get(y,0)-c
            p={t:c for t,c in r.items() if c}
    return p
def rels(d):
    for i,j,k,l in combinations(range(6),4):
        r=tuple(x-(s in (i,j,k,l)) for s,x in enumerate(d))
        terms=((em((i,j),(k,l)),1),(em((i,k),(j,l)),-1),(em((i,l),(j,k)),1))
        for a in monomials(r):
            yield {plus(a,b):c for b,c in terms}
def dim(d):
    if min(d)<0 or sum(d)%2:return 0
    co=[1]
    for x in d:
        nxt=[0]*(len(co)+x)
        for i,c in enumerate(co):
            for j in range(x+1):nxt[i+j]+=c
        co=nxt
    i=sum(d)//2
    return co[i]-(co[i-1] if i else 0)
def euler(d,G,m):
    ans=dim(d)
    for k in range(1,4):
        for es in combinations(G,k):
            v=[i for e in es for i in e]
            if len(v)!=len(set(v)):continue
            ans+=(-1)**k*dim(tuple(x-m*(i in v) for i,x in enumerate(d)))
    return ans
graphs={
    "11":tuple(e for e in EDGES if e not in {(2,5),(3,4),(3,5),(4,5)}),
    "12":tuple(e for e in EDGES if e not in {(0,1),(2,3),(4,5)}),
    "13-adj":tuple(e for e in EDGES if e not in {(0,1),(0,2)}),
    "13-disj":tuple(e for e in EDGES if e not in {(0,1),(2,3)}),
    "14":tuple(e for e in EDGES if e!=(0,1)),
    "15":EDGES,
}
checks=0
for n in range(1,4):
    d=(n,)*6
    M=monomials(d);R=list(rels(d))
    base=len(M)-rank(R)
    assert base==dim(d);checks+=1
    for m in sorted({n, n-1}):
        if 2*m<=n:continue
        for key,G in graphs.items():
            gi=[IDX[e] for e in G]
            soft={a for a in M if any(a[i]>=m for i in gi)}
            kept=set(M)-soft
            quo=len(kept)-rank({a:c for a,c in row.items() if a in kept} for row in R)
            direct=base-rank(bracket(a) for a in sorted(soft))
            assert quo==direct,(n,m,key,quo,direct);checks+=1
            E=euler(d,G,m)
            B_alt=len(M)
            for k in range(1,4):
                for es in combinations(G,k):
                    v=[i for e in es for i in e]
                    if len(v)==len(set(v)):
                        B_alt+=(-1)**k*len(monomials(tuple(x-m*(i in v) for i,x in enumerate(d))))
            assert len(kept)==B_alt;checks+=1
            print(n,m,key,base,quo,E,quo-E)
print("PASS",checks,"exact rational presentation and capped-monomial assertions")

# Fixed Pfaffian resolution: d1 basis q_(ij) and 35 explicit d2 columns.
def pf(v):
    if not v:return {ZERO:1}
    out={}
    for j in range(1,len(v)):
        for a,c in pf(v[1:j]+v[j+1:]).items():
            b=plus(a,em((v[0],v[j])))
            out[b]=out.get(b,0)+(-1)**(j+1)*c
    return {a:c for a,c in out.items() if c}
def z(i,j):
    return ((min(i,j),max(i,j)),1 if i<j else -1)
def q(i,j):
    return ((min(i,j),max(i,j)),1 if i<j else -1)
P={e:{a:(-1)**sum(e)*c for a,c in pf(tuple(i for i in range(6) if i not in e)).items()} for e in EDGES}
def ZQ(i,j):
    r={}
    for k in range(6):
        if k==i or k==j:continue
        a,sa=z(i,k);b,sb=q(k,j)
        r[(b,em(a))]=sa*sb
    return r
def diff(a,b):
    out=dict(a)
    for x,c in b.items():out[x]=out.get(x,0)-c
    return {x:c for x,c in out.items() if c}
def d1_image(r):
    out={}
    for (e,a),c in r.items():
        for b,v in P[e].items():
            x=plus(a,b);out[x]=out.get(x,0)+c*v
    return {a:c for a,c in out.items() if c}
for i in range(6):
    for j in range(6):
        assert d1_image(ZQ(i,j))==(pf(tuple(range(6))) if i==j else {})
        checks+=1
SYZ=[]
for i in range(6):
    for j in range(6):
        if i!=j:SYZ.append((tuple(1+(k==i)-(k==j) for k in range(6)),ZQ(i,j)))
for i in range(1,6):SYZ.append(((1,)*6,diff(ZQ(i,i),ZQ(0,0))))
assert len(SYZ)==35 and rank([r for d,r in SYZ])==35
checks+=2
def subdeg(d,w):return tuple(x-y for x,y in zip(d,w))
def qdeg(e):return tuple(int(i not in e) for i in range(6))
def cap(a,G,m):return all(a[IDX[e]]<m for e in G)
def c1rank(d,G,m):
    r=[]
    for e,f in combinations(G,2):
        if set(e)&set(f):continue
        v=e+f
        for a in monomials(tuple(x-m*(i in v) for i,x in enumerate(d))):
            col={}
            for slot,other,s in [(e,f,1),(f,e,-1)]:
                b=list(a);b[IDX[other]]+=m;b=tuple(b)
                for mon,c in bracket(b).items():col[(slot,mon)]=s*c
            r.append(col)
    return rank(r)
def use_fixed(d,G,m,removed):
    f1=0;d1=[]
    for e in EDGES:
        for a in monomials(subdeg(d,qdeg(e))):
            if cap(a,G,m):
                f1+=1
                d1.append({x:c for b,c in P[e].items() if cap(x:=plus(a,b),G,m)})
    d2=[]
    for w,r in SYZ:
        for a in monomials(subdeg(d,w)):
            if cap(a,G,m):
                d2.append({(e,x):c for (e,b),c in r.items() if cap(x:=plus(a,b),G,m)})
    h=f1-rank(d1)-rank(d2)
    old=sum(dim(tuple(x-m*(i in e) for i,x in enumerate(d))) for e in G)-removed-c1rank(d,G,m)
    assert h==old,(d,G,m,h,old)
    return h
for n in range(1,4):
    d=(n,)*6
    M=monomials(d)
    for key,G in (graphs.items() if n<3 else [("13-adj",graphs["13-adj"])]):
        soft={a for a in M if not cap(a,G,n)}
        removed=rank(bracket(a) for a in sorted(soft))
        h=use_fixed(d,G,n,removed)
        print("Tor1",n,key,h)
        checks+=1
print("PASS",checks,"total exact rational and Pfaffian/Tor assertions")
