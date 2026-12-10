#!/usr/bin/env python3
"""Internal fixtures for one-seam Wilson electric coefficients.
Uses independent group quadrature, symbolic differentiation, and an open-square
Galerkin transfer with the magnetic half-weights present. Not a continuum test.
"""
import math
import numpy as np
from numpy.polynomial.legendre import leggauss
from scipy.special import roots_chebyu, ive
import mpmath as mp
import sympy as sp

# Derive (1-D^2)^2 coefficients using the ODE rather than the claimed formula.
b, lam = sp.symbols("b lam", positive=True)
a, c = sp.Integer(1), sp.Integer(0)
seq = [(a, c)]
for _ in range(4):
    a, c = (sp.expand(sp.diff(a,b)+(1+lam/b**2)*c),
            sp.expand(a+sp.diff(c,b)-3*c/b))
    seq.append((a,c))
assert sp.simplify(b*b*(1-2*seq[2][0]+seq[4][0]) -
                   (15+lam*(lam+27)/b**2)) == 0
assert sp.simplify(b*b*(-2*seq[2][1]+seq[4][1]) +
                   10*(lam+6)/b) == 0

mp.mp.dps = 42
ratios = 0
for n in (0,1,2,3,5,10,25,50,100,250,500,1000,2500):
    nu = n+1
    for beta in (mp.mpf(".01"),mp.mpf(".2"),1,2,5,10,32,128,512,2000):
        x = mp.mpf(beta)
        actual = mp.besseli(nu+1,x)/mp.besseli(nu,x)
        rlo = x/(nu+1+mp.sqrt((nu+1)**2+x*x))
        assert 0 < rlo < actual < 1
        exact = -x-mp.log(2)+mp.log(mp.besseli(nu,2*x)/mp.besseli(nu,x))
        assert exact >= -mp.log(4)+mp.mpf(n*n)/(8*(x+n))
        ratios += 1

def data(n, beta):
    n = np.asarray(n)
    ll = n*(n+2)
    rr = ive(n+2,beta)/ive(n+1,beta)
    dc = n/beta+rr
    return 2*ive(n+1,beta)/beta,dc,3*dc-ll/beta,15+ll*(ll+27)/beta**2-10*(ll+6)*dc/beta

r, w = roots_chebyu(60)
w *= 2/np.pi
t, tw = leggauss(7)
tw *= .5
ph = np.arange(12)*(2*np.pi/12)
R = np.broadcast_to(r[:,None,None],(len(r),len(t),len(ph))).ravel()
ind = (np.sqrt(1-r*r)[:,None,None]
       *np.sqrt(1-t*t)[None,:,None])*np.ones((1,1,len(ph)))
U = np.stack([(ind*np.cos(ph)).ravel(), (ind*np.sin(ph)).ravel(),
              np.broadcast_to(np.sqrt(1-r*r)[:,None,None]*t[None,:,None],(len(r),len(t),len(ph))).ravel()],axis=1)
W = np.broadcast_to(w[:,None,None]*tw[None,:,None]/len(ph),(len(r),len(t),len(ph))).ravel()
J = np.array([[[0,-1j],[-1j,0]], [[0,-1],[1,0]], [[-1j,0],[0,1j]]],complex)
G = R[:,None,None]*np.eye(2)[None,:,:]+np.einsum('ai,ijk->ajk',U,J)
ang = 0
for n in range(5):
    # Symmetric tensors, with polarization normalization independent of Fourier integration.
    basis = np.zeros((2**n,n+1))
    for k in range(2**n):
        pc = k.bit_count(); basis[k,pc]=1/math.sqrt(math.comb(n,pc))
    P = np.ones((len(R),1,1),complex)
    for _ in range(n):
        P = np.einsum('aij,akl->aikjl',P,G).reshape(len(R),2*P.shape[1],2*P.shape[2])
    rep = np.einsum('ip,aij,jq->apq',basis,P,basis,optimize=True).conj().swapaxes(1,2)
    gen = []
    for j in range(3):
        D = np.zeros((2**n,2**n),complex)
        for k in range(n):
            D += np.kron(np.kron(np.eye(2**k),J[j]),np.eye(2**(n-k-1)))
        gen.append(basis.T@D@basis)
    assert all(np.linalg.norm(D,2) <= n+1e-12 for D in gen)
    for beta in (1.,3.,10.,32.,80.):
        k,d,s2,s4 = data(n,beta)
        ww = W*np.exp(-beta*(1-R))/k
        def calc(f):
            return np.einsum('a,a,aij->ij',ww,np.broadcast_to(f,R.shape),rep)
        def ck(got,expected):
            assert np.max(np.abs(got-expected)) <= 3e-9*max(1.,np.max(np.abs(expected)))
        I = np.eye(n+1)
        ck(calc(1),I);ck(calc(beta*(1-R*R)),s2*I);ck(calc(beta**2*(1-R*R)**2),s4*I)
        for i in range(3):
            ck(calc(beta**.5*U[:,i]),-gen[i]/beta**.5)
            for j in range(3):
                ck(calc(beta*U[:,i]*U[:,j]),(d*I if i==j else 0)
                   +(gen[i]@gen[j]+gen[j]@gen[i])/(2*beta))
        ang += 15

# Spin probabilities and Hilbert norm in a genuine (Galerkin) compact square
# with the interacting M present; no projection onto low physical energies.
checks = 0
for beta in (1.,2.,4.,8.,16.,25.,50.):
    nodes, weights = roots_chebyu(120)
    angs = np.arccos(nodes)
    n = np.arange(35)
    chi = np.sin((n[:,None]+1)*angs[None,:])/np.sin(angs[None,:])
    M = (chi*(weights*(2/np.pi)*np.exp(beta*(nodes-1)/2)))@chi.T
    k,_,s2,s4 = data(n,beta)
    K = (k/k[0])**4
    T = (M*K)@M
    norm = np.linalg.eigvalsh(T)[-1]
    A = T/norm
    e,Uv=np.linalg.eigh(A)
    e=np.maximum(e,0)
    LU = (np.sqrt(K/norm)[:,None]*M)@Uv
    q = n*n/(beta+n)
    for N in (6,10,20):
        Z=sum(e**N)
        pi=(np.abs(LU)**2)@(e**(N-1))/Z
        assert abs(pi.sum()-1)<2e-11
        assert pi@np.exp(q/8)<=4+1e-12
        for score in (s2,s4):
            for X in (0.,1.,3.,8.):
                d = score*(q>=X)
                Rm=(M*(K*d/norm))@M
                for g in (0,1):
                    h=2*g+1
                    if 2*h>N: continue
                    P=(Uv.T@Rm@Uv)*(e[:,None]*e[None,:])**g
                    S=e[:,None]**(N/2-h)*P/np.sqrt(Z)
                    assert np.sum(S*S) <= pi@(d*d)+5e-10
                    # Strict positive physical energy orientation, not a label cut.
                    assert np.sum(S[e[:,None]>e[None,:]]**2)<=pi@(d*d)+5e-10
                    checks += 1
print(f"2 symbolic curvature identities; {ratios} Bessel comparisons; "
      f"{ang} independent SU(2) angular/radial quadratures; "
      f"{checks} interacting Wilson padded thermal tests")

# Adjacent exact normalized endpoint/seam words; repeated comparison costs
# measured on the original N rhythm, and a noncommuting invariant spatial mark.
word_checks=0
for beta in (1.,3.,7.,17.,35.):
    nodes, weights = roots_chebyu(120)
    n=np.arange(30); chis=np.sin((n[:,None]+1)*np.arccos(nodes)[None,:])/np.sqrt(1-nodes*nodes)
    def mult(f):
        return (chis*(weights*(2/np.pi)*f))@chis.T
    M=mult(np.exp(-beta*(1-nodes)/2))
    k, _, f, j=data(n,beta)
    k2,*_=data(n,2*beta)
    K=(k/k[0])**4
    T=(M*K)@M
    norma=np.linalg.eigvalsh(T)[-1]; A=T/norma
    S=(M*(K*k2/k/norma))@M  # change one of the four true loop link convolutions
    # A genuine bounded invariant spatial curvature mark (no fake capacity).
    G=mult(1-nodes*nodes)
    for N in (6,10,16):
        eig,Uv=np.linalg.eigh(A);eig=np.maximum(eig,0)
        Z=sum(eig**N)
        assert sum(np.maximum(np.linalg.eigvalsh(S),0)**N)<=Z*(1+1e-10)
        def snorm(B):
            return np.sum(np.linalg.svd(B,compute_uv=False)**N)**(1/N)
        for th in (0.,1.,4.):
            R=[]; bounds=[]
            for v in (f,j):
                tail=v*(n*n/(beta+n)>th)
                b=np.max(np.abs(tail*k/k2))
                rm=(M*(K*tail/norma))@M
                assert snorm(rm) <= b*Z**(1/N)+1e-11
                R.append(rm);bounds.append(b)
            for g in (0,1):
                h=2+g
                if 2*h>N: continue
                heat=(Uv*eig**(N/2-h))@Uv.T
                blank=(Uv*eig**g)@Uv.T
                P=R[0]@blank@G@R[1]
                error=np.linalg.norm(heat@P,'fro')/np.sqrt(Z)
                assert error<=bounds[0]*bounds[1]*np.linalg.norm(G,2)+1e-11
                word_checks+=1
print(f"{word_checks} adjacent/blank-split mixed Wilson word bounds with true magnetic factors")


# Exact finite nonabelian trace comparator for the charge projection step.
# This is a separate group-theoretic test, not a substitute for the SU(2) proof.
from itertools import permutations
Gp=list(permutations(range(3)))
def mul(g,h): return tuple(g[h[i]] for i in range(3))
def inv(g): return tuple(g.index(i) for i in range(3))
def ch(g): return sum(g[i]==i for i in range(3))-1
def perm(seq):
    d=len(seq); x=np.zeros((d,d),dtype=object)
    for j,i in enumerate(seq): x[i,j]=1
    return x
acts=[perm([Gp.index(mul(mul(g,h),inv(g))) for h in Gp]) for g in Gp]
ext=[perm(g) for g in Gp]
charge=sum(np.kron(u,v) for u,v in zip(acts,ext))
neut=sum(acts)
assert np.array_equal(charge@charge,6*charge)
assert np.array_equal(neut@neut,6*neut)
ncheck=0
for b0 in (2,3,5,8):
    for m0 in (1,2,3):
        mag=np.diag(np.array([m0**(ch(g)+1) for g in Gp],dtype=object))
        K=np.array([[b0**(ch(mul(g,inv(h)))+1) for h in Gp] for g in Gp],dtype=object)
        T=mag@K@mag
        assert all(np.array_equal(T@u,u@T) for u in acts)
        for nn in (2,4,6,8,10):
            S=np.linalg.matrix_power(T,nn)
            vals=[np.trace(S@u) for u in acts]
            z6=np.trace(S@neut)
            charged6=np.trace(np.kron(S,np.eye(3,dtype=object))@charge)
            assert min(vals)>=0 and charged6==sum(v*np.trace(u) for v,u in zip(vals,ext))
            assert charged6>=z6 and charged6<=3*z6  # includes trivial + standard
            ncheck+=1
print(f"{ncheck} exact S3 nonabelian charged vs neutral twisted-trace tests")
