"""Audit exact normalization, sine-Laplace, integrated cone tail and positive-smear inequality.
Finite numerical checks of algebra, not a simulation of physical Wilson dynamics."""
import math
import numpy as np
from scipy.integrate import quad
checks=0
for L in range(8,66,2):
    w=np.zeros(L)
    for j in range(L//2):
        for d,h in [(-1,.5),(0,1),(1,.5)]: w[(2*j+d)%L]+=h
    assert np.all(w==1)
    assert abs((L//2)**-.5/(math.sqrt(2)*L)-L**-1.5)<1e-15
    checks+=2
# Integrate an explicit factorial-before-cone positive majorant.
for r in [4,8,16,32,64]:
    t0=r/8; m=r
    for u in [.03,.1,.3,1,3]:
        a=quad(lambda t: (t/t0)**m*math.exp(-u*t)/t,0,t0)[0]
        assert a<=1/m+1e-10
        b=quad(lambda t:(1+t)**2*math.exp(-u*t)/t,t0,np.inf)[0]
        cap=math.exp(-u*t0)*((t0+2+1/t0)/u+1/u**2)
        assert b<=cap+1e-9
        checks+=2
# positive spectral measures on Fourier variable, not Hamiltonian eigenenergy
rng=np.random.default_rng(713)
for _ in range(100):
    x=rng.uniform(0,100,100); p=rng.uniform(0,1,100); tau=rng.uniform(.1,5); cutoff=rng.uniform(1,50)
    m0=p.sum(); S=(p/(1+tau*tau*x*x)).sum(); tail=p[x>cutoff].sum()
    assert m0<=(1+tau*tau*cutoff*cutoff)*S+tail+1e-10
    for j in (1,2,3):
        lhs=(p*x**(2*j)).sum()
        rhs=cutoff**(2*j)*(1+tau*tau*cutoff*cutoff)*S + (p[x>cutoff]*x[x>cutoff]**(2*j)).sum()
        assert lhs<=rhs+1e-7*max(1,rhs)
        checks+=1
    checks+=1
# exact finite circle cosh transfer and logconvex interpolation bound
for n in [20,30,50,80]:
    mid=n//2
    for a in [.02,.15,.5]:
        e=np.array([0,a/3,a,2*a,1.]); p=np.array([1e-5,.1,.4,.6,.1])
        C=lambda r: float((p*(np.exp(-e*r)+np.exp(-e*(n-r)))).sum())
        B=C(mid)
        for r in range(3,mid):
            for s in range(1,mid-r+1):
                assert C(r+s)<=C(r)**(1-s/(mid-r))*B**(s/(mid-r))+1e-12
                checks+=1
print('PASS',checks,'normalization, factorial tail, positive smear and finite-circle checks')
