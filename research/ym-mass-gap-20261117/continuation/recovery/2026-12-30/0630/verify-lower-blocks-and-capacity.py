import os,runpy
os.environ['MIXED_PRIME']='1013'
from pathlib import Path
M=runpy.run_path(str(Path(__file__).resolve().parent.parent/'0545'/'replay-mixed-complement.py')) if (Path(__file__).resolve().parent.parent/'0545'/'replay-mixed-complement.py').exists() else runpy.run_path(str(Path(__file__).resolve().parent.parent/'ym-20261230-0545'/'replay-mixed-complement.py'))
from itertools import product
from fractions import Fraction as F
from math import comb,factorial
import numpy as np
P=M['P'];central=M['central'];spectator=M['spectator'];trmat=M['trmat'];echelon=M['echelon']
C=M["C"]
def Q(N,J,m,C=0):
 if J<0 or J>3*N or (3*N-J)%2:return 0
 d=(3*N-J)//2;c=max(0,d-N);R=d-3*c;power=m-c-C
 if power<=0:return 0
 return max(0,R+1-3*max(0,R-power+1))
def dims(q,h,j,C=0):
 n=8*q+h;m=n-q;r=q+1;E=n-3*r;N=n+r;NP=n+3*r
 Jauto=6*q+5-m%2
 S=sum(Q(N,J,m,C) for J in range(abs(E-2*j),min(E+2*j,Jauto,N-1)+1,2))
 return S
def outdim(q,h,k,C=0):
 n=8*q+h;m=n-q;r=q+1;E=n-3*r;NP=n+3*r
 return sum(Q(NP,J,m,C) for J in range(abs(E-2*k),min(E+2*k,NP-1)+1,2))
for q in [16,32,64,128,256,512]:
 h=3;r=q+1;CB=q//2-3
 j0=(11*q+15)//16
 source=sum(dims(q,h,j) for j in range(j0,q+1))
 target=sum(outdim(q,h,j+3*r) for j in range(j0,q+1))
 broad=sum(dims(q,h,j,CB) for j in range(q+1))
 cap=sum(outdim(q,h,k,CB) for k in range(3*q,q+3*r+1))
 print('dimension',q,'literal top deficit/q³',(source-target)/q**3,'broad high deficit/q³',(broad-cap)/q**3)
# Verify full corrected summed blocks in a separate exact prime, p=r and p=r+2.
cnt=0
for q in [3,4,5,6]:
 h=6;n=8*q+h;r=q+1;E=n-3*r;N=n+r
 for j in range(q+1):
  for J in range(abs(E-2*j),E+2*j+1,2):
   for p in [r,r+2]:
    k=j+p;JP=J-2*r
    if k>E or JP<0 or not abs(E-2*k)<=JP<=E+2*k or J<p+r:continue
    A=np.zeros((JP+1,J+1),dtype=np.int64)
    ssset=[]
    for s in range(p,min(3*r,p+2*j,J-r)+1,2):
     t=3*r-s;b=s+r
     cc=central(n,r,j,s,k);sv=spectator(E,j,J,s,k,JP)
     if cc*sv%P==0:continue
     if s==p:assert sv
     A=(A+trmat(r,t,J,b)*(cc*sv*(-1)**b%P))%P
     ssset.append(s)
    assert p in ssset
    assert not np.any(np.tril(A[:,:JP+1],-1))
    dn=min(3*r,p+2*j,J-r)-r
    rk=len(echelon(A, J+1))
    assert rk>=max(0,JP+1-dn),(q,j,J,p,rk,dn)
    cnt+=1
print('PASS',cnt,'independent full summed fixed blocks p=r or r+2 triangular and lower rank at prime1013')
# Independent exact diagonal formula, shallow boundary sign and degree nonzero.
cnt=0
for r in range(1,32):
 for s in range(r,3*r+1):
  t=3*r-s
  if t%2:continue
  val=sum((-1)**i*comb(r,i)*comb(r,t-i)*factorial(3*r-i)*factorial(3*r-t+i) for i in range(max(0,t-r),min(r,t)+1))
  assert (-1)**(t//2)*val>0
  ap=s-r;b=s+r
  for J in [max(b,2*r),max(b,2*r)+5,max(b,2*r)+20]:
   JP=J-2*r
   for o in [0,JP//2,JP]:
    direct=sum((-1)**l*C(b,l)*M['fall'](J-o,b-l)*M['fall'](o,l)*M['fall'](ap,l)*M['fall'](b,b-l) for l in range(b+1))
    qval=sum((-1)**l*C(b,l)*C(ap,l)*M['fall'](JP-o,ap-l)*M['fall'](o,l) for l in range(ap+1))
    assert direct==factorial(b)*M['fall'](J-o,2*r)*qval
    cnt+=1
print('PASS',cnt,'exact shallow boundary sign and degree-polynomial entry identities')
# Exact integration deficits
a=F(5,16);assert 3*a*a==F(75,256)
assert F(37,12)-F(95,48)==F(53,48)
