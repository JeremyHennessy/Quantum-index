from fractions import Fraction as F
import math
n=0
for q in [F(m,k) for k in range(2,20) for m in range(1,k)]:
 for N in (3,5,7,11,15):
  def C(t):return (q**t+q**(N-t))/(1+q**N)
  assert C((N-1)//2)==C((N+1)//2); n+=1
  for m in range(N+1):
   assert C(m)==C(N-m);n+=1
# Near degenerate centered and dissipative weights, no vacuum contamination.
for B in (.8,2,5):
 E=.6
 for delta in (.1,.05,.025,.0125,.00625):
  Z=1+math.exp(-B*E)+math.exp(-B*(E+delta))
  center=2*math.exp(-B*(E+delta/2))/Z
  dissip=math.exp(-B*E)*(-math.expm1(-B*delta))/Z
  assert center>0 and dissip>0
  assert abs(dissip/delta - B*math.exp(-B*E)/(1+2*math.exp(-B*E))) < .3
  n+=2
print('PASS',n,'finite period symmetry and excited near-tie assertions')
