from fractions import Fraction as Q
from itertools import product, combinations
from collections import Counter
from math import exp,cosh,log
import random,sys
import numpy as np
from scipy.linalg import expm
import scipy
C=Counter(); rng=random.Random(20261204)
# Exact weighted double-commutator identity on finite-range signed PSD forms.
# H is graph-incidence Gram plus diagonal nonnegative terms; signs vary.
for n,seed in product((5,8,11,17),range(24)):
    H=[[Q(0) for j in range(n)] for i in range(n)]
    for i in range(n):
        j=(i+1)%n; k=Q(rng.randint(1,9),5); sg=rng.choice((-1,1))
        H[i][i]+=k; H[j][j]+=k; H[i][j]-=sg*k; H[j][i]-=sg*k
        H[i][i]+=Q(rng.randint(0,3),7)
    r=[min(i,n-i) for i in range(n)]; z=Q(3,2) if seed%2 else Q(5,4)
    W=[z**d for d in r]; v=[Q(rng.randint(-9,9),7) for i in range(n)]; u=[a*b for a,b in zip(W,v)]
    dot=lambda a,b:sum(a[i]*H[i][j]*b[j] for i in range(n) for j in range(n))
    err=sum((W[i]-W[j])**2*v[i]*H[i][j]*v[j] for i in range(n) for j in range(n))/2
    assert dot([a*a*b for a,b in zip(W,v)],v)==dot(u,u)+err
    C['exact weighted form identities']+=1
    B=max(sum(abs(H[i][j]) for j in range(n) if j!=i) for i in range(n))
    cost=(z+1/z-2)*B*sum(x*x for x in u)/2
    assert abs(err)<=cost and dot(u,u)>=0
    C['exact weighted interaction bounds']+=1
    # Independent exponential matrix comparison at time, not a Wilson sample.
    HH=np.array(H,dtype=float); f=np.zeros(n);f[0]=1
    for t in (.01,.2,1.,3.):
        out=expm(-t*HH)@f
        rhs=exp(t*float(B)*(cosh(log(float(z)))-1))
        assert np.linalg.norm(np.array(W,dtype=float)*out)<=rhs+1e-12
        C['numerical semigroup norm comparisons']+=1
# Periodic plaquette incidence: exactly 6 faces per link, 18 mixed incidences.
for sides in ((4,4,4,4),(5,6,5,4),(6,5,4,5)):
    X=list(product(*(range(s) for s in sides)))
    def sh(x,d):return tuple((v+(k==d))%sides[k] for k,v in enumerate(x))
    inc=Counter(); mixed=Counter()
    for x in X:
        for i,j in combinations(range(4),2):
            p=((x,i),(sh(x,i),j),(sh(x,j),i),(x,j));assert len(set(p))==4
            for e in p:inc[e]+=1;mixed[e]+=len(p)-1
    assert all(inc[e]==6 and mixed[e]==18 for e in inc)
    C['exact Wilson link incidence checks']+=len(inc)
# Mixed partial per plaquette, including inverse orientations, exact integer
# quaternion words with all factors and unit generators. Scale factors 5.
def mul(a,b):
    w,x,y,z=a;W,X,Y,Z=b;return (w*W-x*X-y*Y-z*Z,w*X+x*W+y*Z-z*Y,w*Y-x*Z+y*W+z*X,w*Z+x*Y-y*X+z*W)
def conj(q):return (q[0],-q[1],-q[2],-q[3])
def word(qs):
    a=(1,0,0,0)
    for q in qs:a=mul(a,q)
    return a
U=[]
for i,j in combinations(range(4),2):
    for s,t in product((-1,1),repeat=2):
        q=[0]*4;q[i]=3*s;q[j]=4*t;U.append(tuple(q))
E=[tuple(int(i==j) for i in range(4)) for j in range(1,4)]
for seed,(i,j),ki,kj in product(range(20),combinations(range(4),2),range(3),range(3)):
    a=[rng.choice(U) for _ in range(4)]
    b=[mul(E[ki],a[i]),mul(E[kj],a[j])]
    w=a.copy();w[i]=b[0];w[j]=b[1];w=[conj(q) if k in (2,3) else q for k,q in enumerate(w)]
    v=word(w)
    assert sum(x*x for x in v)==5**8 and abs(v[0])<=5**4
    C['exact mixed plaquette derivative checks']+=1
# Exact algebra for normalized low band horizontal obstruction in spectral toy
# H1[d f]=lambda df; diagonal comparison D>=c ||df||² (nonphysical control).
for l,norm,D in product((Q(1,100),Q(1,20),Q(1,2)),(Q(1,7),Q(2),Q(11)),(Q(11,6),Q(4),Q(8))):
    HH=l*norm; DD=D*norm; CC=HH-DD
    assert -1<=CC/DD<=-1+Q(6,11)*l
    C['exact normalized Rayleigh checks']+=1
# Check weighted clock scaling and error factors; numerical arithmetic only.
for d,b,k in product((20,100,1000,10000),(1.,4.,16.),(2.,8.,16.)):
    a=1/d; alpha=k*log(d)/d
    if alpha>1:continue
    t=d/(36*b*alpha)
    assert -alpha*d+18*b*(cosh(alpha)-1)*t<=-alpha*d/2+1e-12
    C['numerical clock inequalities']+=1
print('versions',sys.version.split()[0],np.__version__,scipy.__version__)
for k,v in C.items():print(k,v)
print('exact total',sum(v for k,v in C.items() if k.startswith('exact')),'numerical total',sum(v for k,v in C.items() if k.startswith('numerical')))
