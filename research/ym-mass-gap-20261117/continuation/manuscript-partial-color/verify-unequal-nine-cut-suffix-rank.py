"""Exact CG/support counts and independent explicit binary-form rank checks."""
from itertools import product
from math import comb
from random import Random

def cg(a,b):
    return set(range(abs(a-b),a+b+1,2))
def prefix(A,k):
    return {z for z in A if z<=k}
def seq(dims,i):
    return dims[2*i:2*i+2]
def pair_order(i):
    return [j for j in range(3) if j!=i]

def modrank(rows,p=1009):
    a=[list(row) for row in rows]
    h=0
    for j in range(len(a[0]) if a else 0):
        k=next((k for k in range(h,len(a)) if a[k][j]%p),None)
        if k is None: continue
        a[h],a[k]=a[k],a[h]
        q=pow(a[h][j]%p,-1,p)
        a[h]=[(x*q)%p for x in a[h]]
        for k in range(h+1,len(a)):
            y=a[k][j]%p
            a[k]=[(x-y*z)%p for x,z in zip(a[k],a[h])]
        h+=1
    return h

def binary(n,t,tag):
    # Coefficients in X^j Y^(n-j); three distinct actual pairing forms X,Y,X+Y.
    if not t: return []
    e=n+1-t
    out=[]
    for j in range(t):
        a=[0]*(n+1)
        if tag==0: a[e+j]=1
        if tag==1: a[j]=1
        if tag==2:
            for z in range(e+1): a[j+z]=comb(e,z)%1009
        out.append(a)
    return out

def local(x,y,A,B,K,U):
    rows=cg(x,y)&cg(A,B)
    tx=len(prefix(cg(A,x)&cg(B,y),K))
    ty=len(prefix(cg(A,y)&cg(B,x),K))
    low=len(prefix(rows,U))
    return rows,tx,ty,low

rng=Random(2315)
binary_checks=0; saturation=0
for j in range(5000):
    x,y,A,B=[rng.randrange(0,26) for _ in range(4)]
    K,U=rng.randrange(0,45),rng.randrange(0,45)
    rows,tx,ty,low=local(x,y,A,B,K,U); D=len(rows)
    if not D: continue
    r=modrank(binary(D-1,low,0)+binary(D-1,tx,1)+binary(D-1,ty,2))
    assert r-low==min(D-low,tx+ty)
    binary_checks+=1
    saturation+=r==D and low+tx+ty>D

special=[((20,21,22,23,24,26),3),((40,41,42,43,44,46),10),((120,)*6,38),
         ((150,)*6,48),((10,11,12,13,14,16),0)]
random_data=[]
for _ in range(65):
    m=rng.randrange(10,44)
    d=tuple(m+rng.randrange(9) for _ in range(6))
    if sum(d)%2: continue
    K=(2*min(d)-max(d)-4)//3
    if K>=0: random_data.append((d,rng.randrange(K+1)))
blocks=0; input_triples=0; ranks=[]
for d,K in special+random_data:
    m,M=min(d),max(d);U=M+K
    if sum(d)%2:continue
    assert 2*m-M-3*K>=4
    groups=[cg(*seq(d,i)) for i in range(3)]
    ambient=matched=0;inc=0
    for a,b in product(groups[0],groups[1]):
        choices=cg(a,b)&groups[2]
        ambient+=len(choices)
        matched+=len(choices) if min(a,b)<=K else len(prefix(choices,K))
    for i in range(3):
        j,k=pair_order(i)
        x,y=seq(d,i)
        counts=[0,0]
        for A,B in product(groups[j],groups[k]):
            rows,tx,ty,low=local(x,y,A,B,K,U)
            if not tx+ty: continue
            assert A>K and B>K and max(A,B)<=U
            p=[r for r in rows if r>U]
            assert len(p)>=tx+ty
            assert all(r>K and (r+A+B)%2==0 for r in p)
            counts[0]+=tx;counts[1]+=ty;blocks+=1
        for X,t in zip((x,y),counts):
            b=K-(K-X-sum(seq(d,j)))%2
            assert t==(comb(b+3,3) if b>=0 else 0)
            input_triples+=1
        inc+=sum(counts)
    assert matched+inc<=ambient
    if (d,K) in special:
        ranks.append((d,K,ambient,matched,inc,matched+inc,ambient-matched-inc))
assert all(r[-1]>=0 for r in ranks) and len(ranks)==5
assert 433*3**3== (3**3-3*3)*648+27
print(f"{binary_checks} exact binary rank checks ({saturation} oversubscribed); {blocks} eligible actual suffix blocks; {input_triples} triple sums")
for x in ranks: print(x)
