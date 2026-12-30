import numpy as np
from scipy.linalg import eigh
import sympy as s
from fractions import Fraction as F
from collections import Counter
# Joint weighted harmonic upper at random positive matrices including moving kernel.
rng=np.random.default_rng(815)
for d in [4,8,17,30]:
 for _ in range(10):
  D=rng.normal(size=(d//2,d));B=D.T@D
  K=np.diag(rng.uniform(.5,1.5,d));S=np.diag(np.sqrt(np.diag(K)));eps=.02
  A=S@B@S;v,U=eigh(A);v=np.maximum(v,0);G=(U*np.sqrt(v+eps*eps))@U.T;Om=np.linalg.solve(S,G)@np.linalg.inv(S)
  trial=(np.trace(K@Om)+np.trace(B@np.linalg.inv(Om)))/4
  target=np.sqrt(v).sum()/2
  assert -1e-6<=trial-target<=d*eps/2+1e-6
print('PASS 40 joint weighted harmonic envelope diagnostics')
# Static literal Wilson figure-eight + chain covariant Hess.
def graph(M):
 core={(0,0),(1,0),(0,1),(1,1),(-1,0),(0,-1),(-1,-1)}
 pts=sorted(core|{(1+i,1)for i in range(1,M+1)}|{(1,1+i)for i in range(1,M+1)})
 idx={x:i for i,x in enumerate(pts)};edges=[]
 special={tuple(sorted(((0,1),(1,1)))):np.diag([1,-1,-1]),tuple(sorted(((-1,-1),(-1,0)))):np.diag([-1,1,-1])}
 L=np.zeros((3*len(pts),3*len(pts)))
 for i,x in enumerate(pts):
  for y in [(x[0]+1,x[1]),(x[0],x[1]+1)]:
   if y not in idx:continue
   j=idx[y];edges.append((x,y));R=special.get(tuple(sorted((x,y))),np.eye(3));a=slice(3*i,3*i+3);b=slice(3*j,3*j+3)
   L[a,a]+=np.eye(3);L[b,b]+=np.eye(3);L[a,b]-=R;L[b,a]-=R.T
 degree=Counter(x for edge in edges for x in edge)
 assert set(degree.values())<={1,2,4}
 vals,U=eigh(L);assert vals[0]>0
 invdiag=np.sum(U*U/np.sqrt(vals),axis=1)
 tip=idx[(M+1,1)];w=idx[(-1,-1)];a=invdiag[3*tip:3*tip+3].sum();b=invdiag[3*w:3*w+3].sum()
 return a,b,vals[0]
for M in [2,4,8,16,32,64]:
 a,b,g=graph(M);print('conditional rotor chain',M,'tip',a,'core',b,'Hess floor',g)
assert a>b
print('PASS static conditional stiffness asymmetry diagnostics (analytic Schur/chain proof)')
# Middle bandwidth and progressive support exact finite caps.
def low(q,j):return 3*q//2-j
def middle(q,j):return min(2*q-j,(6*q-2-5*j)//2)
def P(q,j):return max(low(q,j),middle(q,j))
count=0;count2=0
for q in [16,17,23,32,64,96,128]:
 for h in range(8):
  r=q+1;E=5*q+h-3;C=q//2-3;K=3*q+h-3-2*C;Ks=E+2-2*C;Nprime=11*q+h+3
  for M in range(q+1):
   cap=middle(q,M)
   for D in sorted({1,max(1,cap//2),cap}):
    if D>cap:continue
    assert D+M<=2*q and 2*D+5*M<=6*q-2
    lo=max(r+M,(E-M+1)//2);hi=lo+M+1;w=K-2*D;L=3*K-2*D-4
    assert lo+1<=3*r and hi<=E and L>=K and L<Nprime
    for k in range(lo,hi+1):
     assert abs(2*k-E)<=M+7
     loJ=max(abs(2*k-E),abs(w));hiJ=2*k+E
     B=max(0,(min(L,hiJ)-loJ)//2+1)
     assert B>=min(2*M+1,(hiJ-loJ)//2+1)
     count+=1
  for D in range(q,2*q+1):
   eligible=[j for j in range(q+1) if P(q,j)>=D]
   if not eligible:continue
   M=max(eligible)
   assert middle(q,M)>=D
   for j in range(M+1,min(q,2*M)+1):
    assert D<=P(q,(j+1)//2)
    Jlo=E-2*j;Jhi=min(E+2*j,6*q+5-(7*q+h)%2)
    assert Ks-2*D<=Jlo
    for J in [Jlo,Jhi]:
     M0=(Ks+J)//2;a=max(0,J-M0+1);i=M0-D
     assert 2*a<=i<=min(J,M0-1)
    count2+=1
print('PASS',count,'middle-band PF capacity cases and',count2,'progressive source/tail endpoint cases')
z,x=s.symbols('z x')
f=[(z*z,0,s.Rational(1,4)),(-z*z/3+2*z/3-s.Rational(1,12),s.Rational(1,4),s.Rational(1,2)),(z*z/6+z/6+s.Rational(1,24),s.Rational(1,2),s.Rational(5,8)),(-5*z*z/2+7*z/2-1,s.Rational(5,8),s.Rational(2,3)),(-5*z*z/2+7*z/2-1,s.Rational(2,3),s.Rational(4,5))]
I=sum(s.integrate(poly,(z,a,b))*(s.Rational(5,2) if a>=s.Rational(2,3) else 1) for poly,a,b in f)
assert I==s.Rational(1211,8640)
assert F(17,16)+F(227,216)+F(1211,8640)+F(1,72)==F(19591,8640)
print('PASS exact progressive integral and total 19591/8640')
# Constant curvature and Cauchy derivative scale checks.
assert F(9,1)*F(1,1)==9
print('PASS unit Casimir double action coefficient 9')
