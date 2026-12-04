from itertools import combinations, combinations_with_replacement, permutations, product
from collections import Counter
from functools import lru_cache
from fractions import Fraction
from math import comb
n,K=24,6
S=tuple(range(6)); pairs=list(combinations(S,2)); triples=[x for x in combinations(S,3) if 0 in x]
G=[a+b+(5,) for a,b in product(permutations(range(3)),permutations(range(3,5)))]
matchings=[m for m in combinations(pairs,3) if len(set(sum(m,())))==6]
@lru_cache(None)
def weights(cs):
    w=Counter({0:1})
    for c in cs:
        z=Counter()
        for t,a in w.items():
            for j in range(n+1):z[t+c*(n-2*j)]+=a
        w=z
    return w

def cyc(g,x):
    unused=set(x);c=[]
    while unused:
        p=min(unused);t=p;l=0
        while True:
            unused.remove(t);t=g[t];l+=1
            if t==p:break
        c.append(l)
    return tuple(sorted(c))
def m(g,x,k):
    w=weights(cyc(g,x));return w[k]-w[k+2]
def cut(g,cs):
    z=0
    for A in cs:
        B=tuple(i for i in S if i not in A);im={g[i] for i in A}
        if im==set(A):z+=sum(m(g,A,k)*m(g,B,k) for k in range(K+1))
        elif im==set(B):
            g2=tuple(g[g[i]] for i in S)
            z+=sum((-1)**k*m(g2,A,k) for k in range(K+1))
    return z
def sign(p):return (-1)**sum(x>y for i,x in enumerate(p) for y in p[i+1:])
def matching(g):
    z=0
    for M in matchings:
        image=[tuple(g[i] for i in e) for e in M];canon=[tuple(sorted(e)) for e in image]
        if set(canon)!=set(M):continue
        p=[M.index(e) for e in canon]
        for j in product(range(7),repeat=3):
            active=[i for i in range(3) if j[i]<=K//2]
            if len(active)<2 or 2*max(j)>sum(j) or any(j[i]!=j[p[i]] for i in range(3)):continue
            fixed=sum(p[i]==i for i in active)
            z+=(fixed-1)*sign(p)**sum(j)*(-1)**sum(n-j[i] for i,(u,v) in enumerate(image) if u>v)
    return z
rows=[(m(g,S,0),cut(g,pairs),cut(g,triples),matching(g)) for g in G]
counts=tuple(Fraction(sum(r[i] for r in rows),len(G)) for i in range(4))
assert counts==(711,443,67,110)
# Partition ranks from previously recorded exact certificates, multiplicities.
prior=[('6',1,29,12,15),('51',5,53,21,25),('42',9,140,67,81),('411',10,94,44,52),('33',5,31,12,14),('222',5,83,48,59),('3111',10,120,69,83),('2211',9,62,36,44),('21111',5,53,36,45),('111111',1,2,2,2)]
known_h=sum(d*h for _,d,h,p,f in prior);known_p=sum(d*p for _,d,h,p,f in prior);known_f=sum(d*f for _,d,h,p,f in prior)
assert (known_h,known_p,known_f)==(5089,2656,3207)
mults={'6':1,'51':2,'42':2,'411':1,'33':1}
sub_h=sum(mults.get(l,0)*h for l,d,h,p,f in prior);sub_p=sum(mults.get(l,0)*p for l,d,h,p,f in prior);sub_f=sum(mults.get(l,0)*f for l,d,h,p,f in prior)
assert (sub_h,sub_p,sub_f)==(540,244,293)
new=(counts[0]-sub_h,333-sub_p,400-sub_f)
assert new==(171,89,107)
ambient,pair,full=(known_h+16*new[0],known_p+16*new[1],known_f+16*new[2]);survive=ambient-full
assert (ambient,pair,full,survive)==(7825,4080,4919,2906)
assert 15*370-1470==pair and 15*370+10*84-1470-full==1
assert full-pair==839
print('subgroup character counts',tuple(map(int,counts)))
print('known ten ambient/pair/full',known_h,known_p,known_f)
print('last sector multiplicities',tuple(map(int,new)))
print('total ambient/pair/full/survivors',ambient,pair,full,survive)
print('surviving fraction',float(survive/ambient),'unmatched kernel dimension',15*370+10*84-1470-full)
