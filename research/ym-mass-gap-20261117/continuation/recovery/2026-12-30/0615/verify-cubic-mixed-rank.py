from fractions import Fraction as Q
from math import comb, factorial as F
from itertools import product
def C(n,k):return comb(n,k) if 0<=k<=n else 0
def fall(n,k):return F(n)//F(n-k) if 0<=k<=n else 0
def rise(n,k):return F(n+k-1)//F(n-1)
def params(q,h,j):
 n=8*q+h;r=q+1;m=n-q;E=n-3*r;N=n+r;NP=n+3*r;Kp=2*m-NP;C0=q//2-3
 A=E-2*j;d=6*r-A;k=j+3*r;Hf=(Kp-2*C0-d-2)//2
 ell=min(2*j,(6*q+5-m%2-A)//2);jh=ell//2;H=Hf+jh//2
 assert ell>=0 and jh<=j and Hf==((q+1)//2)+h-4-j
 if H<0:return None
 assert A+2*ell<=min(6*q+5-m%2,E+2*j) and A+2*ell<N
 assert A-2*r-H>=0 and d-ell-jh>=0 and A-H>0 and A+ell<=6*r
 assert k<=E and d==2*k-E and d+2*H<NP and d+2*H<=2*k+E
 # source & target indices and positive factorial denominator endpoints, and V-root omitted by selected o
 assert H<=E and d+2*H>=jh and d>=jh
 assert (Kp+d)//2-C0>jh
 for t in [-H,0,jh]:
  for l in [0,ell]:
   i=A-2*r+l+t;c=d-l-t;J=A+2*l
   assert 0<=i<=J and c>=0
   # t positive constraint v<=jh-t; t negative s>=-t
   assert J>=0 and 2*j-l>=0 and A+l-H>=0 and A+l<=6*r
 return r,E,A,d,k,ell,jh,H,Hf
count=0
for q in range(16,513):
 for h in range(8):
  for j in range(q+1):
   p=params(q,h,j)
   if p:
    r,E,A,d,k,ell,jh,H,Hf=p
    for s in [0,H,min(H,jh)]:
     neg=min(s,jh)+1;pos=max(jh-s,0)
     assert neg+pos==jh+1
     assert len(set(range(0,neg))|set(range(s+1,s+1+pos)))==jh+1
     assert (d+2*s-(2*(7*q+h)-(11*q+h+3)))%2==0
   count+=1
print("PASS",count,"all-grade cap/coordinate count cases q16..512")
def gain(q,h):
 g=0
 for j in range(q+1):
  p=params(q,h,j)
  if p:
   r,E,A,d,k,ell,jh,H,Hf=p
   g+=max(0,(H+1)*(jh+1)-2*sum(max(0,s-Hf) for s in range(H+1)))
 return g
for q in [16,32,64,128,256,512,1024]:
 z=[gain(q,h) for h in range(8)]
 print("gain",q,min(z),max(z))
# Independent direct CG spectator and coefficient ratios via full factorial sum.
def svdirect(E,j,J,k,JP,b):
 al=(2*j+E-J)//2;ap=(2*k+E-JP)//2
 total=0
 for i in range(al+1):
  w=i+b;y=al-i
  if w<0 or y<0 or w+y!=ap:continue
  total+=(-1)**(i+w)*C(al,i)*C(ap,w)*fall(2*k-w,y)*F(w)*fall(E-y,w)*F(y)
 return Q(total,F(ap)*rise(JP+2,ap)*fall(J,b)*F(b))
def trdirect(J,L,b,i,z):
 return sum((-1)**l*C(b,l)*fall(J-i,b-l)*fall(i,l)*fall(L-z,l)*fall(z,b-l) for l in range(b+1))
def scaled_actual(r,E,A,d,j,k,l,t,s):
 J=A+2*l;JP=d+2*s;b=A+l-s;i=A-2*r+l+t
 raw=svdirect(E,j,J,k,JP,b)*trdirect(J,6*r,b,i,2*r)*(-1)**b
 return raw*Q(F(s),F(JP+1))
def rneg(r,A,d,l,S,v):
 P=l+S;i=A-2*r+l-S;c=d-l+S
 return Q(F(6*r+P+1),F(6*r+P+v+1))*sum(Q((-1)**u*fall(i,u)*fall(2*r,v-u)*fall(P+v,u),F(u)*F(v-u)*rise(c+1,u)) for u in range(v+1))
def rpos(r,A,d,l,T,v):
 i=A-2*r+l+T;c=d-l-T
 return sum(Q((-1)**u*fall(i,u)*fall(2*r,T+v-u)*fall(l+v,u),F(u)*F(T+v-u)*rise(c+1,u)*rise(6*r+l+2,v)) for u in range(T+v+1))
n=0
for q,h,j in product([16,23,32,48],[0,4,7],[2,5,9]):
 p=params(q,h,j)
 if not p:continue
 r,E,A,d,k,ell,jh,H,Hf=p
 for l in [0,ell//2,ell]:
  for S in sorted(set([0,H//2,H])):
   V=min(jh,H-S)
   base=scaled_actual(r,E,A,d,j,k,l,-S,S)
   assert base
   for v in sorted(set([0,V//2,V])):
    assert scaled_actual(r,E,A,d,j,k,l,-S,S+v)/base==rneg(r,A,d,l,S,v)
    n+=1
  for T in sorted(set([1,max(1,jh//2),jh])):
   if T>jh:continue
   c=d-l-T;i=A-2*r+l+T
   base=Q((-1)**i*F(A+l)*F(2*r+l-T)*F(4*r),F(6*r+l+1)*F(A+2*l)*F(c))
   assert base
   V=min(jh-T,H)
   for v in sorted(set([0,V//2,V])):
    assert scaled_actual(r,E,A,d,j,k,l,T,v)/base==rpos(r,A,d,l,T,v)
    n+=1
print("PASS",n,"root direct factorial CG and transvectant normalization equal rational strips")
# Raw block diagonal ranks independent modulo prime for sample actual l, v cases.
def rank(M,p=1009):
 A=[[int(x.numerator%p)*pow(x.denominator%p,-1,p)%p for x in row] for row in M];piv={};nr=0
 for a in A:
  for j,v in sorted(piv.items()):
   if a[j]:a=[(x-a[j]*y)%p for x,y in zip(a,v)]
  inds=[j for j,v in enumerate(a) if v]
  if inds:
   j=inds[0];t=pow(a[j],-1,p);piv[j]=[(x*t)%p for x in a];nr+=1
 return nr
cnt=0
for q,h,j in product([16,24,32],[0,7],[2,6,10]):
 p=params(q,h,j)
 if not p:continue
 r,E,A,d,k,ell,jh,H,Hf=p
 for S in [0,H//2,H]:
  V=min(jh,H-S)
  R=[[rneg(r,A,d,l,S,v) for l in range(ell+1)] for v in range(V+1)]
  assert rank(R)==V+1;cnt+=1
 for T in [1,jh]:
  if T>jh:continue
  V=min(jh-T,H)
  R=[[rpos(r,A,d,l,T,v) for l in range(ell+1)] for v in range(V+1)]
  assert rank(R)==V+1;cnt+=1
print("PASS",cnt,"independent prime raw rational strip rank checks")
# Exact continuum integral coefficients for 2-root projected loss.
# x[0,1/2]: x/2 - 3x²/4; x[1/2,5/6]: (5/4-3x/2)^2/4
a=Q(1,2);first=a*a/4-a**3/4
# surplus at x=1/2 is 1/2, slope 3/2.
second=Q(1,2)**3/(3*Q(3,2)*4)
assert first==Q(1,32) and second==Q(1,144) and first+second==Q(11,288)
