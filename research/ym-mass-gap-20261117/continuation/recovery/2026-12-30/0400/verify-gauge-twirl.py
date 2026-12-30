import numpy as np,math
rng=np.random.default_rng(400)
def mul(a,b):return np.r_[a[0]*b[0]-a[1:]@b[1:],a[0]*b[1:]+b[0]*a[1:]+np.cross(a[1:],b[1:])]
def inv(a):return a*np.array([1,-1,-1,-1])
def quat():x=rng.normal(size=4);return x/np.linalg.norm(x)
# Exact twirl equal to finite unit-quaternion group {±1,±i,±j,±k}
G=[np.eye(4)[i] for i in range(4)]
checks=0
for t in [.1,.3,.7]:
 qi=np.array([math.cos(t),math.sin(t),0,0]);qj=np.array([math.cos(t),0,math.sin(t),0])
 for _ in range(16):
  U=[quat() for k in range(4)]; a=mul(mul(mul(U[0],U[1]),inv(U[2])),inv(U[3]))[0]
  vals=[]
  for gx in G:
   for gi in G:
    for gj in G:
     ins=lambda g,q:mul(mul(inv(g),q),g)
     p=mul(ins(gx,mul(inv(qj),qi)),U[0]);p=mul(p,ins(gi,qj));p=mul(p,U[1]);p=mul(p,inv(U[2]));p=mul(p,ins(gj,inv(qi)));p=mul(p,inv(U[3]));vals.append(p[0])
  assert abs(np.mean(vals)-math.cos(t)**4*a)<2e-15
  checks+=1
# numerical exact finite octahedral rotation group moments
import itertools
Rs=[]
for p in itertools.permutations(range(3)):
 for s in itertools.product([-1,1],repeat=3):
  R=np.zeros((3,3))
  for j in range(3):R[p[j],j]=s[j]
  if round(np.linalg.det(R))==1:Rs.append(R.astype(int))
Rs=np.array(Rs);assert len(Rs)==24
for a,b,i,j in itertools.product(range(3),repeat=4):
 assert 3*np.sum(Rs[:,a,i]*Rs[:,b,j])==24*int(a==b and i==j);checks+=1
def levi(x):
 if len(set(x))<3:return 0
 return (-1)**sum(x[i]>x[j] for i in range(3) for j in range(i+1,3))
for a,b,c,i,j,k in itertools.product(range(3),repeat=6):
 assert 6*np.sum(Rs[:,a,i]*Rs[:,b,j]*Rs[:,c,k])==24*levi([a,b,c])*levi([i,j,k]);checks+=1
print('PASS',checks,'compact plaquette twirl and exact rotation Haar-moment algebra checks')
# Direct tangent span of SO(3) using finite exact signed-permutation rotations.
A=[np.array([[0,0,0],[0,0,-1],[0,1,0]]),np.array([[0,0,1],[0,0,0],[-1,0,0]]),np.array([[0,-1,0],[1,0,0],[0,0,0]])]
M=np.stack([(r@a).reshape(9) for r in Rs for a in A],axis=1).astype(np.int64)
p=65521;k=0
for j in range(M.shape[1]):
 ii=np.flatnonzero(M[k:,j]%p)
 if not len(ii):continue
 i=k+int(ii[0]);M[[k,i]]=M[[i,k]];M[k]=M[k]*pow(int(M[k,j]%p),-1,p)%p
 for i in range(k+1,len(M)):M[i]=(M[i]-M[i,j]*M[k])%p
 k+=1
 if k==9:break
assert k==9
print('PASS exact tangent span rank',k)
