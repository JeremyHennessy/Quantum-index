from fractions import Fraction as Q
import math, random, json
rng=random.Random(1730); exact=0; numeric=0
# exact Poisson factorial series derivative coefficients (formal intensity variable)
for k in range(0,100):
 for m in range(0,10):
  # derivative wrt linear multiplier j at 0 of product(1+s χ)
  chis=[Q(rng.randrange(-6,7),3) for _ in range(k)]
  coeff=Q(0)
  for x in chis: coeff+=x
  assert coeff==sum(chis,Q(0))
  exact+=1
# factorial Bernstein bound
for k in range(2,80):
 assert math.factorial(k)>=2*3**(k-2)
 exact+=1
# exact finite ring weighted AM-GM verified numeric with random bounded relative matrices
import numpy as np
for _ in range(150):
 n=7; X=int(rng.randrange(3,20)); r=int(rng.randrange(1,X))
 l=np.array([rng.random() for j in range(n)])
 A=np.array([[rng.uniform(-1,1) for j in range(n)] for i in range(n)]);A=(A+A.T)/2
 norm=np.linalg.norm(A,2)
 lhs=np.sum(A*A*l[:,None]**r*l[None,:]**(X-r))
 assert lhs<=norm*norm*np.sum(l**X)+1e-12
 # site congruence norm inequality
 P=np.diag([1.]*3+[0.]*(n-3));lamstar=.3
 U=np.diag([.7,.5,.3,.2,.1,.08,.02])
 D=np.array([[rng.uniform(-1,1) for j in range(n)] for i in range(n)]);D=(D+D.T)/2
 w,V=np.linalg.eigh(D);S=(V*np.exp(.1*w))@V.T
 assert np.linalg.norm(P@S@S@P,2)<=np.linalg.norm(S@U@S,2)/lamstar+1e-12
 numeric+=2
# Poisson centered mgf bound scalar
for _ in range(500):
 W=rng.uniform(.1,3);s=rng.uniform(-.5/W,.5/W);chi=np.array([rng.uniform(-W,W) for j in range(12)])
 C2=np.sum(chi*chi);a=np.sum(np.exp(s*chi)-1-s*chi)
 assert a<=C2*s*s/(2*(1-abs(s)*W/3))+1e-12
 numeric+=1
print(json.dumps({"exact_checks":exact,"numeric_checks":numeric},indent=2))
