"""Independent exact structural fixtures: not a Wilson continuum simulation."""
import sympy as s
from fractions import Fraction as F
import random,mpmath as mp
rng=random.Random(2145);count=0
def ck(x):
 global count
 assert bool(x)
 count+=1
def mul(a,b):
 w,x,y,z=a;v,i,j,k=b
 return s.Matrix([w*v-x*i-y*j-z*k,w*i+x*v+y*k-z*j,w*j+y*v+z*i-x*k,w*k+z*v+x*j-y*i])
E=[s.Matrix([0,int(i==0),int(i==1),int(i==2)]) for i in range(3)]
q=s.Matrix(s.symbols('w x y z'))
def L(f,i):return s.Matrix([s.diff(f,t) for t in q]).dot(mul(E[i],q)).expand()
def R(f,i):return s.Matrix([s.diff(f,t) for t in q]).dot(mul(q,E[i])).expand()
for _ in range(64):
 v=s.Matrix([rng.randrange(-4,5) for i in range(3)]);rs=v.dot(v);u=s.Matrix([1-rs,*[2*a for a in v]])/(1+rs);ui=s.Matrix([u[0],-u[1],-u[2],-u[3]])
 O=s.Matrix.hstack(*[mul(mul(u,e),ui)[1:4,0] for e in E]);ck(O.T*O==s.eye(3))
 A=s.zeros(6,33)
 for j in range(6): A[0:3,3*j:3*j+3]=s.eye(3)
 A[3:6,0:3]=-O
 for j in range(6,11):A[3:6,3*j:3*j+3]=s.eye(3)
 W=A*A.T;ck(W[:3,:3]==6*s.eye(3));ck(W[3:,3:]==6*s.eye(3))
 lam=s.Symbol('lambda');ck(s.expand(W.charpoly(lam).as_expr()-(lam-7)**3*(lam-5)**3)==0)
 staple=s.Matrix([rng.randrange(-4,5) for i in range(4)])
 f=1-mul(q,staple)[0];raw=s.Matrix(3,3,lambda i,j:L(R(f,j),i)).subs(dict(zip(q,u)))*O.T
 ff=f.subs(dict(zip(q,u)));B=s.Matrix([L(f,i).subs(dict(zip(q,u))) for i in range(3)])
 ck((raw+raw.T)/2==(1-ff)*s.eye(3));skew=(raw-raw.T)/2;ck(sum(z*z for z in skew)==2*B.dot(B));ck(s.trace(raw)==3*(1-ff))
gamma=F(1,3);beta=F(8,7)-2*gamma
ck(beta==F(10,21));ck(F(12)/(2*gamma+beta)==F(21,2));ck(F(12)/(2*gamma+F(10,3))==3)
ck(F(12)/(2*gamma)==18);ck(36-2*F(21,2)==15);ck(36-2*3==30)
for rate,lo,hi in [(gamma,F(60,17),F(60,11)),(2*gamma,F(5,2),F(5))]:
 ck(6*beta/(rate+beta)==lo);ck(6*F(10,3)/(rate+F(10,3))==hi)
for k in [2,7,50,200]:
 g=F(1,3*k)
 for a in [F(1,10),F(1,10000),F(1,10**7)]:
  for om in [F(1,5),F(1),F(3)]:
   lam=a*om;f=lam/(2*g+lam);loss=2*g/(2*g+lam)
   ck(f+loss==1);ck(f<=lam/(2*g));ck((1+f)/2+loss/2==1)
mp.mp.dps=70
for delta in map(mp.mpf,['0.001','0.2','0.7']):
 for eta in map(mp.mpf,['0.00001','0.01','0.1']):
  for a in map(mp.mpf,['0.001','0.1','1']):
   ev=eta**2*mp.exp(-a*delta)+(1-eta**2)*mp.exp(-a);energy=-mp.log(ev)/a;ck(delta<energy<1)
  for t in map(mp.mpf,['0.1','1','5','20']):
   den=eta**2*mp.exp(-2*t*delta)+(1-eta**2)*mp.exp(-2*t)
   ren=(delta*eta**2*mp.exp(-2*t*delta)+(1-eta**2)*mp.exp(-2*t))/den
   err=(1-delta)/(1+eta**2/(1-eta**2)*mp.exp(2*t*(1-delta)))
   ck(abs(ren-delta-err)<mp.mpf('1e-65'))
print(f'PASS {count} checks: adjacent star Gram, same-link quaternion Hess/contact, exact transport scale, spectral proxy loss, CORE comparison')
