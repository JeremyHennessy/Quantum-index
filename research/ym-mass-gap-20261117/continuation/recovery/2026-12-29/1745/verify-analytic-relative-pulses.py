from fractions import Fraction as F
import math,random
import numpy as np
from scipy.integrate import quad
r=random.Random(1745);exact=0;numeric=0
# Exact Schwarz-Pick algebra at center: scaled a=1/M.
for i in range(1,1000):
 M=F(i+1000,1000);rr=F(r.randrange(1,100),17)
 assert M*(1-(1/M)**2)/rr==(M-1/M)/rr;exact+=1
# Bounded test extremizers f=M(a+z/r)/(1+a z/r) of Schwarz-Pick derivative.
for i in range(1,100):
 M=1+i/100;rr=.03+i/40;a=1/M
 k=(M-1/M)/rr
 eps=1e-6*rr
 f=lambda z:M*(a+z/rr)/(1+a*z/rr)
 assert abs((f(eps)-f(-eps))/(2*eps)-k)<1e-7;numeric+=1
 for theta in [0,.5,1.,2.,3.]:
  z=rr*np.exp(1j*theta);assert abs(abs(f(z))-M)<1e-10;numeric+=1
# Actual pulse multiplier quadrature at representative native scales.
for B in (.1,1.,20.,500.):
 omega=2*math.pi/B
 for u in (.05,.5,1.,2.,10.):
  E=u/B
  ans=math.sqrt(2)*E*(-math.expm1(-B*E))/(B*(E*E+omega*omega))
  val=quad(lambda t:math.sqrt(2)*math.cos(omega*t)*math.exp(-(B-t)*E)/B,0,B,epsabs=1e-12)[0]
  assert abs(ans-val)<1e-10;numeric+=1
  I=quad(lambda t:2*math.sin(omega*t)**2/(4*math.pi**2),0,B)[0]
  assert abs(I-B/(4*math.pi**2))<1e-10;numeric+=1
  if .5<=u<=1:assert math.exp(u/2)*val>.001;numeric+=1
# Optimized disk bound scaling in positive parameter cases.
for _ in range(1000):
 d=10**r.uniform(-8,0);K=10**r.uniform(-6,4);cap=10**r.uniform(-3,3)
 rr=min(math.sqrt(d/K),cap);v=2*math.sinh(d+K*rr*rr)/rr
 assert v<=10*(math.sqrt(d*K)+d/cap);numeric+=1
print('Exact algebra checks:',exact,'numeric Schwarz-Pick/pulse/optimizer checks:',numeric)
# Exact pulse covariance / raw pressure lower checks; numerical quadrature and analytic ratio.
for B in (.8,1.,4.,25.,100.):
 for E in (.001,.1,.5,2.,8.):
  om=2*math.pi/B;x=B*E
  exactq=2*E/(B*(E*E+om*om))-4*E*E*(-math.expm1(-x))/(B*B*(E*E+om*om)**2)
  inner=lambda t: (E*math.cos(om*t)+om*math.sin(om*t)-E*math.exp(-E*t))/(E*E+om*om)
  integral=4/(B*B)*quad(lambda t:math.cos(om*t)*inner(t),0,B,epsabs=1e-10)[0]
  assert abs(exactq-integral)<1e-8 and exactq>0
  assert exactq>=0.03*x/(1+x*x);numeric+=2
print('Including independent vacuum pressure-floor pulse integral: exact',exact,'numeric',numeric)
