"""Fixed rational mesh plus min-max Lipschitz bounds, never interpolation."""
from fractions import Fraction as F
from hashlib import sha256
from pathlib import Path
import runpy,sys

# Both files are from the existing research certificate.
checker,pilot=map(Path,sys.argv[1:])
assert sha256(checker.read_bytes()).hexdigest()=="b0e8e9818f173496772ab353d552cbfd92829c102bd085a327a052fa93ded21a"
sys.argv=[str(checker),str(pilot)]
p=runpy.run_path(str(checker))
N=5
M=[p['setting'](N,parity) for parity in (1,-1)]
B=p['enclosure']
# Every point is at distance at most 1/80 from some node for t in [3,4].
radius=F(1,80)
gap_floor,parity_floor,even_ceiling=F(100),F(100),F(0)
for i in range(41):
    t=3+F(i,40)
    ground=B(M[0],N,t,0,18)
    even=B(M[0],N,t,1,18)
    odd=B(M[1],N,t,0,18)
    assert p['counts'](M[0],N,t,F(17),True)==2
    even_ceiling=max(even_ceiling,even[1])
    gap_floor=min(gap_floor,even[0]-ground[1])
    parity_floor=min(parity_floor,odd[0]-even[1])
# Every sector eigenvalue is 2-Lipschitz by min-max and ||x+y||<=2.
gap_floor-=4*radius
parity_floor-=4*radius
assert gap_floor >= F(12157698,10**6) and parity_floor >= F(1116,10**6)
assert even_ceiling+2*radius < 12
assert 17-2*radius == F(679,40)
scale=10**6
print("floored 1e6 gap and parity margin", gap_floor.numerator*scale//gap_floor.denominator,
      parity_floor.numerator*scale//parity_floor.denominator)
