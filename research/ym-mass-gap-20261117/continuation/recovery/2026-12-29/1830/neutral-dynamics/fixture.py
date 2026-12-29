#!/usr/bin/env python3
"""Independent Fourier curl, heat-trace, exact secant algebra, and Hermitian fixture.
All finite matrix/heat checks are supporting calculations, not continuum evidence.
"""
from fractions import Fraction as Q
from itertools import product
import random,json
import numpy as np
from scipy.special import iv
from scipy.linalg import eigh
rng=random.Random(1830)
checks=0
curl=0
heat=0
matrix=0
rows=[]
# Derive curl-curl eigenvalues via explicit spatial derivative matrices
# and Fourier block, separately from analytical trace formula.
for L in (3,4,5):
    base=np.array(list(product(range(L),repeat=3)),dtype=float)
    S=lambda th: np.sqrt(np.maximum(0,2*np.sum(1-np.cos((2*np.pi*base+th)/L),axis=1))).sum()
    s0=S(np.zeros(3))
    for th in (np.zeros(3),np.array([.1,.2,.3]),np.array([np.pi,0,0]),np.array([np.pi,np.pi,np.pi]),np.array([2.,-.7,1.4])):
        ss=S(th)
        assert ss>=s0-1e-10
        if np.linalg.norm(th)>0: assert ss>s0+1e-8
        checks+=2
        local=0.
        for k in base:
            z=np.exp(1j*(2*np.pi*k+th)/L)-1
            # Three oriented faces (01,02,12); incidence wedge signs.
            D=np.array([[-z[1],z[0],0],[-z[2],0,z[0]],[0,-z[2],z[1]]])
            eig=np.linalg.eigvalsh(D.conj().T@D)
            expected=np.array([0,np.vdot(z,z).real,np.vdot(z,z).real])
            assert np.max(abs(eig-expected))<1e-10
            local+=np.sqrt(np.maximum(0,eig[1:])).sum()/2
            curl+=3
        assert abs(local-ss)<1e-9
        curl+=1
        for t in (.02,.1,1.,4.,20.):
            K=np.exp(-t*2*np.sum(1-np.cos((2*np.pi*base+th)/L),axis=1)).sum()
            K0=np.exp(-t*2*np.sum(1-np.cos(2*np.pi*base/L),axis=1)).sum()
            # Separate 1D Bessel products; scaled iv avoids overflow at large t.
            n=np.arange(-30,31)
            b=np.exp(-2*t)*iv(np.abs(L*n),2*t)
            Kp=L**3*np.prod([np.sum(b*np.cos(n*x)) for x in th])
            assert abs(K.imag if np.iscomplexobj(K) else 0)<1e-12
            assert K<=K0+1e-9
            assert abs(K-Kp)<1e-8
            heat+=3
        rows.append(dict(L=L,theta=th.tolist(),S0=float(s0),S=float(ss),zero_point=float(s0+2*ss)))
# Exact finite difference variational secant direction algebra.
for _ in range(6000):
    E=Q(rng.randrange(1000),rng.randrange(1,100))
    delta=Q(rng.randrange(100),rng.randrange(1,100))
    t=Q(rng.randrange(1,100),200)
    v=Q(rng.randrange(1000),rng.randrange(1,100))
    w=E+delta*Q(rng.randrange(101),100)
    margin1=Q(rng.randrange(100),rng.randrange(1,100))
    margin2=Q(rng.randrange(100),rng.randrange(1,100))
    Ep=w+t*v-margin1
    Em=w-t*v-margin2
    assert (Ep-E-delta)/t<=v<=(E+delta-Em)/t
    checks+=2
# Direct Hermitian numerical fixture: P(V-c)P norm paid by secants,
# including complex superpositions and not merely diagonal energies.
rr=np.random.default_rng(20261229)
for _ in range(200):
    a=rr.normal(size=(8,8))+1j*rr.normal(size=(8,8));K=a.conj().T@a
    a=rr.normal(size=(8,8))+1j*rr.normal(size=(8,8));V=a.conj().T@a
    eig,U=eigh(K+V)
    E=eig[0]; r=rng.randrange(1,9); delta=eig[r-1]-E+.0001
    t=.2
    Ep=eigh(K+(1+t)*V,eigvals_only=True)[0]
    Em=eigh(K+(1-t)*V,eigvals_only=True)[0]
    P=U[:,:r];B=P.conj().T@V@P
    lo=(Ep-E-delta)/t; hi=(E+delta-Em)/t
    bev=eigh(B,eigvals_only=True)
    assert bev[0]>=lo-1e-9 and bev[-1]<=hi+1e-9
    c=(lo+hi)/2
    mark=P.conj().T@(V-np.vdot(U[:,0],V@U[:,0]).real*np.eye(8))@U[:,0]
    assert np.linalg.norm(mark)<=2*max(abs(bev-c))+1e-9
    matrix+=3
print(json.dumps(dict(exact_secant_and_min_checks=checks,curl_eigenvalue_checks=curl,heat_trace_checks=heat,hermitian_compression_checks=matrix,flat=rows,scope='Finite numerical explicit covariant curl blocks and Bessel heat trace; exact rational secant identities; finite Hermitian test of operator (not diagonal) comparison. No physical gap or full interacting numerical spectrum claim.'),indent=2))
