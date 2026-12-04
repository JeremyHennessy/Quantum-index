from itertools import product
from functools import lru_cache
from collections import Counter
from math import comb,isqrt
from random import Random
import sys
P=int(sys.argv[1]) if len(sys.argv)>1 else 1009
assert all(P%j for j in range(2,isqrt(P)+1))
BASE=128
@lru_cache(None)
def diagrams(degs,cut=None,K=None):
    out=[]; N=len(degs)
    def rec(i,stack,edge):
        if i==N:
            if not stack:out.append(tuple(sorted(Counter(edge).items())))
            return
        n=degs[i]
        for r in range(min(n,len(stack))+1):
            closes=tuple((j,i) for j in (stack[-r:] if r else ()))
            new=stack[:len(stack)-r]+(i,)*(n-r)
            if len(new)>sum(degs[i+1:]):continue
            if cut is not None and i+1==cut and len(new)>K:continue
            rec(i+1,new,edge+closes)
    rec(0,(),());return out

def expand(d,labels,points):
    f={0:1}; factors=[]
    for (i,j),m in d:
        i,j=labels[i],labels[j];a,b=points[i],points[j]
        if a=='z' and b=='z':
            terms=[(r*BASE**i+(m-r)*BASE**j,(-1)**r*comb(m,r)%P) for r in range(m+1)]
        elif a==b:return {}
        elif a=='z' and b=='down':terms=[(0,1)]
        elif a=='down' and b=='z':terms=[(0,(-1)**m%P)]
        elif a=='up' and b=='z':terms=[(m*BASE**j,1)]
        elif a=='z' and b=='up':terms=[(m*BASE**i,(-1)**m%P)]
        elif a=='up' and b=='down':terms=[(0,1)]
        elif a=='down' and b=='up':terms=[(0,(-1)**m%P)]
        else:raise ValueError((a,b))
        factors.append(terms)
    for terms in sorted(factors,key=len):
        z={}
        for i,u in f.items():
            for j,v in terms:z[i+j]=(z.get(i+j,0)+u*v)%P
        f={i:v for i,v in z.items() if v}
    return f

def decode(t,d):
    a=[]
    for _ in range(d):a.append(t%BASE);t//=BASE
    assert t==0
    return a

def rank(columns):
    piv={}
    for v in columns:
        v=v.copy()
        for j,u in piv.items():
            c=v.get(j,0)
            if c:
                for i,b in u.items():
                    z=(v.get(i,0)-c*b)%P
                    if z:v[i]=z
                    else:v.pop(i,None)
        if v:
            j=min(v);a=pow(v[j],-1,P);piv[j]={i:x*a%P for i,x in v.items()}
    return len(piv)

def derivative_sum(f,d):
    out=Counter()
    for t,c in f.items():
        for i,e in enumerate(decode(t,d)):
            if e:out[t-BASE**i]+=c*e
    return {t:v%P for t,v in out.items() if v%P}

def keep(f,d,delta):return {t:c for t,c in f.items() if min(decode(t,d))>=delta}

# Actual four-carrier invariant bases, with highest and opposite endpoint
# specializations. Verify the derivative injection at each admitted label.
count=0
for n in (16,17,20,24,25,32,33,40):
    K=n//4;q=K//2;delta=q+1
    for k in range(n%2,K+1,2):
        L=(3*n-k)//2;b=(n-k)//2;s=(n+k)//2
        assert b>=2*delta and L-1>n+2*q
        ds=diagrams((n,n,n,k));assert len(ds)==k+1
        A=[expand(d,(0,1,2,3),('z','z','z','down')) for d in ds]
        B=[expand(d,(0,1,2,3),('z','z','down','up')) for d in ds]
        assert all(not derivative_sum(f,3) and all(sum(decode(t,3))==L for t in f) for f in A)
        assert all(all(sum(decode(t,2))==s for t in f) for f in B)
        for f in B:
            for r in range(b):
                assert sum(c*comb(t%BASE,r) for t,c in f.items() if t%BASE>=r)%P==0
        assert rank([keep(f,3,delta) for f in A])==k+1
        assert rank([keep(f,2,delta) for f in B])==k+1
        count+=1
    print('local highest and endpoint injections',n,'cutoff',K,flush=True)
# Direct rank of two triple-range images after the common star-killing derivative.
# Row restriction can only lower rank. Factorial row rescaling is invertible mod P.
for n in (16,17,24):
    K=n//4;k=K-((K-n)%2);delta=K//2+1;s=(n+k)//2
    R=comb(k+3,3);ds=diagrams((n,)*6,3,K);assert len(ds)==R
    rows=[]
    for a in product(range(delta,n+1),repeat=4):
        e=2*n-sum(a)
        if delta<=e<=n and (a[0]+a[1]<=s or a[2]+a[3]<=s):rows.append(sum(x*BASE**i for i,x in enumerate(a+(e,))))
    rr=set(Random(20261204).sample(rows,min(1200,len(rows))))
    cols=[];points=('z',)*5+('down',)
    for outside in ((0,1),(2,3)):
        A=tuple(i for i in range(5) if i not in outside);order=A+outside+(5,)
        for d in ds:
            f=expand(d,order,points)
            assert all(sum(decode(t,5))==2*n and sum(decode(t,5)[i] for i in outside)<=s for t in f)
            cols.append({t:v for t,v in f.items() if t in rr})
        r=rank(cols)
        print('mixed triple image',n,outside,'rank',r,'expected',len(cols),'rows',len(rr),flush=True)
        assert r==len(cols)
print('PASS',P,'local label cases',count,'full two-triple cases',3,flush=True)
