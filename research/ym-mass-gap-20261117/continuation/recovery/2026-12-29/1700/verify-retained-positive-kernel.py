# Exact finite-group analogue tests of PD bridge weights and equivariant kernel averaging.
# Q8 with 2 time nodes, retained variables a single transverse loop + time seam.
from fractions import Fraction as F
import itertools
Q=[(s,i) for i in range(4) for s in [1,-1]]
def mul(x,y):
 s,i=x;t,j=y
 if i==0:return(s*t,j)
 if j==0:return(s*t,i)
 if i==j:return(-s*t,0)
 k=6-i-j
 sign=1 if (i,j) in [(1,2),(2,3),(3,1)] else -1
 return(s*t*sign,k)
def inv(x):s,i=x;return (s if i==0 else -s,i)
def char(g):s,i=g;return 2*s if i==0 else 0
def kernel(g):return 3+char(g) # constant + fundamental character, positive type.
U=list(itertools.product(Q,repeat=2)); S=U
def diff(a,b):return mul(a,inv(b))
def act(u,x):s,t=u;v,g=x;return (mul(mul(s,v),inv(s)),mul(mul(t,g),inv(s)))
def K(x,y):return kernel(diff(y[0],x[0]))*kernel(diff(y[1],x[1]))
def w(u):return kernel(diff(u[1],u[0]))
def Z(x,y):return sum(w(u)*K(x,act(u,y)) for u in U)
def exact_psd(A):
 n=len(A);A=[[F(x) for x in row] for row in A]
 for i in range(n):
  assert A[i][i]>=0
  if A[i][i]==0:
   assert all(A[i][j]==0 for j in range(i,n));continue
  p=A[i][i]
  for j in range(i+1,n):
   for k in range(j,n):
    A[j][k]-=A[i][j]*A[i][k]/p
    A[k][j]=A[j][k]
 return n
A=[[Z(x,y) for y in S] for x in S]
# group multiplication coordinatewise for PD Gram
W=[[w((diff(x[0],y[0]),diff(x[1],y[1]))) for y in U] for x in U]
n=0
for i in range(len(U)):
 for j in range(len(U)):
  assert W[i][j]==W[j][i] and A[i][j]==A[j][i];n+=2
for u in U:
 for x in S:
  for y in S:
   assert K(act(u,x),act(u,y))==K(x,y);n+=1
n+=exact_psd(W)+exact_psd([[K(x,y) for y in S] for x in S])+exact_psd(A)
# Arbitrary positive within-slice density multiplication is congruence.
weights=[1+(i%7) for i in range(len(S))]
n+=exact_psd([[weights[i]*A[i][j]*weights[j] for j in range(len(S))] for i in range(len(S))])
print('Exact finite nonabelian group PD, commutation, transfer and congruence checks:',n)
