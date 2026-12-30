from fractions import Fraction as F
n=0
for b in [F(m,k) for k in range(2,20) for m in range(1,k)]:
 for k in range(1,11):
  u,v=(1+b)**k,(1-b)**k
  x,y=F(1),F(0)
  for _ in range(k):x,y=x+b*y,y+b*x
  assert x==(u+v)/2 and y==(u-v)/2 and y/x>0
  n+=3
print('PASS',n,'exact Feshbach marked-source arithmetic assertions')
