from fractions import Fraction as F
from math import factorial
def moments(L,k):
    out=[F(1)]
    for j in range(1,k+1):
        out.append(out[-1]*j*(2*j+1)/(1+F(j*(j+2),2*L*L)))
    return out
def limit(k):
    return [F(factorial(2*j+1),2**j) for j in range(k+1)]
def christoffel(m,n):
    h=[[m[i+j] for j in range(n+1)] for i in range(n+1)]
    # exact Schur complement (minimize higher coefficients with p(0)=1)
    for k in reversed(range(1,n+1)):
        pivot=h[k][k]
        assert pivot>0
        for i in range(k):
            for j in range(k):
                h[i][j]-=h[i][k]*h[k][j]/pivot
    assert h[0][0]>0
    return h[0][0]
checks=0
for L in [1,2,4,16,128,4096]:
  m=moments(L,64); lm=limit(64)
  for k in range(1,65):
    assert 0<m[k]<lm[k]
    assert m[k]*(1+F(k*(k+2),2*L*L))==k*(2*k+1)*m[k-1]
    checks+=2
old=F(1)
print("degree, exact limit minimum L2 norm squared (display decimal), compact L=4096 minimum, max energy/eta")
for n in [1,2,3,4,8,12,16,24]:
  a=christoffel(limit(2*n),n)
  b=christoffel(moments(4096,2*n),n)
  assert 0<a<old
  old=a
  assert abs(b-a)<F(1,1000)
  checks+=2
  print(n,float(a),float(b),float(F(n*(n+2),2*4096**2)))
print("PASS",checks,"exact rational moment/positivity/finite determinant checks. Nonzero limit is ruled out analytically, not inferred from finite decimals.")
