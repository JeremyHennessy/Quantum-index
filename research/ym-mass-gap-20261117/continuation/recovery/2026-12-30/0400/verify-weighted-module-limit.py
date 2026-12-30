"""Exact limiting graded cap presentation, h5 (b0=1), h4 (b0=2).
Modular full rank implies rational full row span; analytic finite-q limit is in report."""
import numpy as np
from math import factorial,comb
from functools import lru_cache
def parts(n):return [(a,b) for a in range(n//2+1) for b in range(n//3+1) if 2*a+3*b==n]
def basis(D):return [(i,j) for i in range(D+1) for j in range(D+1) if i+j>=D]
def test(N,b0,p):
 m=N-b0-1
 def poly(c=0):return {(0,0):c%p} if c else {}
 def add(*xs):
  d={}
  for x in xs:
   for k,v in x.items():d[k]=(d.get(k,0)+v)%p
  return {k:v for k,v in d.items() if v}
 def sc(x,c):return {k:v*c%p for k,v in x.items() if v*c%p}
 def mul(a,b):
  d={}
  for (i,j),x in a.items():
   for (k,l),y in b.items():
    if i+j+k+l<=m:d[i+k,j+l]=(d.get((i+k,j+l),0)+x*y)%p
  return {k:v for k,v in d.items() if v}
 def powp(a,n):
  out=poly(1)
  for _ in range(n):out=mul(out,a)
  return out
 points=[(-3,0),(5,0),(0,-3),(0,5)]
 @lru_cache(None)
 def phi(point,a,b):
  X0,Z0=points[point];X={(0,0):X0%p,(1,0):1};Z={(0,0):Z0%p,(0,1):1}
  if point>=2:X,Z=Z,X
  Y=add(poly(2),sc(X,-1),sc(Z,-1));y0=Y[0,0];yi=pow(y0,-1,p)
  # Y^-1 = sum (-δY/Y0)^n /Y0
  dy=add(Y,poly(-y0));invY=sc(add(*(powp(sc(dy,-yi),j) for j in range(m+1))),yi)
  f1=add(poly(5),sc(X,-1))
  f2=sc(mul(mul(add(poly(5),sc(Y,-1)),add(Y,poly(-1))),invY),-1)
  e2=sc(add(powp(f1,2),powp(f2,2)),-1)
  e3=sc(add(powp(f1,3),powp(f2,3)),-1)
  return sc(mul(powp(e2,a),powp(e3,b)),pow(factorial(a)*factorial(b),-1,p))
 @lru_cache(None)
 def jet(point,i,j,a,b):
  X0,Z0=points[point]
  xi={(u,0):comb(i,u)*pow(1-X0,i-u,p)*(-1)**u%p for u in range(min(i,m)+1)}
  zj={(0,v):comb(j,v)*pow(1-Z0,j-v,p)*(-1)**v%p for v in range(min(j,m)+1)}
  return mul(mul(xi,zj),phi(point,a,b))
 cols=[(D,i,j,a,b) for D in range(N+1) for i,j in basis(D) for a,b in parts(N-D)]
 rows=[(d,pt,u,v,aa,bb) for d in range(b0+1,N+1) for pt in range(4) for u in range(d-b0) for v in range(d-b0-u) for aa,bb in parts(N-d)]
 M=np.zeros((len(rows),len(cols)),dtype=np.int64)
 for r,(d,pt,u,v,aa,bb) in enumerate(rows):
  for c,(D,i,j,a,b) in enumerate(cols):
   if a<aa or b<bb or 2*(a-aa)+3*(b-bb)!=d-D:continue
   M[r,c]=jet(pt,i,j,a-aa,b-bb).get((u,v),0)
 rk=0
 for c in range(len(cols)):
  ix=np.flatnonzero(M[rk:,c])
  if not len(ix):continue
  j=rk+int(ix[0]);M[[rk,j]]=M[[j,rk]]
  M[rk]=M[rk]*pow(int(M[rk,c]),-1,p)%p
  if rk+1<len(rows):
   M[rk+1:]=(M[rk+1:]-M[rk+1:,c,None]*M[rk,None,:])%p
  rk+=1
  if rk==len(rows):break
 print('b0',b0,'N',N,'prime',p,'rows',len(rows),'cols',len(cols),'rank',rk,flush=True)
 assert rk==len(cols)
for b0,NN in [(1,[5,6,7]),(2,[9,10,11])]:
 for N in NN:
  for prime in [65521,32401]:test(N,b0,prime)
print('PASS all twelve exact modular limiting module full-column ranks')
