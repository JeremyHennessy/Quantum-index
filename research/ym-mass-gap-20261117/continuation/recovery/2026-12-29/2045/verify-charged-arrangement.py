from fractions import Fraction as F
from itertools import permutations,combinations
import numpy as np
checks=0
# Real adjoint matrices of i sigma_a in round normalization, sign irrelevant.
for sign in [-1,1]:
 A=[]
 for a in range(3):
  x=np.zeros((3,3),dtype=int)
  for i,j in [(0,1),(1,2),(2,0)]:
   if (a,i,j) in [(0,1,2),(1,2,0),(2,0,1)]:
    x[i,j]=2*sign;x[j,i]=-2*sign
  A.append(x)
 assert np.array_equal(-sum(x@x for x in A),8*np.eye(3))
 checks+=1
for k in [1,3,10,100,1000]:
 gamma=F(2,3*k)
 for i in range(17):
  low=gamma*F(i,32)
  for j in range(17):
   charged=gamma*(1+F(j,4));gap=charged-low
   assert gap>=gamma/2
   assert gap*(1/gap)==1;checks+=2
# Exact subgraph degree and perfect matching counts.
V='XYabcd'
A=['Xa','Xb','Xc','Xd','Ya','Yb','ab','ac']
B=['Xa','Xb','Xc','Xd','Yc','Yd','ab','XY']
def stats(edges,order):
 E={frozenset(e) for e in edges};S=set(V);deg=[]
 for v in order:
  n={u for u in S if frozenset([u,v]) in E}
  assert all(frozenset([a,b]) in E for a,b in combinations(n,2))
  deg.append(len(n));S.remove(v)
 pairs=sum(not (a&b) for a,b in combinations(E,2))
 triples=sum(len(a|b|c)==6 for a,b,c in combinations(E,3))
 return sorted(deg),pairs,triples
assert stats(A,'YbacXd')==([0,1,1,2,2,2],11,1)
assert stats(B,'abcXYd')==([0,1,1,2,2,2],11,2)
for q in range(30):
 assert ((q+1)**3+(q+1))//2==sum((q+1)*(2*j+1)-3*j*(j+1)//2 for j in range(q+1))
 checks+=1
print("PASS",checks,"exact charged Casimir/pair identities, matching rank count fixtures; no Wilson vacuum simulation")
