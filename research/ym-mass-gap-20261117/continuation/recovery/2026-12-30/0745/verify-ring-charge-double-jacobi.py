from fractions import Fraction as F
from itertools import product
import numpy as np
import sympy as sp
# Exact signed Ising ring formula, including twist.
ct=0
for n in range(3,8):
 for tau in [-1,1]:
  ts=[F((-1)**j*(j+1),n+2)for j in range(n)]
  ts[-1]*=tau
  den=F(0);num={(i,j):F(0) for i in range(n)for j in range(i+1,n)}
  for lam in product([-1,1],repeat=n):
   w=F(1)
   for j,t in enumerate(ts):w*=1+t*lam[j]*lam[(j+1)%n]
   den+=w
   for i,j in num:num[i,j]+=w*lam[i]*lam[j]
  for i,j in num:
   pa=F(1);pb=F(1)
   for k,t in enumerate(ts):
    if i<=k<j:pa*=t
    else:pb*=t
   assert num[i,j]/den==(pa+pb)/(1+pa*pb)
   ct+=1
print('PASS',ct,'exact signed twisted-ring label correlations')
# Verify positive trace heat-order swap and charge heat estimate diagnostic.
from math import exp
for t in [1,2,4,8,16]:
 Q=sum((n+1)**2*exp(-t*n*(n+2))for n in range(100))
 assert Q-1<=10*exp(-3*t)+1e-15
print('PASS SU2 charge heat-trace tail diagnostics, exact Casimir gap 8/(48κ)=1/(6κ)')
assert F(1,6)-F(1,24)-F(1,48)>F(1,12)
# Double-Jacobi actual ordered monomial embedding, unequal-degree exact Casimir.
p=65521
def cas(n,m,t):
 inds=list(range(max(0,t-m),min(n,t)+1)); lookup={v:i for i,v in enumerate(inds)}
 J=np.zeros((len(inds),len(inds)),dtype=np.int64);w=n+m-2*t
 for col,i in enumerate(inds):
  j=t-i
  J[col,col]=w*(w+2)+4*(i*(n-i+1)+j*(m-j+1))
  if i-1 in lookup:J[lookup[i-1],col]=4*i*(m-j)
  if i+1 in lookup:J[lookup[i+1],col]=4*j*(n-i)
 return J%p,inds, max(abs(n-m),abs(w)),n+m
def low(J,lo,hi,cut):
 R=np.eye(len(J),dtype=np.int64)
 for k in range(max(lo,cut+2),hi+1,2):R=(J-k*(k+2)*np.eye(len(J),dtype=np.int64))@R%p
 return R
def rank(A):
 A=A.copy()%p;r=0
 for c in range(A.shape[1]):
  a=np.flatnonzero(A[r:,c])
  if not len(a):continue
  z=r+int(a[0]);A[[r,z]]=A[[z,r]];A[r]=A[r]*pow(int(A[r,c]),-1,p)%p
  for i in range(r+1,len(A)):A[i]=(A[i]-A[i,c]*A[r])%p
  r+=1
  if r==len(A):break
 return r
def old(q,j):return max(q-j,min(3*q//2-j,5*q//2-2-3*j))
def cap(q,j):
 if j<=q//2:return old(q,j)
 return max(old(q,j),min(old(q,q//2),3*q//2-j))
def counts(q,h,j,D,C,P):
 E=5*q+h-3; K=3*q+h-3-2*C;Ks=E+2-2*C;r=q+1;k=j+3*r
 wi=Ks-2*D;wo=K-2*D;L=3*K-2*(D+P)-4
 a0=max(E-2*j,wi);a1=min(E+2*j,6*q+5-(7*q+h)%2)
 A=max(0,(a1-a0)//2+1)
 b0=max(2*k-E,wo);b1=min(2*k+E,L)
 B=max(0,(b1-b0)//2+1)
 return E,K,Ks,k,wi,wo,L,a0,A,b0,B
ct=0
for q in [16,19,27,32]:
 for h in [0,2,7]:
  C=q//2-3;K=3*q+h-3-2*C;r=q+1
  for j in sorted(set([q//8,q//3,q//2,3*q//4,q])):
   P=cap(q,j);U=max(0,min(K-2-P,(K-1)//2))
   for D in sorted(set([1,max(1,U//2),U])):
    if not 1<=D<=U:continue
    E,K,Ks,k,wi,wo,L,a0,A,b0,B=counts(q,h,j,D,C,P)
    b=min(A,B)
    if not b:continue
    Ji,ii,l0,l1=cas(2*j,E,(2*j+E-wi)//2)
    Jo,jj,o0,o1=cas(2*k,E,(2*k+E-wo)//2)
    assert l0==a0 and o0==b0
    m=np.zeros((len(jj),len(ii)),dtype=np.int64);where={v:i for i,v in enumerate(jj)}
    for z,i in enumerate(ii):m[where[i+4*r],z]=1
    assert rank(low(Jo,o0,o1,o0+2*(b-1))@m%p@low(Ji,l0,l1,l0+2*(b-1))%p)==b,(q,h,j,D,b)
    ct+=1
print('PASS',ct,'exact unequal-spin actual top embedding overlap ranks modulo',p)
ct=0
for q in [16,17,19,32,63,64,128,160]:
 for h in range(8):
  C=q//2-3;K=3*q+h-3-2*C
  for j in range(q+1):
   P=cap(q,j);U=max(0,min(K-2-P,(K-1)//2))
   for D in range(1,U+1):
    E,K,Ks,k,wi,wo,L,a0,A,b0,B=counts(q,h,j,D,C,P)
    assert wi>0 and wo>0 and L>=K and K-D-P>=2
    for J in [a0,a0+2*(A-1)] if A else []:
     M=(Ks+J)//2;a=max(0,J-M+1);i=(wi+J)//2
     assert 2*a<=i<=min(M-1,J)
    for J in [b0,b0+2*(B-1)] if B else []:
     M=(K+J)//2;a=max(0,J-M+1);av=max(0,J-M+P+1);i=(wo+J)//2
     assert av+a<=i<=min(M-1,J)
    ct+=1
print('PASS',ct,'exact source/target lowest interval endpoints and caps')
x=sp.symbols('x')
I=sp.integrate(2*x*(sp.Rational(1,2)+x),(x,0,sp.Rational(1,6)))+sp.integrate(-5*x*x/2+5*x/2-sp.Rational(1,8),(x,sp.Rational(1,6),sp.Rational(1,2)))+sp.Rational(1,4)
assert I==sp.Rational(29,72)
assert F(17,16)+F(35,48)+F(29,72)==F(79,36)
print('PASS exact enlarged opposite-root gain29/72, combined79/36')
