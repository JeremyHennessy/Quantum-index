from math import comb, factorial, prod
from fractions import Fraction
from random import Random
from itertools import product
rng=Random(1730)
def fall(a,k): return prod(a-j for j in range(k)) if 0<=k<=a else 0
def rising(a,k): return prod(a+j for j in range(k))
def multiply(a,b):
    c=[0]*(len(a)+len(b)-1)
    for i,v in enumerate(a):
        for j,w in enumerate(b): c[i+j]+=v*w
    return c
def poly_shift(c): return [-c[0]] if False else c
# Exact formal coefficient of Q_i, checked via direct polynomial convolution
poly_checks=0
for m,g,u in product(range(1,15),range(4),range(12)):
    q=[]
    for i in range(u+1):
        f=[1]
        for j in range(i):f=multiply(f,[-g-j,1])
        for j in range(u-i):f=multiply(f,[-m-u-g+j,1])
        q.append(f)
    for i in range(u+1):
        for t in range(u-i+1):
            d=[sum((-1)**(t-k)*comb(t,k)*q[i+k][j] for k in range(t+1)) for j in range(u+1)]
            assert all(x==0 for x in d[u-t+1:]),(m,g,u,i,t)
            assert d[u-t]==rising(m+1,t),(m,g,u,i,t,d)
            poly_checks+=1
print('Exact Newton degree/leading coefficient checks',poly_checks)
# Literal native coefficient versus normalized F, scalar cases, no rank arrays
params=[]
for q in range(1,45):
 for zeta in range(8):
  n=8*q+zeta
  for delta in range(q+1):
   if n<max(7*q+6-2*delta,6*q+delta+4):continue
   s=q+1;A=s-delta;m=n-q;p=m+delta
   hstar=max(8*q+5-n-4*delta,0)
   for bstar in range(1,hstar+1):
    assert bstar<2*A
    w=bstar-2*A+p-1
    assert p-2*A<=w<2*q+3*s-delta
    params.append((q,n,delta,s,A,m,p,bstar,w))
count=0
for _ in range(6000):
    q,n,delta,s,A,m,p,bstar,w=rng.choice(params)
    l=rng.randint(bstar,2*q+bstar);rp=w+2*A-l
    # fixed weight gives the native total and rectangle, choose one output row
    k0=n-4*s+delta;t=m-2*s-2*A+l
    lo=max(0,t-k0);hi=min(k0,t)
    assert hi>=lo
    assert hi-lo+1==min(l+n-5*q-3+2*delta,n-3*q-3-l)
    x=rng.randint(lo,hi);y=t-x
    Z=x+s+A;R=y+s+A
    assert Z+R==m+l
    i=rng.randrange(q+1);j=rng.randrange(q+1);u=i+j;ra=w-u
    if not(s+delta<=ra<p):continue
    g=rng.randrange(A+1);h=l-u-g
    if not 0<=h<=A:continue
    assert 3*s-delta<=rp<p
    assert rp==ra+2*A-g-h
    # literal multiplication in central powers, followed by literal derivatives
    k=Z-g-i
    assert 0<=k<=m and m-k==R-h-j
    preX=i+k;preY=j+m-k
    x0=n-preX;x1=preX;y0=n-preY;y1=preY
    dx0=2*s+g;dx1=s+A-g;dy0=2*s+h;dy1=s+A-h
    raw=(-1)**k*comb(m,k)*comb(A,g)*comb(A,h)*fall(x0,dx0)*fall(x1,dx1)*fall(y0,dy0)*fall(y1,dy1)
    row=Fraction((-1)**Z*factorial(m)*factorial(n-Z)*factorial(n-R),factorial(k0-x)*factorial(x)*factorial(k0-y)*factorial(y))
    normalized=(-1)**(i+g)*comb(A,g)*comb(A,h)*fall(Z-g,i)*fall(R-h,j)*rising(n-Z+1,g)*rising(n-R+1,h)
    assert Fraction(raw)==row*normalized,(q,n,delta,l,x,y,i,j,g,h)
    count+=1
assert count>500
print('Literal nonzero/scalar derivative-vs-normalized coefficient checks',count)
print('Actual admitted middle block families (q<=44)',len(params))
# P1/high and low translations fit all moment totals; endpoint inequalities
# imply all eligible i,j. Check extreme admissible geometry, no matrices.
checks=0;exceptions=0
for q in range(1,100):
  for zeta in range(8):
    n=8*q+zeta;s=q+1;m=n-q
    for delta in range(q+1):
      A=s-delta;p=m+delta
      if n<max(7*q+6-2*delta,6*q+delta+4):continue
      high=A+2*s;low=2*s
      assert m>=2*high and m>=2*low
      assert s<=high and high+q<=n-high
      assert s<=m-high and m-high+q<=n-high
      assert s+A<=low and low+q<=n-low
      assert s+A<=m-low and m-low+q<=n-low
      hstar=max(8*q+5-n-4*delta,0)
      for bs in range(1,hstar+1):
          assert bs<2*A
          w=bs-2*A+p-1
          assert w+2*A-bs==p-1
          assert w+2*A-(bs+2*q)>=3*s-delta
          if n<7*q+2*bs+4:exceptions+=1
          else:
              assert n-3*q-3-(2*q+bs)>=2*q+bs+1
          assert n-5*q-3+2*delta>=1
      checks+=1
print('Exact high/low/P1 translation and analytic middle admission checks',checks)
print('Independent 42-block exception inventory',exceptions)
assert exceptions==42
