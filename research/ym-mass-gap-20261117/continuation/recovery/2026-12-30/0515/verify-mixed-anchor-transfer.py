from math import comb,factorial
from fractions import Fraction as F
from itertools import product
def B(n,k):return comb(n,k) if 0<=k<=n else 0
count=0
for j,s in product(range(24),range(35)):
 for a in range(2*min(j,s)+1):
  k=j+s-a
  S=sum((-1)**i*B(s,i)*B(s,a-i)*factorial(k+i)*factorial(k+a-i) for i in range(max(0,a-s),min(s,a)+1))
  rhs=sum((-1)**i*B(2*s-a,s-i)*B(k+i,k)*B(k+a-i,k) for i in range(max(0,a-s),min(s,a)+1))
  assert F(S*factorial(2*s-a),(factorial(s)*factorial(k))**2)==rhs
  assert S==0 if a%2 else (-1)**(a//2)*S>0
  count+=1
print('exact central coupling factorial/coeff parity sign checks',count)
# mixed stretched full central dimension obstruction
count=0
for q,h in product(range(16,501),range(8)):
 m=7*q+h;E=5*q+h-3;N=9*q+h+1;Np=11*q+h+3;eps=m%2;u=(q+8-h-eps)//2
 S=(u+1)*(E+1)-u*(u+1)//2;T=(2*q+h-5)*(2*q+h-4)//2
 assert S>T
 S1=0
 for j in range(u+1):
  J=E+2*j;c=(N-J)//2;M=m-c
  assert J<=6*q+5-eps
  assert M==E+1+j
  S1+=max(0,J+1-3*max(0,J-M+1))
 assert S1==S
 count+=1
print('all residue actual stretched mixed input/target checks',count)
# Deep annihilation cube sector validity; actual allowed endpoint loops and parity.
count=0
for q,h in product(range(16,501),range(8)):
 m=7*q+h;E=5*q+h-3;N=9*q+h+1;K=2*m-N;C=q//2;eps=m%2
 # for J parity of N, K=2m-N has same parity.
 Jh=6*q-3-((6*q-3-K)%2)
 for j,J in product([(q+1)//2,q],[K,Jh]):
  assert abs(E-2*j)<=J<=E+2*j and (J-E-2*j)%2==0
  assert J<=6*q+5-eps and J<N
  M=(K+J)//2;z=(J-K)//2+1
  assert M-C>=0 and 3*(z+C)<=J+1
  count+=1
 countJ=(Jh-K)//2+1;countj=q-(q+1)//2+1
 assert countJ>=1
 if q==500 and h in [0,7]:print('deep cube sector q=500,h=',h,'dim=',3*C*countJ*countj,'ratio=',3*C*countJ*countj/q**3)
print('all residue deep sector analytic endpoint checks',count)
# Direct binary monomial transvectant: transverse exponent cannot drop by more than b.
n=0
for J,L in product(range(2,15),range(2,15)):
 for b in range(min(J,L)+1):
  for u,v in [(0,0),(J//2,L//2),(J,L)]:
   # f has root exponent u in first variable, P has v; surviving term uses
   # exactly b derivatives in the first variable across both factors.
   for i in range(b+1):
    if u>=i and J-u>=b-i and v>=b-i and L-v>=i:
     assert (u-i)+(v-(b-i))==u+v-b
   n+=1
print('binary transvectant root derivative budgets',n)
