"""Exact energy-denominator arithmetic for the vacuum-subtracted strip band."""
from fractions import Fraction as F

def band(m):
    # Constant: amplitude 1/2 in every column; free energy zero.
    C = [[F(1,4)/12 for _ in range(m)] for _ in range(m)]
    for i in range(m):
        C[i][i] += F(1,4)/(12-32)
    for i in range(m):
        for j in range(i+1,m):
            if j == i+1:
                contrib=F(1,16)/(12-18)+F(3,16)/(12-26)
                assert contrib == -F(1,42)
            else:
                contrib=F(1,4)/(12-24)
            for p in (i,j):
                for q in (i,j):
                    C[p][q]+=contrib
    for i in range(m):
        C[i][i]+=F(m,48)
    return C

for m in range(1,25):
    C=band(m)
    for i in range(m):
        for j in range(m):
            degree=int(i>0)+int(i<m-1)
            expected=(F(7,240)-F(degree,336) if i==j
                      else -F(1,336) if abs(i-j)==1 else 0)
            assert C[i][j]==expected
        assert C[i][i]-sum(abs(C[i][j]) for j in range(m) if i!=j)>=F(29,1680)

for m,v,w in [
        (1,(1,),F(7,240)),
        (2,(1,1),F(13,560)),
        (3,(1,2,1),F(17,840)),
        (3,(1,0,-1),F(11,420)),
        (3,(1,-1,1),F(7,240)),
]:
    C=band(m)
    assert all(sum(C[i][j]*v[j] for j in range(m)) == w*v[i] for i in range(m))
    print(m,v,w)
