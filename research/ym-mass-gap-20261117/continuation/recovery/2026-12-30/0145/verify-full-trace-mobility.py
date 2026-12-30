import numpy as np
from itertools import product,combinations
rng=np.random.default_rng(734)
checks=0
def mul(a,b):
 return np.r_[a[0]*b[0]-a[1:]@b[1:],a[0]*b[1:]+b[0]*a[1:]+np.cross(a[1:],b[1:])]
def inv(a):return a*np.array([1,-1,-1,-1])
I=np.array([1.,0,0,0])
for L in (3,4):
 sites=list(product(range(L),repeat=3))
 def shift(x,i):return tuple((a+(j==i))%L for j,a in enumerate(x))
 def face(ls,s,i,j):return 1-mul(mul(mul(ls[s,i],ls[shift(s,i),j]),inv(ls[shift(s,j),i])),inv(ls[s,j]))[0]
 p=[(s,i,j) for s in sites for i,j in combinations(range(3),2)]
 def local_sum(ls,u):return sum(face(ls,s,i,j) for s,i,j in p if u in ((s,i),(s,j),(shift(s,i),j),(shift(s,j),i)))
 for kap in (8.,32.,128.,1024.):
  r=1/kap;c=np.sqrt(1-4*r)
  axes=np.linalg.cholesky((1-c)*np.eye(3)+c*np.ones((3,3)))
  values=[]
  for mode,Y,xx in [('balanced',np.eye(3),np.sqrt(r)),('aligned',axes,.5)]:
   q=[np.r_[np.sqrt(1-xx),np.sqrt(xx)*n] for n in Y]
   ls={(s,i):q[i].copy() for s in sites for i in range(3)}
   assert np.allclose([face(ls,s,i,j) for s,i,j in p],2*r,atol=2e-14);checks+=len(p)
   measured=0
   for i in range(3):
    for axis in range(3):
     u=(sites[0],i);delta=2e-6;v=np.zeros(3);v[axis]=1
     ls[u]=mul(np.r_[np.cos(delta),np.sin(delta)*v],q[i]);a=local_sum(ls,u)
     ls[u]=mul(np.r_[np.cos(delta),-np.sin(delta)*v],q[i]);b=local_sum(ls,u);ls[u]=q[i].copy()
     measured+=((a-b)/(2*delta))**2
   exact=192*r**1.5*(1-np.sqrt(r)) if mode=='balanced' else 192*r*r+12*c*c*(1-c)*(1+2*c)
   assert abs(measured-exact)<2e-7, (measured,exact);checks+=1
   values.append(kap*measured)
  print('L',L,'kappa',kap,'same trace mobility per site',values);checks+=1
print('PASS',checks,'actual quaternion plaquette and single-link gradient checks; constructed fields not Wilson probability')
