from math import exp,sqrt
n=0
for N in (8,16,64,256,4096):
 r=exp(-2/N)
 marginal=(.01+.99*exp(-2))/(1+exp(-2))
 assert marginal<.13
 for m in (1,4,8):
  ratio=(sqrt(.01+.99*r*r)/(1+exp(-2))**(1/N))**m
  lower=exp(-m*(2+__import__('math').log(1+exp(-2)))/N)
  assert ratio>=lower-1e-14 and ratio<=1+1e-14
  n+=2
for eta in (1e-2,1e-4,1e-6):
 s=sqrt(eta);eps=eta
 for t in (-.25,-.01,0,.01,.25):
  D=(sqrt(eps**2+4*s*s*t*t)-eps)/2
  assert -1e-15<=D<=s*abs(t)+1e-15;n+=1
 assert eta/eps**5>=1e8-1e-3;n+=1
print('PASS',n,'numeric explicit finite positive-transfer and two-level soft-pressure comparator checks; analytic proofs separate.')
