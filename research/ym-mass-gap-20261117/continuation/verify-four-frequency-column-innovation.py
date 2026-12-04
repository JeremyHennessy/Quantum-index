from fractions import Fraction as Q
from itertools import product, combinations
from collections import Counter
from math import prod
import mpmath as mp
import sys

checks=Counter()
# Polynomial T_n(x), exact rational monomial coefficients.
def add(a,b):
    z=[Q(0)]*max(len(a),len(b))
    for i,x in enumerate(a):z[i]+=x
    for i,x in enumerate(b):z[i]+=x
    return z

def deriv(a):return [i*a[i] for i in range(1,len(a))] or [Q(0)]
def ev(a,x):
    z=Q(0)
    for c in reversed(a):z=z*x+c
    return z

def dd(values,nodes):
    return sum(v/prod(x-y for j,y in enumerate(nodes) if j!=i) for i,(x,v) in enumerate(zip(nodes,values)))
T=[[Q(1)],[Q(0),Q(1)]]
for n in range(2,65):T.append(add([Q(0)]+[2*x for x in T[-1]],[-x for x in T[-2]]))
for n,a in enumerate(T):
    D=deriv(deriv(deriv(a)))
    limit=Q(n*n*(n*n-1)*(n*n-4),15) if n>=3 else Q(0)
    assert ev(D,Q(1))==limit
    checks['exact endpoint derivatives']+=1
    for x in (Q(-1),Q(-7,8),Q(-1,2),Q(0),Q(1,3),Q(4,5),Q(1)):
        assert abs(ev(D,x))<=limit
        checks['exact derivative envelopes']+=1
    for nodes in ((Q(1),Q(2),Q(3),Q(4)),(Q(0),Q(1,100),Q(1,10),Q(1)),(Q(1,10),Q(101,1000),Q(102,1000),Q(103,1000))):
        v=-dd([ev(a,1-x/2) for x in nodes],nodes)
        assert abs(v)<=limit/48
        if n<3:assert v==0
        if n==3:assert v==Q(1,2)
        checks['exact divided difference envelopes']+=1
# Exact period reflection with rational cosine nodes at periods divisible by 12.
for M in (12,24,36,48,60):
    nodes=tuple(map(Q,(1,2,3,4)))
    weights=[-dd([ev(T[m],1-x/2) for x in nodes],nodes) for m in range(M)]
    assert sum(weights)==0 and weights[:3]==[0,0,0]
    for m in range(1,M):
        n=min(m,M-m); bound=Q(n*n*(n*n-1)*(n*n-4),720) if n>=3 else Q(0)
        assert weights[m]==weights[M-m] and abs(weights[m])<=bound
        checks['exact cyclic short-time envelopes']+=1
# General nonzero first four modes; independent cosine formula at high precision.
mp.mp.dps=70
for M in (9,11,16,31,64,97,128,257):
    nodes=[4*mp.sin(mp.pi*j/M)**2 for j in range(1,5)]
    co=[-1/prod(x-y for j,y in enumerate(nodes) if i!=j) for i,x in enumerate(nodes)]
    weights=[sum(c*mp.cos(2*mp.pi*j*m/M) for j,c in enumerate(co,1)) for m in range(M)]
    for m,v in enumerate(weights):
        n=min(m,M-m); bound=mp.mpf(n*n*(n*n-1)*(n*n-4))/720 if n>=3 else mp.mpf(0)
        assert abs(v)<=bound+mp.mpf('1e-52')
        if m<=2 or m>=M-2:assert abs(v)<mp.mpf('1e-52')
        if m:assert abs(v-weights[M-m])<mp.mpf('1e-52')
        checks['high precision cyclic first-four envelopes']+=1
    assert abs(sum(weights))<mp.mpf('1e-50')
# Exact geometry: complete time columns of mu-links, separated beyond the fixed
# source stencil (all orientations, spatial offsets [-1,1]^3, times [-1,1]).
for L,N in ((8,5),(12,6),(16,7)):
    for mu in range(3):
        selected=set(product(range(0,L,4),repeat=3)); spatial=list(product(range(L),repeat=3))
        def shift(x,d):return tuple((v+(i==d))%(L if i<3 else N) for i,v in enumerate(x))
        def col(e):
            x,d=e
            return x[:3] if d==mu and x[:3] in selected else None
        for x in product(range(L),range(L),range(L),range(N)):
            for i,j in combinations(range(4),2):
                face=((x,i),(shift(x,i),j),(shift(x,j),i),(x,j))
                hits={col(e) for e in face}-{None}
                assert len(hits)<=1
                checks['exact nonconflicting original faces']+=1
        counts=Counter(); weights=Counter(); squares=Q(0)
        for x in spatial:
            hits={tuple((v+k)%L for v,k in zip(x,offs)) for offs in product((-1,0,1),repeat=3)} & selected
            assert len(hits)<=1
            c=Q((sum(x)%7)-3,L**3)
            squares+=c*c
            for y in hits:
                counts[y]+=1;weights[y]+=abs(c)
            checks['exact single-column stencil assignment']+=1
        assert max(counts.values())<=27
        assert sum(v*v for v in weights.values())<=27*squares
        checks['exact spatial square budgets']+=1
# Multi-time two-copy cancellation for contiguous supports in a finite-state
# periodic conditional control. Finite-state control, not SU(2) sampling.
for n,seed,base in product((5,6),range(4),(2,3)):
    q=Q(base); xs=list(product((-1,1),repeat=n));
    field=[(1+(seed+i)%3)*(-1)**(seed+i) for i in range(n)]
    turns=[(-1)**(seed+i//2) for i in range(n)]
    raw=[q**(sum(f*u for f,u in zip(field,x))+sum(turns[i]*x[i]*x[(i+1)%n] for i in range(n))) for x in xs]
    Z=sum(raw); ps=[v/Z for v in raw]
    A=(0,1); B=(3,4); f=[Q(x[0]*x[1]+2*x[1]) for x in xs];g=[Q(x[3]*x[4]-x[3]) for x in xs]
    direct=sum(p*u*v for p,u,v in zip(ps,f,g))-sum(p*u for p,u in zip(ps,f))*sum(p*v for p,v in zip(ps,g))
    connected=Q(0);disconnected=Q(0)
    for i,x in enumerate(xs):
        for j,y in enumerate(xs):
            ds=[turns[k]*(x[k]-y[k])*(x[(k+1)%n]-y[(k+1)%n]) for k in range(n)]
            bonds=[1-q**(-z) if z>0 else Q(0) for z in ds]
            # two disjoint gap arcs: 1 -> 3 and 4 -> 0 around the join
            a=prod(bonds[1:3]); b=prod(bonds[4:n]); c=a+b-a*b
            # independently enumerate all masks for a small subset of pairs
            if i<2 and j<4:
                event=Q(0)
                for mask in range(1<<n):
                    reach=set(A)
                    while True:
                        nxt=reach|{(k+1)%n for k in reach if mask>>k&1}|{(k-1)%n for k in reach if mask>>((k-1)%n)&1}
                        if nxt==reach:break
                        reach=nxt
                    if reach.intersection(B):event+=prod(z if mask>>k&1 else 1-z for k,z in enumerate(bonds))
                assert c==event
                checks['exact multitime connection events']+=1
            w=ps[i]*ps[j]*(f[i]-f[j])*(g[i]-g[j])/2
            connected+=w*c; disconnected+=w*(1-c)
    assert connected==direct and disconnected==0
    checks['exact multitime exchange covariance identities']+=1
# Correlated exterior countercontrol: a mode-specific latent phase has zero
# conditional innovation, but nonzero full four-mode covariance test.
M=12; nodes=tuple(map(Q,(1,2,3,4)))
for index in (0,1):
    vals=[ev(T[m],1-nodes[index]/2) for m in range(M)]
    chis=[sum(vals[m]*ev(T[m],1-node/2) for m in range(M)) for node in nodes]
    result=-dd(chis,nodes)
    assert result>0 if index==0 else result<0
    checks['exact stationary exterior sign controls']+=1
print('Python',sys.version.split()[0],'mpmath',mp.__version__)
for k,v in checks.items():print(k,v)
print('exact total',sum(v for k,v in checks.items() if k.startswith('exact')))
print('high precision total',sum(v for k,v in checks.items() if k.startswith('high precision')))
