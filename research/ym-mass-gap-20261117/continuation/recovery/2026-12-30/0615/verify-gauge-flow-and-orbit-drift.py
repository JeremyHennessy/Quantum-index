from fractions import Fraction as F
from itertools import product
import numpy as np
def solve(A,b):
 A=[[F(x) for x in row]+[F(v)] for row,v in zip(A,b)];n=len(A)
 for i in range(n):
  p=next(j for j in range(i,n) if A[j][i]);A[i],A[p]=A[p],A[i]
  t=A[i][i];A[i]=[x/t for x in A[i]]
  for j in range(n):
   if j!=i and A[j][i]:
    t=A[j][i];A[j]=[x-t*y for x,y in zip(A[j],A[i])]
 return [row[-1] for row in A]
last=F(0);ncheck=0
for m in range(1,25):
 n=2*m;A=[[6 if i==j else -1 if abs(i-j)==1 else 0 for j in range(n)] for i in range(n)]
 b=[1 if i in [m-1,m] else 0 for i in range(n)];u=solve(A,b)
 # central pair aligned equal gives zero minimum flow across shared edge
 assert u[m-1]==u[m]
 g=u[m];assert g>last and g<F(21,100);last=g
 if m==1:assert g==F(1,5)
 assert sum(x*y for x,y in zip(u,b))==2*g
 ncheck+=1
print("PASS",ncheck,"exact arbitrary-field gauged chain incidence minima; gamma*kappa tends",1+2*float(last))
# Orbit determinant derivative check on small actual cubic periodic graph.
L=3;sites=list(product(range(L),repeat=3));ix={x:i for i,x in enumerate(sites)}
edges=[(i,ix[tuple((x[a]+(a==d))%L for a in range(3))]) for i,x in enumerate(sites) for d in range(3)]
def cross(v):
 a,b,c=v
 return np.array([[0,-c,b],[c,0,-a],[-b,a,0.]])
def rot(axis,t):
 C=cross(np.array(axis,dtype=float));return np.eye(3)+np.sin(2*t)*C+(1-np.cos(2*t))*(C@C)
def assemble(R):
 M=np.zeros((3*len(sites),3*len(edges)))
 for e,((x,y),r) in enumerate(zip(edges,R)):
  M[3*x:3*x+3,3*e:3*e+3]=np.eye(3);M[3*y:3*y+3,3*e:3*e+3]=-r.T
 return M
rng=np.random.default_rng(13);cnt=0
R=[]
for e in edges:
 n=rng.normal(size=3);n/=np.linalg.norm(n);R.append(rot(n,rng.uniform(-.3,.3)))
M=assemble(R);G=np.linalg.inv(M@M.T)
for e in [0,1,2,7,31,74]:
 x,y=edges[e];r=R[e];v=rng.normal(size=3);J=2*cross(v);q=cross(v).T
 charge=np.zeros((3,3*len(sites)));charge[:,3*x:3*x+3]=q;charge[:,3*y:3*y+3]=q@r
 p=charge@G@M;actual=np.trace(p[:,3*e:3*e+3])
 B=G[3*x:3*x+3,3*y:3*y+3]@r.T-r@G[3*y:3*y+3,3*x:3*x+3]
 implied=.5*np.trace(B@J)
 dM=np.zeros_like(M);dM[3*y:3*y+3,3*e:3*e+3]=r.T@J
 deriv=np.trace(G@(dM@M.T+M@dM.T))
 assert abs(actual-implied)<1e-9 and abs(2*actual-deriv)<1e-9
 cnt+=1
print("PASS",cnt,"actual SO(3) link orbit determinant directional derivative checks")
# Near reducible gauge configurations: two independent noncommuting edge directions.
# L=3, distinct axial links at separated vertices, all remaining edges identity.
vals=[]
for t in [0.2,0.1,0.05,0.025,0.0125]:
 R=[np.eye(3) for e in edges];R[0]=rot([1,0,0],t);R[14]=rot([0,1,0],t)
 M=assemble(R);K=M@M.T;G=np.linalg.inv(K)
 dM=np.zeros_like(M)
 for e,v in [(0,[1,0,0]),(14,[0,1,0])]:
  x,y=edges[e];dM[3*y:3*y+3,3*e:3*e+3]=R[e].T@ (2*cross(v))
 deriva=np.trace(G@(dM@M.T+M@dM.T))
 vals.append(t*deriva)
 assert min(np.linalg.eigvalsh(K))>0
print("near-reducible t*d_logdet",vals)
assert abs(vals[-1]-6)<.01
# Pointwise adjoint two plaquette Gram eigen lower bound.
for _ in range(1000):
 a=rng.normal(size=3);a*=rng.uniform(.01,.99)/np.linalg.norm(a)
 b=rng.normal(size=3);b*=rng.uniform(.01,.99)/np.linalg.norm(b)
 Q=4*((a@a+b@b)*np.eye(3)-np.outer(a,a)-np.outer(b,b))
 assert min(np.linalg.eigvalsh(Q))+1e-12>=4*np.linalg.norm(np.cross(a,b))**2/(a@a+b@b)
print("PASS 1000 exact-form numerical quaternion Gram checks; near-reducible diagnostics not vacuum samples")
