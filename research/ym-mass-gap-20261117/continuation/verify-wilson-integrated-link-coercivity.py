from fractions import Fraction as F
from itertools import product, combinations
from collections import Counter
from math import sqrt, exp, pi
from scipy.integrate import quad
from scipy.special import ive
import scipy, sys, random
C=Counter()
# Check exact scalar completion and polynomial lower bound.
for b,x in product([F(0),F(1,10),F(1),F(2),F(3),F(4),F(8),F(20),F(100)], [F(i,100) for i in range(-100,101)]):
    al=(1-x)/2; alprime=-F(1,2); y=1-x*x
    div=-3*b*al*x+b*alprime*y+b*b*al*y
    square=b*b*al*al*y
    P=2+b*x+F(2,3)*(div-square)
    assert P==b-F(2,3)+(b*y-4)**2/6
    assert P>=F(11,6) and P>=b-F(2,3)
    assert P>=(1+b)/3
    C['exact square-completion cases']+=1
# Exact local geodesic second derivative cancellation for gauge orbit.
def mul(a,b):
 w,x,y,z=a;W,X,Y,Z=b
 return (w*W-x*X-y*Y-z*Z,w*X+x*W+y*Z-z*Y,w*Y-x*Z+y*W+z*X,w*Z+x*Y-y*X+z*W)
def conj(a):return (a[0],-a[1],-a[2],-a[3])
def neg(a):return tuple(-x for x in a)
def plus(a,b):return tuple(x+y for x,y in zip(a,b))
def scale(k,a):return tuple(k*x for x in a)
def prodq(a):
 r=(1,0,0,0)
 for x in a:r=mul(r,x)
 return r
Q=[]
for i,j in combinations(range(4),2):
 for s,t in product((-1,1),repeat=2):
  q=[0]*4;q[i]=3*s;q[j]=4*t;Q.append(tuple(q))
for i,s in product(range(4),(-1,1)):
 q=[0]*4;q[i]=5*s;Q.append(tuple(q))
rng=random.Random(20261204)
for sides in [(4,4,4,4),(5,5,5,5),(5,6,7,5),(8,6,5,5)]:
 def sh(x,d,n=1):return tuple((z+n*(i==d))%sides[i] for i,z in enumerate(x))
 X=list(product(*(range(n) for n in sides)))
 for seed in range(8):
  root=rng.choice(X);Z=(0,)+tuple(rng.randint(-3,3) for _ in range(3));sq=sum(v*v for v in Z);assert sq>=0
  seen=set();diag=0;mix=0;count=0
  links={}
  for i,j in combinations(range(4),2):
   bases={root,sh(root,i,-1),sh(root,j,-1),sh(sh(root,i,-1),j,-1)}
   for x in bases:
    edges=[(x,i,1),(sh(x,i),j,1),(sh(x,j),i,-1),(x,j,-1)]
    T=[];first=[];second=[];active=[]
    for y,d,sgn in edges:
     e=(y,d)
     if e not in links: links[e]=rng.choice(Q)
     q=links[e];target=sh(y,d)
     if y==root: u=mul(Z,q);v=scale(-sq,q);active.append(True);seen.add(e)
     elif target==root:u=neg(mul(q,Z));v=scale(-sq,q);active.append(True);seen.add(e)
     else:u=(0,)*4;v=(0,)*4;active.append(False)
     if sgn==-1:q,u,v=map(conj,(q,u,v))
     T.append(q);first.append(u);second.append(v)
    assert sum(active)==2
    P=prodq(T);D=sum(prodq(T[:k]+[second[k]]+T[k+1:])[0] for k in range(4));M=0
    for k,l in combinations(range(4),2):
     a=T.copy();a[k]=first[k];a[l]=first[l];M+=2*prodq(a)[0]
    assert D==-2*sq*P[0] and D+M==0
    diag-=D;mix-=M;count+=1;C['exact gauge orbit plaquette Hessians']+=1
  assert count==24 and len(seen)==8 and diag+mix==0
  # With each link tangent length |Z|, the diagonal potential = beta diag/5^4.
  assert F(diag,625)+F(mix,625)==0
  C['exact gauge orbit global cancellation']+=1
for Z in product(range(-3,4),repeat=3):
 z=(0,)+Z;n=sum(t*t for t in Z);s=0
 for k in range(3):
  e=(0,)+tuple(int(j==k) for j in range(3));c=plus(mul(e,z),neg(mul(z,e)))
  s+=sum(F(t,2)**2 for t in c)
 assert s==2*n;C['exact Killing derivative norms']+=1
# Numerical independently integrate uncompleted and completed form on actual axial probability.
for b,seed,kill in product((0.,.1,1.,2.,4.,8.,16.,32.,64.,128.,256.),range(6),(False,True)):
 def w(x):return 1+(seed-2)*x/4+(seed+1)*x*x/7+x**3/9
 def dw(x):return (seed-2)/4+2*(seed+1)*x/7+x*x/3
 def measure(x):return exp(b*(x-1))*sqrt(max(0.,1-x*x))
 def integ(f):return quad(lambda x:measure(x)*f(x),-1,1,epsabs=1e-12,epsrel=1e-10,limit=200)[0]
 den=integ(lambda x:1.);norm=integ(lambda x:w(x)**2)
 def P(x):return b-2/3+(b*(1-x*x)-4)**2/6
 lhs=integ(lambda x:2/3*((1-x*x)*dw(x)**2+2*kill*w(x)**2)+(2+b*x)*w(x)**2)
 rhs=integ(lambda x:2/3*((1-x*x)*(dw(x)+b*(1-x)/2*w(x))**2+2*kill*w(x)**2)+P(x)*w(x)**2)
 assert abs(lhs-rhs)<=1e-9*max(1,abs(lhs),abs(rhs))
 assert lhs/norm>=max(11/6,b-2/3)-1e-8
 C['numerical integrated form identities']+=1
# Coordinate upper Rayleigh bound: axial identity b E[1-x²]=3 E[x],
# transverse variance=E[1-x²]/3; at b=0 it is 1/4.
for b in (0.,.01,.1,1.,2.,4.,8.,16.,32.,64.,128.,256.):
 def m(x):return exp(b*(x-1))*sqrt(max(0.,1-x*x))
 den=quad(m,-1,1,epsabs=1e-13)[0]
 xx=quad(lambda x:x*m(x),-1,1,epsabs=1e-13)[0]/den
 vv=quad(lambda x:(1-x*x)*m(x)/3,-1,1,epsabs=1e-13)[0]/den
 if b>0:
  assert abs(xx-ive(2,b)/ive(1,b))<2e-9
  assert abs(b*vv-xx)<2e-8
 up=1/vv-1
 assert up>=max(11/6,b-2/3)-1e-8
 print('b',b,'lower',max(11/6,b-2/3),'upper',format(up,'.10g'))
 C['numerical coordinate Rayleigh checks']+=1
print('versions',sys.version.split()[0],scipy.__version__)
for k,v in C.items():print(k,v)
print('exact total',sum(v for k,v in C.items() if k.startswith('exact')),'numerical total',sum(v for k,v in C.items() if k.startswith('numerical')))
