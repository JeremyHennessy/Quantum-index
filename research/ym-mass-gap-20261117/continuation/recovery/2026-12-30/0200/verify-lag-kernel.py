import numpy as np
from scipy.integrate import quad
from math import sqrt,cosh,sinh
checks=0
for m in (2,4,6):
 for s in (.3,.8,1.5,3.):
  a=sqrt(m);c=1/(2*cosh(a*s));w=lambda t:a*sinh(a*(s-abs(t)))/(2*cosh(a*s))
  pos=lambda t:(cosh(a*(s-t))-1)/(2*cosh(a*s))
  K=lambda t:pos(t) if t>=0 else -2*c-pos(-t)
  assert abs(quad(w,-s,s,points=[0])[0]+2*c-1)<1e-12;checks+=1
  for t in (.1*s,.5*s,.9*s):
   assert abs(K(-t)+K(t)+2*c)<1e-13
   assert abs(K(t)-quad(w,t,s)[0])<1e-12;checks+=2
  v=2*s*c*c+3/m*quad(lambda t:K(t)**2,-s,s,points=[0])[0]
  assert v>0;checks+=1
  if m==4:print('s',s,'Gaussian variance',v)
print('PASS',checks,'actual analytic lag kernel integral controls; no numerical Wilson vacuum')
