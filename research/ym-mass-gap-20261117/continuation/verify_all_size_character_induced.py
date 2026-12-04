"""Independent character audit: bounded convolution, rim hooks, stabilizers."""
from itertools import permutations, product
from collections import Counter
from functools import lru_cache
from math import factorial, prod
import numpy as np

@lru_cache(None)
def parts(n, cap=6):
    if n == 0: return ((),)
    return tuple((k,)+p for k in range(min(n,cap),0,-1) for p in parts(n-k,k))

def cells(p): return {(i,j) for i,k in enumerate(p) for j in range(k)}

@lru_cache(None)
def chi(p,c):
    if not c: return int(not p)
    ans=0
    for q in parts(sum(p)-c[0]):
        a,b=cells(p),cells(q)
        if not b<=a: continue
        d=a-b
        if any({(i,j),(i+1,j),(i,j+1),(i+1,j+1)}<=d for i,j in d): continue
        reached={next(iter(d))}
        while True:
            e=reached|{(i+di,j+dj) for i,j in reached for di,dj in ((1,0),(-1,0),(0,1),(0,-1)) if (i+di,j+dj) in d}
            if e==reached: break
            reached=e
        if reached==d: ans+=(-1)**(len({i for i,j in d})-1)*chi(q,c[1:])
    return ans

C=parts(6); S=tuple(range(6)); identity=(1,)*6

def cycles(g,subset=S):
    unseen=set(subset); c=[]
    while unseen:
        x=next(iter(unseen)); k=0
        while x in unseen:
            unseen.remove(x); k+=1; x=g[x]
        c.append(k)
    return tuple(sorted(c,reverse=True))

def parity(g): return (-1)**sum(x>y for i,x in enumerate(g) for y in g[i+1:])

sizes={c:factorial(6)//(prod(c)*prod(factorial(v) for v in Counter(c).values())) for c in C}
assert sum(sizes.values())==720
assert all(sum(sizes[c]*chi(p,c)*chi(q,c) for c in C)==720*(p==q) for p in C for q in C)
assert sum(chi(p,identity)**2 for p in C)==720
P=Counter(); T=Counter(); M=[]
for g in permutations(S):
    c=cycles(g)
    if set(g[:2])=={0,1}:
        P[c,cycles(g,(0,1)),cycles(g,(2,3,4,5))]+=1
    if set(g[:3])=={0,1,2}:
        T[c,cycles(g,(0,1,2)),cycles(g,(3,4,5)),False]+=1
    elif set(g[:3])=={3,4,5}:
        T[c,cycles(tuple(g[g[i]] for i in S),(0,1,2)),(),True]+=1
    p=tuple(g[2*i]//2 for i in range(3))
    if len(set(p))==3 and all(g[2*i+1]//2==p[i] for i in range(3)):
        M.append((c,p,tuple(g[2*i]>g[2*i+1] for i in range(3))))
assert sum(P.values())==48 and sum(T.values())==72 and len(M)==48
all_cycles=set(C)|{a for c,a,b in P}|{b for c,a,b in P}|{a for c,a,b,sw in T}|{b for c,a,b,sw in T if not sw}

# Direct convolution of (1-z) and bounded geometric series. Partial sums
# are modular int64; final coefficients have absolute bound 2*(n+1)^5.
def coefficients(n,c):
    v=np.array([1,-1],dtype=np.int64)
    for step in c:
        w=np.zeros(len(v)+step*n,dtype=np.int64); w[:len(v)]=v
        for j in range(step):
            a=np.cumsum(w[j::step],dtype=np.int64)
            if len(a)>n+1: a[n+1:]-=a[:-(n+1)].copy()
            w[j::step]=a
        v=w
    return v

def exact_div(a,b):
    assert a%b==0,(a,b)
    return a//b

def hc(n):
    assert 2*(n+1)**5 < 2**63
    d={c:coefficients(n,c) for c in all_cycles}
    def h(c,k):
        t=n*sum(c)-k
        return 0 if t%2 or t<0 or t//2>=len(d[c]) else int(d[c][t//2])
    K=n//4
    hp={c:h(c,0) for c in C}
    pair={c:0 for c in C}; triple={c:0 for c in C}
    for (c,a,b),v in P.items():
        pair[c]+=v*sum(h(a,k)*h(b,k) for k in range(0,K+1,2))
    for (c,a,b,sw),v in T.items():
        triple[c]+=v*sum((-1)**k*h(a,k) if sw else h(a,k)*h(b,k) for k in range(n%2,K+1,2))
    return [exact_div(sum(sizes[c]*hp[c]*chi(p,c) for c in C),720)
            -exact_div(sum(pair[c]*chi(p,c) for c in C),48)
            -exact_div(sum(triple[c]*chi(p,c) for c in C),72) for p in C]

def matching(n):
    q=n//8
    spins=[j for j in product(range(2*q+1),repeat=3) if sum(x<=q for x in j)>=2 and sum(j)>=2*max(j)]
    mc={c:0 for c in C}
    for c,p,rev in M:
        for j in spins:
            if any(j[i]!=j[p[i]] for i in range(3)): continue
            active=sum(j[i]<=q and p[i]==i for i in range(3))
            mc[c]+=(active-1)*parity(p)**sum(j)*(-1)**sum(n-j[i] for i in range(3) if rev[i])
    return [exact_div(sum(mc[c]*chi(p,c) for c in C),48) for p in C]

if __name__=='__main__':
    exceptions=[]
    for n in range(4,69):
        a,b=hc(n),matching(n)
        neg=[(p,x+y) for p,x,y in zip(C,a,b) if x+y<0]
        if neg: exceptions.append((n,neg,-sum(v*chi(p,identity) for p,v in neg)))
    assert [(n,t) for n,_,t in exceptions]==[(5,9),(6,5),(8,65),(10,5),(12,5),(24,1)]
    print('finite exceptions:',exceptions,flush=True)
    minima=[10**100]*4
    for n in range(69,549):
        vals=[hc(n+480*t) for t in range(5)]
        for i in range(11):
            v=[a[i] for a in vals]
            for j in range(4):
                minima[j]=min(minima[j],v[0]); v=[b-a for a,b in zip(v,v[1:])]
            assert v==[0],(n,i,v)
        if (n-68)%120==0: print('residues',n-68,'minima',minima,flush=True)
    assert minima==[49,54031,261305,234300],minima
    print('PASS: 65 finite character cases; 5280 tail polynomials; 21120 Newton coefficients.',flush=True)
