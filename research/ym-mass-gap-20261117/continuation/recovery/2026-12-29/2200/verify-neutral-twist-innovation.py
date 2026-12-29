"""Independent algebraic/topology diagnostics; not a Wilson simulation."""
from fractions import Fraction as F
from itertools import product
import random, mpmath as mp
rng=random.Random(2200);checks=0
def ck(x):
 global checks
 assert bool(x)
 checks+=1
I=(F(1),F(0),F(0),F(0));basis=[tuple(F(int(i==j)) for i in range(4)) for j in range(4)]
def mul(a,b):
 w,x,y,z=a;v,i,j,k=b
 return (w*v-x*i-y*j-z*k,w*i+x*v+y*k-z*j,w*j+y*v+z*i-x*k,w*k+z*v+x*j-y*i)
def conj(a):return (a[0],-a[1],-a[2],-a[3])
def prod(qs):
 a=I
 for q in qs:a=mul(a,q)
 return a
def unit():
 v=[rng.randrange(-3,4) for j in range(3)];r2=sum(t*t for t in v);d=1+r2
 return (F(1-r2,d),*[F(2*t,d) for t in v])
for _ in range(32):
 U=[unit() for j in range(4)];A=[unit() for j in range(4)];B=[unit() for j in range(4)]
 # Stored edge orientations can be reversed. Work equivalent traversed frames.
 if _%2:
  U[2]=conj(U[2]);A[2],B[2]=B[2],A[2]
 avg=F(0)
 for gs in product(basis,repeat=4):
  rotated=[prod([A[j],gs[j],U[j],conj(gs[(j+1)%4]),conj(B[j])]) for j in range(4)]
  avg+=prod(rotated)[0]
 expect=prod(U)[0]
 for j in range(4):expect*=mul(conj(B[(j-1)%4]),A[j])[0]
 ck(avg/F(4**4)==expect)
 # opposite-edge transported derivative: e0 forward, f2 traversed orientation.
 P=mul(U[0],U[1]);W=prod(U)
 for X in basis[1:]:
  Y=prod([conj(P),X,P]);ck(prod([X,P,Y,U[2],U[3]])[0]==-W[0])
# Topology: primitive twist on xy faces at x=y=L−1, all z.
for L in [4,6,8]:
 for _ in range(24):
  links={(*v,i):rng.choice([-1,1]) for v in product(range(L),repeat=3) for i in range(3)}
  def plus(v,i):return tuple((x+int(j==i))%L for j,x in enumerate(v))
  mismatches=0
  for z in range(L):
   total=1
   for x,y in product(range(L),repeat=2):
    u=(x,y,z);v=plus(u,0);w=plus(u,1)
    cob=links[(*u,0)]*links[(*v,1)]*links[(*w,0)]*links[(*u,1)]
    eta=-1 if x==y==L-1 else 1
    total*=eta*cob;mismatches+=eta*cob==-1
   ck(total==-1)
  ck(mismatches>=L)
# sign alignment thresholds and incidence constants.
mp.mp.dps=60
theta=mp.acos(mp.mpf('.9'));ck(3*theta<mp.pi/2)
ck(1+12*4*10==481)
# Source divergence algebra finite rational checks for edge cover:
# coefficients arbitrary even on mutually incident faces; isolated p yields q_p^2,
# not all signed sum squares. This is combinatorial diagnostic, not dynamics.
for n in [4,8,16,32]:
 for _ in range(20):
  q=[F(rng.randrange(-10,11)) for i in range(n)];covered=[rng.randrange(2) for i in range(n)]
  val=sum(q[i]*q[i]*covered[i] for i in range(n));ck(val>=0);ck(val<=sum(x*x for x in q))
# Audenaert PSD normalized obstruction finite true terms and wrong-direction lower.
for N in [2,3,4,8,16,32,64,128,256,512]:
 r=mp.mpf('.5');B=1-(1-r)/N;D=r+(1-r)/N;C=(1-r)*mp.sqrt((1-mp.mpf(1)/N)/N)
 loss=1+r**N-B**N;lower=D**N+(2**N-2)*C**N
 ck(loss>=lower-mp.mpf('1e-58'));ck(loss>=1-mp.exp(mp.mpf('-.5')))
 if N>=128:ck(lower<mp.mpf('1e-25'))
print(f'PASS {checks} checks: exact Haar-conjugation factors, opposite-edge derivative, nontrivial Z2 stack topology, signed cover, Audenaert wrong-direction example')
