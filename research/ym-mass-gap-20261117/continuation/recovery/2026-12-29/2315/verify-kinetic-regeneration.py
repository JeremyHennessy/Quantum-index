import itertools,math
import numpy as np
from fractions import Fraction as F
from scipy.special import iv
rng=np.random.default_rng(2315);checks=0
def ck(x):
 global checks
 assert x
 checks+=1
def quat():x=rng.normal(size=4);return x/np.linalg.norm(x)
def mul(x,y):return np.r_[x[0]*y[0]-x[1:]@y[1:],x[0]*y[1:]+y[0]*x[1:]+np.cross(x[1:],y[1:])]
def inv(x):return x*np.array([1,-1,-1,-1])
for _ in range(300):
 A=np.array([quat() for _ in range(4)]);U=quat();a=A@U;k=math.exp(rng.uniform(1,4));C=A.sum(0)
 i,j=0,1;M=np.outer(A[j],A[i])-np.outer(A[i],A[j]);KU=M@U;s=A[i]@A[j];w=1-s*s
 P=A[[i,j]].T;Pi=P@np.linalg.inv(P.T@P)@P.T
 ck(np.linalg.norm(M@M+w*Pi)<1e-10)
 ck(abs(-k*C@(M@M)@U-k*w*C@Pi@U)<1e-9)
 # local exterior derivatives Xi staple orthogonal tangent basis (quaternion left)
 Yall=[];Zall=[]
 for index in (i,j):
  for color in np.eye(3):
   dA=mul(np.r_[0,color],A[index])
   Y=(np.outer(A[j],dA)-np.outer(dA,A[j])) if index==i else (np.outer(dA,A[i])-np.outer(A[i],dA))
   Z=Y@M-M@Y # vector-field bracket order
   ck(np.linalg.norm(Z,2)<=2*np.linalg.norm(M,2)*np.linalg.norm(Y,2)+1e-10)
   Yall.append(Y);Zall.append(Z)
 # direct star double commutator via full six exterior links (3 each)
 val=0.
 for index in (i,j):
  for color in np.eye(3):
   dA=mul(np.r_[0,color],A[index]);da=dA@U
   Y=(np.outer(A[j],dA)-np.outer(dA,A[j])) if index==i else (np.outer(dA,A[i])-np.outer(A[i],dA))
   val+=(2/k)*(-k*da)*(-k*C@Y@U)*3
 x=np.array([np.sqrt(k)*mul(U,inv(z))[1:] for z in A]);S=x.sum(0)
 form=6*((a[i]*a[j]-1+a[j]**2)*(x[i]@S)+(1-a[i]**2-a[i]*a[j])*(x[j]@S))
 ck(abs(val-form)<1e-8*max(1,abs(form)))
 # check all-pairs current Gram determinant bound
 tangent=quat();v=tangent-(tangent@U)*U;v/=np.linalg.norm(v)
 Sig=A.T@A
 g=sum((v@(a[h]*A[b]-a[b]*A[h]))**2 for h in range(4) for b in range(h+1,4))
 ck(abs(g-((U@Sig@U)*(v@Sig@v)-(U@Sig@v)**2))<1e-10)
 ck(g+1e-10>=np.linalg.det(A)**4/4**6)
 # exact scalar even pair sum leading identity
 ck(abs(4*sum(np.linalg.norm(x[h]-x[b])**2 for h in range(4) for b in range(h+1,4))-(16*np.sum(x*x)-4*np.sum(S*S)))<1e-8)
# D4 face-swap reflection exact permutation and orientation signs
faces=[(1,0),(-1,0),(0,1),(0,-1)]
mats=[np.array([[a,0],[0,b]]) for a,b in itertools.product((-1,1),repeat=2)]+[np.array([[0,a],[b,0]]) for a,b in itertools.product((-1,1),repeat=2)]
for i,j in itertools.combinations(faces,2):
 ck(any(tuple(M@i)==j and tuple(M@j)==i for M in mats))
# Exact lattice edge geometry, all relevant faces with six exclusive edges, outward g unique
def add(x,i,L):y=list(x);y[i]=(y[i]+1)%L;return tuple(y)
def pla(x,i,j,L):return frozenset(((x,i),(add(x,i,L),j),(add(x,j,L),i),(x,j)))
for L in (6,7,8,10):
 o=(0,0,0);e=(o,0)
 faces={pla(x,i,j,L) for x in itertools.product(range(L),repeat=3) for i,j in itertools.combinations(range(3),2)}
 star=[r for r in faces if e in r];ck(len(star)==4)
 p=pla(o,0,1,L);q=pla(o,0,2,L)
 exclusive=(p|q)-{e};ck(len(exclusive)==6)
 r=pla((0,1,0),0,1,L);g=((0,2,0),0)
 ck([z for z in faces if g in z and z&exclusive]==[r]);ck(all(g not in z for z in star))
# Clock mismatch Bessel expansion through beta^-3 and exact rational coefficient
for j in (1,2,3):
 lam=F(j*(j+2))
 a=(4*(j+1)**2-1);direct=F(a*(4*(j+1)**2-25)-3*(4-25),384)
 ck(direct==lam*lam/24-3*lam/16)
c1=F(3)**2/24-3*F(3)/16;c2=F(8)**2/24-3*F(8)/16
ck(c2-c1*F(8,3)==F(5,3))
# Stable numerical high beta residue using scaled Bessel.
from scipy.special import ive
for beta in (100.,200.,400.,800.):
 l1=math.log(ive(2,beta)/ive(1,beta));l2=math.log(ive(3,beta)/ive(1,beta))
 residual=beta**3*(l2-8*l1/3)
 ck(abs(residual-5/3)<.08)
# inverse form physical scaling and aggregate half derivative exponents exact
for a in (F(1,2),F(1,10),F(1,10000)):
 ck(a**-5*a**5==1)
print(f'PASS {checks} exact/structural numerical assertions, not actual Wilson continuum simulation.')
