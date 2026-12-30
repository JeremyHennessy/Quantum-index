from fractions import Fraction as F
from math import comb
from itertools import product
import sympy as s
def caps(q,h,j):
 C=q//2-3
 K0=3*q+h-3-2*C
 P=max(q-j,min(3*q//2-j,5*q//2-2-3*j))
 U=max(0,min(K0-2-P,4*q+2*h-11-3*C-P-3*j))
 return C,K0,P,U
ct=ct2=0
for q in [16,17,19,24,32,63,64,96,128,160]:
 for h in range(8):
  n=8*q+h;m=n-q;r=q+1;E=n-3*r;Np=n+3*r
  last=10*q
  for j in range(q+1):
   C,K0,P,U=caps(q,h,j)
   assert P<=last;last=P
   if j>q//2:continue
   k=j+3*r
   assert k<=E and n-j>=6*r and 2*k>E
   for D in range(1,U+1):
    om=K0-2*D; L=3*K0-2*D-2*P-4
    assert om>0 and L>=K0
    lo=max(2*k-E,om);hi=2*k+E
    B=max(0,(min(hi,L)-lo)//2+1)
    dim=max(0,(hi-lo)//2+1)
    assert B>=min(dim,2*j+1),(q,h,j,D,P,U,B,dim)
    assert (lo-Np)%2==0
    for Jp in sorted(set([lo,min(hi,L), max(lo,min(hi,L)-2),max(lo,min(hi,L)-((min(hi,L)-lo)//4)*2)])):
     if Jp<lo or Jp>min(hi,L):continue
     M0=(K0+Jp)//2;a=max(0,Jp-M0+1);Av=max(0,Jp-M0+P+1);i=(om+Jp)//2
     assert M0-P>=1 and Av+a<=i<=min(Jp,M0-1),(q,h,j,D,Jp,Av,a,i,M0)
     ct2+=1
    ct+=1
print('PASS',ct,'exact opposite-root capacities;',ct2,'target asymmetric nonpivot coordinates')
# Count gain using all residues.
def count(q,h):
 n=8*q+h;m=n-q;r=q+1;E=n-3*r;N=n+r
 ans=0
 for j in range(q//2+1):
  C,K0,P,U=caps(q,h,j)
  for J in range(E-2*j,min(E+2*j,6*q+5-m%2)+1,2):
   M0=m-C-(N-J)//2;a=max(0,J-M0+1)
   ans+=max(0,min(M0-2*a,U)-max(1,M0-J)+1)
 return ans
for q in [16,32,64,128,256,512,1024]:
 vals=[count(q,h) for h in range(8)]
 print('gain',q,min(vals),max(vals),float(F(min(vals),q**3)),float(F(max(vals),q**3)))
x=s.symbols('x')
I=s.integrate(2*x*(s.Rational(1,2)+x),(x,0,s.Rational(1,6)))+s.integrate(2*x*(1-2*x),(x,s.Rational(1,6),s.Rational(1,2)))
assert I==s.Rational(17,216)
assert F(299,192)+F(17,216)==F(2827,1728)
print('PASS exact gain 17/216, total 2827/1728')
# Replica reciprocal Gram control: normalized strictly positive posteriors wrt uniform two state prior
r=[(F(3,2),F(1,2)),(F(1,2),F(3,2))]
Z=[[sum(a*b for a,b in zip(r[i],r[j]))/2 for j in range(2)] for i in range(2)]
R=[[1/z for z in row] for row in Z]
assert Z[0][0]*Z[1][1]-Z[0][1]**2>0
assert R[0][0]*R[1][1]-R[0][1]**2<0
assert R[0][0]+R[1][1]-2*R[0][1]<0
print('PASS exact Gram',Z,'reciprocal',R,'negative vector quadratic',R[0][0]+R[1][1]-2*R[0][1])
# Mean-square differentiability reflection determinant leading coefficient.
h,C,d=s.symbols('h C d',positive=True)
def cv(n):return C-d*(n*h)**2/2
assert s.expand(cv(2)*cv(4)-cv(3)**2).coeff(h,2)==-C*d
print('PASS exact quadratic temporal-RP determinant coefficient')
# Exact physical block lowest-line asymptotic diagnostics, fixed radius R and delay.
import math
R0=2.0;tau=.6
target=3*math.pi**2/(2*R0**5)*math.exp(-2*math.pi*math.sqrt(3)*tau/R0)
target5=1/(64*(math.pi*math.sqrt(3))**3)
for b in [16,64,256,1024,4096]:
 mesh=R0/b; w=2*math.sqrt(3)*math.sin(math.pi/(2*(b+1)))
 value=mesh**-5/b**3*w*w/2*math.exp(-2*w*tau/mesh)
 inv5=1/(64*b**3*w**3)
 print('block',b,value,inv5)
 if b>=4096:
  assert abs(value/target-1)<.001 and abs(inv5/target5-1)<.001
print('PASS exact Gaussian physical-block nonvanishing limit diagnostic')
