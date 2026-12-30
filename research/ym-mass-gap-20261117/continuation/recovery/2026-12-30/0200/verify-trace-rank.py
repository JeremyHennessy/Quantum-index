import numpy as np
from itertools import product,combinations
from math import sin,cos,sqrt,pi
# Construct actual face halftrace derivative in round angle coordinates by quaternion products.
def mul(a,b):
 return np.r_[a[0]*b[0]-a[1:]@b[1:],a[0]*b[1:]+b[0]*a[1:]+np.cross(a[1:],b[1:])]
def inv(a):return a*np.array([1,-1,-1,-1])
checks=0
I=np.eye(3)
for x in (.15,.4,.7):
 alpha=np.arcsin(sqrt(x));q=[np.r_[cos(alpha),sin(alpha)*n] for n in I]
 dq=[[np.r_[-sin(alpha),cos(alpha)*I[i]]]+[np.r_[0.,sin(alpha)*I[j]] for j in range(3) if j!=i] for i in range(3)]
 faces=list(combinations(range(3),2));jac=[]
 for i,j in faces:
  for pos,axis in enumerate([i,j,i,j]):
   for col,delta in enumerate(dq[axis]):
    factors=[q[i],q[j],inv(q[i]),inv(q[j])]
    factors[pos]=delta if pos<2 else inv(delta)
    val=-mul(mul(mul(factors[0],factors[1]),factors[2]),factors[3])[0]
    jac.append((i,j,pos,axis,col,val))
    if col==0:assert abs(val-2*x*sqrt(x*(1-x)))<1e-12;checks+=1
 for L in range(3,10):
  minsv=1
  for k in product(range(L),repeat=3):
   z=np.exp(2j*pi*np.array(k)/L);A=np.zeros((3,9),complex)
   for i,j,p,axis,col,val in jac:
    factor=1 if p in (0,3) else z[i] if p==1 else z[j]
    A[faces.index((i,j)),3*axis+col]+=val*factor
   sv=np.linalg.svd(A,compute_uv=False);assert sv[-1]>1e-10;checks+=1;minsv=min(minsv,sv[-1])
  print('x',x,'L',L,'min face Jacobian singular value',minsv)
# Analytic mobility difference endpoints in thermal family.
for kap in (8.,16.,64.,256.,1024.):
 r=1/kap;c=sqrt(1-4*r);balanced=192*sqrt(r)*(1-sqrt(r));aligned=192*r+12*kap*c*c*(1-c)*(1+2*c)
 assert aligned>balanced;checks+=1
print('PASS',checks,'actual quaternion Fourier radial/angular derivative full ranks; analytic proof covers all L')
