from fractions import Fraction as Q
from math import factorial as F, comb
import runpy
from pathlib import Path
ns=runpy.run_path(str(Path(__file__).with_name("replay-mixed-complement.py")))
C,fall,rise=[ns[x] for x in ["C","fall","rise"]]
count=0
for q in [1,2,3,4]:
 for h in [0,7]:
  r=q+1;n=8*q+h;E=n-3*r
  for j in range(q+1):
   for t in range(0,3*r+1,2):
    s=3*r-t;L=2*s
    for a in range(0,2*min(j,s)+1,2):
     k=j+s-a
     if k>E:continue
     p=t+E-k
     if p<0 or p>n-j:continue
     exact=0
     for i in range(max(0,a-s),min(s,a)+1):
      for d in range(p+1):
       u=d+s-i
       if not 0<=u<=n-j:continue
       term=(-1)**(u+d)*C(n-j,u)*C(p,d)*C(s,i)*C(s,a-i)
       term*=fall(n-u,p-d+i)*fall(u,d+s-i)*fall(j+u,d+a-i)*fall(n-j-u,p-d+s-a+i)
       exact+=term
     S=sum((-1)**i*C(s,i)*C(s,a-i)*F(k+i)*F(k+a-i) for i in range(max(0,a-s),min(s,a)+1))
     expected=Q(fall(n-j,p)*fall(n+j+1,p)*(-1)**s*F(2*s-a)*S,F(k)**2)
     assert exact==expected,(q,h,j,t,a,k,exact,expected)
     count+=1
print("PASS",count,"independent direct monomial divided-power central coefficient identities")
# Independent full symbol transfer factor. Important: the old isolated-anchor
# code used a raw polynomial, sufficient for a single-channel rank but not for
# a mixed sum. The full transfer must multiply it by t!/(s!)^2.
P=ns["P"];symbol=ns["symbol"]
count=0
for r in range(2,10):
 for t in range(0,3*r+1,2):
  s=3*r-t;L=2*s;d=t-2*r
  for x in [-3,-2,2,3,7]:
   qleaf=x*(x-1)
   # Direct binomial product expansion of [a,z]^r[b,z]^r[d,z]^r.
   coeff={}
   for i in range(r+1):
    for j in range(r+1):
     coeff[i+j]=coeff.get(i+j,0)+(-1)**(i+j)*C(r,i)*C(r,j)*x**j
   actual=0
   for i in range(t+1):
    j=t-i
    # Δ^t B(X)B(Z), evaluate X=Z=(0,1). All z0 powers exhausted.
    actual+=(-1)**j*C(t,i)*coeff.get(i,0)*coeff.get(j,0)*F(i)*fall(3*r-i,j)*F(j)*fall(3*r-j,i)
   poly=int(sum(int(c)*pow(x,i,P) for i,c in enumerate(symbol(r,t)))%P)
   expected=poly*pow(qleaf,d,P)*F(t)*pow(F(s)**2,-1,P)%P
   assert actual%P==expected,(r,t,x,actual%P,expected)
   count+=1
print("PASS",count,"direct symbol extraction and transfer-dependent normalization checks")
