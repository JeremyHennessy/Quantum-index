"""Independent integer character audit of finite K2,2,2 certificates (no rank arithmetic reused)."""
import json,itertools,math
from pathlib import Path
from collections import Counter
root=Path(__file__).parent
G=(2,3,4,5,1,0);I=tuple(range(6));P=[I]
for _ in range(5):P.append(tuple(G[x] for x in P[-1]))
assert tuple(G[x] for x in P[-1])==I
E=set(itertools.combinations(range(6),2))-{(0,1),(2,3),(4,5)}
M=[tuple(m for m in itertools.combinations(sorted(E),j) if len(set(sum(m,())))==2*j) for j in (1,2,3)]
assert tuple(map(len,M))==(12,30,8)

def trace(n,g,J):
    edges=[tuple(sorted(g[i] for i in e)) for e in J]
    if set(edges)!=set(J):return 0
    sign=(-1)**(sum(edges[i]>edges[j] for i in range(len(J)) for j in range(i+1,len(J)))+(n-n//8)*sum(g[i]>g[j] for i,j in J))
    degree=[n]*6
    for e in J:
        for i in e:degree[i]=n//8
    unseen=set(range(6));cycles=[]
    while unseen:
        w=min(unseen);cycle=[w];v=g[w]
        while v!=w:cycle.append(v);v=g[v]
        unseen.difference_update(cycle);assert len({degree[i] for i in cycle})==1
        cycles.append((len(cycle),degree[w]))
    weights=Counter(sum(v*l for v,(l,d) in zip(values,cycles)) for values in itertools.product(*(range(-d,d+1,2) for l,d in cycles)))
    return sign*(weights[0]-weights[2])
# independent integer convolution rather than direct enormous enumeration for identity

def trace2(n,g,J):
    edges=[tuple(sorted(g[i] for i in e)) for e in J]
    if set(edges)!=set(J):return 0
    sign=(-1)**(sum(edges[i]>edges[j] for i in range(len(J)) for j in range(i+1,len(J)))+(n-n//8)*sum(g[i]>g[j] for i,j in J))
    d=[n if i not in sum(J,()) else n//8 for i in range(6)]
    unseen=set(range(6));weights=Counter({0:1})
    while unseen:
        w=min(unseen);cycle=[w];v=g[w]
        while v!=w:cycle.append(v);v=g[v]
        unseen.difference_update(cycle);assert len(set(d[i] for i in cycle))==1
        W=Counter()
        for k,c in weights.items():
            for z in range(-d[w],d[w]+1,2):W[k+len(cycle)*z]+=c
        weights=W
    return sign*(weights[0]-weights[2])
C=(2,1,-1,-2,-1,1)
checks=0
for p in (65521,32401):
    file=root/f'B-lower-matching-{p}-16,17,18,19,24,25,26,32,33,40.json'
    data=json.loads(file.read_text())
    assert (p-1)%6==0
    for key,v in data.items():
        n=int(key.split('-')[0]);q=n//8
        assert tuple(v['perm'])==G and v['order']==6
        T=[sum((-1)**k*sum(trace2(n,g,m) for m in M[k]) for k in range(3)) for g in P]
        assert T[1]==T[5] and T[2]==T[4]
        t=[T[0]+(-1)**k*T[3]+C[k]*T[1]+C[2*k%6]*T[2] for k in range(6)]
        assert all(x%6==0 and x>=0 for x in t)
        upper=[x//6 for x in t]
        D1=(n+1)*(q+1)**2-q*(q+1)*(q+2)//2
        D2=(q+1)**2+q*(q+1)*(2*q+1)//3
        D3=((q+1)**3+q+1)//2
        assert sum(upper)==12*D1-30*D2+8*D3
        assert v['upper']==v['ranks']==upper and v['expected']==v['total']==sum(upper)
        checks+=1
    print(p,'independent exact integer character ceilings verified:',len(data),'grades',flush=True)
print('PASS',checks)
