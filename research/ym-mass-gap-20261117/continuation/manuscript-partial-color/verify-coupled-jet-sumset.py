from math import comb
from itertools import combinations
from collections import defaultdict
import numpy as np
P=65521
CUTS=list(combinations(range(6),2))+[(0,i,j) for i,j in combinations(range(1,6),2)]
def minimum_cross(o,n,cut):
    a=[0,0];cost=0
    for i in range(6):
        c=int(i in cut);d=n-o[i];v=min(a[c],d)
        a[c]-=v;d-=v
        assert a[1-c]>=d,(o,cut)
        a[1-c]-=d;cost+=d;a[c]+=o[i]
    assert a==[0,0]
    return cost

def test(q):
    m=20*q;s=q//10;n=32*m;T=28*m;a=17*m+q;c=8*m;L=q+s+1
    low=[(u,v) for u in range(q+1) for v in range(q-u+1)]
    support=low+[(a-u,c-v) for u,v in low]
    N=len(support);piv={};es=defaultdict(list);rank_before=None
    # Coordinates of substituted jets at t5=0. Lex: descending t2 exponent.
    for r in range(2*q+2):
        if r==L:rank_before=len(piv)
        for e in range(r,-1,-1):
            f=r-e
            row=np.array([((-1)**e*comb(u+v,e)*(comb(u+f-1,f) if u else int(f==0)))%P for u,v in support],dtype=np.int64)
            for j,v in piv.items():
                if row[j]:row=(row-int(row[j])*v)%P
            inds=np.flatnonzero(row)
            if len(inds):
                j=int(inds[0]);row=(row*pow(int(row[j]),-1,P))%P;piv[j]=row
                if r>=L:es[r].append(e)
        if len(piv)==N:break
    assert len(piv)==N and rank_before is not None
    assert sum(map(len,es.values()))==N-rank_before>=q*q/3
    # Reconstruct distinct leading openings from each pivot and residual grid.
    points=set()
    for r,E in es.items():
        local=set()
        for e in E:
            for t in range(s+1):
                for j in range(s+1):
                    o=(n,T+q+s-r,m-q-t+e,15*m-q-j+r-e,20*m+q-s+t+j,0)
                    local.add(o)
        assert len(local)>=(2*s+1)*len(E)+s*s
        points.update(local)
    assert len(points)*1000>=79*q**3
    for o in points:
        assert all(minimum_cross(o,n,cut)>n//4 for cut in CUTS)
    print(f'q={q} support={N} max_nonzero_jet={r} high_jet_dim={N-rank_before} orders={len(es)} distinct_openings={len(points)} cut_checks={len(points)*25}',flush=True)
    return len(points)*25
if __name__=='__main__':
    import sys
    print('PASS',sum(test(int(q)) for q in sys.argv[1:]),'exact cut checks')
