from itertools import product
from math import comb, factorial
from fractions import Fraction as Q
def ck(q,h,j):
 n=8*q+h;r=q+1;m=n-q;E=n-3*r;N=n+r;NP=n+3*r;C=q//2-3;K=2*m-NP
 J=E-2*j;M=m-(N-J)//2;k=j+3*r;d=6*r-J;B=min(d,2*r);MP=m-(NP-d)//2
 assert 0<=j<=q and J>=2*r and J<M and J<=6*q+5-m%2 and J<N
 assert 0<=k<=E and d==2*k-E and 0<d<NP and (d-K)%2==0 and MP-C>0
 assert MP==(K+d)//2
 for l in [0,B]:
  i=J-2*r+l
  assert 0<=i<=J and i<=4*r and 0<=J-i<=2*r and l<=d
 # independent check spectator i=0, a=0, alpha=2j, alpha'=E:
 assert E-J==2*j and 2*k-J>=2*j and E-2*j==J
 AC=max(0,d-(MP-C)+1)
 assert AC==max(0,(d-K)//2+C+1)
 return max(0,B+1-3*AC)
count=0
for q in range(16,513):
 for h in range(8):
  gain=sum(ck(q,h,j) for j in range(q+1));count+=q+1
  assert gain>0
print("PASS",count,"all-residue analytic capacity checks q16..512")
for q in [16,32,64,128,256,512,1024]:
 gs=[sum(ck(q,h,j) for j in range(q+1)) for h in range(8)]
 print(q,min(gs),max(gs))
# Independent actual transvectant minor built directly rather than relying on formula.
P=1009
def fac(n):return factorial(n)%P
def fall(n,k):return factorial(n)//factorial(n-k) if 0<=k<=n else 0
nchecks=0
for q,h in product([16,19,24,31],[0,3,7]):
 r=q+1;E=5*q+h-3
 for j in [0,q//4,q//2,q-1,q]:
  J=E-2*j;d=6*r-J;B=min(d,2*r);L=6*r
  # For t=a=0, P=U^(2r) V^(2r)(U-V)^(2r).
  # For b=J, all input is differentiated, unique index i.
  for o,l in product(range(B+1),repeat=2):
   i=J-2*r+l;z=2*r+o-l
   coef=(-1)**(z-2*r)*comb(2*r,z-2*r) if 2*r<=z<=4*r else 0
   val=coef*(-1)**i*comb(J,i)*factorial(J-i)*factorial(i)*fall(L-z,i)*fall(z,J-i)
   if o<l:assert val==0
   if o==l:assert val!=0 and val%P!=0
   nchecks+=1
print("PASS",nchecks,"direct extreme-transvectant entry/triangular minor checks")
assert Q(3,4)+Q(5,8)==Q(11,8)
