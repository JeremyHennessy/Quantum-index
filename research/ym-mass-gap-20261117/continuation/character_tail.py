from itertools import permutations, combinations, product
from collections import Counter
from functools import lru_cache
from math import factorial, prod
import sys

def parts(n,k=None):
    if n==0: yield (); return
    for a in range(min(n,n if k is None else k),0,-1):
        for b in parts(n-a,a):yield (a,)+b

def sign(p):return (-1)**sum(a>b for i,a in enumerate(p) for b in p[i+1:])
S=tuple(range(6)); pairs=tuple(combinations(S,2)); triples=tuple(x for x in combinations(S,3) if 0 in x)
matchings=[m for m in combinations(pairs,3) if len(set(sum(m,())))==6]
classes=tuple(parts(6))
def rep(c):
    p=[];i=0
    for l in c:p.extend(i+(j+1)%l for j in range(l));i+=l
    return tuple(p)
def cycles(g,L):
    Q=set(L);out=[]
    while Q:
        i=min(Q);j=i;l=0
        while True:
            Q.remove(j);j=g[j];l+=1
            if j==i:break
        out.append(l)
    return tuple(sorted(out))
def csize(c):return factorial(6)//(prod(c)*prod(factorial(v) for v in Counter(c).values()))
sizes=[csize(c) for c in classes]; assert sum(sizes)==720
# Frobenius character coefficient of Vandermonde times product of power sums.
deltas=[(tuple(5-i for i in p),sign(p)) for p in permutations(S)]
def char_column(c):
    d=Counter({(0,)*6:1})
    for l in c:
        q=Counter()
        for a,v in d.items():
            for j in S:q[a[:j]+(a[j]+l,)+a[j+1:]]+=v
        d=q
    out=[]
    for lam in classes:
        t=tuple((lam[i] if i<len(lam) else 0)+5-i for i in S)
        out.append(sum(s*d[tuple(a-b for a,b in zip(t,p))] for p,s in deltas if all(a>=b for a,b in zip(t,p))))
    return out
ch=list(zip(*(char_column(c) for c in classes)))
idcol=classes.index((1,)*6);dims=[v[idcol] for v in ch]
assert all(sum(s*a*b for s,a,b in zip(sizes,x,y))==(720 if i==j else 0) for i,x in enumerate(ch) for j,y in enumerate(ch))
assert sum(d*d for d in dims)==720
# Fixed cut trace descriptors and preserved matchings.
descr=[];mdescr=[]
for c in classes:
    g=rep(c);pc=Counter();tc=Counter();sc=Counter()
    for X in pairs+triples:
        Y=tuple(i for i in S if i not in X);im={g[i] for i in X}
        if im==set(X):
            a,b=cycles(g,X),cycles(g,Y)
            if len(X)==2:pc[a,b]+=1
            else:tc[tuple(sorted((a,b)))]+=1
        elif len(X)==3 and im==set(Y):sc[cycles(tuple(g[g[i]] for i in S),X)]+=1
    descr.append((pc,tc,sc))
    ms=[]
    for M in matchings:
        img=[tuple(g[i] for i in e) for e in M];canon=[tuple(sorted(e)) for e in img]
        if set(canon)==set(M):
            p=tuple(M.index(e) for e in canon);rev=tuple(a>b for a,b in img)
            ms.append((p,rev,sign(p)))
    mdescr.append(ms)
N0=69;PER=480;DEG=3;MAX=N0+PER-1+(DEG+1)*PER
allcs={tuple(sorted(c)) for c in classes}
for pc,tc,sc in descr:
    for a,b in list(pc)+list(tc):allcs.update((a,b))
    allcs.update(sc)
# Unbounded restricted partitions followed by finite geometric numerator.
partitions={}; shifts={}
for c in allcs:
    v=[0]*(3*MAX+1);v[0]=1
    for l in c:
        for k in range(l,len(v)):v[k]+=v[k-l]
    partitions[c]=v
    z=Counter({0:1})
    for l in c:
        old=z.copy()
        for j,a in old.items():z[j+l]-=a
    shifts[c]=tuple((j,a) for j,a in sorted(z.items()) if a)
def hm(n,c,k):
    t=n*sum(c)-k
    if t%2:return 0
    t//=2;v=partitions[c]
    return sum(a*((v[t-s*(n+1)] if t>=s*(n+1) else 0)-(v[t-1-s*(n+1)] if t-1>=s*(n+1) else 0)) for s,a in shifts[c])
def hc(n):
    K=n//4;q=K//2;p=n%2;cache={}
    def side(c,ks):
        key=(c,ks.start,ks.stop,ks.step)
        if key not in cache:cache[key]=[hm(n,c,k) for k in ks]
        return cache[key]
    kp=range(0,K+1,2);kt=range(p,K+1,2);out=[]
    for cl,(pc,tc,sc) in zip(classes,descr):
        H=hm(n,tuple(sorted(cl)),0)
        C=sum(w*sum(x*y for x,y in zip(side(a,kp),side(b,kp))) for (a,b),w in pc.items())
        C+=sum(w*sum(x*y for x,y in zip(side(a,kt),side(b,kt))) for (a,b),w in tc.items())
        C+=sum(w*(-1)**p*sum(side(a,kt)) for a,w in sc.items())
        out.append(H-C)
    D=((n+1)**3+n+1)//2
    R2=(q+1)**2*(n+1)-q*(q+1)*(q+2)//2
    R3=sum((k+1)**2 for k in kt)
    assert out[idcol]==D-15*R2-10*R3,(n,out[idcol])
    return out
def matching(n):
    q=n//8;out=[0]*len(classes)
    js=[j for j in product(range(min(n,2*q)+1),repeat=3) if sum(x<=q for x in j)>=2 and 2*max(j)<=sum(j)]
    for z,ms in enumerate(mdescr):
        for p,rev,sg in ms:
            for j in js:
                if any(j[i]!=j[p[i]] for i in range(3)):continue
                fixed=sum(j[i]<=q and p[i]==i for i in range(3))
                out[z]+=(fixed-1)*sg**sum(j)*(-1)**sum(n-j[i] for i in range(3) if rev[i])
    J2=(q+1)*(2*q*q+4*q+3)//3;J3=(q+1)**3-q*(q+1)*(q+2)//2
    assert out[idcol]==45*J2-15*J3
    return out
def decompose(v):
    out=[]
    for rho in ch:
        t=sum(s*a*b for s,a,b in zip(sizes,rho,v));assert t%720==0;out.append(t//720)
    assert sum(a*b for a,b in zip(out,dims))==v[idcol]
    return out
def diffs(v):
    d=[]
    while v:
        d.append(v[0]);v=[b-a for a,b in zip(v,v[1:])]
    return d
exceptions=[]
for n in range(4,N0):
    v=decompose([a+b for a,b in zip(hc(n),matching(n))])
    neg=[(l,m,d) for l,m,d in zip(classes,v,dims) if m<0]
    if neg:exceptions.append((n,neg,-sum(m*d for l,m,d in neg)))
print('small exceptions',exceptions,flush=True)
assert [(n,t) for n,_,t in exceptions]==[(5,9),(6,5),(8,65),(10,5),(12,5),(24,1)]
minima=[None]*(DEG+1); witnesses=[None]*(DEG+1);negative=[]
for r in range(PER):
    n=N0+r
    vals=[decompose(hc(n+PER*j)) for j in range(DEG+2)]
    for i,lam in enumerate(classes):
        ds=diffs([v[i] for v in vals]);assert ds[-1]==0,(n,lam,ds)
        for j,x in enumerate(ds[:-1]):
            if minima[j] is None or x<minima[j]:minima[j]=x;witnesses[j]=(n,lam)
            if x<0:negative.append((n,lam,j,x))
    if r%120==119:print('residues checked',r+1,'minima',minima,flush=True)
print('Newton minima',minima,'witnesses',witnesses,'negative',negative[:20],len(negative),flush=True)
assert not negative
print('PASS: no character-forced extra relation for any n>=69; finite exceptions exhaust n>=4 in the character test.')
