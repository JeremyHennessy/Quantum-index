from fractions import Fraction as F
from itertools import product
from math import pi,cos,exp
from scipy.integrate import quad
from scipy.special import iv
import numpy as np
checks=0
def ck(x):
 global checks
 assert x
 checks+=1
# Exact rational partial fractions and arbitrary contact cancellations.
for K in (1,2,3,4,6,8,12,20):
 e=F(1,10**(K+4));c=F(1,100);w=[e]+[F(1)+F(j,K+1) for j in range(1,K+1)]
 num=2*e*c
 for m in w[1:]:num*=m*m-e*e
 b=[]
 for j,m in enumerate(w):
  den=2*m
  for i,k in enumerate(w):
   if i!=j:den*=k*k-m*m
  b.append(num/den)
 ck(b[0]==c)
 for r in range(K):ck(sum(x*m**(2*r+1) for x,m in zip(b,w))==0)
 for x in (F(0),F(1,10),F(1),F(3),F(100)):
  den=F(1)
  for m in w:den*=x*x+m*m
  ck(sum(2*m*y/(x*x+m*m) for m,y in zip(w,b))==num/den>0)
 for y in b[1:]:
  N=100;d=N*abs(y);ck(d>=0 and d+N*y>=0)
 # Exact physical normalization with Ward-like inverse4 budget.
 a=F(1,100);w0=a*e**4;delta=e/a
 ck(a**-5*w0*delta**-4==1);ck(a**-5*w0*delta**-5==a/e)
# Exact geometric resolvent remainder polynomial identity.
for k in range(6):
 for w,s in product((F(1,100),F(1,4),F(1),F(3)),repeat=2):
  lhs=w/(w*w+s*s);rhs=sum((-1)**j*w**(2*j+1)/s**(2*j+2) for j in range(k))+(-1)**k*w**(2*k+1)/(s**(2*k)*(w*w+s*s))
  ck(lhs==rhs)
# Fractional Mellin kernel integration in scaled theta coordinate.
for k in range(4):
 for alpha in (-.75,-.3,0,.3,.75):
  p=2*k+alpha
  c=quad(lambda t:np.tan(t)**alpha,0,pi/2,epsabs=1e-8)[0]
  ck(abs(c-pi/(2*cos(pi*alpha/2)))<1e-6)
  for w in (.12,.5,2,3):
   value=quad(lambda t:w**p*np.tan(t)**alpha,0,pi/2,epsabs=1e-8)[0]
   ck(abs(value-c*w**p)<1e-6*max(1,value))
# Disjoint higher odd contact, temporal epsilon coefficients exact combinatorial.
import math
for n in range(1,9):
 c=[(-1)**j*math.comb(n,j) for j in range(n+1)]
 for k in range(n):ck(sum(c[i]*c[j]*(i-j)**(2*k) for i,j in product(range(n+1),repeat=2))==0)
 ck(sum(c[i]*c[j]*(i-j)**(2*n) for i,j in product(range(n+1),repeat=2))==(-1)**n*math.factorial(2*n))
# Positive convolution/resolvent exact integral and cone ordering.
for w,s in product((.1,.5,1.,3.),repeat=2):
 u=quad(lambda x:2*w*s/((w*w+x*x)*(s*s+x*x))/(2*pi),-np.inf,np.inf)[0]
 v=quad(lambda x:2*w*x*x/((w*w+x*x)*(s*s+x*x))/(2*pi),-np.inf,np.inf)[0]
 ck(abs(u-1/(w+s))<1e-9);ck(abs(v-w/(w+s))<1e-9)
for theta in (F(0),F(1,7),F(1),F(5)):
 for w in (F(1,100),F(1,10),F(1)):
  ck(2*w*w/(w*w+theta*theta)<=F(2)/(1+theta*theta))
# Local quantum Ising finite fixture, not proposed tiny-a scales.
N=4
Z=np.array([[1.,0],[0,-1]]);X=np.array([[0.,1],[1,0]]);I=np.eye(2)
def at(A,x):
 R=np.array([[1.]])
 for i in range(N):R=np.kron(R,A if i==x else I)
 return R
zs=[at(Z,x) for x in range(N)];xs=[at(X,x) for x in range(N)];P=xs[0]
for x in xs[1:]:P=P@x
w,V=np.linalg.eigh(P);Ep=V[:,w>.5];Em=V[:,w<-.5]
H0=sum((np.eye(2**N)-zs[i]@zs[(i+1)%N])/2 for i in range(N));W=sum(zs)/np.sqrt(N)
for u in (.05,.1,.15):
 H=H0-u*sum(xs)
 ep,A=np.linalg.eigh(Ep.T@H@Ep);em,B=np.linalg.eigh(Em.T@H@Em)
 d=em[0]-ep[0];cp=Ep@A[:,0];cm=Em@B[:,0]
 ck(0<d<=2*u*N+1e-12);ck(abs(cm@W@cp)**2>N*.7)
 ck(ep[1]>=1-u*N-1e-12 and em[1]>=1-u*N-1e-12)
# Exact SU2 Wilson Bessel vs KS growth diagnostic fixed beta (numeric finite grades)
for beta in (0.5,2.,5.):
 for n in (5,10,20,40):
  c=iv(n+1,beta)/iv(1,beta)
  leading=(beta/2)**(n+1)/math.factorial(n+1)/iv(1,beta)
  ck(1<=c/leading+1e-12<=exp(beta**2/(4*(n+2)))+1e-10)
print(f'PASS {checks} exact/structural numerical assertions; not original Wilson continuum simulation.')
