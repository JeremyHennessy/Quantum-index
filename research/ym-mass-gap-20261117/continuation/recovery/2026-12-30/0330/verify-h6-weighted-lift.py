from fractions import Fraction as F
from math import prod
import sympy as S
def fall(x,j):return prod(x-i for i in range(j))
def divided(xs,ys):
    a=list(ys)
    for k in range(1,len(xs)):
        a=[(a[i+1]-a[i])/(xs[i+k]-xs[i]) for i in range(len(a)-1)]
    return a[0]
def calculate(q,j):
    r=q+1;E=5*q+3;k=2*q+j
    xs=[-3*r+i for i in range(j)]+[k+3*r-i for i in reversed(range(j))]
    xs=xs[:j+2]
    ys=[]
    for x in xs:
        y=k-x
        ys.append(fall(E-x+j,j)+(-1)**j*fall(E-y+j,j)*fall(y-q,j)/fall(y,j))
    return divided(xs,ys)
def expected(q,j):
    return -2*q*(4*q+3)/(3*(q+1)*(3*q+2)*(3*q+4)) if j==2 else 2*q*(2*q+1)*(4*q+3)/((q+1)*(3*q+1)*(3*q+2)*(3*q+4))
q=S.symbols('q',positive=True)
for j in (2,3):
    a=S.factor(calculate(q,j));assert S.simplify(a-expected(q,j))==0;print(j,a)
count=2
for q in map(F,range(2,101)):
 for j in (2,3):
    assert calculate(q,j)==expected(q,j)!=0;count+=1
# e2,e3 coprime; homogeneous ideal degrees2,3 contains every degree>=4:
u,v=S.symbols('u v');A=-(u+v)/3;B=(2*u-v)/3;C=(2*v-u)/3
e2=S.factor(A*B+A*C+B*C);e3=S.factor(A*B*C)
assert S.gcd(e2,e3)==1
M=[]
for p in [e2*u*u,e2*u*v,e2*v*v,e3*u,e3*v]:
 M.append([S.Poly(p,u,v).coeff_monomial(u**i*v**(4-i)) for i in range(5)])
assert S.Matrix(M).det()!=0;count+=2
# Artinian socle: every monomial of degree L below socle by >=4 can be multiplied
# by an appropriate degree4 monomial within the two caps. Monomial dual pairing checks.
for q in range(2,101):
  n=8*q+6;m=n-q;ell=11*q+9
  assert 2*m-2-ell==3*q+1>=4
  for i in range(max(0,ell-(m-1)),min(m-1,ell)+1):
    j=ell-i
    assert any(i+k<m and j+4-k<m for k in range(5));count+=1
print('PASS',count,'exact symbolic divided differences, complete intersection, Artinian caps')
# Direct monomial coefficient detector (not divided-difference representation).
from math import comb
def ff(x,d,p):
 if x<d or x<0:return 0
 z=1
 for j in range(d):z=z*(x-j)%p
 return z
def columns(q,k):
 L=q; E=5*q+3
 return [(pair,i,j,k-L-i-j) for pair in (0,1) for i in range(q+1) for j in range(q+1) if 0<=k-L-i-j<=E]
def col(q,c,shift,p):
 pair,i,j,z=c;n=8*q+6;m=n-q;d=3*(q+1);E=n-d
 out={}
 for a in range(m+1):
  X=a+i;Y=m-a+j
  fac=comb(m,a)*(-1)**(m-a)%p
  for sx,sy in ([(0,0)] if shift==0 else [(shift,0),(0,shift)]):
   x=X-d+sx;y=Y-d+sy
   if not (0<=x<=E and 0<=y<=E):continue
   val=fac*ff(X,d-sx,p)*ff(n-X,sx,p)*ff(Y,d-sy,p)*ff(n-Y,sy,p)%p
   row=(x,y,z) if pair==0 else (z,x,y)
   out[row]=(out.get(row,0)+val)%p
 return out
def matrix(cols,rows):
 return [[c.get(r,0) for c in cols] for r in rows]
def rref(A,p,n):
 A=[row[:] for row in A];r=0;pivs=[]
 for j in range(n):
  i=next((i for i in range(r,len(A)) if A[i][j]%p),None)
  if i is None:continue
  A[r],A[i]=A[i],A[r];inv=pow(A[r][j]%p,-1,p);A[r]=[x*inv%p for x in A[r]]
  for i in range(len(A)):
   if i==r:continue
   v=A[i][j]%p
   if v:A[i]=[(x-v*y)%p for x,y in zip(A[i],A[r])]
  pivs.append(j);r+=1
  if r==len(A):break
 return A,pivs
p=65521
count2=0
for q in [2,3,4,6,8]:
 k=2*q;cs=columns(q,k);c0=[col(q,c,0,p) for c in cs]; rows=sorted(set().union(*[set(c) for c in c0]))
 R,piv=rref(matrix(c0,rows),p,len(cs));free=[j for j in range(len(cs)) if j not in piv];assert len(free)==1
 v=[0]*len(cs);v[free[0]]=1
 for i,j in enumerate(piv):v[j]=-R[i][free[0]]%p
 assert all(sum(c.get(row,0)*x for c,x in zip(c0,v))%p==0 for row in rows)
 for s in (2,3):
  corr={}
  for c,x in zip(cs,v):
   if x:
    for row,y in col(q,c,s,p).items():corr[row]=(corr.get(row,0)+x*y)%p
  ct=[col(q,c,0,p) for c in columns(q,k+s)]
  rows2=sorted(set(corr).union(*[set(c) for c in ct]))
  r0=len(rref(matrix(ct,rows2),p,len(ct))[1])
  r1=len(rref(matrix(ct+[corr],rows2),p,len(ct)+1)[1])
  assert r0==len(ct) and r1==r0+1
  print('q',q,'shift',s,'source columns',len(cs),'target rank',r0,'extended',r1)
  count2+=1
print('PASS',count2,'literal polynomial detector correction-class rank checks')
