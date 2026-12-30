from fractions import Fraction as F
from itertools import product
import math,random
r=random.Random(1215);checks=0
def ck(x):
 global checks
 assert x
 checks+=1
# Exact finite grade selection toy: four independent labels n=0,1,2,
# use small product n in {0,1} for rational matrix algebra. Not an actual compact transfer.
labels=list(product(range(2),repeat=4));n=len(labels);kap=F(7,3)
T=[[sum(F(a*(a+2),1)/(2*kap) for a in labels[i]) if i==j else F(0) for j in range(n)] for i in range(n)]
A=[[F(r.randrange(1,8),20) if all(abs(a-b)==1 for a,b in zip(labels[i],labels[j])) and i<j else F(0) for j in range(n)] for i in range(n)]
for i in range(n):
 for j in range(i):A[i][j]=A[j][i]
V=[[kap*((i==j)-A[i][j]) for j in range(n)] for i in range(n)]
H=[[T[i][j]+V[i][j] for j in range(n)] for i in range(n)]
E0=F(1,13);D=[[H[i][j]-(E0 if i==j else 0) for j in range(n)] for i in range(n)]
R=[[F(x[e]+1) for x in labels] for e in range(4)]
B=[[sum(rr[i]*D[i][j]*rr[j] for rr in R) for j in range(n)] for i in range(n)]
for i in range(n):
 for j in range(n):
  ck(sum(-(rr[i]-rr[j])**2*H[i][j] for rr in R)==4*kap*A[i][j])
  ck(B[i][j]==kap*(D[i][j]*T[j][j]+T[i][i]*D[i][j])+4*D[i][j]+2*kap*(i==j)-2*V[i][j])
  ck(sum(rr[i]**2 for rr in R)==2*kap*T[i][i]+4)
# CP variance exact for rational exp(-t)=z; Gamma matrix and s integral.
def mm(a,b):return [[sum(a[i][k]*b[k][j] for k in range(n)) for j in range(n)] for i in range(n)]
H2=mm(H,H)
kij=[[sum((a-b)**2 for a,b in zip(labels[i],labels[j])) for j in range(n)] for i in range(n)]
Gamma=[[sum((rr[i]-rr[k])*(rr[j]-rr[k])*V[i][k]*V[k][j] for rr in R for k in range(n)) for j in range(n)] for i in range(n)]
for z in [F(1,2),F(2,3),F(3,4)]:
 Ph=[[z**kij[i][j]*H[i][j] for j in range(n)] for i in range(n)]
 Ph2=mm(Ph,Ph)
 for i in range(n):
  for j in range(n):
   k=kij[i][j];lhs=z**k*H2[i][j]-Ph2[i][j]
   if k==8:ck(Gamma[i][j]==0);rhs=F(0)
   else:rhs=2*(z**k-z**8)*Gamma[i][j]/F(8-k)
   ck(lhs==rhs)
# Mixed odd moments counter.
a=[5,-4,1]
ck(sum((i+1)*a[i] for i in range(3))==0)
ck(sum((i+1)**3*a[i] for i in range(3))==0)
ck(sum((i+1)**2*a[i] for i in range(3))==-2)
# Quaternion derivatives for winding trace (analytic each factor linearly rotated);
# exact first and second derivatives by left insertion of imaginary unit.
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def qmul(a,b):
 x,y,z,w=a;u,v,s,t=b
 return (x*u-y*v-z*s-w*t,x*v+y*u+z*t-w*s,x*s-y*t+z*u+w*v,x*t+y*s-z*v+w*u)
def unit():
 p=[F(r.randrange(-5,6),r.randrange(1,5)) for _ in range(3)];q=dot(p,p)
 return ((1-q)/(1+q),)+tuple(2*x/(1+q) for x in p)
def prod(a):
 out=(F(1),F(0),F(0),F(0))
 for q in a:out=qmul(out,q)
 return out
axes=[(0,1,0,0),(0,0,1,0),(0,0,0,1)]
for L in range(3,10):
 for _ in range(35):
  a=[unit() for i in range(L)];x=prod(a)[0];ck(dot(prod(a),prod(a))==1)
  for i in range(L):
   g=[prod(a[:i]+[qmul(e,a[i])]+a[i+1:])[0] for e in axes];ck(dot(g,g)==1-x*x)
# A3 uncapped quotient rank at k=1,2 using mod prime reduction.
P=1000003
def mon(d):return [(i,j,d-i-j) for i in range(d+1) for j in range(d-i+1)]
for k in [1,2]:
 d=16*k;power=7*k;I={t:i for i,t in enumerate(mon(d))};pivot={}
 for kind in range(6):
  pairs=[(0,),(1,),(2,),(0,1),(0,2),(1,2)][kind]
  for t in mon(d-power):
   row={}
   for u in (range(power+1) if len(pairs)==2 else [power]):
    j=list(t);j[pairs[0]]+=u
    if len(pairs)==2:j[pairs[1]]+=power-u
    coef=math.comb(power,u)*(-1)**(power-u)
    row[I[tuple(j)]]=coef%P
   while row:
    i=min(row);a=row[i]
    if i not in pivot:
     inv=pow(a,-1,P);pivot[i]={j:v*inv%P for j,v in row.items()};break
    for j,v in pivot[i].items():
     x=(row.get(j,0)-a*v)%P
     if x:row[j]=x
     else:row.pop(j,None)
  if len(pivot)==len(I):break
 ck(len(pivot)==len(I));ck(8*k+1-3*(k+1)==5*k-2>0)
 print(f'A3 k={k} modular full rank {len(pivot)}/{len(I)}; actual capped survivor lower {5*k-2}')
print(f'{checks} exact structural assertions passed; finite fixtures not continuum proof')
