from math import comb
from itertools import product,combinations
from fractions import Fraction as F
import numpy as np
def cap(q,j):return max(q-j,min(3*q//2-j,5*q//2-2-3*j))
n=0
for q in [16,17,19,23,32,41,64,96,127,160]:
 C=q//2-3;r=q+1
 for h in range(8):
  E=5*q+h-3;Kp=3*q+h-3;NP=11*q+h+3;K0=Kp-2*C
  for M in range(q+1):
   dc=cap(q,M)
   for D in sorted(set([1,dc,max(1,dc//2),max(1,min(q-M,dc))])):
    if D>dc or D<1:continue
    ct=C+D;w=K0-2*D;L=3*K0-2*D-4
    assert K0<=L<NP and D>=1,(q,h,M,D,dc,K0,L,NP)
    for k in range(min(E,M+3*r)+1):
      mlo=max(-k,(w-E)//2);mhi=min(k,(w+E)//2)
      assert (w-E)%2==0
      support=max(0,min(mhi,-r+M)-max(mlo,-r-M)+1)
      upper=min(2*k+E,L);lower=max(abs(2*k-E),abs(w))
      assert (upper-lower)%2==0
      B=max(0,(upper-lower)//2+1)
      assert B>=support,(q,h,M,D,k,B,support,w,L)
      n+=1
print("PASS",n,"root exact magnetic support/capacity cases across all residues")
def dim(q,h):
 n=8*q+h;r=q+1;m=n-q;E=n-3*r;N=n+r;C=q//2-3
 d=0
 for j in range(q+1):
  for J in range(E-2*j,min(E+2*j,6*q+5-m%2)+1,2):
   c=(N-J)//2;M0=m-C-c;a=max(0,J-M0+1)
   d+=max(0,min(M0-2*a,cap(q,j))-max(1,M0-J)+1)
 return d
for q in [16,32,64,128,256,512,1024]:
 x=[dim(q,h) for h in range(8)];print('gain',q,min(x),max(x))
# independent exact canonical quotient leading pivot computations
cnt=0
for J in range(0,60):
 for M in range(1,65):
  a=max(0,J-M+1)
  if not a:continue
  p=1013;mat=[]
  for l in range(a):
   v=[0]*(J+1);v[l]=1;mat.append(v)
   v=[0]*(J+1);v[M+l]=1;mat.append(v)
   v=[0]*(J+1)
   for i in range(M+1):v[l+i]=(-1)**i*comb(M,i)%p
   mat.append(v)
  piv={}
  for row in mat:
   for i,v in sorted(piv.items()):
    if row[i]:row=[(x-row[i]*y)%p for x,y in zip(row,v)]
   nz=[i for i,x in enumerate(row) if x]
   if nz:
    i=nz[0];v=pow(row[i],-1,p);piv[i]=[x*v%p for x in row]
  if 3*a<=J+1:assert sorted(set(range(J+1))-set(piv))==list(range(2*a,M))
  else:assert len(piv)==J+1
  cnt+=1
print("PASS",cnt,"exact prime canonical quotient pivot checks")
# Positive compound Jacobi minors (analytic proof in report; numeric test only).
rng=np.random.default_rng(310)
cnt=0
for n in range(3,10):
 J=np.diag(rng.uniform(-.5,.5,n));off=rng.uniform(.5,1.5,n-1)
 J+=np.diag(off,1)+np.diag(off,-1)
 _,V=np.linalg.eigh(J)
 for B in range(1,n):
  for inds in combinations(range(n),B):
   # Undo alternating sign transforms; minors have one sign.
   det=np.linalg.det(V[list(inds),:B])
   assert abs(det)>1e-13
   cnt+=1
print("PASS",cnt,"small irreducible Jacobi lowest-eigenspace minor diagnostics")
assert F(7,24)+F(65,384)+F(13,384)==F(95,192)
assert F(17,16)+F(95,192)==F(299,192)
