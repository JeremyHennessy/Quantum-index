from collections import Counter
from fractions import Fraction as F
from itertools import product

def mul(a,b):
    return tuple(tuple(sum(a[i][k]*b[k][j] for k in range(2))
                       for j in range(2)) for i in range(2))

def power(a,k):
    ans=((F(1),F(0)),(F(0),F(1)))
    while k:
        if k&1:
            ans=mul(ans,a)
        a=mul(a,a); k//=2
    return ans

def trace(a):
    return a[0][0]+a[1][1]

def weights(n,k):
    v=Counter({0:1})
    for _ in range(k):
        acc=Counter()
        for j,m in v.items():
            for t in range(-n,n+1,2):
                acc[j+t]+=m
        v=acc
    return v[0]-v[2]

def test_geometry():
    ex=(1,0,0); ey=(0,1,0); ez=(0,0,1)
    o=(0,0,0)
    neg=lambda a:tuple(-x for x in a)
    add=lambda a,b:tuple(x+y for x,y in zip(a,b))
    paths=[(o,a,add(a,b),b,o) for a,b in ((ex,ey),(neg(ex),ez),(neg(ey),neg(ez)))]
    for p in paths:
        assert len(set(p))==4
        assert all(sum(abs(x-y) for x,y in zip(a,b))==1 for a,b in zip(p,p[1:]))
    assert all(set(paths[i])&set(paths[j])=={o} for i,j in ((0,1),(0,2),(1,2)))

def test(N):
    d=2**N
    n=2*d-1
    D=((n+1)**3+n+1)//2
    assert D==4*d**3+d and n+1==2*d and D-(n+1)>=2
    q=F(1,2); r=1-F(1,4*N); v=F(1,32)
    assert q < 1-F(1,N) < F(N,N+1) < r < 1
    a=((q*(1+r)/2,q*(1-r)/2),(q*(1-r)/2,q*(1+r)/2))
    s=((F(1),F(0)),(F(0),F(-1)))
    z=1+r**N+d*trace(power(a,N))+(D-2*d-2)*v**N
    assert z==2+2*r**N+(D-2*d-2)*v**N and 2<z<5
    assert trace(mul(power(a,N),s))==0
    checks=0
    for t in range(1,N):
        if t % max(1,N//32)==0:
            raw=d*trace(mul(mul(mul(power(a,N-t),s),power(a,t)),s))
            assert raw==r**t+r**(N-t) and raw/z>F(1,4)
            checks+=1
    h=N//4
    unsigned=power(a,h)
    for j in (0,1,h//2,h-1,h):
        signed=mul(mul(power(a,j),s),power(a,h-j))
        assert all(abs(signed[i][k])<=unsigned[i][k] for i,k in product(range(2),repeat=2))
        checks+=4
    a_Best=power(a,N//2)
    assert d*trace(mul(mul(mul(a_Best,s),a_Best),s))==2*r**(N//2)
    assert 1/z>F(1,5)
    assert (D-2*d-2)*v**N <= 4*(F(1,4)**N)
    return checks

if __name__=="__main__":
    test_geometry()
    for n in range(30):
        assert weights(n,4)==n+1
        assert weights(n,6)==((n+1)**3+n+1)//2
    counts=sum(test(N) for N in range(8,129,8))
    print(f"3 plaquette paths; 60 independent character multiplicity checks; 16 period pages; {counts} exact signed trace and envelope checks.")
