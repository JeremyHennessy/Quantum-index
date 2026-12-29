#!/usr/bin/env python3
"""Independent finite-regulator algebra and numerical compact SU2 rotor checks.
The numerical single-rotor comparison is not the full cubic law or proof.
"""
from fractions import Fraction as Q
from math import exp, factorial
import json, random
import numpy as np
from scipy.linalg import eigh_tridiagonal
from scipy.integrate import quad

rng=random.Random(9121815)
algebra=0
gamma_checks=0
heat_checks=0
rotor_checks=0
for _ in range(6000):
    # Weighted Green identity Young constants and exact resolvent chain.
    a=Q(rng.randrange(100), rng.randrange(1,50))
    b=Q(rng.randrange(100), rng.randrange(1,50))
    A=a*a; B=b*b
    assert 2*a*b<=A/2+2*B
    G=Q(rng.randrange(-100,100),rng.randrange(1,50))
    F=Q(rng.randrange(-100,100),rng.randrange(1,50))
    eta=Q(rng.randrange(1,100),rng.randrange(1,50))
    assert 2*eta*G*(F-G)==eta*(F*F-G*G-(G-F)**2)
    V=Q(rng.randrange(100),rng.randrange(1,50))
    E=Q(rng.randrange(100),rng.randrange(1,50))
    assert G*(V-E)<=abs(G)*(V+E)
    algebra+=3

for r in range(1,11):
    for eta in (0.025,0.1,0.5,2.0):
        t0=(r-1)/eta
        # By x=eta*t, -w'(t)dt=eta[-d p_r(x)] dx.
        p=lambda x:x**(r-1)*exp(-x)/factorial(r-1)
        dp=lambda x: -exp(-x) if r==1 else exp(-x)*x**(r-2)*(r-1-x)/factorial(r-1)
        mass=quad(lambda x:-dp(x),r-1,np.inf,epsabs=1e-11)[0]*eta
        moment=quad(lambda x:-x*dp(x),r-1,np.inf,epsabs=1e-11)[0]
        upper=1+t0*eta*p(r-1)
        assert abs(mass-eta*p(r-1))<1e-9
        assert moment<=upper+1e-9
        gamma_checks+=2

for k in (1,2,4,8,16,32,64,128,256,512,1024):
    # Character heat expansion on SU2 with normalized Haar, native time 1/k.
    d=np.arange(1, int(16*np.sqrt(k))+10,dtype=float)
    coeff=d*np.exp(-(d*d-1)/(2*k))
    diag=np.sum(coeff*d)
    for v in (0,.01,.025,.05):
        th=v/np.sqrt(k)
        vals=d if th==0 else np.sin(d*th)/np.sin(th)
        heat=np.sum(coeff*vals)
        assert heat>=0.98*diag
        assert 0.1*k**1.5<diag<10*k**1.5
        heat_checks+=2

# Compact interacting radial rotor H=-Delta/(2*k)+k*(1-cos theta).
# Character basis: chi_n orthonormal under Haar central measures,
# multiplication cos(theta) has symmetric +-1 shifts of coefficient 1/2.
rotor=[]
for k in (1.,2.,4.,6.,8.):
    nmax=80
    n=np.arange(nmax,dtype=float)
    E,U=eigh_tridiagonal(n*(n+2)/(2*k)+k,[-k/2]*(nmax-1))
    phi=U[:,0]
    if phi[0]<0: phi=-phi
    Vphi=k*phi.copy()
    Vphi[1:]-=k*phi[:-1]/2
    Vphi[:-1]-=k*phi[1:]/2
    EV=float(phi@Vphi)
    dE=E-E[0]
    mark=U.T@Vphi
    theta=np.linspace(.0001,np.pi-.0001,250)
    chars=np.sin(theta[:,None]*(n+1))/np.sin(theta[:,None])
    densityamp=chars@phi
    assert densityamp.min()>1e-11
    osc=np.log(densityamp.max()/densityamp.min())
    assert EV<=E[0]+1e-9
    max_slack=0
    for T in (.1,.5,1.,3.,10.):
        tweight=np.empty_like(dE);tweight[0]=T
        tweight[1:]=-np.expm1(-T*dE[1:])/dE[1:]
        intV=(chars@(U@(tweight*mark)))/densityamp
        assert intV.min()>-1e-7
        assert intV.max()<=E[0]*T+osc+2e-5
        max_slack=max(max_slack,float(intV.max()-(E[0]*T+osc)))
        rotor_checks+=2*len(theta)
    max_filtered=[]
    for eta in (.025,.1,1/k):
        for r in (1,2,4):
            gf=(chars@(U@((eta/(eta+dE))**r*mark)))/densityamp
            assert gf.min()>-1e-7
            modefactor=(r-1)**(r-1)*exp(-(r-1))/factorial(r-1)
            assert gf.max()<= E[0]*(1+(r-1)*modefactor)+osc*eta*modefactor+2e-5
            max_filtered.append(float(np.max(abs(gf-EV))))
            rotor_checks+=len(theta)
    rotor.append(dict(kappa=k,E0=float(E[0]),EV=EV,osc_l=float(osc),max_filtered_root=max(max_filtered)))
print(json.dumps(dict(exact_algebra_checks=algebra,gamma_quadrature_checks=gamma_checks,heat_character_checks=heat_checks,compact_rotor_checks=rotor_checks,rotor=rotor,scope='Finite arithmetic, quadrature and single compact SU2 rotor numerical control; proof of original cubic bound above.'),indent=2))
