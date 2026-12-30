from fractions import Fraction as F
from itertools import product
import math
# Exact spherical harmonic degree n coordinate-multiplication weights.
ncheck=0
for n,kappa,shift in product(range(100),[F(1),F(3,2),F(7),F(101)], [F(0),F(-1,3),F(4)]):
    T=lambda n:F(n*(n+2),2*kappa)
    weights=[(n+1,F(n+2,2*(n+1)))]
    if n:weights.append((n-1,F(n,2*(n+1))))
    d=F(3,2*kappa);D=T(n)+shift
    assert sum(w for _,w in weights)==1
    assert sum(w*(T(i)+shift) for i,w in weights)==D+d
    assert sum(w*(T(i)+shift)**2 for i,w in weights)==(D+d)**2+2*T(n)/kappa
    ncheck+=1
print('exact compact coordinate CP moment checks',ncheck)
# Brownian free return second moment independently from exact degree0,1,2 components.
ncheck=0
for h,k in product([.001,.01,.1,.25],[1.,2.,10.,100.,1000.]):
    t=h/k
    mu=(k/h)*(-math.expm1(-1.5*t))
    second=(k/h)**2*(-2*math.expm1(-1.5*t)+.75*math.expm1(-4*t))
    assert 0<=mu<=1.5 and second>=mu*mu-1e-8 and second<=10
    ncheck+=1
print('free compact Brownian increment second moments',ncheck)
# Gaussian Kalman comparator. Stable positive Riccati root; gain tends zero,
# posterior amplitude tends 1 at arbitrarily small physical lambda.
for lam in [1.,.1,.01,.001,1e-5,1e-8,1e-12]:
    sig=1.
    P=2*lam*sig**2/(math.sqrt((lam*sig**2)**2+2*lam*sig**2)+lam*sig**2)
    post=1-P;gain=P*P/sig**2
    assert math.isclose(gain,2*lam*post,rel_tol=1e-10,abs_tol=1e-15)
    print('soft filter control',lam,post,gain)
