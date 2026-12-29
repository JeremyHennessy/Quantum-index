from fractions import Fraction as F
from math import sqrt
def mul(q,r):
  a,b,c,d=q; e,f,g,h=r
  return (a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e)
def inv(q):return(q[0],-q[1],-q[2],-q[3])
def powq(q,k):
  v=(F(1),F(0),F(0),F(0))
  for _ in range(k):v=mul(v,q)
  return v
checks=0
for L in range(2,9):
 for n in [64,128,256,1024,4096]:
  t=F(1,n);a=(1-t*t)/(1+t*t);s=2*t/(1+t*t);z=F(0)
  x=(a,s,z,z);y=(a,z,s,z)
  comm=mul(mul(mul(x,y),inv(x)),inv(y))
  assert 1-comm[0]==2*s**4;checks+=1
  xx,yy=powq(x,L),powq(y,L)
  assert xx[1]==yy[2] and xx[2:]==(z,z) and (yy[1],yy[3])==(z,z);checks+=1
  assert xx[1]>=F(L,2)*s;checks+=1
  # arbitrary rational unit line sampled by simple planar stereographic parameter
  for u in [F(0),F(1,3),F(1),F(5,4),F(100)]:
   nx=(1-u*u)/(1+u*u);ny=2*u/(1+u*u)
   residual=xx[1]**2*(1-nx**2)+yy[2]**2*(1-ny**2)
   assert residual==xx[1]**2;checks+=1
# power balance exact with kappa=t^8: r=M/t², sqrt r ∼1/t, IMS ~1/t^4.
for t in [2,4,8,16,32]:
 k=F(t**8);r=F(1,t*t)
 assert k*r**4==1 and 1/(k*r*r)==F(1,t**4);checks+=2
# Variational coupling secants: exact rational s via lambda=(1±q)^2 and explicit error;
# direct numeric check of claimed Taylor error for symmetric lambda=1±t.
numerical=0
for t in [2.**(-j) for j in range(1,20)]:
 assert abs((sqrt(1+t)-1)/t-.5)<=t
 assert abs((1-sqrt(1-t))/t-.5)<=t
 numerical+=2
print("PASS",checks,"exact quaternion, sharp toron residual and power checks;",numerical,"numeric secant checks. Fixed-L proof analytic; no full lattice spectral simulation.")
