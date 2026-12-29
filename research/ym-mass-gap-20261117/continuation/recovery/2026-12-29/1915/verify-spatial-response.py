from fractions import Fraction as F
from itertools import product
from math import pi,sin,cos,sqrt
from cmath import exp
checks=0
a={-1:F(1,2),0:F(1),1:F(1,2)}
for x in range(-10,11):
 assert sum(a.get(x-2*j,0) for j in range(-8,9))==1;checks+=1
assert sum(a.values())**3==8;checks+=1
# Finite coefficient Jensen bound, including arbitrary signed coefficients.
for R in (1,2,3,5):
 c={j:F((sum(j)%5)-2,3) for j in product(range(R),repeat=3)}
 f={}
 for j,v in c.items():
  for u in product(a,repeat=3):
   x=tuple(2*j[i]+u[i] for i in range(3));f[x]=f.get(x,F(0))+v*a[u[0]]*a[u[1]]*a[u[2]]
 assert sum(v*v for v in f.values())<=8*sum(v*v for v in c.values());checks+=1
 q={}
 for x,v in f.items():
  for i,j in ((0,1),(0,2),(1,2)):
   for k,h in ((0,0),(0,1),(1,0),(1,1)):
    z=list(x);z[i]-=k;z[j]-=h;p=(i,j,*z);q[p]=q.get(p,F(0))+v/4
 assert sum(v*v for v in q.values())<=3*sum(v*v for v in f.values());checks+=1
 for axis in range(3):
  for j in product(range(R),repeat=3):
   for u in product(a,repeat=3):
    x=[2*j[i]+u[i] for i in range(3)]
    reflected=x.copy();reflected[axis]=2*3-x[axis]
    jj=list(j);jj[axis]=3-jj[axis];uu=list(u);uu[axis]=-uu[axis]
    assert reflected==[2*jj[i]+uu[i] for i in range(3)];checks+=1
numeric=0
for L in (4,6,8,12):
 for R in range(1,L+1):
  for j in range(L):
   for off in (0,.125,.5,.875):
    k=2*pi*(j+off)/L;vals=[]
    for p in range(L):
     theta=(2*pi*p/L-k+pi)%(2*pi)-pi
     z=abs(sum(exp(1j*n*theta) for n in range(R)))**2/R
     vals.append(z)
     if abs(theta)<=pi/R+1e-12:
      assert z/R>=(2/pi)**2-1e-12;numeric+=1
     if R==L and off==0:assert abs(z-(L if p==j else 0))<1e-10;numeric+=1
    assert abs(sum(vals)/L-1)<1e-11;numeric+=1
print('PASS',checks,'exact taper/partition/reflection checks;',numeric,'numeric Fejer normalization and cube checks; no compact spectral simulation.')
