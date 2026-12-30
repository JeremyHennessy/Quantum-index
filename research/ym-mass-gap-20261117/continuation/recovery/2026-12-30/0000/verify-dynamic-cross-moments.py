from fractions import Fraction as F
from itertools import product
import math, random
r=random.Random(12300000)
checks=0
def ck(b):
 global checks
 assert b
 checks+=1
E=[9,13];A=[-F(1,128),F(1,128)]
# shared-link recoupling normalization, differentiated relative moment.
ck(F(1,16)-F(1,16)*F(1,4)==F(3,64))
ck(-F(3,4)*F(1,4)*F(1,4)/6==A[0])
ck(F(3,64)/6==A[1])
ck(sum(a*(e-12) for a,e in zip(A,E))==F(1,32))
for i in range(1,100):
 z=F(i,101)
 exact=sum(a*((z**e-z**6)+6*(z**6-z**e)/F(e-6)) for a,e in zip(A,E))
 ck(exact==((z**9-z**6)+(z**13-z**6)/7)/128);ck(exact<0)
for k in range(1,31):
 cross=sum(a*F(e-12,e-6)*(F(1,e**k)-F(1,6**k)) for a,e in zip(A,E))
 ck(cross==(F(1,9**k)-F(1,6**k)+(F(1,13**k)-F(1,6**k))/7)/128)
 ck(cross<0)
# Exact finite-dimensional spectral double-commutator moments.
def mm(a,b):return [[sum(a[i][k]*b[k][j] for k in range(len(a))) for j in range(len(a))] for i in range(len(a))]
def comm(a,b):
 x=mm(a,b);y=mm(b,a);return [[x[i][j]-y[i][j] for j in range(len(a))] for i in range(len(a))]
for _ in range(180):
 n=5;e=[F(0)]+[F(r.randrange(1,21),3) for i in range(n-1)]
 H=[[e[i] if i==j else F(0) for j in range(n)] for i in range(n)];B=[[F(0) for j in range(n)] for i in range(n)]
 for i in range(n):
  for j in range(i+1,n): B[i][j]=F(r.randrange(-9,10),3);B[j][i]=-B[i][j]
 C=comm(H,B)
 ck(-comm(B,C)[0][0]/2==sum(e[k]*B[k][0]**2 for k in range(n)))
 ck(comm(C,comm(H,C))[0][0]/2==sum(e[k]**3*B[k][0]**2 for k in range(n)))
 m=[sum(e[k]**p*B[k][0]**2 for k in range(n)) for p in [1,2,3]]
 ck(m[1]**2<=m[0]*m[2])
# Exact Z center plaquettes and edge-disjoint selected tiling.
for L in (4,6,8,10):
 def z(x,d):return (-1)**x[1] if d==0 else 1
 def move(x,d):return tuple((v+1)%L if i==d else v for i,v in enumerate(x))
 edges=set()
 for x in product(range(L),repeat=3):
  ck(z(x,0)*z(move(x,0),1)*z(move(x,1),0)*z(x,1)==-1)
  if x[0]%2==0 and x[1]%2==0:
   for e in [(x,0),(move(x,0),1),(move(x,1),0),(x,1)]:
    ck(e not in edges);edges.add(e)
 ck(len(edges)==L**3)
print(f'{checks} rational/discrete structural assertions passed')
# Numeric FFT companion, finite positive m avoids zero mode; exact Wick/Parseval formula checked.
import numpy as np
L=32;m=.01
p=2*np.pi*np.fft.fftfreq(L)
K=np.sqrt(m*m+4*(np.sin(p[:,None,None]/2)**2+np.sin(p[None,:,None]/2)**2+np.sin(p[None,None,:]/2)**2))
c=1/(2*np.mean(1/K))
for t in [0,.2,1,3,6,10]:
 ek=np.exp(-t*K);C=np.fft.ifftn(K*ek/2).real;R=c*np.fft.ifftn(ek).real
 cross=4*C*R-2*R*R
 formula=2*c*np.mean(K*ek*ek)-2*c*c*np.mean(ek*ek)
 assert abs(cross.sum()-formula)<1e-12;checks+=1
 assert abs(2*(C*C).sum()-.5*np.mean(K*K*ek*ek))<1e-12;checks+=1
 if t==0:
  ck(np.max(np.abs(cross.ravel()[1:]))<1e-12)
 if t>=3:ck(formula<0)
 print(f'finite L={L} m={m} t={t}: mixed={formula:.12g}, original={.5*np.mean(K*K*ek*ek):.12g}')
print(f'{checks} total structural and finite numerical checks passed; massless tail proven analytically, not inferred numerically')
