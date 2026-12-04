from itertools import combinations, combinations_with_replacement, permutations, product
from collections import Counter
from functools import lru_cache
from math import isqrt
import random,sys
n=24; K=6; P=int(sys.argv[1]) if len(sys.argv)>1 else 65521
ALT=int(sys.argv[2]) if len(sys.argv)>2 else 0
assert all(P%j for j in range(2,isqrt(P)+1))
choose=combinations if ALT else combinations_with_replacement
@lru_cache(None)
def group(d,w):
    if (n*d-w)%2:return ()
    return tuple(a for a in choose(range(n+1),d) if sum(a)==(n*d-w)//2)
@lru_cache(None)
def basis(d,s,w):
    if (n*(d+s)-w)%2:return ()
    total=(n*(d+s)-w)//2;by={}
    for y in choose(range(n+1),s):by.setdefault(sum(y),[]).append(y)
    return tuple((x,y) for x in choose(range(n+1),d) for y in by.get(total-sum(x),[]))
def mult(d,s,k):return len(basis(d,s,k))-len(basis(d,s,k+2))
def add(o,k,v):
    z=(o.get(k,0)+v)%P
    if z:o[k]=z
    else:o.pop(k,None)
def axpy(o,v,c):
    for k,x in v.items():add(o,k,c*x)
def scale(v,c):return {k:x*c%P for k,x in v.items() if x*c%P}
@lru_cache(None)
def groupact(x,down):
    o=Counter();step=1 if down else -1
    for i,j in enumerate(x):
        t=j+step
        if not 0<=t<=n or ALT and t in x:continue
        a=tuple(sorted(x[:i]+(t,)+x[i+1:]))
        o[a]+=n-j if down else j
    return tuple(o.items())
def gact(v,down=False):
    o={}
    for a,c in v.items():
        for b,k in groupact(a,down):add(o,b,c*k)
    return o
def act(v,down=False):
    o={}
    for (x,y),c in v.items():
        for a,k in groupact(x,down):add(o,(a,y),c*k)
        for b,k in groupact(y,down):add(o,(x,b),c*k)
    return o
@lru_cache(None)
def pure(d,k):
    src=group(d,k);tar=group(d,k+2);piv={};null=[]
    for a in src:
        v=gact({a:1});w={a:1}
        while v:
            h=min(v); c=v[h]
            if h not in piv:
                z=pow(c,-1,P);piv[h]=(scale(v,z),scale(w,z));break
            u,t=piv[h];axpy(v,u,-c);axpy(w,t,-c)
        if not v:assert not gact(w);null.append(w)
    assert len(piv)==len(tar) and len(null)==len(src)-len(tar)
    return null
@lru_cache(None)
def purelad(d,k,i):
    a=[pure(d,k)[i]]
    for j in range(1,k+1):
        a.append(gact(a[-1],True));assert gact(a[-1])==scale(a[-2],j*(k-j+1))
    assert not gact(a[-1],True)
    return a
@lru_cache(None)
def highest(d,s,k):
    out=[]
    for L in range(0,d*n+1,2):
        for R in range(abs(L-k),min(s*n,L+k)+1,2):
            r=(L+R-k)//2
            if not 0<=r<=min(L,R):continue
            a,b=pure(d,L),pure(s,R)
            for j,l in product(range(len(a)),range(len(b))):
                A,B=purelad(d,L,j),purelad(s,R,l);w={};c=1
                for i in range(r+1):
                    for x,u in A[i].items():
                        for y,v in B[r-i].items():add(w,(x,y),c*u*v)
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
# Character average for the matching module, independent of coefficient minors.
S=tuple(range(6)); pairs=tuple(combinations(S,2))
matchings=[M for M in combinations(pairs,3) if len(set(sum(M,())))==6]
def sign(p):return (-1)**sum(x>y for i,x in enumerate(p) for y in p[i+1:])
spins=[v for v in product(range(7),repeat=3) if sum(j<=3 for j in v)>=2 and 2*max(v)<=sum(v)]
trace_sum=0
for u,v in product(permutations(range(4)),permutations(range(4,6))):
    g=u+v; tr=0
    for M in matchings:
        img=[tuple(g[i] for i in e) for e in M];canon=[tuple(sorted(e)) for e in img]
        if set(canon)!=set(M):continue
        p=[M.index(e) for e in canon];rev=[a>b for a,b in img]
        for j in spins:
            if any(j[i]!=j[p[i]] for i in range(3)):continue
            fixed=sum(j[i]<=3 and p[i]==i for i in range(3))
            tr+=(fixed-1)*(-1)**sum(n-j[i] for i in range(3) if rev[i])*sign(p)**sum(j)
    trace_sum+=tr*(sign(g) if ALT else 1)
assert trace_sum%48==0
matching=trace_sum//48;ambient=mult(4,2,0)
shapes=[('pair',[(0,2),(1,1),(2,0)]),('triple',[(1,2),(2,1)])]
counts=Counter()
for typ,ss in shapes:
    for d,s in ss:
        for k in range(K+1):
            a,b=mult(d,s,k),mult(4-d,2-s,k)
            counts[typ]+=a*(a+(-1 if ALT else 1))//2 if (d,s)==(2,1) and typ=='triple' else a*b
print('counts',ALT,ambient,dict(counts),matching,'ceilings',min(ambient,counts['pair']-matching),min(ambient,sum(counts.values())-matching-ALT),flush=True)
rows=tuple(sorted(random.Random(20261204).sample(list(basis(4,2,0)),min(512,len(basis(4,2,0))))))
@lru_cache(None)
def splits(a,d):
    out=set()
    for I in combinations(range(len(a)),d):
        I=set(I);x=tuple(a[i] for i in sorted(I));y=tuple(a[i] for i in range(len(a)) if i not in I)
        sg=(-1)**sum(i>j for i in I for j in range(len(a)) if j not in I) if ALT else 1
        out.add((x,y,sg))
    return tuple(sorted(out))
@lru_cache(None)
def partitions(d,s):
    return tuple((i,(a,b),(c,e),sg*tg) for i,(x,y) in enumerate(rows) for a,c,sg in splits(x,d) for b,e,tg in splits(y,s))
def cup(A,B,k,d,s):
    o={}
    for i,x,y,sg in partitions(d,s):
        c=sum((-1)**l*A[l].get(x,0)*B[k-l].get(y,0) for l in range(k+1));add(o,i,sg*c)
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
        e,t=4-d,2-s
        for k in range(K+1):
            a,b=mult(d,s,k),mult(e,t,k)
            if not a*b:continue
            same=typ=='triple' and (d,s)==(2,1);c=0
            for i in range(a):
                for j in range(i+(1 if ALT else 0) if same else 0,b):
                    rank.insert(cup(ladder(d,s,k,i),ladder(e,t,k,j),k,d,s));c+=1
            columns+=c
            print(typ,(d,s),k,c,len(rank.piv),flush=True)
    if typ=='pair':pairrank=len(rank.piv)
print('RESULT',P,ALT,ambient,dict(counts),matching,'pairrank',pairrank,'fullrank',len(rank.piv),'columns',columns,'rows',len(rows),'ambientrows',len(basis(4,2,0)),flush=True)
assert columns==sum(counts.values())
assert pairrank<=min(ambient,counts['pair']-matching) and len(rank.piv)<=min(ambient,sum(counts.values())-matching-ALT)
