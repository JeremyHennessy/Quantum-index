"""Exact limiting graded cap presentation, h5 (b0=1), h4 (b0=2).
Modular full rank implies rational full row span; analytic finite-q limit is in report."""
import numpy as np
from math import factorial,comb
from functools import lru_cache
def parts(n):return [(a,b) for a in range(n//2+1) for b in range(n//3+1) if 2*a+3*b==n]
def basis(D):return [(i,j) for i in range(D+1) for j in range(D+1) if i+j>=D]
def test(N,b0,p,sign):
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

 # Exact separable jet assembly in small-prime int64 arithmetic.
 @lru_cache(None)
 def taylor(point,a,b):
  X0,Z0=points[point]
  def binmat(x0):
   return np.array([[comb(i,u)*pow(1-x0,i-u,p)*(-1)**u%p if u<=i else 0 for u in range(m+1)]for i in range(N+1)],dtype=np.int64)
  BX=binmat(X0);BZ=binmat(Z0)
  G=np.zeros((m+1,m+1),dtype=np.int64)
  for (i,j),v in phi(point,a,b).items():G[i,j]=v
  T=np.zeros((N+1,m+1,m+1),dtype=np.int64)
  for u in range(m+1):T[:,u,:]=BX[:,:u+1]@G[u::-1,:]%p
  J=np.zeros((m+1,m+1,N+1,N+1),dtype=np.int32)
  for u in range(m+1):
   for v in range(m+1-u):J[u,v]=(T[:,u,:v+1]@BZ[:,v::-1].T)%p
  return J
 cols=[]; cg={}
 for D in range(N+1):
  for a,b in parts(N-D):
   ii=[];jj=[];idx=[]
   for i,j in basis(D):
    if i>j or (i==j and sign<0):continue
    idx.append(len(cols));cols.append((D,i,j,a,b));ii.append(i);jj.append(j)
   cg[D,a,b]=(np.array(idx),np.array(ii),np.array(jj))
 rows=[];rg={}
 for d in range(b0+1,N+1):
  for pt in range(2):
   for aa,bb in parts(N-d):
    uu=[];vv=[];idx=[]
    for u in range(d-b0):
     for v in range(d-b0-u):
      idx.append(len(rows));rows.append((d,pt,u,v,aa,bb));uu.append(u);vv.append(v)
    rg[d,pt,aa,bb]=(np.array(idx),np.array(uu),np.array(vv))
 M=np.zeros((len(rows),len(cols)),dtype=np.float64)
 for (d,pt,aa,bb),(ri,uu,vv) in rg.items():
  for (D,a,b),(ci,ii,jj) in cg.items():
   if not len(ci) or a<aa or b<bb or 2*(a-aa)+3*(b-bb)!=d-D:continue
   J=taylor(pt,a-aa,b-bb)
   M[np.ix_(ri,ci)]=(J[uu[:,None],vv[:,None],ii[None,:],jj[None,:]].astype(np.int64)+sign*J[uu[:,None],vv[:,None],jj[None,:],ii[None,:]].astype(np.int64)*(ii[None,:]!=jj[None,:]))%p
 # exact block Schur elimination; each BLAS sum <=128*(p-1)^2<2^53.
 ncols=M.shape[1];rk=0
 while M.shape[1]:
  w=min(128,M.shape[1]);panel=M[:,:w].astype(np.int64).copy();perm=np.arange(M.shape[0])
  for j in range(w):
   ii=np.flatnonzero(panel[j:,j]%p)
   if not len(ii):raise AssertionError((N,b0,p,rk+j))
   i=j+int(ii[0]); panel[[i,j]]=panel[[j,i]];perm[[i,j]]=perm[[j,i]]
   panel[j]=panel[j]*pow(int(panel[j,j]%p),-1,p)%p
   panel[j+1:]=(panel[j+1:]-panel[j+1:,j,None]*panel[j,None,:])%p
  M=M[perm]
  top=M[:w,:w].astype(np.int64);aug=np.concatenate([top,np.eye(w,dtype=np.int64)],axis=1)
  for j in range(w):
   ii=np.flatnonzero(aug[j:,j]);assert len(ii);i=j+int(ii[0]);aug[[j,i]]=aug[[i,j]]
   aug[j]=aug[j]*pow(int(aug[j,j]),-1,p)%p
   for i in range(w):
    if i!=j and aug[i,j]:aug[i]=(aug[i]-aug[i,j]*aug[j])%p
  if M.shape[1]>w:
   R=(aug[:,w:].astype(np.float64)@M[:w,w:])%p
   M=(M[w:,w:]-(M[w:,:w]@R))%p
  else: M=M[w:,w:]
  rk+=w
 print('b0',b0,'N',N,'prime',p,'sign',sign,'rows',len(rows),'cols',len(cols),'rank',rk,flush=True)
 assert rk==ncols
for b0,NN in [(5,[21,22,23]),(6,[25,26,27])]:
 for N in NN:
  for sign in (1,-1):test(N,b0,1013,sign)
print('PASS twelve independent exact small-prime reflection-split limiting ranks')
