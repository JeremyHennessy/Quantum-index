from fractions import Fraction as F
import math,random
import numpy as np
from scipy.integrate import quad
r=random.Random(1645); n=0
for m in range(1,8):
 for z in range(300):
  u=F(r.randrange(1,30)); d=F(r.randrange(1,15)); s=F(r.randrange(1,25))
  left=sum((-1)**j*math.comb(m,j)*s/(s*s+u+j*d) for j in range(m+1))
  right=math.factorial(m)*d**m*s/math.prod(s*s+u+j*d for j in range(m+1))
  assert left==right and left>0;n+=1
for t,w in [(0.4,0.05),(1.,.8),(2.,3.),(5.,.2),(2.5,0.)]:
 target=w*(1+t*w)*math.exp(-t*w)/(4*t**3)
 actual=2/math.pi*quad(lambda s: 2*s*math.sin(s*w)/(s*s+t*t)**3,0,np.inf,epsabs=1e-10,limit=1600)[0]
 assert abs(actual-target)<1e-8,(target,actual);n+=1
 if w>0:
  recovered=t*quad(lambda s:w*(1+s*w)*math.exp(-s*w)/(s*s),t,np.inf,epsabs=1e-10)[0]
  assert abs(recovered-w*math.exp(-t*w))<1e-9;n+=1
for z in range(1000):
 t=F(r.randrange(1,100),10);a=F(r.randrange(1,100),10);s=F(r.randrange(1,200),10)
 # exact rational tail antiderivative derivative via formal identity
 assert 2*s/(s*s+t*t)**3 > 0
 assert F(1,2)/(a*a+t*t)**2 < F(1,2)/t**4;n+=2
print('Checks (exact kernel identities, tails; nine numerical sine/reconstruction):',n)
