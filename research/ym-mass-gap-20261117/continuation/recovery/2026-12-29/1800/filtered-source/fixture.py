import numpy as np, math, random, json
from fractions import Fraction as Q
rng=random.Random(1800);exact=0;numeric=0
# exact resolvent multiplier, shell recovery, high-tail bound
for r in range(1,11):
 for eta in [Q(1,j) for j in range(1,40)]:
  for k in range(1,21):
   E=eta*k
   f=(eta/(eta+E))**r
   if k<=2: assert f>=Q(1,3)**r
   assert f*f <= (eta/E)**(2*r)
   # derivative identity
   prev=(eta/(eta+E))**(r-1)
   assert E*f==eta*(prev-f)
   exact+=2+(k<=2)
# exact Young inequality coefficients used in weighted Γ bound
for _ in range(1000):
 a=Q(rng.randrange(0,50),7);b=Q(rng.randrange(0,50),9);m=Q(rng.randrange(1,30),5)
 assert 2*m*a*b<=a*a/2+2*m*m*b*b
 exact+=1
# Robin Green inverse: quadrature Cauchy for many pulses and exact form
for B in (1.,3.,10.):
 t=np.linspace(0,B,1001);dt=t[1]-t[0];w=np.full(t.size,dt);w[[0,-1]]*=.5
 eta=1/B;u=np.exp(-eta*(B-t));I=(1-math.exp(-2*eta*B))/(2*eta)
 for E in (.01,.1,1.,3.):
  K=np.exp(-E*np.abs(t[:,None]-t[None,:]))
  qform=(eta*eta+E*E)*I/(2*E)+(1+math.exp(-2*eta*B))/2
  for k in range(1,9):
   chi=np.cos(2*math.pi*k*t/B)/B+1j*np.sin(2*math.pi*(k+1)*t/B)/B
   c=chi*w; Qchi=np.vdot(c,K@c).real; ell=abs(np.sum(c*u))**2
   assert ell<=Qchi*qform+1e-7
   numeric+=1
# exact Gamma tail formula check direct recurrence against scipy if available not needed
print(json.dumps({"exact_rational_checks":exact,"numeric_robin_checks":numeric},indent=2))
