import numpy as np
from fractions import Fraction as F
from itertools import product
from math import sqrt
# Exact local quaternion algebra and spin1 connection.
axes=np.eye(3,dtype=int)
Cs=[np.array([np.cross(b,a) for b in axes]).T for a in axes]
Js=[2*np.array([np.cross(a,b) for b in axes]).T for a in axes]
assert all(np.array_equal(C,-J//2) for C,J in zip(Cs,Js))
assert np.array_equal(sum(C@C for C in Cs),-2*np.eye(3,dtype=int))
assert np.array_equal(sum(J.T@J for J in Js),8*np.eye(3,dtype=int))
# Lie derivative curl: [L_a,L_b]=-2 eps_abk L_k.
eps=lambda a,b,c:int(np.cross(axes[a],axes[b])[c])
curl=np.array([[-sum(eps(i,j,a)*eps(a,j,k) for a,j in product(range(3),repeat=2))for k in range(3)]for i in range(3)])
assert np.array_equal(curl,2*np.eye(3,dtype=int))
# Two star incidence AA* levels 5 and7; test arbitrary orthogonal shared edge
for P in [np.eye(3),-np.eye(3), np.array([[0,0,1],[1,0,0],[0,1,0]])]:
 AA=np.block([[6*np.eye(3),P],[P.T,6*np.eye(3)]])
 assert np.allclose(np.linalg.eigvalsh(AA),[5]*3+[7]*3)
assert F(1,2)+F(2,7)==F(11,14)
assert F(11,14)+F(1,2)==F(9,7)
print('exact C/J and curl, 3 incidence and complement constants passed')
# Exact Sylvester expansion for different external neutral frequencies and complement
# energies. Rational exact remainder retains external power lambda^M.
n=0
for k,lam,N,A,M in product([4,16,128],[F(1,1000),F(1,10**8),F(1,10**20)],[27,512],[F(9,7),F(2),F(100)],[3,4,5,8]):
    A=A/k
    if lam>=A:continue
    X=F(3,7);Y=(A-lam)*X
    series=sum(Y*lam**m/A**(m+1) for m in range(M))
    rem=X*lam**M/A**M
    assert series+rem==X
    # Squared inverse-fifth weight error exact (a factors cancel)
    assert rem**2/lam**5==X**2/A**(2*M)*lam**(2*M-5)
    n+=1
print('exact Sylvester and unresolved inverse-weight remainder checks',n)
# Actual physical exponent at fixed physical volume: sqrt(N) delta^(M-5/2):
for M in range(3,11):
    e=F(M)-F(5,2)-F(3,2)
    assert e==M-4
    if M>=5:assert e>0
# Local-time trace optimization scale exact in exponents.
# r³=δ H/N². Both terms squared become N^(1/3)(δH)^(1/3).
for (ne,de,he) in product(range(-5,6),repeat=3):
    re=F(de+he-2*ne,3)
    assert F(ne+re,2)==F(de+he-ne,2)-re==F(ne+de+he,6)
print('exact physical/Tanaka exponent checks',8+11**3)
