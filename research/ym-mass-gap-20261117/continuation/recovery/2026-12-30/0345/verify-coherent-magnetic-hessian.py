import itertools, math
import numpy as np
import sympy as S
t,s,c,f,g=S.symbols('t s c f g',real=True)
# independent differentiation of exact quaternion trace formulas
th=S.symbols('theta',real=True)
xy=2*S.sin(th+t*f)**2*S.sin(th-t*f)**2
xz=lambda sign:1-S.cos(t*(f-g))+(1-S.cos(2*th))*S.sin(th+sign*t*f)*S.sin(th+sign*t*g)
assert S.trigsimp(S.diff(xy,t,2).subs(t,0)+8*S.sin(th)**2*f**2)==0
assert S.trigsimp(S.diff(xz(1)+xz(-1),t,2).subs(t,0)-(2*(f-g)**2+2*S.sin(th)**2*(-2*S.sin(th)**2*(f*f+g*g)+4*S.cos(th)**2*f*g)))==0
checks=2
# direct unit-quaternion multiplication independent of trace formula:
def mul(a,b):
 return np.r_[a[0]*b[0]-np.dot(a[1:],b[1:]),a[0]*b[1:]+b[0]*a[1:]+np.cross(a[1:],b[1:])]
def inv(a):return a*np.array([1,-1,-1,-1])
def U(axis,theta):
 out=np.zeros(4);out[0]=math.cos(theta);out[axis+1]=math.sin(theta);return out
def h(a,b,c,d):return 1-mul(mul(mul(a,b),inv(c)),inv(d))[0]
for th in [.13,.3,.6,1.0]:
 for L in [6,8,16,32]:
  for k in [0,1,2,L//2]:
   f=np.cos(2*np.pi*k*np.arange(L)/L)
   def V(t):
    val=0.;uz=U(2,th)
    for z in range(L):
     zp=(z+1)%L
     ux,uy=U(0,th+t*f[z]),U(1,th-t*f[z])
     val+=h(ux,uy,ux,uy)+h(ux,uz,U(0,th+t*f[zp]),uz)+h(uy,uz,U(1,th-t*f[zp]),uz)
    return val
   A=float(f@f);B=np.roll(f,-1)-f
   s=math.sin(th)
   exact=-16*s**4*A+(2-4*s*s+4*s**4)*(B@B)
   eps=1e-4
   num=(V(eps)+V(-eps)-2*V(0))/(eps**2)
   assert abs(num-exact)<1e-4*max(1,A), (th,L,k,num,exact)
   assert abs(V(0)-L*6*s**4)<1e-12*L
   checks+=2
for L in [64,128,256,512,1024]:
 kap=math.log(L);m=3.5/(3*kap);s4=m/2;s2=math.sqrt(s4);threshold=8*s4/(1-2*s2+2*s4)
 if m<kap**-.5:
  neg=sum(4*math.sin(math.pi*j/L)**2<threshold for j in range(L))
  assert neg>=.1*L/math.sqrt(kap)
  checks+=1
print('PASS',checks,'symbolic derivatives, direct compact-quaternion Hessian and negative-mode checks')
