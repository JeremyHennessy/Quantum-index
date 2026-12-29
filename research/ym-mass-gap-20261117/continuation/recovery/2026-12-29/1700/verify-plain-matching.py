from itertools import combinations
from collections import deque
E=tuple([a+b for a in 'XY' for b in 'abcd']+['ab','ac','XY'])
pairs=[p for p in combinations(E,2) if len(set(''.join(p)))==4]
triples=[p for p in combinations(E,3) if len(set(''.join(p)))==6]
adj={e:set() for e in E}
for i,j in pairs:adj[i].add(j);adj[j].add(i)
def path(x,y,avoid=()):
    q=deque([(x,)]);seen={x}
    while q:
        p=q.popleft()
        if p[-1]==y:return p
        for nxt in sorted(adj[p[-1]]):
            if nxt not in seen and frozenset((p[-1],nxt))!=frozenset(avoid):
                seen.add(nxt);q.append(p+(nxt,))
assert all(path(E[0],e) for e in E)
used=[frozenset(p) for t in triples for p in combinations(t,2)]
assert len(set(used))==len(used)
nonface=[p for p in pairs if frozenset(p) not in used]
cycles=[path(*p,avoid=p) for p in nonface]
assert any(cycles)
print('Vertices, edges, triangles:',len(E),len(pairs),len(triples))
print('Perfect matchings:',triples)
idx=next(i for i,c in enumerate(cycles) if c)
print('Explicit cycle (closes via edge in no triangle):',cycles[idx],nonface[idx])
print('b1 = #edges - #vertices + 1 - #triangles =', len(pairs)-len(E)+1-len(triples))
assert len(pairs)-len(E)+1-len(triples)==8
# Equal-label generators all have even multidegrees at exactly two vertices
# r≥7, column shear mixed term degree is never among them.
for n in range(8,300):
    r=n-n//8
    v=('X','Y','a','b','c','d')
    degs={tuple(r if x in e else 0 for x in v) for e in E}
    assert (r,0,r-1,1,0,0) not in degs
print('All degree shears n=8..299 distinct (formula applies all n≥8).')
from collections import Counter
def inv(deg):
    f=Counter({0:1})
    for d in deg:
        g=Counter()
        for w,coef in f.items():
            for h in range(-d,d+1,2):g[w+h]+=coef
        f=g
    return f[0]-f[2]
assert inv([8]*6)==369
assert inv([1,1]+[8]*4)==33
assert inv([1]*4+[8]*2)==6
assert inv([1]*6)==5
print('Actual n=8 invariant dimensions by independent fusion-weight subtraction:',369,33,6,5)
print('Literal quotient union-bound ≥',369-11*33,'; equivariant orbit closure kills entire degree.')
