from fractions import Fraction as F
import sympy as s
k=s.symbols('k',positive=True,integer=True)
D=1+16*k+96*k*k+256*k**3
r=(2+18*k+31*k*k+15*k**3)/2
r2=(k+1)**2+k*(k+1)*(2*k+1)/3
poly=4*k+280*k*k+2624*k**3+5097*k**4+4122*k**5+1373*k**6
assert s.expand(12*(D*r2-r*r)-poly)==0
assert s.limit((r2/D)/(r/D)**2,k,s.oo)==s.Rational(2048,675)
assert s.expand(D-11*r)==-10-83*k-s.Rational(149,2)*k*k+s.Rational(347,2)*k**3
n=3
for j in range(1,51):
 dd=int(D.subs(k,j));rr=int(r.subs(k,j));rr2=sum(2*min(i,h)+1 for i in range(j+1) for h in range(j+1))
 assert rr2==r2.subs(k,j) and F(rr2,dd)>F(rr,dd)**2 and dd>11*rr;n+=3
 r3=sum(abs(i-h)<=g<=i+h for i in range(j+1) for h in range(j+1) for g in range(j+1))
 assert r3==(j+1)**3-j*(j+1)*(j+2)//2;n+=1
print('PASS',n,'symbolic and exact Clebsch-Gordan count/dependence checks')
