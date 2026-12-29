from fractions import Fraction as Q
import itertools, json, math
# exact two-frequency source vertex and Schur complement identities
checks=0
for d in range(2,11):
 for sigma in [Q(i,5) for i in range(1,5*d)]:
  for w2 in [Q(i,j) for i in range(0,8) for j in (1,3,7)]:
   wp=d+w2; G=1/wp
   for z2 in (Q(0),Q(1,3),Q(5,7),Q(3)):
    G2=1/(d+z2)
    v=d-sigma**2*(G+G2-d*G*G2)
    eq=d-sigma**2/d+sigma**2*w2*z2/(d*(d+w2)*(d+z2))
    assert v==eq
    checks+=1
   Gc=wp/(wp**2-sigma**2)
   Gminus=1/(wp-sigma); Gplus=1/(wp+sigma)
   assert Gc==(Gminus+Gplus)/2
   assert sigma*G*Gc==(Gminus-Gplus)/2
   assert sigma**2*G**2*Gc==Gc-G
   checks+=3
  Em2=d-sigma; Gon=1/(d-Em2)
  assert d-sigma**2*(2*Gon-d*Gon**2)==2*Em2
  checks+=1
# exact vector matrix low-mode Wick coefficient: normalized rank-one projector P_-
for d in range(2,11):
 for s in [Q(i,7) for i in range(1,7*d)]:
  K=((Q(d),-s),(-s,Q(d))); P=((Q(1,2),Q(1,2)),(Q(1,2),Q(1,2)))
  KP=tuple(tuple(sum(K[i][k]*P[k][j] for k in range(2)) for j in range(2)) for i in range(2))
  tr=sum(KP[i][j]*KP[j][i] for i in range(2) for j in range(2))
  assert tr==(d-s)**2
  checks+=1
# Numeric explicit source retained covariance asymptotic, independent of vertex algebra
numeric=0
for d in (4.,6.):
 for sig in (d-.01,d-.1,d-.5):
  em=math.sqrt(d-sig); ep=math.sqrt(d+sig); ed=math.sqrt(d)
  for T in (10.,20.,30.):
   G=lambda e: math.exp(-e*T)/(2*e)
   gm,gp,gd=G(em),G(ep),G(ed)
   C=((.5*(gm+gp)-gd,.5*(gm-gp)),(.5*(gm-gp),.5*(gm+gp)))
   K=((d,-sig),(-sig,d))
   KC=tuple(tuple(sum(K[i][k]*C[k][j] for k in range(2)) for j in range(2)) for i in range(2))
   cov=1.5*sum(KC[i][j]*KC[j][i] for i in range(2) for j in range(2))
   lead=3/8*em**2*math.exp(-2*em*T)
   if T==30: assert abs(cov/lead-1)<1e-6
   numeric+=1
print(json.dumps({"exact_rational_checks":checks,"numeric_covariance_checks":numeric},indent=2))
