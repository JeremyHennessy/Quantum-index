from fractions import Fraction as F
from itertools import product
def cross(x,y):return [x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]]
def dot(x,y):return sum((a*b for a,b in zip(x,y)),F(0))
n=0
A=list(map(F,[8,12,16]))
for kap,j in product([4,8,16,64,256,1024],range(4,61)):
    kap=F(kap);lam=F(1,2**j);d=F(3,2)/kap;c=3/kap;E0=F(2);N=F(1)
    x=[a-lam/2 for a in A];ell=[e-c for e in x]
    cc=[1-lam**2/(4*e**2) for e in x];z=cross(cc,ell)
    assert dot(z,cc)==0 and dot(z,ell)==0 and dot(z,z)>0
    # Columns X0=sqrt(u)*(1,1,1), X1=sqrt(v)*z.
    u=6*(kap*N-E0)/(kap**2*sum(a-c for a in A))
    v=6*(kap*N-E0-lam)/(kap**2*sum((a-lam-c)*w*w for a,w in zip(A,z)))
    assert u>0 and v>0
    m00=3*u;m11=v*dot(z,z)
    # Full diagonal and offdiagonal midpoint Ward.
    assert u*sum(A)==6*(kap*N-E0)/kap**2+c*m00
    assert v*sum((a-lam)*w*w for a,w in zip(A,z))==6*(kap*N-E0-lam)/kap**2+c*m11
    assert dot(x,z)==c*sum(z)
    # Block positivity via norm/trace bound and V>=0.
    assert (m00+m11)/(min(A)-1/(2*kap)) < d
    assert kap*(m00+m11)/2 < E0
    # O2 is exactly zero; original J has a nonvanishing lambda^2 pole coefficient.
    q=dot(z,[1/e**2 for e in x]);assert sum(z)==lam**2*q/4 and q!=0
    b4=dot(z,[ci/e**2 for ci,e in zip(cc,x)]);assert b4!=0
    # J^2 /lambda^4 = kap^2 u v q^2/16; fixed positive lower as lambda ->0
    scaled=kap**2*u*v*q*q/16
    assert F(1,10**12)<scaled<F(1,10**2)
    assert lam**-5 * (kap**2*u*v*sum(z)**2)==scaled/lam
    # Exact midpoint remainder O2+lambda^2 O4/4.
    assert dot(z,cc)+lam**2/4*b4==sum(z)-lam**4/16*dot(z,[1/e**4 for e in x])
    n+=1
print("PASS",n,"exact full midpoint Ward identities, positive Schur comparator and divergent inverse-fifth controls")
# Exact Ward-center second-order Taylor decomposition.
n=0
for kap,E in product(range(4,40),[F(9,7),F(2),F(4),F(7,3),F(16),F(1,2)]):
    c=F(3,kap)
    K=(E-c)**2*(2*E+c)/(c**3*E**2)
    assert E**-2==c**-2-2*c**-3*(E-c)+K and K>=0
    n+=1
print("PASS",n,"exact Ward-centered reciprocal identities")
