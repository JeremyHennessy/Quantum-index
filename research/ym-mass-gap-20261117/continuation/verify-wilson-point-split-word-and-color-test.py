#!/usr/bin/env python3
"""Independent checks of compact quaternion identities, edge grades, and temporal limits."""
from fractions import Fraction as Q
from itertools import product,combinations
from collections import defaultdict
from random import Random
import numpy as np
from numpy.polynomial import Polynomial as P
from scipy.linalg import expm,eigh
from scipy.special import ive

def mul(v,w):
    a,b,c,d=v;x,y,z,t=w
    return (a*x-b*y-c*z-d*t,a*y+b*x+c*t-d*z,
            a*z-b*t+c*x+d*y,a*t+b*z-c*y+d*x)
def inv(v):
    a,b,c,d=v
    return a,-b,-c,-d
def dot(x,y):
    return sum(a*b for a,b in zip(x,y))
def imag(x):return x[1:]
def randq(rng):
    a,b,c=(Q(rng.randrange(-8,9),rng.randrange(1,11)) for _ in range(3))
    s=a*a+b*b+c*c
    return ((1-s)/(1+s),2*a/(1+s),2*b/(1+s),2*c/(1+s))
def derivative(U,path,axis):
    unit=tuple(int(j==axis) for j in range(4))
    # Actual left multiplication on the shared link before forming the loop.
    return mul(mul(unit,U),path)[0]

rng=Random(20261210)
QUAT=0
for n in range(450):
    U,A,B,C,D=(randq(rng) for _ in range(5))
    F=mul(U,A);G=mul(U,B)
    dF=tuple(derivative(U,A,x) for x in (1,2,3))
    dG=tuple(derivative(U,B,x) for x in (1,2,3))
    assert dF==tuple(-x for x in imag(F)) and dG==tuple(-x for x in imag(G))
    assert dot(dF,dF)==1-F[0]**2
    assert dot(dF,dG)==mul(A,inv(B))[0]-F[0]*G[0]
    assert dot(dF,dG)==mul(F,inv(G))[0]-F[0]*G[0]
    # Independent orientation check: v(t)^{-1} follows derivative -U^{-1} e_i.
    new_path=mul(A,U)
    for axis in (1,2,3):
        unit=tuple(int(j==axis) for j in range(4))
        tangent=tuple(-x for x in mul(mul(inv(U),unit),new_path))
        Pback=mul(new_path,inv(U))
        assert tangent[0]==imag(Pback)[axis-1]
    # Exact second Haar moments using the signed coordinate atoms.
    atoms=[tuple(z*int(j==i) for j in range(4)) for i in range(4) for z in (-1,1)]
    assert sum(mul(e,A)[0]*mul(e,B)[0] for e in atoms)/8==mul(A,inv(B))[0]/4
    assert sum(mul(e,C)[0]*mul(e,D)[0] for e in atoms)/8==mul(C,inv(D))[0]/4
    QUAT+=10

GEOM=0
for ns in ((5,5,5),(5,6,7),(6,6,6),(7,8,5)):
    def step(v,d):
        u=list(v);u[d]=(u[d]+1)%ns[d];return tuple(u)
    faces={};by_e=defaultdict(list)
    for v in product(*(range(n) for n in ns)):
        for i,j in combinations(range(3),2):
            f=(v,i,j);edges=frozenset(((v,i),(v,j),(step(v,i),j),(step(v,j),i)))
            assert len(edges)==4
            faces[f]=edges
            for e in edges:by_e[e].append(f)
    assert len(set(faces.values()))==len(faces)
    signatures={}
    for e,adj in by_e.items():
        assert len(adj)==4
        vs=(e[0],step(*e))
        for a,b in combinations(adj,2):
            sa,sb=faces[a],faces[b]
            assert sa&sb=={e}
            def interior(path):return {v for x in path for v in (x[0],step(*x))}.difference(vs)
            assert len(interior(sa-{e}))==len(interior(sb-{e}))==2 and not interior(sa-{e})&interior(sb-{e})
            sig=(e,sa^sb);pair=tuple(sorted((a,b)))
            assert sig not in signatures or pair==signatures[sig]
            signatures[sig]=pair
            GEOM+=1

# From the round SU(2) scalar Haar beta law E(x^2)=1/4.
fourth_constant=Q(1,4)**2
squares=(fourth_constant,Q(1,4)**3,fourth_constant-Q(1,4)**3)
assert squares==(Q(1,16),Q(1,64),Q(3,64))
assert squares[2]/4==Q(3,256)
# Direct degree-four harmonic projection on the 4-real-dimensional quaternion chart.
from sympy import symbols, Poly, Rational
from math import prod
a0,a1,a2,a3,b0,b1,b2,b3=VARS=symbols('a0:4 b0:4')
J=sum(a*b for a,b in zip(VARS[:4],VARS[4:]))
h4=a0**2*b0**2-(a0**2+b0**2)/8-J*a0*b0/2+Rational(1,48)+J**2/24
def sphere_integral(indices):
    if any(k%2 for k in indices):return Q(0)
    k=[q//2 for q in indices]
    return Q(prod(prod(Q(2*j+1,2) for j in range(x)) for x in k))/prod(2+j for j in range(sum(k)))
hs=Q(0)
for mon,co in Poly(h4*h4,*VARS).terms():
    hs+=Q(int(co.p),int(co.q))*sphere_integral(mon[:4])*sphere_integral(mon[4:])
assert hs==Q(5,2304)
assert 16*hs==Q(5,144) and 4*hs==Q(5,576)


# Two distinct analytic constructions of the limiting multiplier:
# collect distance-in-time weights via direct pairs or sum across word cuts.
def qder(f): return P([i*x for i,x in enumerate(f.coef)][1:] or [Q(0)])
WORDS=0
for _ in range(180):
    size=rng.randrange(2,8)
    F=[P([Q(rng.randrange(-5,6),rng.randrange(1,5)) for _ in range(4)]) for _ in range(size)]
    gaps=[rng.randrange(0,6) for _ in range(size-1)]
    lhs=P([Q(0)]);rhs=P([Q(0)])
    for i,j in combinations(range(size),2):
        R=P([Q(1)])
        for k in range(size):
            if k!=i and k!=j:R=R*F[k]
        lhs+=sum(gaps[i:j])*R*qder(F[i])*qder(F[j])
    for j,m in enumerate(gaps,1):
        L=P([Q(1)]); R=P([Q(1)])
        for v in F[:j]:L=L*v
        for v in F[j:]:R=R*v
        rhs+=m*qder(L)*qder(R)
    assert list(lhs.trim().coef)==list(rhs.trim().coef)
    WORDS+=1

size=36
Fbig=np.diag(np.full(size+20-1,.5),1);Fbig+=Fbig.T
F=Fbig[:size,:size]
js=np.arange(size)
def poly(R):
    X=np.zeros_like(Fbig)
    I=np.eye(len(Fbig))
    for c in R.coef[::-1]:X=X@Fbig+float(c)*I
    return X[:size,:size]
NUM=0
test_words=[([P([0,1]),P([0,1]),P([0,1])],[1,3]),
            ([P([0,1]),P([1,0,-1]),P([1,2])],[2,3]),
            ([P([0,1]),P([1,0,-1]),P([1,-2]),P([0,1])],[2,0,4]),
            ([P([1,-2]),P([1,0,1]),P([1,-1]),P([0,1])],[0,3,1])]
for words,gaps in test_words:
    C=P([0.])
    for i,j in combinations(range(len(words)),2):
        w=-2*P([1,0,-1])*words[i].deriv()*words[j].deriv()*sum(gaps[i:j])
        for k,Pp in enumerate(words):
            if k!=i and k!=j:w=w*Pp
        C=C+w
    product_poly=P([1.])
    for R in words:product_poly=product_poly*R
    fm=list(map(poly,words));fmprod=poly(product_poly);cm=poly(C)
    for b,g in ((.4,.2),(.8,.6),(1.3,1.4)):
        H=np.diag(2*js*(js+2))-g*F
        T0=expm(-b*H/2); exact=T0@cm@T0
        errs=[]
        for k in (12,28,65,145):
            e=b/(2*k+sum(gaps))
            W=(ive(js+1,1/e)/ive(1,1/e))**4
            S=expm(e*g*F/2); T=(S*W)@S
            w,V=eigh(T);w=np.maximum(w,0)
            power=lambda m:(V*w**m)@V.T
            U=fm[0]
            for m,A in zip(gaps,fm[1:]):U=U@power(m)@A
            Tr=power(sum(gaps));G=power(k)
            ans=G@((U+U.T-fmprod@Tr-Tr@fmprod)/(2*e))@G
            errs.append(np.linalg.norm(ans-exact,2))
            NUM+=1
        assert errs[-1]<.29*errs[0],(b,g,gaps,errs)
print(dict(exact_quaternion_derivative_fusion_Haar=QUAT,nonaliasing_grade_geometry=GEOM,
           exact_word_gradient_identities=WORDS,adjoint_harmonic_squared_norm=str(16*hs),actual_SU2_Wilson_word_Galerkin=NUM))
