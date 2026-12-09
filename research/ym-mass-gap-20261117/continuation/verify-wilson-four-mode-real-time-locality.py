#!/usr/bin/env python3
"""Internal checks; finite Galerkin diagnostics are not a proof of continuum premises."""
from fractions import Fraction as Q
from itertools import combinations
from math import factorial, prod, pi
import random
import mpmath as mp
import numpy as np
from scipy.integrate import quad
from scipy.linalg import eigh, expm
from scipy.special import ive

def coefficients(xs):
    return [-1 / prod(x-y for k,y in enumerate(xs) if k!=j)
            for j,x in enumerate(xs)]

def r_matrix(st, cs):
    return [[sum(st[i][k]*cs[k][j] for k in range(len(st))) for j in range(len(st))]
            for i in range(len(st))]

C=coefficients([Q(j*j) for j in range(1,5)])
assert C == [Q(c,2520) for c in (7,-14,9,-2)]
K=0
for y in (Q(i,301) for i in range(302)):
    value=sum(c*y**j for j,c in enumerate(C,1))
    assert value==y*(1-y)*(7-7*y+2*y*y)/2520
    assert 0<=value<=y/360
    for n in (0,1,2):
        assert not sum(c*j**(2*n) for j,c in enumerate(C,1))
        K+=1
for w in (Q(j,43) for j in range(1,111)):
    lhs=sum(c*w/(w*w+j*j) for j,c in enumerate(C,1))
    assert lhs==w/prod(w*w+j*j for j in range(1,5))
    K+=1

random.seed(40784)
GRAPH=0
for count in (4,5,6,7):
    for z in range(24):
        faces=[(tuple(sorted(random.sample(range(count),random.randint(2,4)))),random.randint(1,4))
               for _ in range(4)]
        W=[[sum(2*c for f,c in faces if i in f and j in f) for j in range(count)] for i in range(count)]
        power=[[int(i==j) for j in range(count)] for i in range(count)]
        norms=[sum(w) for w in W]
        gamma=max(norms)
        for n in range(1,7):
            power=r_matrix(power,W)
            for start,end in combinations(range(count),2):
                # paths of successive intersecting face supports, without selecting graph vertices.
                old=[int(start in f)*2*c for f,c in faces]
                for _ in range(1,n):
                    old=[2*c*sum(old[k] for k,(g,_) in enumerate(faces) if set(f)&set(g))
                         for f,c in faces]
                path=sum(t for t,(f,c) in zip(old,faces) if end in f)
                assert path<=power[start][end]<=gamma**n
                GRAPH+=1

mp.mp.dps=70
ALIAS=CONTACT=0
for M in (9,10,11,12,17,25,51,111,501,5001):
    q=mp.mpf(1)
    b=2*mp.pi/M
    xs=[4*mp.sin(mp.pi*j/M)**2/b**2 for j in range(1,5)]
    coeff=coefficients(xs)
    assert sum(map(abs,coeff))<22
    for lag in (0,1,2,M-2,M-1):
        assert abs(sum(c*mp.cos(2*mp.pi*j*lag/M) for j,c in enumerate(coeff,1)))<mp.mpf('1e-55')
        CONTACT+=1
    for u in [mp.mpf(10)**(i/2) for i in range(-35,5)]:
        numer=sum(c*(mp.exp(-j*u)+mp.exp(-(M-j)*u)) for j,c in enumerate(coeff,1))
        val=numer/(-mp.expm1(-M*u))
        assert 0<val<88*mp.exp(-u)
        ALIAS+=1
    for w in (mp.mpf('0.03'),mp.mpf('0.4'),mp.mpf('1.9'),mp.mpf('13')):
        for j in range(1,5):
            aliasint=mp.quad(lambda t: (mp.exp(-j*t)+mp.exp(-(M-j)*t))/(-mp.expm1(-M*t))*mp.sin(w*t),[0,1,5,15,100])
            r=mp.exp(-w*b)
            discrete=b*(1-r*r)/(2*(1-2*r*mp.cos(2*mp.pi*j/M)+r*r))
            assert abs(aliasint-discrete)<mp.mpf('1e-40')
            ALIAS+=1

def matrices(size=21):
    F=np.diag(np.full(size-1,.5),1)
    F+=F.T
    # Project the exact multiplication matrix of chi_2/3, not its finite Casimir.
    G=np.diag(np.full(size-2,1/3),2)
    G+=G.T
    G+=np.diag([0]+[1/3]*(size-1))
    return F,G
def compare(E,U,F,G,L,M=11):
    p=np.exp(-L*(E-E[0]));p/=p.sum()
    Fs=U.T@F@U; Gs=U.T@G@U
    ii,jj=np.triu_indices(len(E),1)
    w=E[jj]-E[ii]
    gg=Fs[ii,jj]*Gs[jj,ii]
    q=2*pi/L
    base=(p[ii]-p[jj])*gg
    expected=2*sum(base*w/prod(w*w+(j*q)**2 for j in range(1,5)))
    realkernel=lambda t: np.exp(-q*t)*(-np.expm1(-q*t))*(7*(-np.expm1(-q*t))+2*np.exp(-2*q*t))/(2520*q**6)
    comm=lambda t: 2*np.dot(base,np.sin(w*t))
    real=quad(lambda s: q**6*realkernel(s/q)*comm(s/q),0,34,epsabs=1e-12,limit=350)[0]/q**7
    assert abs((real-expected)*q**7)<5e-10
    def Eucl(s):
        return float(np.dot(gg,p[ii]*np.exp(-s*w)+p[ii]*np.exp(-(L-s)*w))+np.dot(p,np.diag(Fs)*np.diag(Gs)))
    ev=np.array([quad(lambda z: Eucl(z)*np.cos(j*q*z),0,L,epsabs=1e-11,limit=100)[0] for j in range(1,5)])
    actual=float(np.dot(coefficients([(j*q)**2 for j in range(1,5)]),ev))
    assert abs((actual-expected)*q**7)<3e-9
    b=L/M
    cc=np.asarray(coefficients([4*np.sin(pi*j/M)**2/b**2 for j in range(1,5)]))
    cs=np.cos(2*pi*np.outer(np.arange(1,5),np.arange(M))/M)
    sampled=b*float(cc@cs@np.array([Eucl(m*b) for m in range(M)]))
    def kern(s):
        if s<1e-9: return 0
        return (cc*q**6)@(np.exp(-np.arange(1,5)*s)+np.exp(-(M-np.arange(1,5))*s))/(-np.expm1(-M*s))
    alias=quad(lambda s: kern(s)*comm(s/q),0,34,epsabs=1e-12,limit=350)[0]/q**7
    assert abs((alias-sampled)*q**7)<6e-9
    return sampled
SU=MESH=0
F,G=matrices()
j=np.arange(len(F)); He=np.diag(2*j*(j+2))
for L in (.65,1.3,2.7):
    for g in (.2,1.5,4.):
        E,U=eigh(He-g*F)
        for P,R in ((F,F),(F,G)):
            target=compare(E,U,P,R,L);SU+=3
        M=11;b=L/M
        cc=np.asarray(coefficients([4*np.sin(pi*j/M)**2/b**2 for j in range(1,5)]))
        cs=np.cos(2*pi*np.outer(np.arange(1,5),np.arange(M))/M)
        errs=[]
        for n in (8,20,64):
            step=b/(2*n);xx=1/step
            S=expm(step*g*F/2)
            W=(ive(j+1,xx)/ive(1,xx))**4
            T=(S*W)@S
            lam,U=eigh(T);la=lam/lam.max()
            wt=la**(M*2*n);Z=sum(wt)
            gg=(U.T@F@U)*(U.T@G@U)
            seq=[np.dot(la**(m*2*n),gg@(la**((M-m)*2*n)))/Z for m in range(M)]
            val=b*float(cc@cs@np.array(seq))
            errs.append(abs(val-target))
            MESH+=1
        assert errs[-1]<errs[0]*.25, (L,g,errs)

# An independent compact U(1) interacting three-square gauge-neutral diagnostic.
# Two outside plaquettes have disjoint link supports; the middle one shares an edge with each.
from itertools import product
labs=list(product(range(-2,3),repeat=3))
where={a:i for i,a in enumerate(labs)}
E0=np.array([sum(4*x*x for x in z)-2*(z[0]*z[1]+z[1]*z[2]) for z in labs],float)/2
marks=[]
for pidx in range(3):
    F1=np.zeros((len(labs),len(labs)))
    for i,z in enumerate(labs):
        zz=list(z);zz[pidx]+=1
        if tuple(zz) in where:
            f=where[tuple(zz)];F1[i,f]=F1[f,i]=.5
    marks.append(F1)
E,U=eigh(np.diag(E0)-marks[0]*.2-marks[1]*.35-marks[2]*.6)
AB=0
for L in (.7,1.6,3.2):
    for M in (9,17):
        compare(E,U,marks[0],marks[2],L,M);AB+=3

# Exact positive roots and resolvent equation; slowest rate remains after combining four modes.
CLOCK=0
for q in (2.**-j for j in range(2,23)):
    for c in (.35,1.,3.6):
        k=2*np.arcsinh(np.arange(1,5)*q/(2*c))
        assert k[0]<k[1]<k[2]<k[3] and abs(k[0]/(q/c)-1)<.025
        for r in (1,2,7):
            Z=lambda rr: np.exp(-k*abs(rr))/(2*c*c*np.sinh(k))
            assert np.max(abs((2*c*c+(np.arange(1,5)*q)**2)*Z(r)-c*c*(Z(r-1)+Z(r+1))))<1e-7
            CLOCK+=1
print(dict(exact_kernel=K,exact_graph_paths=GRAPH,alias_positive_and_normalized=ALIAS,
           contact_zeros=CONTACT,SU2_finite_comparisons=SU,Wilson_time_refinement=MESH,
           U1_disjoint_mark_comparisons=AB,clock_controls=CLOCK))
