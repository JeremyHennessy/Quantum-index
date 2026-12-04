from itertools import combinations, product
from collections import Counter
from functools import lru_cache
from math import isqrt
P=65521; n=24; K=6
assert all(P%j for j in range(2,isqrt(P)+1))
# Coordinates: (unmarked wedge indices, marked index; -1 if none).
@lru_cache(None)
def basis(d,s,k):
    target=((d+s)*n-k)
    if target%2:return ()
    target//=2
    if s:return tuple((a,target-sum(a)) for a in combinations(range(n+1),d) if 0<=target-sum(a)<=n)
    return tuple((a,-1) for a in combinations(range(n+1),d) if sum(a)==target)
def mult(d,s,k):return len(basis(d,s,k))-len(basis(d,s,k+2))
def add(o,k,v):
    z=(o.get(k,0)+v)%P
    if z:o[k]=z
    else:o.pop(k,None)
def axpy(o,v,c):
    for k,x in v.items():add(o,k,c*x)
def scale(v,c):return {k:x*c%P for k,x in v.items() if x*c%P}
@lru_cache(None)
def action(a,down):
    x,z=a; step=1 if down else -1; out=[]
    if z>=0 and 0<=z+step<=n:
        out.append(((x,z+step),n-z if down else z))
    for i,j in enumerate(x):
        t=j+step
        if not 0<=t<=n or t in x:continue
        out.append(((x[:i]+(t,)+x[i+1:],z),n-j if down else j))
    return tuple(out)
def act(v,down=False):
    o={}
    for a,c in v.items():
        for b,k in action(a,down):add(o,b,c*k)
    return o
@lru_cache(None)
def highest(d,s,k):
    if s:
        # Couple each wedge highest vector to the marked V_n. A CG highest
        # vector with output k has r=(L+n-k)/2 lowering operations in total.
        out=[]
        for L in range(abs(n-k),n+k+1,2):
            r=(L+n-k)//2
            if not 0<=r<=min(L,n):continue
            for v in highest(d,0,L):
                A=[v]
                for i in range(r):A.append(act(A[-1],True))
                w={};c=1
                for i in range(r+1):
                    j=r-i
                    # F^j v_0=n!/(n-j)! v_j in the monomial basis.
                    z=1
                    for t in range(j):z=z*(n-t)%P
                    for (x,mark),a in A[i].items():
                        assert mark==-1
                        add(w,(x,j),c*z*a)
                    if i<r:c=-c*(r-i)*(n-r+i+1)*pow((i+1)*(L-i),-1,P)%P
                assert w and not act(w)
                out.append(w)
        assert len(out)==mult(d,s,k)
        print('CG highest',d,s,k,'nullity',len(out),'support',sum(map(len,out)),flush=True)
        return out
    src=basis(d,s,k); tar=basis(d,s,k+2); piv={}; null=[]
    # Each eliminated column includes its preimage. Nonpivot columns have
    # distinct free indices and therefore give a nullspace basis.
    for j,a in enumerate(src):
        v=act({a:1}); w={a:1}
        while v:
            h=min(v); c=v[h]
            if h not in piv:
                z=pow(c,-1,P);piv[h]=(scale(v,z),scale(w,z));break
            u,t=piv[h];axpy(v,u,-c);axpy(w,t,-c)
        if not v:
            assert not act(w);null.append(w)
    assert len(piv)==len(tar) and len(null)==len(src)-len(tar)
    print('highest',d,s,k,'rows',len(tar),'cols',len(src),'nullity',len(null),'support',sum(map(len,null)),flush=True)
    return null
def ladder(v,k):
    a=[v]
    for i in range(1,k+1):
        a.append(act(a[-1],True));assert act(a[-1])==scale(a[-2],i*(k-i+1))
    assert not act(a[-1],True)
    return a
# Extract exact coefficient rows of each image instead of expanding the entire
# exterior tensor. Restriction can only LOWER rank. Seed fixes the row set.
import random,sys
if len(sys.argv)>1:P=int(sys.argv[1]);assert all(P%j for j in range(2,isqrt(P)+1))
rows=tuple(sorted(random.Random(20261204).sample(list(basis(5,1,0)),256)))
@lru_cache(None)
def partitions(d,s):
    out=[]
    for i,(x,z) in enumerate(rows):
        for a in combinations(x,d):
            b=tuple(j for j in x if j not in a)
            sign=(-1)**sum(i>j for i in a for j in b)
            out.append((i,(a,z if s else -1),(b,-1 if s else z),sign))
    return out
def cup(A,B,k,d,s):
    o={}
    for i,x,y,sign in partitions(d,s):
        c=sum((-1)**l*A[l].get(x,0)*B[k-l].get(y,0) for l in range(k+1))
        add(o,i,sign*c)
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
# S5 sign, marked carrier kept separately. Each cut orbit representative
# maps to the wedge of all five unmarked factors and the marked factor.
counts=Counter(); rank=Rank(); ambient=mult(5,1,0)
for typ,shapes in [('pair',[(1,1,4,0),(2,0,3,1)]),('triple',[(2,1,3,0)])]:
    for d,s,e,t in shapes:
        for k in range(K+1):
            a,b=mult(d,s,k),mult(e,t,k)
            counts[typ]+=a*b
            if not a*b:continue
            A=[ladder(x,k) for x in highest(d,s,k)];B=[ladder(x,k) for x in highest(e,t,k)]
            for x,y in product(A,B):rank.insert(cup(x,y,k,d,s))
            print('image',typ,(d,s,e,t),k,'count',a*b,'rank',len(rank.piv),flush=True)
    if typ=='pair':pairrank=len(rank.piv)
q=K//2; matching=0
for a in range(n+1):
    for b in range(1,n+1,2):
        for c in range(b,n+1,2):
            if not abs(a-b)<=c<=a+b:continue
            r=sum(j<=q for j in (a,b,c))
            if r<2:continue
            matching+=r-1 if b<c else int(b<=q) if a%2 else int(a<=q)+int(b<=q)-1
print('RESULT',ambient,dict(counts),matching,'pairrank',pairrank,'fullrank',len(rank.piv),flush=True)
assert (ambient,counts['pair'],counts['triple'],matching)==(55,53,10,15)
assert pairrank<=38 and len(rank.piv)<=47
