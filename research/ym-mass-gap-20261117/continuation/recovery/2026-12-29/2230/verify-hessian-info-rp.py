import math,itertools
import numpy as np
from fractions import Fraction as F
from scipy.integrate import quad
rng=np.random.default_rng(2230); checks=0
def ck(x):
 global checks
 assert x
 checks+=1
# Conditional product identity and actual denominator-free L1 estimate
for j in range(350):
 m,n=2+j%3,2+(j//3)%3
 p=rng.lognormal(0,2,(m,n));p/=p.sum();psi=np.sqrt(p)
 p0=np.outer(p.sum(1),p.sum(0));v=np.sqrt(p0);delta=np.linalg.norm(psi-v)
 A=rng.normal(size=(m,m))+1j*rng.normal(size=(m,m));B=rng.normal(size=(n,n))+1j*rng.normal(size=(n,n));ab=np.linalg.norm(A,2)*np.linalg.norm(B,2)
 # A acts from left, B on second tensor factor
 D=lambda z:z*(A@z@B.T)-(A@z)*(z@B.T)
 ck(np.abs(D(v)).sum()<1e-11*max(1,ab))
 ck(np.abs(D(psi)).sum()<=4*ab*delta+1e-12)
 KL=np.sum(p*np.log(p/p0));ck(delta**2<=KL+1e-12)
# Exact parity-controlled conditional info despite uniform proper marginals
for n in range(3,9):
 eta=F(2,5);v={s:(1+eta*math.prod(s))/2**n for s in itertools.product((-1,1),repeat=n)}
 for omitted in range(n):
  a={}
  for s,p in v.items():
   key=s[:omitted]+s[omitted+1:];a[key]=a.get(key,F(0))+p
  ck(all(p==F(1,2**(n-1)) for p in a.values()))
 ck(sum(v.values())==1)
# actual derivative-time multiplier inequality (illustrative Gaussian g, exact Fourier)
# g(t)=exp(-t²/2s²); norm2²=s sqrt(pi), norm1²=2pi s².
for s in (.1,.5,1,2,5):
 for lam in (.05,.1,.4,1,2,10):
  l=quad(lambda x:2*lam*x*x/(lam*lam+x*x)*s*s*math.exp(-s*s*x*x),-np.inf,np.inf,epsabs=1e-10)[0]
  R=2*lam*s*math.sqrt(math.pi)-l
  ck(l>=0 and R>=-1e-9)
  ck(R<=lam*lam*2*math.pi*s*s+1e-9)
# Two time difference multiplier exact inequality
for lam in (.01,.1,1,10,100):
 for t in (.0001,.001,.1,1,10):
  L=-2*math.expm1(-lam*t);R=2*lam*t-L
  ck(0<=L<=2*lam*t+1e-12);ck(-1e-12<=R<=lam*lam*t*t+1e-12)
# Periodic reflection-positive matrix sequence built from PSD mixtures;
# row inequality A_r^2 <= ||A_r|| A_r, summed for several r
for n in (8,10,16,32,64):
 mats=[]
 for j in range(5):
  X=rng.normal(size=(4,4));mats.append(X@X.T/100)
 rates=(0.,.05,.3,1.,3.)
 A=[sum(M*(math.exp(-rate*r)+math.exp(-rate*(n-r))) for M,rate in zip(mats,rates)) for r in range(n)]
 S=sum(A[3:n-2]);C=np.linalg.norm(S,2)
 for r in range(3,n//2+1):
  ck(np.linalg.eigvalsh(A[r]).min()>-1e-10)
  ck((r-2)*np.linalg.norm(A[r],2)<=C+1e-10)
  if r>3:ck(np.linalg.eigvalsh(A[r-1]-A[r]).min()>-1e-10)
  for v in np.eye(4):
   ck(sum(np.linalg.norm(A[k]@v)**2 for k in range(r,n//2+1))<=C/(r-2)*(v@S@v)+1e-10)
   if 3<r<n//2:ck((v@A[r]@v)**2<=(v@A[r-1]@v)*(v@A[r+1]@v)+1e-10)
# Exact off-stencil Riccati algebra on rational small lambda sequence
for n in range(2,20):
 t=F(1,n);alpha=2*t/(1-t*t);beta=(1+t*t)/(1-t*t);lam=2*alpha
 ck(alpha*alpha+beta*beta-1==lam*alpha);ck(2*alpha*beta==lam*beta)
# Exact Maxwell tensor reflection
for v in ((F(1),F(0),F(0)),(F(3,5),F(4,5),F(0)),(F(1,3),F(2,3),F(2,3))):
 ck(sum(x*x for x in v)==1)
 H=[[2*(i==j)-4*v[i]*v[j] for j in range(3)] for i in range(3)]
 ck(all(sum(x*x for x in row)==4 for row in H))
# Paper II six coefficient forms, exact ranks of every triple and squared span
def rank(A):
 A=[list(map(F,r)) for r in A];r=0
 for j in range(len(A[0])):
  k=next((k for k in range(r,len(A)) if A[k][j]),None)
  if k is None:continue
  A[r],A[k]=A[k],A[r];p=A[r][j];A[r]=[x/p for x in A[r]]
  for k in range(len(A)):
   if k!=r:
    q=A[k][j];A[k]=[x-q*y for x,y in zip(A[k],A[r])]
  r+=1
  if r==len(A):break
 return r
for variant in (False,True):
 P=[(1,t,t*t+(variant and t==5)) for t in range(6)]
 for Q in itertools.combinations(P,3):ck(rank(Q)==3)
 Q=[(x*x,2*x*y,2*x*z,y*y,2*y*z,z*z) for x,y,z in P]
 ck(rank(Q)==5+variant)
print(f'PASS {checks} independent exact/structural numerical assertions; not original Wilson simulation.')
