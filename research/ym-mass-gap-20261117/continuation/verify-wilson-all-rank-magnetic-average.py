from fractions import Fraction as F
from random import Random
from itertools import product
import math
import numpy as np
from scipy.linalg import eigh, expm
from scipy.integrate import quad
from scipy.special import ive

def exact_strict_cut():
    rng=Random(91200)
    n_tests=0
    for n,N in product(range(2,19),(4,8,16)):
        for _ in range(8):
            L=sorted([F(rng.randint(1,16),16) for i in range(n)], reverse=True)
            p=[x**N/sum(y**N for y in L) for x in L]
            C=[F(0) for k in range(n)]
            chosen=F(0)
            for i in range(n):
                end=max(j for j in range(i,n) if L[j]==L[i])
                for j in range(end+1,n):
                    v=F(rng.randrange(8),21)
                    c=(L[i]+L[j])/(L[i]-L[j])*v*v
                    for k in range(i,j):
                        if L[k]>L[k+1]: C[k]+=c
                    assert p[end]==p[i]
                    chosen+=p[i]*c
                    n_tests+=1
            assert chosen<=sum(a*b for a,b in zip(p,C))
    print(n_tests, "exact unequal pairs charged through a strict cut, including ties")

def spectra(T0,V,a,N,g):
    M=expm(a*g*V/2)
    ell,U=eigh(M@T0@M)
    idx=np.argsort(-ell);ell=ell[idx]; U=U[:,idx]
    assert min(ell)>0
    energies=-np.log(ell/ell[0])/a
    p=np.exp(-N*a*energies);p/=p.sum()
    v=U.T@V@U
    return energies,p,v

def square():
    n=12
    V=(np.eye(n,k=1)+np.eye(n,k=-1))/2
    for b,a,N in ((28,.125,24),(36,.2,18),(48,.0625,32)):
        T0=np.diag((ive(np.arange(1,n+1),b)/ive(1,b))**4)
        lo,hi=-.5,.5
        w0=spectra(T0,V,a,N,0)[1]
        def run(g):
            e,p,v=spectra(T0,V,a,N,g)
            f=np.cumsum(np.diag(v))
            chi=0.; total=0.; C=np.zeros(n)
            for i in range(n):
                for j in range(i+1,n):
                    gap=e[j]-e[i]
                    assert gap>0
                    chi+=p[i]*v[i,j]**2/gap
                    w=a*v[i,j]**2/np.tanh(a*gap/2)
                    C[i:j]+=w
                    total+=p[i]*w
            assert 2*chi<=total*(1+1e-12) and total<=p@C*(1+1e-12)
            assert np.all(p<=np.exp(2*N*a*abs(g)*np.linalg.norm(V,2))*w0+1e-15)
            return f,chi,C
        fp=run(hi)[0];fm=run(lo)[0]
        for k in (0,1,2,5,8):
            q=quad(lambda g:run(g)[2][k],lo,hi,epsabs=2e-11)[0]
            assert abs(q-(fp[k]-fm[k]))<1e-8
        debit=np.exp(N*a*np.linalg.norm(V,2))*(w0@(fp-fm))/2
        assert quad(lambda g:run(g)[1],lo,hi,epsabs=2e-11)[0] <= debit
    print("3 Wilson square Galerkin pages, 15 independently integrated cut curvatures, all-rank original-period bounds")

def spikes_and_spectators():
    for eps in (1/32,1/128,1/512,1/2048):
        V=np.diag((1.,-1.)); T0=np.array([[1.,eps],[eps,1.]])
        e,p,x=spectra(T0,V,1.,4,0.)
        assert 0<e[1]-e[0]<3*eps
        assert p[0]*x[1,0]**2>=.5-1e-12
        for g in np.linspace(-eps/4,eps/4,25):
            e,p,x=spectra(T0,V,1.,4,g)
            assert 0<e[1]-e[0]<3*eps
            assert p[0]*x[1,0]**2>=.45
    for m in range(1,11):
        ps=np.array([.75,.25])
        p=np.ones(1)
        for _ in range(m):
            p=np.kron(p,ps)
        unsectorized=np.sort(p)[::-1]@np.arange(1,len(p)+1)
        assert unsectorized>=1/(4*max(p)) and abs(sum(p)-1)<1e-13
    print("100 avoided-crossing checks and 10 extensive spectator products")

if __name__=="__main__":
    exact_strict_cut();square();spikes_and_spectators()
