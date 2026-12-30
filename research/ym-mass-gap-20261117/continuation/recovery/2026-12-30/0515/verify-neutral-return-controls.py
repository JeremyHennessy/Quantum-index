from fractions import Fraction as F
from itertools import product
from math import sqrt
import numpy as np
from scipy.linalg import eigh_tridiagonal
checks=0
for kappa in [4,16,64,256,1024]:
 for den in [1,10,10000,10**12]:
  d=F(3,2*kappa);gamma=F(2,3*kappa);eps=F(1,kappa*den);s=F(1,1000);E=[gamma,F(1),F(2)]
  ps=[(d+e-gamma)/(3-2*gamma) for e in [F(0),eps]]
  a=[s/kappa*(E[1]-E[2]),s/kappa*(E[2]-E[0]),s/kappa*(E[0]-E[1])]
  M=[(1-2*ps[0],a[0],1-2*ps[1]),(ps[0],a[1],ps[1]),(ps[0],a[2],ps[1])]
  for u,v,w in M:assert u>=0 and w>=0 and u*w>=v*v
  assert tuple(sum(row[j] for row in M) for j in range(3))==(1,0,1)
  assert tuple(sum(E[i]*M[i][j] for i in range(3)) for j in range(3))==(d,0,d+eps)
  q=[sum(E[i]**2*M[i][j] for i in range(3)) for j in range(3)]
  T=[F(kappa,2)*(q[0]-d*d),F(kappa,2)*q[1],F(kappa,2)*(q[2]-(d+eps)**2)]
  assert T[0]*T[2]>=T[1]*T[1] and T[0]>=0 and T[2]>=0
  assert T[1]==s*(-gamma**2+3*gamma-2)/2 and abs(T[1])>=s/2
  for z in [F(1,100),F(1),F(10)]:
   out=[sum(M[i][j]/(E[i]+z) for i in range(3)) for j in range(3)]
   A=[out[0]-1/(d+z),out[1],out[2]-1/(d+eps+z)]
   assert A[0]>=0 and A[2]>=0 and A[0]*A[2]>=A[1]*A[1]
   checks+=1
print('exact compact-return abstract POVM/Schur defects',checks)
# Literal two-parallel-link hidden-rotor comparator benchmark; finite radial
# character matrix (numerical illustration only, unique-minimum oscillator proof).
for k in [16,32,64,128,256]:
 K=320;n=np.arange(K);T=n*(n+2)/k
 kin=[]
 for R in [3.,4.]:
  val,vec=eigh_tridiagonal(T+k*R,np.full(K-1,-k*R/2),select='i',select_range=(0,1))
  kinetic=float(np.sum(T*vec[:,0]**2));kin.append(kinetic)
  assert vec[-1,0]**2<1e-20
  print('rotor radial benchmark',k,R,'E',val[0],'gap',val[1]-val[0],'T',kinetic,'osc target',1.5*sqrt(R/2))
 assert abs(kin[0]-kin[1])>.1
