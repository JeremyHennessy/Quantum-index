"""Check exact quaternion potential and scaling powers, not a numerical spectral proof."""
import numpy as np
from fractions import Fraction as F
def mul(a,b):return np.r_[a[0]*b[0]-a[1:]@b[1:],a[0]*b[1:]+b[0]*a[1:]+np.cross(a[1:],b[1:])]
def inv(a):return a*np.array([1,-1,-1,-1])
rng=np.random.default_rng(1245);checks=0
for _ in range(500):
 a,b=rng.normal(size=(2,4));a/=np.linalg.norm(a);b/=np.linalg.norm(b)
 h=1-mul(mul(mul(a,b),inv(a)),inv(b))[0]
 assert abs(h-2*np.linalg.norm(np.cross(a[1:],b[1:]))**2)<4e-15;checks+=1
# Dimension exponent ledger for beta=kappa*(R/a)^3, vectors in (a,kappa,R).
beta=(F(-3),F(1),F(3));N=(F(-3),F(0),F(3))
def scale(x,n):return tuple(n*v for v in x)
def add(x,y):return tuple(a+b for a,b in zip(x,y))
omega=add(scale(beta,F(-1,3)),(F(-1),F(0),F(0)))
mass=add(add(scale(beta,F(-2,3)),scale(N,-1)),(F(-5),F(0),F(0)))
moment=add(mass,scale(omega,-5))
assert omega==(0,F(-1,3),-1)
assert mass==(0,F(-2,3),-5)
assert moment==(0,1,0);checks+=3
print('PASS',checks,'exact compact commutator and physical scaling checks')
