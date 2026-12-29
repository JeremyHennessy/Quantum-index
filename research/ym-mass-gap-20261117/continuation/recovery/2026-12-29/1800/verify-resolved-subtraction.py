from fractions import Fraction as F
from math import factorial,pi,exp,log2
from itertools import product
# Rational exact tests absorb common 4pi² into u and weights.
n=0
for k in range(1,17):
    y=[j*j for j in range(1,k+1)]
    a=[F(2*(-1)**(j-1)*j*j*factorial(k)**2,factorial(k-j)*factorial(k+j)) for j in range(1,k+1)]
    for u in [F(0),F(1,17),F(11,13),F(1),F(17),F(211),F(999999)]:
        p=F(1)
        for v in y:p*=F(v,v+u)
        assert sum(w/(u+v) for w,v in zip(a,y))==p;n+=1
        assert sum(w/(u+v)**2 for w,v in zip(a,y))==p*sum(1/(u+v) for v in y);n+=1
        for j,w in enumerate(a,1):
            assert abs(w)<=2*j*j;n+=1
    for r in range(k-1):
        assert sum(w*v**r for w,v in zip(a,y))==0;n+=1
m=0
for k in (1,2,3,4,8,16,32,64):
    for i in range(-30,41):
        x=2.**(i/2)
        y=[(2*pi*j)**2 for j in range(1,k+1)]
        p=1.
        for v in y:p*=v/(v+x*x)
        s=2*x*sum(1/(x*x+v) for v in y)
        assert s<=.5+1e-14;m+=1
        q=2*x*p*(1-s*(1-exp(-x)))
        assert x*p*(1-1e-14)<=q<=2*x*p*(1+1e-14);m+=1
        if 1<=x<=2: assert q>=exp(-1/6);m+=1
        if x>=2*pi*k:
            assert q<=2*y[0]*2.**(-(k-1))/x*(1+1e-14);m+=1
print(f"PASS {n} exact rational partial-fraction, derivative, cancellation and coefficient checks; {m} numerical kernel/tail checks. Numeric checks are diagnostic; analytic positivity proof controls all x.")
