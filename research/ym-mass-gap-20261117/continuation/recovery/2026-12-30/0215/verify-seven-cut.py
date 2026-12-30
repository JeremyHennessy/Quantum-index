from itertools import combinations, permutations
from math import comb, prod
from collections import Counter
E=list(combinations(range(6),2)); FULL=(1<<15)-1; edge={e:i for i,e in enumerate(E)}
def bit(a,b):return 1<<edge[tuple(sorted([a,b]))]
paws=set()
for a,b,c in combinations(range(6),3):
    for d in set(range(6))-{a,b,c}:
        for v in (a,b,c):
            paws.add(bit(a,b)|bit(a,c)|bit(b,c)|bit(v,d))
assert len(paws)==180
def mask(edges):return sum(bit(*e) for e in edges)
def comps(s):
    unseen=set(range(6)); out=[]
    while unseen:
        q=[unseen.pop()]; comp=[]
        while q:
            a=q.pop();comp.append(a)
            to=[b for b in unseen if bit(a,b)&s]
            for b in to: unseen.remove(b);q.append(b)
        out.append(len(comp))
    return tuple(sorted(out))
nonembed=Counter(); low8=[]
for s in range(1<<15):
    if not any((FULL^s)&p==p for p in paws):
        k=s.bit_count(); c=comps(s)
        if k<=7 or len(c)>1: nonembed[k,c]+=1
        if k==8: low8.append(s)
assert nonembed==Counter({(6,(3,3)):10,(7,(2,4)):15,(7,(6,)):90,(10,(1,5)):6}),nonembed
# Explicit graph orbits as an independent complement classification check
def orbit(s):
    edges=[e for i,e in enumerate(E) if (s>>i)&1]
    return {mask((p[a],p[b]) for a,b in edges) for p in permutations(range(6))}
tri=[(0,1),(0,2),(1,2),(3,4),(3,5),(4,5)]
dumbbell=mask(tri+[(0,3)])
assert len(orbit(dumbbell))==90
dborb=orbit(dumbbell)
assert all(s in dborb for s in range(1<<15) if s.bit_count()==7 and comps(s)==(6,) and not any((FULL^s)&p==p for p in paws))
def matching_count(s):
    edges=[e for i,e in enumerate(E) if (s>>i)&1]
    return tuple(sum(len(set(sum((list(e) for e in ms),[])))==2*k for ms in combinations(edges,k)) for k in range(4))
assert matching_count(mask(tri))==(1,6,9,0)
assert matching_count(mask(list(combinations(range(4),2))+[(4,5)]))==(1,7,9,3)
assert matching_count(dumbbell)==(1,7,11,1)
# Validate the exact triangular detector coefficients; falling factorials
def fall(x,k):return prod(range(x-k+1,x+1))
checks=0
for q in range(1,31):
    for h in range(8):
        n=8*q+h;m=n-q;s=q+1
        assert n-2*s>=q;checks+=1
        for i in range(q+1):
            for j in range(q+1):
                coeff=fall(n-i,2*s)*fall(n-j,2*s)
                assert coeff>0;checks+=1
                # all admitted nonzero off-diagonal entries increase i+j
                for r in range(min(q-i,q-j,m)+1):
                    v=i+r;w=j+r
                    c=(-1)**r*comb(m,r)*fall(n-v,2*s)*fall(n-w,2*s)
                    assert c and ((v+w>i+j) if r else c==coeff);checks+=1
print('nonembedded disconnected or <=7:',dict(nonembed))
print('PASS exhaustive 32768 support classification, three exact matching counts and',checks,'integer triangular minor assertions')
# 8-edge representatives for next research only
seen=set(); orbit_sizes=[]
for s in sorted(low8):
    if s in seen:continue
    o=orbit(s);seen|=o;orbit_sizes.append(len(o))
    print('8-cut nonembedded orbit',len(o),[e for i,e in enumerate(E) if (s>>i)&1])

assert sorted(orbit_sizes)==[120,180,180,180] and len(low8)==660
print("PASS exact four 8-cut orbit counts")
