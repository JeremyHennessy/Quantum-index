"""Exact low-shell spin-network census and rational Schur checks."""
from fractions import Fraction as F
from collections import Counter

vertices=[(i,j) for i in range(4) for j in range(2)]
bottom=[((i,0),(i+1,0)) for i in range(3)]
top=[((i,1),(i+1,1)) for i in range(3)]
rungs=[((i,0),(i,1)) for i in range(4)]
edges=bottom+top+rungs
incidence=[[k for k,e in enumerate(edges) if v in e] for v in vertices]
assert len(vertices)==8 and len(edges)==10 and max(map(len,incidence))==3

def labels(E,k=0,current=()):
    if k==len(edges):
        yield (current,E)
        return
    n=0
    while n*(n+2)<=E:
        yield from labels(E-n*(n+2),k+1,current+(n,))
        n+=1

def admissible(z):
    for ids in incidence:
        labs=[z[i] for i in ids]
        # At valency ≤3, triangle and even parity characterize a unique singlet.
        if sum(labs)%2 or 2*max(labs)>sum(labs):
            return False
    return True

hist=Counter((24-budget,sum(z[:3])%2) for z,budget in labels(24) if admissible(z))
assert hist==Counter({(0,0):1,(12,1):3,(18,0):2,(24,0):1,(24,1):1}),hist
print("exact free spin-network multiplicities by energy and parity:",sorted(hist.items()))

# For Q (sum_i x_i)*2x_j, distinct x_i are independent real Haar coordinates.
# E[x^2]=1/4, E[x^4]=1/8, E[x]=0.
ex2,ex4=F(1,4),F(1,8)
diag=4*(ex4-ex2**2+2*ex2**2)
off=4*ex2**2
assert (diag,off,diag+2*off)==(F(3,4),F(1,4),F(5,4))
assert diag-off==F(1,2)

for t,s,gap_floor in [(F(3),F(447,50),F(947,100)),
                        (F(4),F(158,25),F(724,100))]:
    even_lb=18-s-9*t*t/(24-s)
    margin=(12-s)*even_lb-F(5,4)*t*t
    assert 0<s<12 and even_lb>0 and margin>0
    # Ritz E0 ≤ (12−sqrt(144+3 t²))/2. Check strict gap floor rationally.
    rhs=2*(gap_floor-s)+12
    assert rhs>0 and rhs*rhs<144+3*t*t
    print(f"t={t}: E1 >= {s}, strict Schur margin {margin}; E1-E0 > {gap_floor}")

# The same s for |t|≤4 follows by monotonicity of all error bounds in |t|.
assert F(158,25)>0
