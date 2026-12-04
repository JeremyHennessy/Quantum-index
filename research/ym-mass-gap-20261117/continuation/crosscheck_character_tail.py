# Independent bounded finite-geometric recurrence and direct character comparison.
from pathlib import Path
from collections import Counter
from itertools import product
import random
src=Path(__file__).with_name('character_tail.py').read_text()
exec(compile(src.split('exceptions=[]')[0],'character_tail.py','exec'))

def direct(n,c):
    a=[1]
    for l in c:
        b=[0]*(len(a)+l*n)
        for t in range(len(b)):
            b[t]=(a[t] if t<len(a) else 0)+(b[t-l] if t>=l else 0)-(a[t-l*(n+1)] if 0<=t-l*(n+1)<len(a) else 0)
        a=b
    return a
rng=random.Random(20261204)
count=0; native=[]
for n in list(range(4,81))+[69+480*i for i in range(1,5)]+[72+480*i for i in range(1,5)]+[548,1028,1508,1988,2468]+rng.sample(range(81,MAX+1),20):
    for c in allcs:
        v=direct(n,c)
        assert sum(v)==(n+1)**len(c)
        kk={k for k in range(n//4+1)}|{0,1,2,n//4,n//4+1}
        if n>100:kk={0,1,2,n//4,n//4+1}|set(rng.sample(range(n//4+1),min(20,n//4+1)))
        for k in kk:
            t=n*sum(c)-k
            exact=0 if t%2 else (v[t//2] if 0<=t//2<len(v) else 0)-(v[t//2-1] if 0<=t//2-1<len(v) else 0)
            assert exact==hm(n,c,k),(n,c,k,exact,hm(n,c,k))
            count+=1
print('direct bounded recurrence comparisons',count)
# Independent direct weight-space dimensions by enumerating nondecreasing
# indices for the ambient sign and unsigned character at small n.
from itertools import combinations, combinations_with_replacement
for n in (4,5,6,8,10,12,16,20,24,25,28,32):
    sign_count=Counter(sum(x) for x in combinations(range(n+1),6))
    sym_count=Counter(sum(x) for x in combinations_with_replacement(range(n+1),6))
    H=decompose([hm(n,tuple(sorted(c)),0) for c in classes])
    assert H[classes.index((1,)*6)]==sign_count[3*n]-sign_count[3*n-1]
    assert H[classes.index((6,))]==sym_count[3*n]-sym_count[3*n-1]
print('direct symmetric and exterior ambient comparisons',24)
