from itertools import product,combinations
from fractions import Fraction
L=4;N=L**3;seed=2978493413
# x index convention first coordinate fastest; any consistent enumeration can generate generic flow, validate every cut.
def coord(x):return (x%L,(x//L)%L,x//(L*L))
def idx(c):return (c[0]%L)+L*(c[1]%L)+L*L*(c[2]%L)
def step(x,i,d):
 c=list(coord(x));c[i]+=d;return idx(c)
J={(x,i):[17,31,53][i] for x in range(N) for i in range(3)}
for x in range(N):
 for i,j in combinations(range(3),2):
  seed=(1664525*seed+1013904223)&0xffffffff
  c=seed%601-300
  J[x,i]+=c;J[step(x,i,1),j]+=c;J[step(x,j,1),i]-=c;J[x,j]-=c
checks=0;mins=[]
for x in range(N):
 v=[J[x,i] for i in range(3)]+[-J[step(x,i,-1),i] for i in range(3)]
 assert sum(v)==0
 for mask in range(1,63):
  s=sum(t for i,t in enumerate(v) if mask>>i&1)
  assert s!=0,(x,mask,v);mins.append(abs(s));checks+=1
C=6*max(map(abs,J.values()))+1
K={(x,i):v+C*3**i for (x,i),v in J.items()}
assert min(K.values())>0
for x in range(N):
 v=[K[x,i] for i in range(3)]+[-K[step(x,i,-1),i] for i in range(3)]
 assert sum(v)==0
 for mask in range(1,63):assert sum(t for i,t in enumerate(v) if mask>>i&1)!=0;checks+=1
print("PASS",checks,"exact proper-cut checks, seed",seed,"base min",min(mins),"max",max(map(abs,J.values())),"positive shift",C)
for q in range(1,30):
 n=8*q
 R=(n+1)*(q+1)**2-q*(q+1)*(q+2)//2
 J2=(q+1)**2+2*sum(t*t for t in range(1,q+1))
 assert J2==(q+1)*(2*q*q+4*q+3)//3
 assert R>2*J2
assert Fraction(1,64)-Fraction(11,6*512)==Fraction(37,3072)
print("PASS literal rank increment arithmetic; no new rank calculation or Wilson simulation")
