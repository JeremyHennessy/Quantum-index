"""Exact ladder/thermal identities and independent finite numerical diagnostics."""
from fractions import Fraction as F
from math import ceil, exp, pi, sqrt
import numpy as np
from scipy.linalg import eigh, eigh_tridiagonal
from scipy.special import ive

geometric=0
for a in range(1,15):
    for den in (16,23,31,47):
        q=F(a,den)
        for M in (1,2,5,12):
            s2=(q+q*q)/(1-q)**2
            s1=q/(1-q)
            total=(3+q)/(4*(1-q)**2)
            prefix=(1-q)*sum(q**k*F((2*k+2)*(2*k+3),8) for k in range(M))
            # Tail, set k=M+j and use independently generated geometric moments.
            tail=q**M*(4*s2+(8*M+10)*s1+4*M*M+10*M+6)/8
            assert prefix+tail==total
            geometric+=1

# Rational Hermite-polynomial recurrence: x H_n = H_{n+1}/2+n H_{n-1}.
# After L2 normalization, multiply by the ratio of the n and n+2 norms.
ladder=0
for k in range(400):
    n=2*k+1
    raw=F(1,4)  # x^2 H_n coefficient of H_(n+2)
    normalized_square=raw**2*4*(n+1)*(n+2)
    assert normalized_square/2==F((2*k+2)*(2*k+3),8)
    # y^2/2 is nu/sqrt(2) times x^2 in standard oscillator coordinates.
    ladder+=1

def fd(interval, kinetic, potential, num=6, dx=.0075):
    N=ceil(interval/dx)
    cell=interval/N
    x=np.arange(1,N)*cell
    V=potential(x)
    d=kinetic/cell**2
    E,U=eigh_tridiagonal(2*d+V,np.full(N-2,-d),select='i',select_range=(0,num-1))
    P=U.T@(V[:,None]*U)
    return E,np.abs(np.diag(P,1))

pinning=0
for v in (.10,.17,.26):
    omega=2*sqrt(2)*v
    limits=np.array([(2*sqrt(2)*k+3/sqrt(2))*v for k in range(6)])
    want=np.array([v*sqrt((2*k+2)*(2*k+3)/8) for k in range(5)])
    last=None
    for G in (12,36,144,576):
        En,marks=fd(pi*sqrt(G),v*v,lambda y:2*G*np.sin(y/(2*sqrt(G)))**2)
        err=np.max(abs(En-limits))/omega + np.max(abs(marks-want))/omega
        if last is not None: assert err<last
        last=err
        pinning+=1
    assert last<.021,(v,last)

def transfer(a,G,v,n):
    e=v/sqrt(G)
    beta=2/(a*e*e);u=a*G/2
    j=np.arange(1,n+1)
    # Reintroduce the e^u cancelled by ive to recover the correct multiplication.
    M=exp(u)*(ive(abs(j[:,None]-j[None,:]),u)-ive(j[:,None]+j[None,:],u))
    K=(ive(j,beta)/ive(1,beta))**4
    T=(M*K)@M
    vals,U=eigh(T,subset_by_index=(n-6,n-1))
    E=-np.log(vals[::-1])/a+e*e+G
    return E

mesh=0
for G,v in ((2,.25),(3,.32),(4,.28)):
    e=v/sqrt(G)
    limit,_=fd(pi,e*e,lambda t:2*G*np.sin(t/2)**2,dx=.001)
    e0=None
    for a in (.026,.013,.0065,.00325):
        A=transfer(a,G,v,64); B=transfer(a,G,v,96)
        assert np.max(abs(A-B))<1e-8
        # Use gaps to cancel the arbitrary common vacuum shift.
        d=float(np.max(abs((A-A[0])-(limit-limit[0]))))
        if e0 is not None: assert d<e0
        e0=d
        mesh+=1
    assert e0<2e-4,(G,v,e0)
print(f"{geometric} exact thermal-sum decompositions; {ladder} ladder normalizations; {pinning} finite pinning trajectories; {mesh} native Wilson mesh comparisons")
