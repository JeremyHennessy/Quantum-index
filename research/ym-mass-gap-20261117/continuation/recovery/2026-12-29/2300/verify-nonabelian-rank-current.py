from fractions import Fraction as F
import math,itertools
import numpy as np
rng=np.random.default_rng(2300);checks=0
def ck(x):
 global checks
 assert x
 checks+=1
# Exact rank six form witness using Sym2 basis rank and determinant.
xs=[(1,0,0),(0,1,0),(0,0,1),(1,1,0),(1,0,1),(0,1,1)]
def g(x,y):return sum(z*z for z in x)*sum(z*z for z in y)-sum(i*j for i,j in zip(x,y))**2
D=[[F(g(x,y)) for y in xs] for x in xs]
def det(A):
 A=[list(map(F,r)) for r in A];ans=F(1);n=len(A)
 for i in range(n):
  j=next((k for k in range(i,n) if A[k][i]),None)
  if j is None:return F(0)
  if j!=i:A[i],A[j]=A[j],A[i];ans=-ans
  p=A[i][i];ans*=p
  for k in range(i+1,n):
   q=A[k][i]/p;A[k]=[x-q*y for x,y in zip(A[k],A[i])]
 return ans
ck(det(D)==-16)
# exact double-centering separates additive and rank five arbitrary rational arrays
for _ in range(50):
 fx=[F(int(x)) for x in rng.integers(-9,10,7)];gy=[F(int(x)) for x in rng.integers(-9,10,7)]
 A=[[F(int(k)) for k in row] for row in rng.integers(-4,5,(7,5))]
 B=[[F(int(k)) for k in row] for row in rng.integers(-4,5,(7,5))]
 P=[[fx[i]+gy[j]+sum(A[i][q]*B[j][q] for q in range(5)) for j in range(7)] for i in range(7)]
 Q=[[P[i][j]-P[i][0]-P[0][j]+P[0][0] for j in range(1,7)] for i in range(1,7)]
 ck(det(Q)==0)
# Quaternion multiplication and full source current algebra random identities
def quat():x=rng.normal(size=4);return x/np.linalg.norm(x)
def mul(x,y):return np.r_[x[0]*y[0]-x[1:]@y[1:],x[0]*y[1:]+y[0]*x[1:]+np.cross(x[1:],y[1:])]
def inv(x):return x*np.array([1,-1,-1,-1])
for _ in range(250):
 A=np.array([quat() for j in range(4)]);U=quat();k=7.;a=A@U
 # Staple coordinate frame P= U A^(-1), scalar a_i
 P=np.array([mul(U,inv(z)) for z in A]);x=np.sqrt(k)*P[:,1:]
 ck(np.max(np.abs(a-P[:,0]))<1e-12)
 i,j=0,1;J=np.outer(A[j],A[i])-np.outer(A[i],A[j]);s=A[i]@A[j];KU=J@U
 ck(abs(A[i]@KU-(s*a[i]-a[j]))<1e-12)
 ck(abs(A[j]@KU-(a[i]-s*a[j]))<1e-12)
 K_V=-k*np.sum(A@KU)
 ck(abs(K_V-(a[j]*x[i]-a[i]*x[j])@x.sum(0))<1e-11)
 K2=-k*(A[i]+A[j])@(J@KU)
 ck(abs(K2-(1-s*s)*k*(a[i]+a[j]))<1e-11)
 M=A.T@A
 S=sum((np.outer(A[b],A[h])-np.outer(A[h],A[b]))@(np.outer(A[b],A[h])-np.outer(A[h],A[b])) for h in range(4) for b in range(h+1,4))
 ck(np.max(np.abs(S-(M@M-4*M)))<1e-11)
 p,q=P[:2];r=1-mul(mul(mul(p,q),inv(p)),inv(q))[0]
 ck(abs(r-2*np.linalg.norm(np.cross(p[1:],q[1:]))**2)<1e-11)
 AP=k*(1-a[i]**2);AQ=k*(1-a[j]**2);B=k*(s-a[i]*a[j])
 ck(abs(AP*AQ-B*B-np.linalg.norm(np.cross(x[i],x[j]))**2)<1e-10)
 ck(np.linalg.norm(KU)**2<=1-s*s+1e-12)
 ck(1-s*s<=4*((1-a[i])+(1-a[j]))+1e-12)
# Perpendicular-pair exact graph spectrum and conventional left-only bound.
L=np.zeros((6,6))
for i in range(6):
 for j in range(i+1,6):
  if i//2!=j//2:L[i,i]+=1;L[j,j]+=1;L[i,j]-=1;L[j,i]-=1
ck(np.allclose(np.linalg.eigvalsh(L),[0,4,4,4,6,6]))
for _ in range(50):
 q=np.zeros((6,3));q[::2]=rng.normal(size=(3,3))
 ck(np.sum((q-q.mean(0))**2)>=.5*np.sum(q*q)-1e-12)
# Exact cold homogeneous shear formula for actual quaternion commutator
for theta in (.02,.1,.4,.7):
 s=math.sin(theta);c=math.cos(theta)
 for t in (0,.01,.05,math.atan(s)):
  p=np.array([c*math.cos(t),s*math.cos(t),math.sin(t),0])
  q=np.array([c*math.cos(t),math.sin(t),s*math.cos(t),0])
  r=1-mul(mul(mul(p,q),inv(p)),inv(q))[0]
  ck(abs(r-2*(s*s*math.cos(t)**2-math.sin(t)**2)**2)<1e-11)
# Exact Haar volume algebra exponents (structural scaling only)
for d in (6,12):
 p=F(2*d,d-2);ck(1-2/p==F(2,d));ck(F(d,2)*(1-2/p)==1)
# Fixed-m rank cap count, exact monomial degree supports.
for m in range(2,8):
 n=5*(m-1)+1
 for _ in range(20):
  s=rng.multinomial(n,[.2]*5);ck(max(s)>=m)
print(f'PASS {checks} independent structural assertions (exact rational and quaternion numerical fixtures); not Wilson vacuum simulation.')
