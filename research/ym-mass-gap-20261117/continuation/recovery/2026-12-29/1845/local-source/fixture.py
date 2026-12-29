#!/usr/bin/env python3
"""Exact-rational support/secant checks and explicit lattice covariant curl fixtures.
Numeric zero-point matrices, not full compact interacting Hamiltonian numerics.
"""
import json,random
from fractions import Fraction as Q
from itertools import product
import numpy as np
from scipy.linalg import eigh,svd
rng=random.Random(1845)
nr=np.random.default_rng(20261229)
exact=0
numeric=0
rows=[]
# Exact scalar secant algebra: all physical states, not individual entries.
for _ in range(6000):
    E=Q(rng.randrange(100),rng.randrange(1,50));delta=Q(rng.randrange(100),rng.randrange(1,50))
    t=Q(rng.randrange(1,100),200);v=Q(rng.randrange(-100,101),rng.randrange(1,50))
    psi=E+delta*Q(rng.randrange(101),100)
    Ep=psi+t*v-Q(rng.randrange(100),rng.randrange(1,50))
    Em=psi-t*v-Q(rng.randrange(100),rng.randrange(1,50))
    assert (Ep-E-delta)/t<=v<=(E+delta-Em)/t
    exact+=2

def curl_matrix(L,theta,s):
    sites=list(product(range(L),repeat=3));N=len(sites);lookup={x:i for i,x in enumerate(sites)}
    ds=[]
    for j in range(3):
        D=-np.eye(N,dtype=complex)
        for a,x in enumerate(sites):
            y=list(x);y[j]=(y[j]+1)%L
            D[a,lookup[tuple(y)]]+=np.exp(1j*s*theta[j]/L)
        ds.append(D)
    Z=np.zeros((N,N))
    return np.block([[-ds[1],ds[0],Z],[-ds[2],Z,ds[0]],[Z,-ds[2],ds[1]]])

for L in (3,4):
    N=L**3
    p=np.zeros(N); p[:max(2,N//5)]=1
    profiles=[np.tile(p,3), np.concatenate([p,np.roll(p,1),np.roll(p,2)]),nr.uniform(-1,1,3*N)]
    theta_list=(np.array([0.,0.,0.]),np.array([.21,.41,.7]),np.array([np.pi,.4,0.]))
    # Precompute exact common positive range via d's SVD.
    dsets=[]
    for th in theta_list:
        dset=[]
        for s in (0,1,-1):
            D=curl_matrix(L,th,s)
            U,S,VH=svd(D,full_matrices=False)
            r=np.sum(S>1e-9)
            Dr=D@VH.conj().T[:,:r]
            dset.append(Dr)
        dsets.append(dset)
    def marks(Ds,q,t):
        E=F=curv=0.
        for D in Ds:
            B=D.conj().T@((1+t*q)[:,None]*D)
            C=D.conj().T@(q[:,None]*D)
            lam,U=eigh(B)
            assert lam.min()>1e-10
            A=U.conj().T@C@U
            root=np.sqrt(lam)
            K=A/root[:,None]/root[None,:]
            E+=float(root.sum()/2)
            F+=float(np.real(np.diag(A)/root).sum()/4)
            curv+=float((abs(K)**2*(root[:,None]*root[None,:])/(root[:,None]+root[None,:])).sum()/4)
        return E,F,curv
    for qi,q in enumerate(profiles):
        S2=float(q@q);qbar=float(q.mean())
        imbalance=float(np.abs(q.reshape(3,N).sum(axis=1)-N*qbar).sum())
        balanced=imbalance<1e-8
        for j,Ds in enumerate(dsets):
            E0,d0,c0=marks(Ds,q,0)
            if balanced:
                assert abs(d0-qbar*E0/2)<1e-8
                numeric+=1
            for t in (-.5,-.2,.2,.5):
                Et,dt,ct=marks(Ds,q,t)
                # (4), (5); C=7 in the proof's exact λ<=18 convention.
                assert -1e-10<=ct<=7*S2+1e-8
                assert E0+t*d0-3.5*t*t*S2-1e-7<=Et<=E0+t*d0+1e-7
                numeric+=2
                # Center linear upper and all-flat lower, when balanced.
                if balanced:
                    ec,_,_=marks(Ds if j==0 else list_of_center,q,0)
                    assert Et>=(1+t*qbar/2)*ec-3.5*t*t*S2-1e-7
                    numeric+=1
            if j==0:
                list_of_center=Ds
            rows.append(dict(L=L,profile=qi,balanced=balanced,theta=theta_list[j].tolist(),S2=S2,E0=E0,derivative=d0,curvature=c0))
print(json.dumps(dict(exact_checks=exact,numerical_checks=numeric,rows=rows,scope='Exact rational secants; actual finite covariant curl matrix weighted by local plaquette profiles, including both noncentral and central holonomies. No full compact numerical spectral claim.'),indent=2))
