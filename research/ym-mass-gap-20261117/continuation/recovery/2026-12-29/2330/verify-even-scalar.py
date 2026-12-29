from fractions import Fraction as F
from itertools import combinations
import random
r=random.Random(2330)
checks=0
def check(t):
 global checks
 assert t
 checks+=1
def dot(a,b): return sum(x*y for x,y in zip(a,b))
def add(a,b): return tuple(x+y for x,y in zip(a,b))
def sub(a,b): return tuple(x-y for x,y in zip(a,b))
def sc(x,a): return tuple(x*y for y in a)
def unit():
 p=[F(r.randrange(-5,6),r.randrange(1,7)) for _ in range(3)]
 s=dot(p,p)
 return ((1-s)/(1+s),)+tuple(2*x/(1+s) for x in p)
def sumv(a): return tuple(map(sum,zip(*a)))
for _ in range(160):
 A=[unit() for i in range(4)]; U=unit(); C=sumv(A); m=4; k=F(r.randrange(1,20))
 q=[F(r.randrange(-7,8)) for _ in A]; Cq=sumv([sc(w,x) for w,x in zip(q,A)])
 a=[dot(x,U) for x in A]; b=[dot(x,C) for x in A]
 V=k*(m-dot(C,U))
 T=sum(dot(sub(A[i],A[j]),sub(A[i],A[j])) for i,j in combinations(range(m),2))
 Q=k*(dot(C,C)-dot(C,U)**2)
 check(T==m*m-dot(C,C))
 check(Q==2*m*V-V*V/k-k*T)
 M=lambda v: sumv([sc(dot(x,v),x) for x in A])
 L=F(0); g=[]
 for i,j in combinations(range(m),2):
  s=dot(A[i],A[j])
  K=lambda v: sub(sc(dot(A[i],v),A[j]),sc(dot(A[j],v),A[i]))
  ku=K(U); kv=-k*dot(Cq,ku); g.append(sc(kv,ku))
  check(dot(ku,U)==0)
  check(kv==k*(a[j]*dot(Cq,A[i])-a[i]*dot(Cq,A[j])))
  lij=-k*dot(C,K(ku)); L+=lij
  check(lij==k*(a[i]*b[i]+a[j]*b[j]-s*(a[j]*b[i]+a[i]*b[j])))
 check(L==k*dot(C,sub(sc(m,M(U)),M(M(U)))))
 check(dot(sumv(g),U)==0)
 grad=sc(-k,sub(Cq,sc(dot(Cq,U),U)))
 check(dot(grad,sumv(g))==sum(dot(grad,sub(sc(a[i],A[j]),sc(a[j],A[i])))**2 for i,j in combinations(range(m),2)))
 for rr in range(m):
  x=[(F(0),F(0),F(0)) for i in A]; x[rr]=(F(1),F(0),F(0))
  Y=sumv([sc(w,z) for w,z in zip(q,x)])
  check(sum(dot(sub(x[i],x[j]),Y)**2 for i,j in combinations(range(m),2))==(m-1)*q[rr]**2)
# Exact finite spectral block diagonal sum, including signed internal transitions.
for _ in range(120):
 n=7; p=r.randrange(1,n); E=sorted(F(r.randrange(0,25),3) for i in range(n))
 A=[[F(0) for j in range(n)] for i in range(n)]
 for i in range(n):
  for j in range(i,n): A[i][j]=A[j][i]=F(r.randrange(-7,8),r.randrange(1,6))
 R=lambda i,j: sum((2*E[k]-E[i]-E[j])*A[i][k]*A[k][j] for k in range(n))
 check(sum(R(i,i) for i in range(p))==2*sum((E[k]-E[i])*A[k][i]**2 for i in range(p) for k in range(p,n)))
 for i in range(p):
  for j in range(p):
   check(R(i,j)==sum((2*E[k]-E[i]-E[j])*A[i][k]*A[k][j] for k in range(p))+sum((2*E[k]-E[i]-E[j])*A[i][k]*A[k][j] for k in range(p,n)))
# Free-mode comparator: frequency 2w, force square equals (2w)^2/2 times magnetic off-diagonal coefficient.
for w in [F(1,2**j) for j in range(1,30)]:
 for v in [F(1,3),F(2,7),F(-1,5)]:
  fs=2*w*w*v
  check(fs==(2*w)**2*v/2)
  check(128*v-4*fs==(128-2*(2*w)**2)*v)
print(f'{checks} exact rational structural checks passed; no continuum spectral claim')
# Binary icosahedral branching: exact arithmetic coefficient recurrence for sufficiently large even n.
def pairs(n):
 return sum(1 for a in range(n//12+1) if (n-12*a)%20==0) if n>=0 else 0
def mult(n): return pairs(n)+pairs(n-30)
for j in range(0,3000):
 if j%2: check(mult(j)==0)
 if j>=30 and j%2==0:
  check(mult(j+60)==mult(j)+1)
  check(abs(F(mult(j),j+1)-F(1,60))<=F(2,j+1))
# Analytic cold fields: rational cos and sin from stereographic circle.
for t in [F(1,2**i) for i in range(1,30)]:
 s=2*t/(1+t*t); c=(1-t*t)/(1+t*t)
 check(s*s+c*c==1)
 # homogeneous two-axis plaquette V/(κ N)=2s⁴, force ratio=16s²c²
 check(32*s**6*c*c/(2*s**4)==16*s*s*c*c)
 # staggered commuting V/(κ N)=1-cos2θ, force ratio=4(1+cos2θ)
 c2=c*c-s*s; s2=2*s*c
 check(4*s2*s2/(1-c2)==4*(1+c2))
print(f'{checks} total exact rational structural checks passed')
