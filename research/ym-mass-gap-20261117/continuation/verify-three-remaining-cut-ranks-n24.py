from itertools import combinations, combinations_with_replacement, permutations, product
from collections import Counter
from functools import lru_cache
from math import isqrt, factorial
import random,sys
n=24; K=6; P=int(sys.argv[1]); G=int(sys.argv[2]); A=int(sys.argv[3]); B=int(sys.argv[4]); H=6-G
assert all(P%j for j in range(2,isqrt(P)+1))
assert (G,A,B) in [(3,0,0),(3,1,1),(4,1,0)]
def choose(alt):return combinations if alt else combinations_with_replacement
@lru_cache(None)
def group(alt,d,w):
    if (n*d-w)%2:return ()
    return tuple(a for a in choose(alt)(range(n+1),d) if sum(a)==(n*d-w)//2)
@lru_cache(None)
def basis(d,s,w):
    if (n*(d+s)-w)%2:return ()
    total=(n*(d+s)-w)//2;by={}
    for y in choose(B)(range(n+1),s):by.setdefault(sum(y),[]).append(y)
    return tuple((x,y) for x in choose(A)(range(n+1),d) for y in by.get(total-sum(x),[]))
def mult(d,s,k):return len(basis(d,s,k))-len(basis(d,s,k+2))
def add(o,k,v):
    z=(o.get(k,0)+v)%P
    if z:o[k]=z
    else:o.pop(k,None)
def axpy(o,v,c):
    for k,x in v.items():add(o,k,c*x)
def scale(v,c):return {k:x*c%P for k,x in v.items() if x*c%P}
@lru_cache(None)
def groupact(alt,x,down):
    o=Counter();step=1 if down else -1
    for i,j in enumerate(x):
        t=j+step
        if not 0<=t<=n or alt and t in x:continue
        a=tuple(sorted(x[:i]+(t,)+x[i+1:]))
        o[a]+=n-j if down else j
    return tuple(o.items())
def gact(alt,v,down=False):
    o={}
    for a,c in v.items():
        for b,k in groupact(alt,a,down):add(o,b,c*k)
    return o
def act(v,down=False):
    o={}
    for (x,y),c in v.items():
        for a,k in groupact(A,x,down):add(o,(a,y),c*k)
        for b,k in groupact(B,y,down):add(o,(x,b),c*k)
    return o
@lru_cache(None)
def pure(alt,d,k):
    src=group(alt,d,k);tar=group(alt,d,k+2);piv={};null=[]
    for a in src:
        v=gact(alt,{a:1});w={a:1}
        while v:
            h=min(v); c=v[h]
            if h not in piv:
                z=pow(c,-1,P);piv[h]=(scale(v,z),scale(w,z));break
            u,t=piv[h];axpy(v,u,-c);axpy(w,t,-c)
        if not v:assert not gact(alt,w);null.append(w)
    assert len(piv)==len(tar) and len(null)==len(src)-len(tar)
    return null
@lru_cache(None)
def purelad(alt,d,k,i):
    a=[pure(alt,d,k)[i]]
    for j in range(1,k+1):
        a.append(gact(alt,a[-1],True));assert gact(alt,a[-1])==scale(a[-2],j*(k-j+1))
    assert not gact(alt,a[-1],True)
    return a
@lru_cache(None)
def highest(d,s,k):
    out=[]
    for L in range(0,d*n+1,2):
        for R in range(abs(L-k),min(s*n,L+k)+1,2):
            r=(L+R-k)//2
            if not 0<=r<=min(L,R):continue
            a,b=pure(A,d,L),pure(B,s,R)
            for j,l in product(range(len(a)),range(len(b))):
                U,V=purelad(A,d,L,j),purelad(B,s,R,l);w={};c=1
                for i in range(r+1):
                    for x,u in U[i].items():
                        for y,v in V[r-i].items():add(w,(x,y),c*u*v)
                    if i<r:c=-c*(r-i)*(R-r+i+1)*pow((i+1)*(L-i),-1,P)%P
                assert w and not act(w);out.append(w)
    assert len(out)==mult(d,s,k),(d,s,k,len(out),mult(d,s,k))
    return out
@lru_cache(None)
def ladder(d,s,k,i):
    a=[highest(d,s,k)[i]]
    for j in range(1,k+1):
        a.append(act(a[-1],True));assert act(a[-1])==scale(a[-2],j*(k-j+1))
    assert not act(a[-1],True)
    return a
# Independent exact subgroup character ceilings.
S=tuple(range(6)); pairs=tuple(combinations(S,2)); triples=tuple(t for t in combinations(S,3) if 0 in t)
matchings=[M for M in combinations(pairs,3) if len(set(sum(M,())))==6]
def sign(p):return (-1)**sum(x>y for i,x in enumerate(p) for y in p[i+1:])
spins=[v for v in product(range(7),repeat=3) if sum(j<=3 for j in v)>=2 and 2*max(v)<=sum(v)]
def cycles(g,L):
    Q=set(L);out=[]
    while Q:
        i=next(iter(Q));j=i;l=0
        while True:
            Q.remove(j);j=g[j];l+=1
            if j==i:break
        out.append(l)
    return tuple(sorted(out))
@lru_cache(None)
def weight(c,k):
    if k<0:return 0
    d=[1]+[0]*k
    for l in c:
        e=[0]*(k+1)
        for i in range(k+1):
            e[i]=d[i]+(e[i-l] if i>=l else 0)-(d[i-l*(n+1)] if i>=l*(n+1) else 0)
        d=e
    return d[k]
def trmult(c,k):
    w=n*sum(c)-k
    return 0 if w%2 else weight(c,w//2)-weight(c,w//2-1)
def cuttrace(g,cuts):
    tr=0
    for X in cuts:
        Y=tuple(i for i in S if i not in X);im={g[i] for i in X}
        if im==set(X):tr+=sum(trmult(cycles(g,X),k)*trmult(cycles(g,Y),k) for k in range(K+1))
        elif len(X)==3 and im==set(Y):
            g2=tuple(g[g[i]] for i in S);tr+=sum((-1)**k*trmult(cycles(g2,X),k) for k in range(K+1))
    return tr
traces=[0]*4
for u,v in product(permutations(range(G)),permutations(range(G,6))):
    g=u+v; tr=0
    for M in matchings:
        img=[tuple(g[i] for i in e) for e in M];canon=[tuple(sorted(e)) for e in img]
        if set(canon)!=set(M):continue
        p=[M.index(e) for e in canon];rev=[a>b for a,b in img]
        for j in spins:
            if any(j[i]!=j[p[i]] for i in range(3)):continue
            fixed=sum(j[i]<=3 and p[i]==i for i in range(3))
            tr+=(fixed-1)*(-1)**sum(n-j[i] for i in range(3) if rev[i])*sign(p)**sum(j)
    sg=sign(u)**A*sign(v)**B
    for i,z in enumerate((trmult(cycles(g,S),0),cuttrace(g,pairs),cuttrace(g,triples),tr)):traces[i]+=sg*z
order=factorial(G)*factorial(H);assert all(x%order==0 for x in traces)
ambient,cp,ct,matching=(x//order for x in traces)
assert ambient==mult(G,H,0)
shapes=[('pair',[(d,2-d) for d in range(3)]),('triple',[(d,3-d) for d in range(4) if 0<=3-d<=H and d<=G and (d,3-d)<=(G-d,H-3+d)])]
counts=Counter()
for typ,ss in shapes:
    for d,s in ss:
        for k in range(K+1):
            a,b=mult(d,s,k),mult(G-d,H-s,k)
            swap=2*d==G and 2*s==H
            sym=(-1)**(A*d+B*s+k)
            counts[typ]+=a*(a+sym)//2 if swap else a*b
assert (counts['pair'],counts['triple'])==(cp,ct)
upper_pair=min(ambient,cp-matching);upper_full=min(ambient,cp+ct-matching-int(A==B==1))
print('COUNTS',P,G,A,B,ambient,dict(counts),matching,'ceilings',upper_pair,upper_full,flush=True)
rows=tuple(sorted(random.Random(20261204).sample(list(basis(G,H,0)),min(512,len(basis(G,H,0))))))
@lru_cache(None)
def splits(alt,a,d):
    out=set()
    for I in combinations(range(len(a)),d):
        I=set(I);x=tuple(a[i] for i in sorted(I));y=tuple(a[i] for i in range(len(a)) if i not in I)
        sg=(-1)**sum(i>j for i in I for j in range(len(a)) if j not in I) if alt else 1
        out.add((x,y,sg))
    return tuple(sorted(out))
@lru_cache(None)
def partitions(d,s,k):
    out=[]
    for i,(x,y) in enumerate(rows):
        for a,c,sg in splits(A,x,d):
            for b,e,tg in splits(B,y,s):
                w=(d+s)*n-2*(sum(a)+sum(b));l=(k-w)//2
                if k-w==2*l and 0<=l<=k:out.append((i,(a,b),(c,e),sg*tg*(-1)**l,l))
    return out
def cup(U,V,k,d,s):
    o={}
    for i,x,y,sg,l in partitions(d,s,k):add(o,i,sg*U[l].get(x,0)*V[k-l].get(y,0))
    return o
class Rank:
    def __init__(self):self.piv={}
    def insert(self,v):
        v=v.copy()
        for h,u in self.piv.items():
            if h in v:axpy(v,u,-v[h])
        if v:
            h=min(v);self.piv[h]=scale(v,pow(v[h],-1,P))
        return len(self.piv)
rank=Rank();columns=0
for typ,ss in shapes:
    for d,s in ss:
        e,t=G-d,H-s
        for k in range(K+1):
            a,b=mult(d,s,k),mult(e,t,k)
            if not a*b:continue
            swap=(d,s)==(e,t);sym=(-1)**(A*d+B*s+k);c=0
            for i in range(a):
                for j in range(i+int(sym<0) if swap else 0,b):
                    rank.insert(cup(ladder(d,s,k,i),ladder(e,t,k,j),k,d,s));c+=1
            columns+=c
            print(typ,(d,s),k,c,len(rank.piv),flush=True)
    if typ=='pair':pairrank=len(rank.piv)
print('RESULT',P,G,A,B,ambient,dict(counts),matching,'pairrank',pairrank,'fullrank',len(rank.piv),'columns',columns,'rows',len(rows),'ambientrows',len(basis(G,H,0)),flush=True)
assert columns==cp+ct
assert pairrank<=upper_pair and len(rank.piv)<=upper_full
