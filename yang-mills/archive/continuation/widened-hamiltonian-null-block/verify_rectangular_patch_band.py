"""Exact finite checks for boundary parity and the rectangular band."""
from fractions import Fraction as F
from itertools import combinations, product

def face_edges(i,j):
    return frozenset((
        ((i,j),(i+1,j)), ((i,j+1),(i+1,j+1)),
        ((i,j),(i,j+1)), ((i+1,j),(i+1,j+1)),
    ))

for r,c in product(range(1,6), repeat=2):
    B=[face_edges(i,j) for i,j in product(range(r),range(c))]
    m=len(B)
    parities=[frozenset()]+B+[p^q for p,q in combinations(B,2)]
    assert len(set(parities))==len(parities)
    assert all(sum(a[1]==b[1] and a[1]%2==0 for a,b in face)==1 for face in B)
    C=[[F(1,48)]*m for _ in range(m)]
    for i in range(m):
        C[i][i]+=F(m,48)-F(1,80)
    for i,j in combinations(range(m),2):
        w=-F(1,42) if B[i]&B[j] else -F(1,48)
        for h,k in product((i,j), repeat=2):
            C[h][k]+=w
    for i,row in enumerate(C):
        degree=sum(bool(B[i]&f) for j,f in enumerate(B) if i!=j)
        assert row[i]==F(7,240)-F(degree,336)
        assert all(row[j]==(-F(1,336) if B[i]&B[j] else 0) for j in range(m) if j!=i)
        assert row[i]-sum(abs(v) for j,v in enumerate(row) if i!=j)>=F(3,560)
    if (r,c)==(2,2):
        for vec,k in [
            ((1,1,1,1),4), ((1,1,-1,-1),2), ((1,-1,1,-1),2), ((1,-1,-1,1),0)
        ]:
            assert all(sum(C[i][j]*vec[j] for j in range(m))==(F(7,240)-F(k,336))*vec[i] for i in range(m))
        assert F(7,240)-F(4,336)==F(29,1680)
print("Rectangular patch checks 1..5 × 1..5; 2×2 bottom = 29/1680; uniform coefficient floor = 3/560.")
