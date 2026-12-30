import itertools,math,collections
from fractions import Fraction as F
import sympy as s
# Original thermal pressure/Matsubara kernels and inverse5 exact polynomial identity.
x,w=s.symbols('x w',nonzero=True)
for M in [2,3,5,8]:
 assert s.simplify((x*x-w*w/4)*sum((w*w/4)**j/x**(2+2*j)for j in range(M))-(1-(w*w/4/x**2)**M))==0
print('PASS exact symmetric midpoint identity, orders 2,3,5,8')
# scaled g_T inverse-first integral and Matsubara bounds.
for B in [10,100,10000]:
 for n in range(1,6):
  xi=2*math.pi*n/B
  for E in [1e-5,.01,.1,1,10]:
   assert 2*E/(E*E+xi*xi)<=1/xi+1e-12
   assert 2*E/(E*E+xi*xi)<=2/E+1e-12
   if E/xi>=1:
    assert 1-(1-math.exp(-E/xi))/(E/xi)>=math.exp(-1)-1e-12
print('PASS 75 thermal Matsubara and arc kernel cases')
# Absolute covariance exponents, all cutoff errors (powers, not physical proof).
assert 4*5-11==9 and F(9,2)-4==F(1,2)
print('PASS five-term positive-time absolute norm exponent')
# Exact fused derivative matrices in real CG basis, unnormalized Fischer inner product.
def fall(a,b):return math.prod(range(a-b+1,a+1)) if 0<=b<=a else 0
def hv(A,j,M):
 t0=A-j;p=j-M;v=collections.defaultdict(int)
 if abs(M)>j:return v
 for i in range(t0+1):
  z=t0-i
  for l in range(p+1):
   v[i+l]+=(-1)**i*math.comb(t0,i)*math.comb(p,l)*fall(A-i,l)*fall(A-z,p-l)
 return {i:c for i,c in v.items()if c}
def fusion(q,h,M,j,k):
 n=8*q+h;r=q+1;E=n-3*r;t=n-M
 src=hv(n,j,M);out=hv(E,k,M-r);tot=0
 outt=E-(M-r)
 for A,c in src.items():
  Z=t-A
  if not (r<=A<=n-2*r and r<=Z<=n-2*r):continue
  i=A-r;jz=Z-r
  coef=c*fall(n-A,2*r)*fall(A,r)*fall(n-Z,2*r)*fall(Z,r)
  val=out.get(i,0)
  if val:tot+=coef*val*math.factorial(i)*math.factorial(E-i)*math.factorial(jz)*math.factorial(E-jz)
 return tot*(-1)**((n-j)//2+(E-k)//2)
ct=ct2=0
for q in range(2,7):
 for h in [0,3,7]:
  r=q+1;E=5*q+h-3
  for M in range(-q,q+1):
   for parity in [0,1]:
    js=[j for j in range(abs(M),q+1)if j%2==parity]
    ks=[k for k in range(abs(M-r),E+1)if (k-parity-3*r)%2==0]
    a={(k,j):fusion(q,h,M,j,k)for k in ks for j in js}
    for (k,j),v in a.items():
     assert (v>0)==(abs(k-j)<=3*r),(q,h,M,j,k,v)
     ct+=1
    for j1,j2 in itertools.combinations(js,2):
     for k1,k2 in itertools.combinations(ks,2):
      det=a[k1,j1]*a[k2,j2]-a[k1,j2]*a[k2,j1]
      feasible=abs(k1-j1)<=3*r and abs(k2-j2)<=3*r
      assert det>=0 and (det>0)==feasible,(q,h,M,j1,j2,k1,k2)
      ct2+=1
print('PASS',ct,'exact fused pair entries and',ct2,'all ordered 2x2 exact integer minors')
# Explicit general path fact on abstract magnetic boundary, sample deterministic valid endpoints.
ct3=0
for q in [3,8,16,32]:
 r=q+1;n=8*q;E=n-3*r
 for M in range(-q,q+1):
  for eps in [0,1]:
   bounds=[(n-t-abs(M-t if t<=2*r else M-2*r+t-2*r)-eps)//2 for t in range(3*r+1)]
   assert all(bounds[k]-bounds[k+1] in [0,1]for k in range(3*r))
   for init in range(0,bounds[0]+1,2):
    for end in range(max(0,init-3*r),min(init,bounds[-1])+1,2):
     path=[max(end,init-t)for t in range(3*r+1)]
     assert all(0<=u<=U for u,U in zip(path,bounds))
     assert all(path[t]-path[t+1] in [0,1]for t in range(3*r))
     ct3+=1
print('PASS',ct3,'constructive u-coordinate path tests')
