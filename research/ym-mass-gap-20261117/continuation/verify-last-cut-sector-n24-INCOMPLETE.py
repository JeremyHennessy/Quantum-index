from itertools import combinations, combinations_with_replacement as cwr, permutations, product
from collections import Counter
from functools import lru_cache
from math import isqrt, prod, factorial
import random,sys
n=24;K=6;P=int(sys.argv[1]);sizes=(3,2,1);nrows=int(sys.argv[2]) if len(sys.argv)>2 else 768
assert P>96 and all(P%j for j in range(2,isqrt(P)+1))
@lru_cache(None)
def group(d,w):
    if (n*d-w)%2:return ()
    return tuple(a for a in cwr(range(n+1),d) if sum(a)==(n*d-w)//2)
@lru_cache(None)
def weight_counts(d):return Counter(n*d-2*sum(a) for a in cwr(range(n+1),d))
@lru_cache(None)
def weights(s):
    out={0:1}
    for d in s:
        new=Counter()
        for x,a in out.items():
            for y,b in weight_counts(d).items():new[x+y]+=a*b
        out=new
    return out
def mult(s,k):return weights(s).get(k,0)-weights(s).get(k+2,0)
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
        if 0<=t<=n:o[tuple(sorted(x[:i]+(t,)+x[i+1:]))]+=n-j if down else j
    return tuple(o.items())
def gact(v,down=False):
    o={}
    for a,c in v.items():
        for b,k in groupact(a,down):add(o,b,c*k)
    return o
def act(v,down=False):
    o={}
    for x,c in v.items():
        for i,a in enumerate(x):
            for b,k in groupact(a,down):add(o,x[:i]+(b,)+x[i+1:],c*k)
    return o
@lru_cache(None)
def pure(d,k):
    src=group(d,k);tar=group(d,k+2);piv={};null=[]
    for a in src:
        v=gact({a:1});w={a:1}
        while v:
            h=min(v);c=v[h]
            if h not in piv:
                z=pow(c,-1,P);piv[h]=(scale(v,z),scale(w,z));break
            u,t=piv[h];axpy(v,u,-c);axpy(w,t,-c)
        if not v:assert not gact(w);null.append(w)
    assert len(piv)==len(tar) and len(null)==len(src)-len(tar)
    return null
@lru_cache(None)
def ladder(s,k,i):
    a=[highest(s,k)[i]]
    for j in range(1,k+1):
        a.append(act(a[-1],True));assert act(a[-1])==scale(a[-2],j*(k-j+1))
    assert not act(a[-1],True)
    return a
@lru_cache(None)
def highest(s,k):
    active=[i for i,d in enumerate(s) if d]
    if not active:return [{tuple(() for _ in s):1}] if k==0 else []
    if len(active)==1:
        i=active[0]
        return [{tuple(a if j==i else () for j in range(len(s))):c for a,c in v.items()} for v in pure(s[i],k)]
    # Separate the last group (at most two carriers), retaining the actual
    # monomial product of all other groups. Recursively CG-couple their irreps.
    i=active[-1];s1=s[:i]+(0,)+s[i+1:];s2=tuple(d if j==i else 0 for j,d in enumerate(s));out=[]
    for R in range(0,n*s[i]+1,2):
        if not mult(s2,R):continue
        for L in range(abs(R-k),min(n*sum(s1),R+k)+1,2):
            if not mult(s1,L):continue
            r=(L+R-k)//2
            if not 0<=r<=min(L,R):continue
            a,b=highest(s1,L),highest(s2,R)
            for j,l in product(range(len(a)),range(len(b))):
                U,V=ladder(s1,L,j),ladder(s2,R,l);w={};c=1
                for h in range(r+1):
                    for x,u in U[h].items():
                        for y,v in V[r-h].items():add(w,x[:i]+(y[i],)+x[i+1:],c*u*v)
                    if h<r:c=-c*(r-h)*(R-r+h+1)*pow((h+1)*(L-h),-1,P)%P
                assert w and not act(w);out.append(w)
    assert len(out)==mult(s,k),(s,k,len(out),mult(s,k))
    return out
# Independent subgroup character counts, separate from the image calculation.
S=tuple(range(6));pairs=tuple(combinations(S,2));triples=tuple(t for t in combinations(S,3) if 0 in t)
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
        for i in range(k+1):e[i]=d[i]+(e[i-l] if i>=l else 0)-(d[i-l*(n+1)] if i>=l*(n+1) else 0)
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
for u,v in product(permutations(range(3)),permutations(range(3,5))):
    g=u+v+(5,);tr=0
    for M in matchings:
        img=[tuple(g[i] for i in e) for e in M];canon=[tuple(sorted(e)) for e in img]
        if set(canon)!=set(M):continue
        p=[M.index(e) for e in canon];rev=[a>b for a,b in img]
        for j in spins:
            if any(j[i]!=j[p[i]] for i in range(3)):continue
            fixed=sum(j[i]<=3 and p[i]==i for i in range(3))
            tr+=(fixed-1)*(-1)**sum(n-j[i] for i in range(3) if rev[i])*sign(p)**sum(j)
    for i,z in enumerate((trmult(cycles(g,S),0),cuttrace(g,pairs),cuttrace(g,triples),tr)):traces[i]+=z
assert all(x%12==0 for x in traces)
ambient,cp,ct,matching=(x//12 for x in traces)
assert ambient==mult(sizes,0)
def other(s):return tuple(a-b for a,b in zip(sizes,s))
shapes=[('pair',[s for s in product(*(range(i+1) for i in sizes)) if sum(s)==2]),('triple',[s for s in product(*(range(i+1) for i in sizes)) if sum(s)==3 and s<other(s)])]
counts=Counter()
for typ,ss in shapes:
    for s in ss:
        for k in range(K+1):counts[typ]+=mult(s,k)*mult(other(s),k)
assert (counts['pair'],counts['triple'])==(cp,ct)
upper_pair=min(ambient,cp-matching);upper_full=min(ambient,cp+ct-matching)
print('COUNTS',P,ambient,dict(counts),matching,'ceilings',upper_pair,upper_full,flush=True)
# Stream the predetermined coordinate rows from the weight-zero basis.
N=weights(sizes)[0];indices=set(random.Random(20261204).sample(range(N),min(nrows,N)));rows=[];j=0
for a,b in product(cwr(range(n+1),3),cwr(range(n+1),2)):
    c=3*n-sum(a)-sum(b)
    if not 0<=c<=n:continue
    if j in indices:rows.append((a,b,(c,)))
    j+=1
assert j==N and len(rows)==len(indices)
@lru_cache(None)
def splits(a,d):
    out=set()
    for I in combinations(range(len(a)),d):
        I=set(I);x=tuple(a[i] for i in sorted(I));y=tuple(a[i] for i in range(len(a)) if i not in I);out.add((x,y))
    return tuple(sorted(out))
@lru_cache(None)
def partitions(s,k):
    out=[]
    for i,x in enumerate(rows):
        for z in product(*(splits(a,d) for a,d in zip(x,s))):
            u,v=map(tuple,zip(*z));w=sum(s)*n-2*sum(map(sum,u));l=(k-w)//2
            if k-w==2*l and 0<=l<=k:out.append((i,u,v,(-1)**l,l))
    return out
def cup(U,V,k,s):
    o={}
    for i,u,v,sg,l in partitions(s,k):add(o,i,sg*U[l].get(u,0)*V[k-l].get(v,0))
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
    for s in ss:
        t=other(s)
        for k in range(K+1):
            a,b=mult(s,k),mult(t,k)
            if not a*b:continue
            for i,j in product(range(a),range(b)):
                rank.insert(cup(ladder(s,k,i),ladder(t,k,j),k,s));columns+=1
            print(typ,s,k,a*b,len(rank.piv),flush=True)
    if typ=='pair':pairrank=len(rank.piv)
print('RESULT',P,ambient,dict(counts),matching,'pairrank',pairrank,'fullrank',len(rank.piv),'columns',columns,'rows',len(rows),'ambientrows',N,flush=True)
assert columns==cp+ct and pairrank<=upper_pair and len(rank.piv)<=upper_full
