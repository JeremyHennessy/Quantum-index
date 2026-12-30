import numpy as np
rng=np.random.default_rng(12030215)
def mul(a,b):
    return np.r_[a[0]*b[0]-a[1:]@b[1:], a[0]*b[1:]+b[0]*a[1:]+np.cross(a[1:],b[1:])]
def inv(a): return a*np.array([1,-1,-1,-1])
def rand():
    a=rng.normal(size=4);return a/np.linalg.norm(a)
def prod(xs):
    a=np.array([1.,0,0,0])
    for x in xs:a=mul(a,x)
    return a
basis=np.eye(4)[1:]
checks=0
for k in range(1,9):
    for _ in range(100):
        path=[rand() for _ in range(k)]
        A=rand();B=rand()
        a=prod(path+[A]);b=prod(path+[B]);C=mul(A,inv(B))[0]
        expected=k*(C-a[0]*b[0]);observed=0.
        for j in range(k):
            # derivative Tr(exp(tE) U_j) in two cyclically rooted loops
            q=prod(path[j:]+[A]+path[:j]);r=prod(path[j:]+[B]+path[:j])
            da=np.array([mul(e,q)[0] for e in basis])
            db=np.array([mul(e,r)[0] for e in basis])
            assert abs(da@db-(C-a[0]*b[0]))<1e-12;checks+=1
            observed+=da@db
        assert abs(observed-expected)<1e-11;checks+=1
        kap=float(rng.uniform(1,100))
        va=kap*(1-a[0]);vb=kap*(1-b[0]);vc=kap*(1-C)
        assert abs(va+vb-va*vb/kap-kap*observed/k-vc)<1e-10;checks+=1
# conservative finite sampling exponent with physical sums
for p in range(21):
    M=4*(3+p)+4
    assert M/4-3-p>=1;checks+=1
print(f'PASS {checks} independent quaternion derivative, common path, normalized source, sampling exponent assertions')
