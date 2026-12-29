#!/usr/bin/env python3
"""Exact stereographic metric and numerical positive-rank trace debit checks."""
from fractions import Fraction as Q
import random,json,numpy as np
from scipy.linalg import eigh
rng=random.Random(184518)
rr=np.random.default_rng(184518)
exact=0; numeric=0
for _ in range(3000):
    x=[Q(rng.randrange(-30,31),rng.randrange(1,20)) for i in range(3)]
    r2=sum(t*t for t in x);d=1+r2/4
    u=[(1-r2/4)/d]+[t/d for t in x]
    assert sum(t*t for t in u)==1;exact+=1
    jac=[[-x[j]/d**2]+[Q(i==j,1)/d-x[i]*x[j]/(2*d**2) for i in range(3)] for j in range(3)]
    for i in range(3):
        assert sum(u[k]*jac[i][k] for k in range(4))==0;exact+=1
        for j in range(3):
            assert sum(jac[i][k]*jac[j][k] for k in range(4))==Q(i==j,1)/d**2;exact+=1
# Verify trace sqrt PSD rank bound and inverse square root comparison.
for _ in range(500):
    D=rr.normal(size=(15,10));n=rng.randrange(1,8)
    w=rr.uniform(.5,1.5,size=15)
    B=D.T@D; Bw=D.T@(w[:,None]*D);keep=D[n:];Bk=keep.T@(w[n:,None]*keep)
    l,U=eigh(B);lw,Uw=eigh(Bw);lk=eigh(Bk,eigvals_only=True)
    assert lw.min()>0 and l.min()>0
    debit=np.sqrt(lw).sum()-np.sqrt(np.maximum(lk,0)).sum()
    assert -1e-8<=debit<=n*np.sqrt(lw.max())+1e-8
    Binv=(U*(1/np.sqrt(l)))@U.T
    Bwinv=(Uw*(1/np.sqrt(lw)))@Uw.T
    assert eigh(np.sqrt(2)*Binv-Bwinv,eigvals_only=True).min()>=-1e-8
    numeric+=3
print(json.dumps(dict(exact_stereographic_checks=exact,numeric_matrix_checks=numeric,scope='Exact round metric from quaternion chart and finite positive matrix rank/inverse-square-root bounds; no stochastic compact Wilson numerical claim.'),indent=2))
