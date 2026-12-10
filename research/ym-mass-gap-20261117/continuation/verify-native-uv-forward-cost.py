#!/usr/bin/env python3
"""Check the axial free-curl coefficient, plateau subtraction and two-box algebra.
These are independent analytic/numerical fixtures, not a simulation of the
ambient compact Wilson law or a computation of the pinned terminal factor.
"""
import itertools
from fractions import Fraction as F
from itertools import product
import math
import numpy as np
from numpy.polynomial.legendre import leggauss

faces=list(itertools.combinations(range(4),2))
def beta_from_sep(t,ng=8):
    # 3D Fourier integral after exact temporal-pole integration.
    # At t>=16 the omitted spatial momentum region beyond |tp_i|=38
    # is exponentially small; compare grid order separately below.
    x0,w0=leggauss(ng)
    cut=min(np.pi*t,38)
    lengths=[j for j in (.55,1.7,4.,9.,18.,cut) if j<=cut]
    edges=[-j for j in lengths[::-1]]+[0.]+lengths
    x=np.concatenate([(right+left)/2+(right-left)*x0/2 for left,right in zip(edges,edges[1:])])
    w=np.concatenate([(right-left)*w0/2 for left,right in zip(edges,edges[1:])])
    p=x/t
    p1=p[:,None,None];p2=p[None,:,None];p3=p[None,None,:]
    sig=4*(np.sin(p1/2)**2+np.sin(p2/2)**2+np.sin(p3/2)**2)
    E=2*np.arcsinh(np.sqrt(sig)/2)
    fac=(1/(2*np.pi*t))**3*(w[:,None,None]*w[None,:,None]*w[None,None,:])
    kernel=fac*np.exp(-t*E)/(2*np.sinh(E))
    kg=[-(-np.expm1(-E)),np.expm1(1j*p1),np.expm1(1j*p2),np.expm1(1j*p3)]
    kh=[np.expm1(E),np.expm1(-1j*p1),np.expm1(-1j*p2),np.expm1(-1j*p3)]
    slots=[(0,0,0,0),(0,1,0,0),(1,0,0,0)]
    pref={}
    for a,b in product(slots,repeat=2):
        j=tuple(u-v for u,v in zip(a,b))
        if j in pref:continue
        Q=kernel*np.exp(-E*j[0]+1j*(p1*j[1]+p2*j[2]+p3*j[3]))
        D=np.zeros((4,4),dtype=complex)
        for u,v in product(range(4),repeat=2):
            D[u,v]=np.sum(Q*kg[u]*kh[v])
        B=np.zeros((6,6),dtype=complex)
        for i,(u,v) in enumerate(faces):
            for k,(a,b) in enumerate(faces):
                B[i,k]=(D[u,a] if v==b else 0)-(D[u,b] if v==a else 0)-(D[v,a] if u==b else 0)+(D[v,b] if u==a else 0)
        assert np.max(abs(B.imag))<2e-12
        pref[j]=B.real
    return np.block([[pref[tuple(u-v for u,v in zip(a,b))] for b in slots]for a in slots])

D0=np.zeros((3,3));D0[0,0]=1
D1=D0.copy()
for i,c in [(1,.47),(2,-.28)]:
    v=np.zeros(3);v[0]=1;v[i]=-1
    D1+=c*np.outer(v,v)
Q0,Q1=(np.kron(x,np.eye(6)) for x in (D0,D1))
theory=36/np.pi**4
numeric=0
results=[]
for t in (16,32,64,128):
    C=beta_from_sep(t)
    C2=beta_from_sep(2*t)
    truth=[]
    for q in (Q0,Q1):
        def cov(M):return 6*np.trace(q@M@q@M.T)
        a,b=cov(C)*t**8,(cov(C)-cov(C2))*t**8
        truth.append([a,b])
        assert abs(a-theory)<.07*theory
        assert abs(b-theory*(1-2**-8))<.07*theory
        numeric+=2
    results.append([t,*truth])
# Vary the integration order; the exact spectral comparison below uses rationals.
for t in (32,128):
    a,b=beta_from_sep(t,8),beta_from_sep(t,10)
    assert np.linalg.norm(a-b)<.002*np.linalg.norm(b)
print('Free Gaussian t^8 [covariance, two-delay contrast]; expected',theory,theory*(1-2**-8))
for x in results: print(x)

spec=0
for seed in range(18):
    e=[F(1),F(1),F(5,6),F(5,6),F(1,3),F(1,5)]
    P=[[F(((min(i,j)+3)*(max(i,j)+5)+seed)%17-8,17) for j in range(len(e))] for i in range(len(e))]
    for h,M in product((1,2,3),(8,10,14,20)):
        N=M+2*h;Z=sum(x**N for x in e)
        def c(p):
            return sum(e[i]**M*(e[j]/e[i])**p*P[i][j]**2
                for i in range(len(e)) for j in range(len(e)))/Z
        diag=sum(e[i]**M*P[i][j]**2 for i,j in product(range(len(e)),repeat=2) if e[i]==e[j])/Z
        fwd=sum(e[i]**M*P[i][j]**2 for i,j in product(range(len(e)),repeat=2) if e[i]>e[j])/Z
        for p1 in range(M//2+1):
            for p2 in range(p1,M//2+1):
                assert 0<=c(p1)-c(p2)<=fwd
                assert c(p1)>=diag
                spec+=1
        # Equality of forward/reverse sum and unfiltered zero-delay norm.
        rev=sum(e[i]**M*P[i][j]**2 for i,j in product(range(len(e)),repeat=2) if e[i]<e[j])/Z
        assert fwd+rev+diag==c(0)

conditional=0
for a,b,x,y in product((F(-2,3),F(0),F(2,3)),repeat=4):
    # Shared retained exterior H; independent local signs only conditionally.
    vals=[]
    for H,i,j in product((-1,1),repeat=3):
        vals.append((a*H+x*i,b*H+y*j))
    assert sum(v[0]*v[1] for v in vals)/8==a*b
    conditional+=1
print(f'{numeric} normalized free-curl and contrast checks; {spec} exact rational plateau/positive-band comparisons; {conditional} disjoint conditional mean controls')


window=0
for M in (16,28,40,64,95):
    for q2 in range(3,M//4+1):
        for q1 in (1,q2-1):
            for p1 in (0,max(0,q1-2)):
                p2=min(p1+2,q1)
                if p2<=p1: continue
                for r in (F(1,5),F(3,4),F(9,10),F(9999,10000),F(999999,1000000)):
                    def d(p,q):return r**p+r**(M-p)-r**q-r**(M-q)
                    rhs=F(p2-p1,q2-q1)*r**(-q2)*F(M,M-2*q2)*d(q1,q2)
                    assert 0<=d(p1,p2)<=rhs
                    window+=1
print(f'{window} exact rational near/far band-ratio controls, including ultrasoft pairs')


exact_late=exact_early=0
for R in (8,12,20,32,48):
    for h in (1,2,3):
        if R//2<h:continue
        for M in (36*R,50*R):
            e1,e2=R//2-h,3*R//4-h
            p1,p2=R-h,2*R-h
            q1,q2=4*R-h,8*R-h
            for r in (F(1,5),F(4,5),F(49,50),F(999,1000),F(999999,1000000)):
                def d(p,q):return r**p+r**(M-p)-r**q-r**(M-q)
                assert d(p1,p2)<=F(p2-p1,e2-e1)*r**(p1-e2+1)*d(e1,e2)
                exact_early+=1
                assert d(p1,p2)<=F(p2-p1,q2-q1)*r**(-q2)*F(M,M-2*q2)*d(q1,q2)
                exact_late+=1
for R in (32,64):
    cs=[beta_from_sep(t) for t in (R//2,3*R//4,R,2*R,4*R,8*R)]
    for q in (Q0,Q1):
        es=[6*np.trace(q@c@q@c.T) for c in cs]
        d0,d1,d2=[es[j]-es[j+1] for j in (0,2,4)]
        assert 0 < d0/d1 < 300 and 0 < d2/d1 < 2*4**-8
print(f'{exact_early+exact_late} exact early/late moving-window controls; 4 six-delay free contrast checks')
