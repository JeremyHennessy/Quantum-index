from itertools import combinations
from math import comb,prod
import sympy as s
a,b,c,d=[s.Matrix(s.symbols(f'{v}0 {v}1'))for v in 'abcd']
br=lambda x,y:s.det(s.Matrix.hstack(x,y))
L1=br(a,b)*br(c,d);L2=-br(a,d)*br(c,b);L3=br(b,d)*br(c,a)
assert s.expand(L1+L2+L3)==0
checks=0
for q in range(2,251):
 for h in range(8):
  n=8*q+h;m=n-q;r=q+1;N=n+3*r;C=n-3*r;k=3*m//2
  assert 3*(k-m+1)>k+1 and k<2*m
  ks=[k//3+(i<k%3)for i in range(3)]
  ds=[N-k]*3+[C-z for z in ks]
  assert all(x>=0 for x in ds) and sum(ds)%2==0 and 2*max(ds)<=sum(ds)
  assert sum(ks)==k
  checks+=1
# exact ordinary binary syzygy dimension diagnostic on selected powers
u,v=s.symbols('u v')
for m in range(2,19):
 d=3*m//2
 polys=[s.Poly(s.expand(f**m*u**i*v**(d-m-i)),u,v)for f in [u,v,-u-v]for i in range(d-m+1)]
 A=s.Matrix([[P.coeff_monomial(u**j*v**(d-j))for P in polys]for j in range(d+1)])
 assert A.rank()==d+1 and len(A.nullspace())==2*d-3*m+2
 checks+=1
print('PASS',checks,'exact Pluecker, literal multidegree filler, parity and binary relation dimension assertions')
