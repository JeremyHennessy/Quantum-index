from math import comb, prod
from fractions import Fraction as F
from itertools import product
import numpy as np
import sympy as sp
p=1009
def falling(a,b):return prod(range(a-b+1,a+1))
def cas(n,t):
 inds=list(range(max(0,t-n),min(n,t)+1));lookup={v:i for i,v in enumerate(inds)}
 J=np.zeros((len(inds),len(inds)),dtype=np.int64);m=n-t
 for col,i in enumerate(inds):
  j=t-i
  J[col,col]=m*(m+1)+i*(n-i+1)+j*(n-j+1)
  if i-1 in lookup:J[lookup[i-1],col]=i*(n-j)
  if i+1 in lookup:J[lookup[i+1],col]=j*(n-i)
 return J%p,inds
def lowpoly(J,minspin,maxspin,cut):
 R=np.eye(len(J),dtype=np.int64)
 for k in range(max(minspin,cut+1),maxspin+1):
  R=(J-k*(k+1)*np.eye(len(J),dtype=np.int64))@R%p
 return R
def rank(A):
 A=A.copy()%p;row=0
 for c in range(A.shape[1]):
  ids=np.flatnonzero(A[row:,c])
  if len(ids)==0:continue
  ix=int(ids[0])+row;A[[row,ix]]=A[[ix,row]]
  A[row]=A[row]*pow(int(A[row,c]),-1,p)%p
  for i in range(row+1,len(A)):
   A[i]=(A[i]-A[i,c]*A[row])%p
  row+=1
  if row==len(A):break
 return row
checks=0
for q in range(3,9):
 for h in range(8):
  n=8*q+h;m=n-q;r=q+1;E=n-3*r
  for s in range(2*q+1):
   M=q-s;t=s+m-2*r
   Jin,ii=cas(q,s);Jout,jj=cas(E,t)
   mat=np.zeros((len(jj),len(ii)),dtype=np.int64)
   for row,o in enumerate(jj):
    A=o+r;Z=s+m-A
    if not (r<=A<=n-2*r and r<=Z<=n-2*r):continue
    scale=falling(n-A,2*r)*falling(A,r)*falling(n-Z,2*r)*falling(Z,r)
    for col,i in enumerate(ii):
     if 0<=A-i<=m:mat[row,col]=((-1)**(A-i)*comb(m,A-i)*scale)%p
   for Mc in range(abs(M),q+1):
    I=lowpoly(Jin,abs(M),q,Mc)
    O=lowpoly(Jout,abs(M-r),E,r+Mc)
    assert rank(O@mat%p@I%p)==Mc-abs(M)+1,(q,h,s,Mc)
    checks+=1
print('PASS',checks,'actual finite coupled lower-band and restricted anchor projections modulo',p)
def oldcap(q,j):return max(q-j,min(3*q//2-j,5*q//2-2-3*j))
def newcap(q,j):
 if j<=q//2:return oldcap(q,j)
 return max(oldcap(q,j),min(oldcap(q,q//2),3*q//2-j))
ct=0
for q in [16,17,23,32,64,96,128]:
 for h in range(8):
  r=q+1;E=5*q+h-3;K=3*q+h-3
  for C in [0,q//2-3]:
   K0=K-2*C;cap=3*q-8 if not C else 3*q//2
   for M in range(q+1):
    if C:assert oldcap(q,M)<=newcap(q,M)<=3*q//2-M
    if C and M:assert newcap(q,M)<=newcap(q,M-1)
    for D in sorted(set([1,cap-M,max(1,(cap-M)//2)])):
     if not 1<=D<=cap-M:continue
     w=K0-2*D;L=3*K0-2*D-4
     assert L>=K0 and L<11*q+h+3
     for k in range(min(E,r+q)+1):
      low=max(E-2*k,abs(w));high=E+2*k
      B=max(0,(min(L,high)-low)//2+1)
      lo=max(-k,(-q-C-D),-r-M);hi=min(k,(w+E)//2,-r+M)
      support=max(0,hi-lo+1)
      assert B>=support,(q,h,C,M,D,k,B,support)
      ct+=1
print('PASS',ct,'exact lower-band cap/support checks (both broad and literal)')
x=sp.symbols('x')
I=sp.integrate(2*x*(sp.Rational(3,2)-x),(x,0,sp.Rational(1,2)))+sp.integrate(sp.Rational(3,2)-x+((3-2*x)**2-(4-4*x)**2)/8,(x,sp.Rational(1,2),1))
assert I==sp.Rational(35,48)
I2=sp.integrate(2*x*(3-x)-x*x/2,(x,0,sp.Rational(1,2)))+sp.integrate(((1+2*x)*(3-x)-x*x)/2,(x,sp.Rational(1,2),1))
assert I2==sp.Rational(91,48)
assert F(17,16)+F(35,48)+F(17,216)==F(101,54)
print('PASS exact dimension integrals 35/48, 101/54, 91/48 separate')
# Linked quartic coefficient.
adj=F(1,64*9)+F(3,64*13)-F(1,16*12)
assert 24*adj==F(1,312)
assert (F(1,96)-F(1,256)-F(1,312))/36==F(11,119808)
for P in [30,81,192,648]:
 S=F(P,256)+F(4*comb(P,2),16*12)+24*P*adj
 assert -S/36+F(P**2,3456)==F(11*P,119808)
print('PASS exact actual Wilson quartic disconnected cancellation')
# Actual thermal positive pair kernel and restricted integration lower.
import math
pairs=0
for y in [4,5,8,16,64]:
 for frac in [.001,.01,.05,.125,.25]:
  x=y*(1-2*frac)
  # exp rescaled stable evaluation
  ratio=(math.exp(-2*y*frac)*(1-math.exp(-x))**2)/(1-math.exp(-2*y))
  assert ratio>=(1-math.exp(-2))**2*math.exp(-2*y*frac)-1e-14
  pairs+=1
print('PASS',pairs,'thermal resolved positive-kernel lower diagnostics')
for eps in [1e-2,1e-3,1e-4,1e-5]:
 B=10;A=eps**2
 diff=A*(1-1/math.cosh(B*eps/2))
 inv=A*math.tanh(B*eps/2)/eps**5
 print('near tie',eps,'plateau difference',diff,'inverse5',inv)
# Actual periodic face geometry checks, no same/different pair parity collision possible by <=1 shared edge.
for L in [4,6,8]:
 def add(x,d):
  z=list(x);z[d]=(z[d]+1)%L;return tuple(z)
 faces=[];edge_to_faces={}
 for v in product(range(L),repeat=3):
  for i,j in [(0,1),(0,2),(1,2)]:
   edges=frozenset([(v,i),(add(v,i),j),(add(v,j),i),(v,j)])
   assert len(edges)==4
   ord=len(faces);faces.append(edges)
   # center flip of every face
   def sign(e):
    x,d=e;return (-1)**sum(x[:d])
   assert prod(sign(e)for e in edges)==-1
   for e in edges:edge_to_faces.setdefault(e,[]).append(ord)
 assert len(faces)==3*L**3 and set(map(len,edge_to_faces.values()))=={4}
 pairs=[]
 for fs in edge_to_faces.values():
  pairs.extend(tuple(sorted((u,v))) for i,u in enumerate(fs) for v in fs[i+1:])
 assert len(pairs)==len(set(pairs))==6*len(faces)
 print('PASS lattice',L,'faces',len(faces),'adjacent pairs',len(pairs),'center flips and unique shared-edge geometry')
t=sp.symbols('t',real=True)
Fs=[sp.sin(j*t) for j in [1,2,3]]
assert all(sp.integrate(a,(t,0,2*sp.pi))==0 and a.subs(t,0)==a.subs(t,2*sp.pi)==0 for a in Fs)
assert all(sp.integrate(a*b,(t,0,2*sp.pi))==(sp.pi if i==j else 0) for i,a in enumerate(Fs)for j,b in enumerate(Fs))
print('PASS exact driven rotor forcing covariance')
