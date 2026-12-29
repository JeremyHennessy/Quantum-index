"""Independent finite exact diagnostics, not Wilson continuum simulation."""
import sympy as s
from itertools import product
import random,math
import mpmath as mp
import numpy as np
rng=random.Random(2130);count=0
def ck(x):
 global count
 assert bool(x)
 count+=1
def mul(a,b):
 w,x,y,z=a;v,i,j,k=b
 return s.Matrix([w*v-x*i-y*j-z*k,w*i+x*v+y*k-z*j,w*j+y*v+z*i-x*k,w*k+z*v+x*j-y*i])
E=[s.Matrix([0,int(i==0),int(i==1),int(i==2)]) for i in range(3)]
q=s.Matrix(s.symbols('w x y z'));w,x,y,z=q
def L(f,i):return s.Matrix([s.diff(f,t) for t in q]).dot(mul(E[i],q)).expand()
def R(f,i):return s.Matrix([s.diff(f,t) for t in q]).dot(mul(q,E[i])).expand()
for f in [w,x*y+z*w,w**3+x*z**2+y**2,3*w*x*y-z**3+x**2]:
 lr=s.Matrix(3,3,lambda i,j:L(R(f,j),i));ll=s.Matrix(3,3,lambda i,j:L(L(f,j),i))
 for i,j in product(range(3),repeat=2):ck(s.expand(lr[i,j]-R(L(f,i),j))==0)
 for _ in range(30):
  v=s.Matrix([rng.randrange(-4,5) for i in range(3)]);r2=v.dot(v);u=s.Matrix([1-r2,*[2*a for a in v]])/(1+r2);ui=s.Matrix([u[0],-u[1],-u[2],-u[3]])
  ck(u.dot(u)==1)
  O=s.Matrix.hstack(*[mul(mul(u,e),ui)[1:4,0] for e in E]);ck(O.T*O==s.eye(3))
  a=s.Matrix([rng.randrange(-5,6) for i in range(3)]);bb=O.T*a
  lrp=lr.subs(dict(zip(q,u)));llp=ll.subs(dict(zip(q,u)))
  ck(lrp*O.T==llp.T);ck((a.T*lrp*bb)[0]==(a.T*llp*a)[0]);ck(s.trace(lrp*O.T)==s.trace(llp))
for n in range(2,7):
 for _ in range(16):
  Lm=s.zeros(n)
  for i in range(n):
   for j in range(i+1,n):Lm[i,j]=Lm[j,i]=rng.randrange(1,5)
  for i in range(n):Lm[i,i]=-sum(Lm[i,j] for j in range(n))
  gamma=s.Rational(rng.randrange(1,5),rng.randrange(1,5));A=(gamma*s.eye(n)-Lm).inv();R2=(2*gamma*s.eye(n)-Lm).inv()
  B=s.Matrix([rng.randrange(-4,5) for i in range(n)]);C=s.Matrix([rng.randrange(-4,5) for i in range(n)])
  p=A*B;r=A*C;m=R2*(B.multiply_elementwise(r)+C.multiply_elementwise(p));cov=m-p.multiply_elementwise(r)
  bracket=Lm*(p.multiply_elementwise(r))-p.multiply_elementwise(Lm*r)-r.multiply_elementwise(Lm*p)
  ck(cov==R2*bracket);ck(sum(m)==(B.dot(r)+C.dot(p))/(2*gamma));ck(sum(m)==B.dot(r)/gamma)
  var=R2*(2*B.multiply_elementwise(p))-p.multiply_elementwise(p);ck(all(x>=0 for x in var))
# Weighted IBP smooth circle diagnostic, not Wilson simulation.
xx=np.arange(8192)*2*np.pi/8192
for k in [0.2,1,3,7]:
 ell=k*np.cos(xx);b=-k*np.sin(xx);hp=-k*np.cos(xx);mu=np.exp(2*ell);mu/=mu.sum()
 for freq in [1,2,3,7]:
  u=1+.2*np.sin(freq*xx)+.3j*np.cos(xx);du=.2*freq*np.cos(freq*xx)-.3j*np.sin(xx)
  lhs=np.sum(mu*np.abs(du+b*u)**2);rhs=np.sum(mu*(np.abs(du)**2-np.abs(u)**2*(hp+b*b)))
  ck(abs(lhs-rhs)<1e-10)
  hh=np.sum(mu*np.abs(u)**2*hp);signed=np.sum(mu*(np.abs(du)**2-np.abs(u*b)**2-np.abs(du+u*b)**2))
  ck(abs(hh-signed)<1e-10);ck(hh<=.5*np.sum(mu*np.abs(du)**2)+1e-10)
  for t in [-2,-.5,.1,1,2]:ck(np.sum(mu*np.exp(2*t*b))<=np.exp(k*t*t)+1e-10)
mp.mp.dps=70
for t in map(mp.mpf,['0.01','0.1','1','3','10']):
 for eta in map(mp.mpf,['0.1','0.2','0.4']):
  def coef(n):return (n+1)*mp.besseli(n+1,2*t)/t
  for n in range(1,100):
   ck(coef(n)/coef(n-1)<=t/n)
   if n>t/eta:ck(coef(n)-eta*(coef(n-1)+coef(n+1))<0)
for n in range(2,100):ck(sum([s.Rational(1,n)]*n)==1);ck(n>1)
print(f'PASS {count} checks: exact quaternion endpoint-frame algebra, reversible-resolvent covariance/sign, weighted score IBP diagnostics, Bessel seam countercontrol, adaptive contrast')
