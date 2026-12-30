from itertools import product
import numpy as np
rng=np.random.default_rng(28404)
def qmul(a,b):
 return np.r_[a[0]*b[0]-a[1:]@b[1:],a[0]*b[1:]+b[0]*a[1:]+np.cross(a[1:],b[1:])]
def inv(a):return a*np.array([1,-1,-1,-1])
I=np.array([1.,0,0,0])
checks=0
for L in (3,4):
 sites=list(product(range(L),repeat=3))
 def sh(x,i):return tuple((a+int(j==i))%L for j,a in enumerate(x))
 for signs in product((-1,1),repeat=3):
  for t in (-.7,-.13,0,.13,.7):
   # Actual tree-gauge representative: only wrap links carry commuting twists.
   links={(x,i):I.copy() if x[i]!=L-1 else signs[i]*(np.array([np.cos(t),np.sin(t),0,0]) if i==0 else I) for x in sites for i in range(3)}
   for x in sites:
    for i,j in ((0,1),(0,2),(1,2)):
     p=qmul(qmul(qmul(links[x,i],links[sh(x,i),j]),inv(links[sh(x,j),i])),inv(links[x,j]))
     assert np.max(np.abs(p-I))<1e-12;checks+=1
   w=I.copy()
   for k in range(L):w=qmul(w,links[(k,0,0),0])
   f=w[0]*w[1];g=1-w[0]**2
   assert abs(f-np.cos(t)*np.sin(t))<1e-12
   assert f*f<=g+1e-12;checks+=2
 for trial in range(120):
  links=[rng.normal(size=4) for _ in range(L)]
  links=[q/np.linalg.norm(q) for q in links]
  def tr(ls):
   w=I.copy()
   for q in ls:w=qmul(w,q)
   return w[0]
  x=tr(links); grad=[]
  for k in range(L):
   for axis in range(3):
    generator=np.zeros(4);generator[axis+1]=1
    ls=links.copy();ls[k]=qmul(generator,ls[k]);grad.append(tr(ls))
  assert abs(np.dot(grad,grad)-L*(1-x*x))<1e-11;checks+=1
  assert 4*x*x*np.dot(grad,grad)<=4*L*(1-x*x)+1e-11;checks+=1
# Independent finite matrix commutator sign control for third moment.
for size in (4,10,20):
 for _ in range(40):
  A=rng.normal(size=(size,size));H=A+A.T;E,U=np.linalg.eigh(H);phi=U[:,0];D=H-E[0]*np.eye(size)
  A=rng.normal(size=(size,size));g=A+A.T;B=H@g-g@H;comm=H@B-B@H
  lhs=(B@phi)@D@(B@phi);rhs=-.5*phi@(B@comm-comm@B)@phi
  assert abs(lhs-rhs)<1e-8*max(1,abs(lhs));checks+=1
print('PASS',checks,'actual quaternion wrap/gradient and finite-matrix commutator controls; no numerical Wilson vacuum')
