from itertools import combinations,permutations
from collections import Counter
from fractions import Fraction as F
from math import comb,prod
E=set(combinations(range(6),2))
def match(S,k):return sum(len({v for e in ms for v in e})==k*2 for ms in combinations(S,k))
types=Counter();checks=0
for omitted in combinations(E,2):
 S=E-set(omitted);typ='adjacent' if len(set(sum(omitted,())))==3 else 'disjoint'
 M2,M3=match(S,2),match(S,3);types[typ,M2,M3]+=1
 for e in S:
  d=sum(len(set(e+f))==4 for f in S)
  p=sum(e in ms and len(set(sum(ms,())))==6 for ms in combinations(S,3))
  if d==6 and p==3:break
 else:raise AssertionError(S)
 checks+=1
assert types=={('adjacent',33,9):60,('disjoint',34,10):45}
D1=F(1,64)-F(1,1024);D2=F(2,1536);D3=F(1,1024)
assert (F(1,2)-13*D1+33*D2-9*D3)/F(1,2)==F(11,16)
assert (F(1,2)-13*D1+34*D2-10*D3)/F(1,2)==F(1057,1536)
graphs=[([(0,1),(0,5),(1,2),(1,3),(1,4),(2,3),(2,4),(3,4)],(12,3),120), ([(0,3),(0,4),(0,5),(1,2),(1,5),(2,3),(2,4),(3,4)],(14,3),180)]
for es,(m2,m3),orbits in graphs:
 S=set(es);assert match(S,2)==m2 and match(S,3)==m3
 assert len({tuple(sorted(tuple(sorted((p[a],p[b])))for a,b in S))for p in permutations(range(6))})==orbits
 checks+=2
for q in range(1,101):
 s=q+1
 for h in range(8):
  n=8*q+h;m=n-q
  assert m<8*s;checks+=1
  if n==8:assert m<4*s;continue
  assert m>=4*s;checks+=1
  for i in range(q+1):
   u=i+2*s;assert u>=2*s and n-u>=2*s;checks+=1
print('PASS',checks,'exact graph, margin, orbit, rational limit and 13-cut support checks',dict(types))
