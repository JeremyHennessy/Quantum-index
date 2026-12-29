from fractions import Fraction as Q
from itertools import product
# Periodic exact oriented link incidence and four staples on cubic L=5.
L=5
def shift(x,a,b):
 y=list(x);y[a]=(y[a]+b)%L;return tuple(y)
sites=list(product(range(L),repeat=3))
edges=[(x,a) for x in sites for a in range(3)]
def staples(x,a):
 for b in range(3):
  if b==a: continue
  y=shift(x,b,1);z=shift(x,b,-1);u=shift(x,a,1)
  yield [( (x,b),1),((y,a),1),((u,b),-1)]
  yield [((z,b),-1),((z,a),1),((shift(z,a,1),b),1)]
def force(r,A):
 x,a=r; ss=[sum(s*A.get(e,0) for e,s in p) for p in staples(x,a)]
 av=sum(ss)/Q(4); ys=[v-av for v in ss]; q=A.get(r,0)-av
 assert sum(ys)==0
 return -32*sum(v**3 for v in ys)*q
for e in edges:
 A={e:Q(1)}
 nonzero=[force(r,A) for r in edges if force(r,A)]
 assert nonzero==[Q(3)]*12,(e,nonzero)
 assert sum(nonzero)==36
# Verify leading cubic derivative finite difference exact using polynomial interpolation.
import sympy as S
t=S.symbols('t')
for e in [(sites[0],a) for a in range(3)]:
 # random deterministic rational nonflat background
 A={r:Q((i*17%23)-11,13) for i,r in enumerate(edges)}
 A[e]=A[e]+t
 p=S.Poly(S.expand(sum(force(r,A) for r in edges)),t)
 assert p.degree()==4 and p.nth(4)==36
 d=p.diff()
 assert sum(c*d.eval(l) for c,l in zip((1,-2,2,-1),(2,1,-1,-2)))==1728
print('PASS periodic cubic: 375 link orientations/locations, exactly12 neighbor marks×3; 3 nonflat degree4 exact symbolic third-derivative differences=1728')
