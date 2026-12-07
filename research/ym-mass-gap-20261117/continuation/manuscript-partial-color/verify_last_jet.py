"""Verify all 120 last-jet reservation cases by integer arithmetic only.
Read certificates.b64 alongside this file. No optimization library needed.
Every internal node branches on every possible failing inequality of one pair.
Every leaf supplies a nonnegative integer combination equal to a negative constant.
"""
import base64, json, zlib
from itertools import combinations, product
from pathlib import Path

edges = list(combinations(range(6), 2))
# Fifteen residual edges, n, k=floor(n/8), delta, then constant.
def form(**terms):
    f = [0]*19
    for i, value in terms.items(): f[int(i)] = value
    return f

def e(i):
    a=[0]*19; a[i]=1; return a

def lin(*terms):
    return [sum(c*f[i] for c,f in terms) for i in range(19)]

def plus(*forms): return lin(*[(1,f) for f in forms])
def minus(a,b): return lin((1,a),(-1,b))
def edge(i,j): return e(edges.index(tuple(sorted((i,j)))))
n,k,d,one=map(e,(15,16,17,18)); m=minus(n,d); h=minus(d,k); T=minus(n,k)

def constraints(Q,ai,bi,ci):
    a,b,c,f=Q
    A=[(a,c),(b,f)]; B=[(a,f),(b,c)]; C=[(a,b),(c,f)]
    p,q,w=edge(*A[ai]),edge(*B[bi]),edge(*C[ci])
    r=lin((1,p),(1,q),(-2,h),(1,one))
    rows=[e(i) for i in range(18)]+[lin((1,n),(-8,k)),lin((8,k),(7,one),(-1,n)),lin((1,n),(-4,one)),minus(m,one)]
    rows += [minus(p,h),minus(q,h),minus(w,h),minus(p,edge(*A[1-ai])),minus(q,edge(*B[1-bi])),r,minus(m,r)]
    for v in range(6):
        residual=plus(*(edge(*ij) for ij in edges if v in ij))
        diff=minus(residual,d if v in Q else n)
        rows += [diff,lin((-1,diff))]
    # Graph QC^r B^(m-r) gives the opening vector, not necessarily the witness.
    weights={ij:edge(*ij) for ij in edges}
    for ij in C: weights[ij]=plus(weights[ij],r)
    for ij in B: weights[ij]=plus(weights[ij],minus(m,r))
    opens=[plus(*(weights[ij] for ij in edges if ij[0]==v)) for v in range(6)]
    demands=[minus(n,o) for o in opens]
    # Prefix margin before vertex v adds its openings. This equals the strict
    # spanning count when the residual degree equalities hold.
    margins=[lin(*[(2,opens[j]) for j in range(v)],(-v,n),(-1,demands[v])) for v in range(6)]
    fail=[[lin((1,T),(-1,one),(-1,x)) for x in [opens[i],demands[j]]+margins[i+1:j]] for i,j in edges]
    return rows,fail

def check(tree,rows,fail,remaining):
    if set(tree)=={'f'}:
        assert tree['f']
        assert all(type(i)==type(w)==int and 0<=i<len(rows) and w>0 for i,w in tree['f'])
        result=lin(*[(w,rows[i]) for i,w in tree['f']])
        assert result[:18]==[0]*18 and result[18]<0
        return 1
    assert set(tree)=={'pair','children'}
    p=tree['pair']; assert type(p)==int and p in remaining
    assert len(tree['children'])==len(fail[p])
    return sum(check(child,rows+[f],fail,remaining-{p}) for child,f in zip(tree['children'],fail[p]))

def verify(cases):
    wanted={(Q,*c) for Q in combinations(range(6),4) for c in product(range(2),repeat=3)}
    leaves=0
    for item in cases:
        key=(tuple(item['quartet']),*item['choices']); assert key in wanted
        wanted.remove(key)
        rows,fail=constraints(*key)
        leaves+=check(item['proof'],rows,fail,set(range(15)))
    assert not wanted
    return leaves

if __name__=='__main__':
    cases=json.loads(zlib.decompress(base64.b64decode(Path(__file__).with_name('certificates.b64').read_text())))
    assert len(cases)==120
    leaves=verify(cases)
    assert leaves==917
    print(f'PASS: {len(cases)} exhaustive root cases, {leaves} exact integer contradiction leaves')
