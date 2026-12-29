from fractions import Fraction as Q
from math import cos,pi
from itertools import product
checks=0
for L in range(4,42,2):
    for t in [0,.01,.2,.5,.8,.99,1]:
        last=None
        for m in range(L//2+1):
            c=cos(2*pi*m/L)
            actual=sum(t**(r-1)*cos(2*pi*m*r/L) for r in range(1,L))
            formula=(L-1 if m==0 else -1) if t==1 else ((1+t**L)*c-t-t**(L-1))/(1-2*t*c+t*t)
            assert abs(actual-formula)<1e-8
            if last is not None: assert actual<=last+1e-8
            last=actual; checks+=2
    for i in range(L//2+1):
        R=L if i==0 else L//(2*i)
        count=min(L,2*i+1)
        assert Q(R*count,L)>=Q(1,2)
        for j in range(-i,i+1):
            if i==0: assert j==0
            else: assert abs(sum(complex(cos(2*pi*j*r/L),cos(pi/2-2*pi*j*r/L)) for r in range(R)))>=2*R/pi-1e-9
            checks+=1
    for t in [Q(0),Q(1,7),Q(2,5),Q(9,10)]:
        for c in [Q(-1),Q(-2,7),Q(0),Q(5,7),Q(1)]:
            den=1-2*t*c+t*t; num=(1+t**L)*c-t-t**(L-1)
            assert (1+t**L)*den+2*t*num==(1-t*t)*(1-t**L)
            checks+=1
for n in range(1,30):
    for q in range(n+1):
        r=sum(abs(a-b)<=ell<=a+b for ell,a,b in product(range(q+1),range(n+1),range(n+1)))
        assert r==(n+1)*(q+1)**2-q*(q+1)*(q+2)//2
        checks+=1
assert ((17**3+17)//2)-11*141==914
print(f"PASS: {checks+1} Fourier/geometric/rectangle/CG checks; exact rational derivative, independent finite sums, no physical continuum simulation.")
