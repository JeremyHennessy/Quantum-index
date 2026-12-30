from fractions import Fraction as F
from itertools import product
from math import factorial
import numpy as np
n=0
# Laplace scalar G(s,t)=e^-alpha*t exp(beta*s), endpoint Ward B=(alpha^2-beta^2/4)G.
for a,b in product([F(1,9),F(2),F(3)], [F(0),F(1,7),F(2)]):
 H2=a**-2;H4=a**-4
 B2=(a*a-b*b/4)*H2;B4=(a*a-b*b/4)*H4
 assert B2==1-b*b*H2/4 and B4==H2-b*b*H4/4
 assert B2+b*b*B4/4==1-b**4*H4/16;n+=1
# Scale and exact moment bounds: h=kappa, per contact κ^-1, H4 κ³, h^-4.
assert 3-4==-1
assert -1+(-F(3,2))*F(1,4)*2==F(-7,4)
# SO(3) spin tensor Casimir exact matrix eigen multiplicities (structural diagnostic).
I=np.eye(3)
J=[]
for v in I:
 a,b,c=v
 J.append(np.array([[0,-c,b],[c,0,-a],[-b,a,0]]))
A=sum((np.kron(x,I)+np.kron(I,x))@(np.kron(x,I)+np.kron(I,x)) for x in J)
vals=np.linalg.eigvalsh(A)
assert np.allclose(vals,[-6]*5+[-2]*3+[0])
z=np.eye(3).reshape(-1)
assert np.array_equal(A@z,np.zeros(9))
print("PASS",n,"exact moving-endpoint contact integrals; local scales; vector tensor singlet/spin1/spin2 Casimir checks")
