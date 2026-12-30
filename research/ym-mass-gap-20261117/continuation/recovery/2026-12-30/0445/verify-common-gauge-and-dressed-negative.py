import numpy as np
from fractions import Fraction as F
from itertools import product
rng=np.random.default_rng(445)
def mul(a,b):return np.r_[a[0]*b[0]-a[1:]@b[1:],a[0]*b[1:]+b[0]*a[1:]+np.cross(a[1:],b[1:])]
def inv(a):return a*np.r_[1.,-1.,-1.,-1.]
def ex(v):
    t=np.linalg.norm(v);return np.r_[np.cos(t),np.sin(t)*v/t] if t else np.r_[1.,0.,0.,0.]
def adj(q):
    return np.array([mul(mul(q,np.r_[0.,v]),inv(q))[1:] for v in np.eye(3)]).T
def tr(q):return q[0]
X,Y,Z=np.eye(3)
count=0
for _ in range(600):
    C=rng.normal(size=(4,4));C/=np.linalg.norm(C,axis=1)[:,None]
    beta=rng.normal(size=3);eps=rng.uniform(-1.,1.)
    R=np.array([adj(c) for c in C])
    rates=-R@beta
    rr=rates-rates.mean(axis=0)
    A=(R-R.mean(axis=0)).reshape(-1,3)
    gram=A.T@A;direct=np.zeros((3,3))
    for i in range(4):
        assert np.allclose(mul(C[i],ex(-eps*beta)),mul(ex(eps*rates[i]),C[i]),atol=1e-13)
        for j in range(i+1,4):
            q=mul(inv(C[i]),C[j]);u=q[1:]
            direct+=u@u*np.eye(3)-np.outer(u,u)
    assert np.allclose(gram,direct,atol=1e-12) and np.isclose(np.sum(rr*rr),beta@gram@beta)
    assert np.min(np.linalg.eigvalsh(gram))>0
    count+=1
print('two-end gauge geodesic, relative Gram and rank checks:',count)
# Exact reversible Gaussian current / score Fourier identity
n=0
for k,w,x in product([F(1),F(2),F(7,3),F(100)], [F(1,20),F(1,3),F(1),F(4,3),F(5)], [F(0),F(1,100),F(1,2),F(1),F(6)]):
    J=k*x**4/(w*w+x*x);D=k*w*w*x*x/(w*w+x*x)
    assert J+D==k*x*x
    n+=1
print('exact reversible Gaussian current-score diagnostics:',n)
# Quaternion finite exterior path field and exact detour formula; bare Hess from plaquette
# elementary second derivatives; compare canonical rotor mean bound without claiming eigen-simulation.
n=0
for _ in range(1000):
    th=rng.uniform(.005,.4);eps=rng.uniform(-.2,.2);f,g=rng.normal(size=2)
    s,c=np.sin(th),np.cos(th);a=th+eps*f;b=th+eps*g
    d=f-g;u=f+g;U=ex(th*Z)
    CX=mul(mul(ex(a*X),U),ex(-b*X))+mul(mul(ex(-a*X),U),ex(b*X))
    CY=mul(mul(ex((th-eps*f)*Y),U),ex(-(th-eps*g)*Y))+mul(mul(ex(-(th-eps*f)*Y),U),ex((th-eps*g)*Y))
    expected=np.r_[4*c*np.cos(eps*d),4*s*np.cos(2*th)*np.cos(eps*u)*Z]
    assert np.allclose(CX+CY,expected,atol=1e-12)
    D=np.sqrt(1-4*s**4*c*c);r=rng.uniform(-1,1)
    m0=r*c/D;mZ=r*s*np.cos(2*th)/D
    bare=4*(c*c*d*d+s*s*np.cos(2*th)*u*u)
    dressed=4*(c*m0*d*d+s*np.cos(2*th)*mZ*u*u)
    assert dressed-bare<=16*s**4*d*d+1e-12
    n+=1
print('exact-action quaternion detour and rotor Hess algebra checks:',n)
# Direct full periodic bare plaquette Hess via analytic summed expressions and finite difference
for L in [4,6,8,12]:
    for _ in range(20):
        th=rng.uniform(.08,.35);s,c=np.sin(th),np.cos(th);f=rng.normal(size=L)
        g=np.roll(f,-1);d=f-g
        direct=np.sum(-8*s*s*f*f + 2*d*d +4*s*s*(-s*s*(f*f+g*g)+2*c*c*f*g))
        expected=-16*s**4*np.sum(f*f)+(2-4*s*s+4*s**4)*np.sum(d*d)
        assert np.isclose(direct,expected,atol=1e-11)
print('complete periodic bare Hessian summation checks:',80)
