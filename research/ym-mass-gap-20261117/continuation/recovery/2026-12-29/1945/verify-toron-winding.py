import numpy as np
from math import pi
from fractions import Fraction
from math import comb
# Numerical winding and cusp checks are independent fixtures, not proofs.
theta=np.array([.7,-.2,1.1])
def lattice_S(L,t):
    x=[(2*pi*np.arange(L)+u)/L for u in t]
    a=[2*(1-np.cos(xx)) for xx in x]
    return np.sqrt(a[0][:,None,None]+a[1][None,:,None]+a[2][None,None,:]).sum()
def winding(R,t):
    x=np.arange(-R,R+1); X,Y,Z=np.meshgrid(x,x,x,indexing='ij')
    s=X**2+Y**2+Z**2; s[R,R,R]=1
    return np.sum((1-np.cos(X*t[0]+Y*t[1]+Z*t[2]))/s**2)/pi**2
vals=[]
for L in [8,16,24,32,48,64,96]:
    v=L*(lattice_S(L,theta)-lattice_S(L,np.zeros(3)))
    assert v>0
    vals.append(v)
w=winding(64,theta)
assert abs(vals[-1]-w)<.05
assert abs(vals[-1]-vals[-2])<abs(vals[1]-vals[0])
for L in [16,32]:
    for eta in [[.1,0,0],[.2,.3,-.4],[pi,pi,pi]]:
        a=L*(lattice_S(L,eta)-lattice_S(L,np.zeros(3)))
        b=winding(40,eta)
        assert a>0 and b>0 and abs(a-b)<.1
# Arithmetic of admissible modular grades and exact no-carry Frobenius.
checks=0
for p in [2,3,5,7,11,13,17,19,23,29,31]:
    M=p
    while M<7:M*=p
    for _ in range(2):
        q,r=divmod(M,7); n=M+q
        assert n//8==q and n<2*M
        for j in range(1,M):
            assert comb(M,j)%p==0
            checks+=1
        M*=p
assert comb(14,7)%7==2
print('PASS: winding finite grid checks; L*(Sθ−S0) =', vals, '; partial winding sum R64=',w)
print('PASS:',checks,'exact Frobenius binomial coefficient checks and admissible grade controls.')
