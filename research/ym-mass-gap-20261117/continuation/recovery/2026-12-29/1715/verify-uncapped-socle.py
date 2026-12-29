import sympy as S
from itertools import product
x,a,b,c,d=S.symbols('x a b c d')
V=(x,a,b,c,d)
L=(x,a,b,c,d,a-x,b-x,c-x,d-x,a-b,a-c)
for r in range(1,6):
    G=S.groebner([l**r for l in L],*V,domain=S.QQ,order='grevlex')
    leading=[p.LM(order=G.order).exponents for p in G.polys]
    keep=[e for e in product(range(r),repeat=5) if not any(all(i>=j for i,j in zip(e,f)) for f in leading)]
    top=max(map(sum,keep))
    assert top<=3*r-3
    print('r',r,'basis',len(keep),'top',top,'predicted upper',3*r-3,flush=True)
for r in range(1,80):
    for k in range(r):
        dk=r-(k+1)//2
        actual=max(l+m+min(dk,dk+r-1-2*l,dk+r-1-2*m)-1 for l,m in product(range(dk),repeat=2))+dk-1+k
        assert actual<=3*r-3
print('Exact layer length optimization passed for r=1..79.')
