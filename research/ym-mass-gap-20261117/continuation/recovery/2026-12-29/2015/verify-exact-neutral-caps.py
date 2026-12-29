from fractions import Fraction as Q
from sympy import Rational
from sympy.physics.wigner import wigner_6j
from math import comb
checks=0
for n in range(9):
 for r in range(n+1):
  j=Rational(n,2);J=j+Rational(1,2);e=r+Rational(1,2);t=Rational(1,2)
  assert abs(wigner_6j(e,J,j,t,J,j))==Rational(r+1,(n+1)*(n+2))
  checks+=1
c=lambda n:n*(n+2)
for n in range(100):
 for m in [n-1,n+1]:
  if m<0:continue
  assert (c(m)-c(n))**2==2*(c(m)+c(n))+3
  checks+=1
for M in range(1,20):
 spectrum=[(M-2*r,comb(M,r)) for r in range(M+1)]
 assert sum(k for _,k in spectrum)==2**M
 assert spectrum[0][0]-spectrum[-1][0]==2*M
 assert sum(k for e,k in spectrum if e>=M/2)==sum(k for e,k in spectrum if e<=-M/2)
 checks+=3
for K in range(1,100):
 assert sum((n+1)**2 for n in range(K+1))==(K+1)*(K+2)*(2*K+3)//6
 checks+=1
# Check actual motif edge and unused plaquette packing on even torus.
for L in [6,12,18]:
 def edge(a,b):
  a=tuple(i%L for i in a);b=tuple(i%L for i in b);return tuple(sorted([a,b]))
 occupied=set();M=0;J=0
 for x in range(0,L,6):
  for y in range(0,L,6):
   for z in range(0,L,6):
    A=(x,y,z);B=(x+1,y,z);C=(x+1,y+1,z);D=(x,y+1,z)
    P=[B,(x+1,y,z+1),(x+1,y+1,z+1),C];R=[D,(x,y+1,z-1),(x,y,z-1),A]
    motif={edge(a,b) for path in [[A,B,C,D,A],P,R] for a,b in zip(path,path[1:])}
    assert len(motif)==10 and not motif&occupied;occupied|=motif;M+=1
    S=[(x+3,y+3,z+2),(x+4,y+3,z+2),(x+4,y+4,z+2),(x+3,y+4,z+2),(x+3,y+3,z+2)]
    e={edge(a,b) for a,b in zip(S,S[1:])};assert len(e)==4 and not e&occupied;occupied|=e;J+=1
    checks+=2
 assert M==J==(L//6)**3
print("PASS",checks,"exact Wigner 6j, Casimir, binomial, cap dimension and periodic motif packing checks; no physical ensemble simulation")
from collections import Counter
from itertools import product,combinations
L=6
def torus_edge(a,b):
 return tuple(sorted((tuple(z%L for z in a),tuple(z%L for z in b))))
A=(0,0,0);B=(1,0,0);C=(1,1,0);D=(0,1,0)
label={}
for i,(a,b) in enumerate(zip([A,B,C,D],[B,C,D,A])):label[torus_edge(a,b)]='H' if i%2==0 else 'l'
for pp in [[B,(1,0,1),(1,1,1),C],[D,(0,1,-1),(0,0,-1),A]]:
 for a,b in zip(pp,pp[1:]):label[torus_edge(a,b)]='E'
patterns=Counter()
for x in product(range(L),repeat=3):
 for i,j in combinations(range(3),2):
  a=list(x);b=list(x);c=list(x);b[i]+=1;c[j]+=1;d=list(b);d[j]+=1
  es=[torus_edge(a,b),torus_edge(b,d),torus_edge(d,c),torus_edge(c,a)]
  patterns[''.join(sorted(label.get(e,'0') for e in es))]+=1
for swap in [False,True]:
 for n in range(5,101):
  lab={'0':0,'H':n+(0 if swap else 1),'l':n+(1 if swap else 0),'E':2*n+1}
  for pat in patterns:
   sols=[s for s in product(*[(1,) if k=='0' else (-1,1) for k in pat]) if sum(s_i*(lab[k]+1) for s_i,k in zip(s,pat))==-2]
   if pat=='HHll':assert sols==([(1,1,-1,-1)] if swap else [(-1,-1,1,1)])
   else:assert not sols
   checks+=1
print("PASS",checks,"total exact checks including all nonwrapping motif face/detuning patterns, both label swaps")
