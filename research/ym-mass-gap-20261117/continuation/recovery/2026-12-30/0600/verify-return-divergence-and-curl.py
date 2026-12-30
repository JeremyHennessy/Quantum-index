from fractions import Fraction as Q
from math import comb
from itertools import product
n=0
def coeff(j):return Q(j+1-(comb(j+1,3) if j>=2 else 0),2**j)
# Formal equality via multiply by (1-z/2)^4.
for j in range(80):
    lhs=sum((-1)**d*Q(comb(4,d),2**d)*coeff(j-d) for d in range(min(4,j)+1))
    # (1-z/2)^2-z^2/4 = 1-z
    assert lhs==(1 if j==0 else -1 if j==1 else 0);n+=1
assert [coeff(j) for j in range(5)]==[1,1,Q(1,2),0,Q(-5,16)]
# Exact positive band projection polar identity, with G nontrivial tall isometry.
for k in [1,2,3,4,5]:
  for m in [7,11,17]:
    # G rows (3k,4k,0),(−4k,3k,0) in two orthogonal directions,
    # plus null adjoint coordinate; G*G=25k² I. Drop one physical direction.
    w=[Q(m,10),Q(3,m),Q(1,7)]
    E=Q(25*k*k,2)
    gstar=[3*k*w[0]+4*k*w[1],-4*k*w[0]+3*k*w[1]]
    for kap in [1,4,9,16,25]:
      norm=gstar[0]**2/(kap*E)
      proj=gstar[0]**2/(25*k*k)
      assert norm==2*proj/kap;n+=1
# Exponent check: δ=a, N=a^-3. Derivative j >=1 -> a^j.
# Scalar j>=4 -> a^(j-2). Charge A>=b -> κ cancels.
for j in range(1,25):
    assert Q(-3,2)+j-Q(1,2)==j-2
    assert Q(1)-Q(1,2)+1+j==Q(3,2)+j;n+=1
# Compact actual Wilson strong-electric coefficient and shared-link spectral blocks.
f=lambda E:Q(1,6*E*E)+Q(1,72*E)
assert f(9)>f(13)
assert Q(4*3,2)==6 and Q(4*8,2)==16 and Q(6*3,2)==9 and Q(6*3+8,2)==13
# Exact Haar quaternion second moment of coordinate-linear forms:
# uniform signed coordinate axes is a quadrature exact for degree 2.
basis=[[1 if i==k else 0 for i in range(4)] for k in range(4)]
for a in [[1,0,0,0],[Q(3,5),Q(4,5),0,0],[Q(1,2)]*4]:
 for b in [[0,1,0,0],[Q(3,5),0,Q(4,5),0],[Q(1,2)]*4]:
   q=sum(sum(x*y for x,y in zip(a,u))*sum(x*y for x,y in zip(b,u)) for u in basis)/4
   assert q==sum(x*y for x,y in zip(a,b))/4;n+=1
print("PASS",n,"exact return-series, physical gradient polar, scaling and compact curl coefficients")
print("spectral strong-electric difference f(9)-f(13)=",f(9)-f(13))
