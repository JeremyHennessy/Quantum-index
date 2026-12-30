from fractions import Fraction as F
import itertools
import numpy as np
h=F(1,4)*(F(1,4)/(-3)+F(3,4)/(-7));assert h==-F(1,21)
for N in (125,216,512,1000):
 P=3*N;diag=F(1,24)-F(1,40)+12*h-F(P-13,24)+F(P,24)
 off=F(1,24)+h
 assert diag==-F(11,840) and off==-F(1,168)
 assert diag+12*off==-F(71,840)
assert -F(4,3)*off==F(1,126)
checks=13
for L in (6,8,10):
 def add(x,d):return tuple((v+(j==d))%L for j,v in enumerate(x))
 def sign(x,i):return (-1)**sum(x[:i])
 def face(x,i,j):return frozenset([(x,i),(add(x,j),i),(x,j),(add(x,i),j)])
 fs={};inc={}
 for x in itertools.product(range(L),repeat=3):
  for i,j in itertools.combinations(range(3),2):
   edges=face(x,i,j); assert len(edges)==4
   s=1
   for a,b in edges:s*=sign(a,b)
   assert s==-1;checks+=1
   fs[(x,i,j)]=edges
   for e in edges:inc.setdefault(e,[]).append((x,i,j))
 for p,edges in fs.items():
  neighbors=[q for e in edges for q in inc[e] if q!=p]
  assert len(neighbors)==len(set(neighbors))==12 and all(len(edges&fs[q])==1 for q in neighbors)
  checks+=1
for eps in (.1,.05,.02,.01):
 for v in [(1,0,0),(1,1,0),(1,2,3)]:
  k=eps*np.array(v);cx,cy,cz=2*np.cos(k/2)
  B=np.array([[cy,cz,0],[cx,0,cz],[0,cx,cy]])
  lam=np.linalg.eigvalsh(B.T@B)[-1]-4
  assert abs(lam-(12-4/3*(k@k)))<.2*(k@k)**2
  checks+=1
print('PASS',checks,'exact rational, periodic plaquette signs and adjacency, and Fourier diagnostic checks')
