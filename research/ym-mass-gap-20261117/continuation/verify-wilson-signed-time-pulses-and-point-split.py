#!/usr/bin/env python3
"""Algebra/finite-regulator diagnostics, not a continuum or priority proof."""
from fractions import Fraction as Q
from math import prod, pi
import mpmath as mp
import numpy as np
from scipy.linalg import eigh, expm
from scipy.special import ive

def coeff(xs):
    return [-1/prod(x-y for k,y in enumerate(xs) if k!=j) for j,x in enumerate(xs)]

ZERO=0
for sx in range(200):
    xs=[Q(11*j+j*j,11+sx)+sx for j in range(1,5)]
    for p in ([1], [1,-1], [1,-4,2]):
        assert sum(c*sum(k*x**j for j,k in enumerate(p)) for c,x in zip(coeff(xs),xs))==0
        ZERO+=1

mp.mp.dps=50
OFFSET=PAIR=0
for M in (9,10,13,28,79,303,3001):
    b=2*mp.pi/M # q=1
    xs=[4*mp.sin(mp.pi*j/M)**2/b**2 for j in range(1,5)]
    d=coeff(xs)
    def K(t,u):
        v=t-1j*u
        return sum(c*(mp.exp(-j*v)+mp.exp(-(M-j)*v)) for j,c in enumerate(d,1))/(-mp.expm1(-M*v))
    offsets=[b*Q0 for Q0 in (mp.mpf(-1),mp.mpf('-.99'),mp.mpf('-.5'),mp.mpf('-.01'),0,mp.mpf('1e-24'),mp.mpf('.01'),mp.mpf('.45'),mp.mpf('.99999'),mp.mpf(1))]
    for u in offsets:
        for exponent in range(-34,4):
            t=mp.mpf(10)**exponent/M
            assert abs(K(t,u))<=88*mp.exp(-t)
            assert abs(K(t,u).real-K(t,-u).real)<mp.mpf('1e-36')
            OFFSET+=2
    if M>28: continue
    ch=[sum(d[j-1]*mp.cos(2*mp.pi*j*k/M) for j in range(1,5)) for k in range(M)]
    for k in (0,1,2,M-2,M-1):
        assert abs(ch[k])<mp.mpf('1e-45')
    for u in (b, b*mp.mpf('.63'), b*mp.mpf('1e-16')):
        for w in (mp.mpf('.29'),mp.mpf('2.7')):
            real=mp.quad(lambda t: K(t,u).real*mp.sin(w*t), [mp.mpf('1e-34'),mp.mpf(1)/M,1,8,25,105])
            def sample(tt):
                t=tt%(2*mp.pi)
                return mp.exp(-w*t)+mp.exp(-w*(2*mp.pi-t))
            direct=b*sum(c*(sample(k*b+u)+sample(k*b-u))/2 for k,c in enumerate(ch))/(2*(1-mp.exp(-w*2*mp.pi)))
            assert abs(real-direct)<mp.mpf('1e-36'), (M,u,w,abs(real-direct))
            PAIR+=1

BES=0
for e in (1e-4,.002,.1,.25,1,2):
    j=np.arange(180)
    r=ive(j+1,1/e)/ive(1,1/e)
    assert np.all(1-r<=e*j*(j+2)/2+3e-14)
    BES+=len(j)

# Standard projected Chebyshev multiplication matrix on the rotor.
COUNT=40
j=np.arange(COUNT)
F=np.diag(np.full(COUNT-1,.5),1);F+=F.T
# Project the exact F^2 multiplier, rather than reusing a truncation error at the top:
F2=F@F;F2[-1,-1]+=.25
# G=(4 F^2-1)/3, then C_FG= -2(1-F^2)*(8F/3).  F,G products
# for checking are evaluated with one extra exact Chebyshev row and cut back.
Fa=np.diag(np.full(COUNT+1,.5),1);Fa+=Fa.T
I=np.eye(COUNT)
FF=(Fa@Fa)[:COUNT,:COUNT];assert np.max(np.abs(FF-F2))<1e-15
F3=(Fa@Fa@Fa)[:COUNT,:COUNT]
G=(4*F2-I)/3
FG=(4*F3-F)/3
contactFG=-(16/3)*(F-F3)
contactFF=-2*(I-F2)

SPLIT=0
for g in (0,.15,.4,1.1):
    H=np.diag(2*j*(j+2))-g*F
    energy,U=eigh(H)
    assert abs((U.T@contactFF@U)[2,0])>.45
    for b in (.3,1.):
        exact=expm(-b*H/2)
        for m in (1,2,5):
            errsFF=[];errsFG=[]
            for n in (8,18,45,100):
                e=b/(2*n+m)
                W=(ive(j+1,1/e)/ive(1,1/e))**4
                S=expm(e*g*F/2)
                T=(S*W)@S
                w,vec=eigh(T)
                Tn=(vec*w**n)@vec.T
                Tm=(vec*w**m)@vec.T
                for B,AB,Cab,errs in ((F,F2,contactFF,errsFF),(G,FG,contactFG,errsFG)):
                    target=exact@Cab@exact
                    P=Tn@((F@Tm@B+B@Tm@F-AB@Tm-Tm@AB)/(2*m*e))@Tn
                    errs.append(np.linalg.norm(P-target,ord=2))
                    SPLIT+=1
            for errs in (errsFF,errsFG):
                assert errs[-1]<.36*errs[0], (g,b,m,errs)
print(dict(exact_contact_polynomials=ZERO,complex_alias_bound_and_parity=OFFSET,
           time_offset_original_period_pair_checks=PAIR,bessel_debit_checks=BES,
           actual_Wilson_point_split_finite_diagnostics=SPLIT))
