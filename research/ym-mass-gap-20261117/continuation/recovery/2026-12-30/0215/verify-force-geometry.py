from itertools import combinations
import numpy as np
rng=np.random.default_rng(12030215)
checks=0
for L in range(6,15):
    def add(v,i):return tuple((a+(j==i))%L for j,a in enumerate(v))
    e=((0,0,0),0);f=((0,1,0),0);g=((0,2,0),0)
    def star(link):
        v,i=link;res=[]
        for j in range(3):
            if j==i:continue
            for d in [0,-1]:
                w=tuple((a+d*(k==j))%L for k,a in enumerate(v))
                res.append({(w,i),(w,j),(add(w,i),j),(add(w,j),i)})
        return res
    p=star(e);r=star(g)
    assert len(p)==len(r)==4;checks+=1
    assert all(g not in a for a in p) and all(e not in b for b in r);checks+=1
    assert [a&b for a in p for b in r if a&b]==[{f}];checks+=1
for _ in range(1000):
    O,_=np.linalg.qr(rng.normal(size=(4,4)))
    v=rng.normal(size=4)
    A=O[0]
    assert abs(np.linalg.norm((O@v)[1:])**2-(np.linalg.norm(v)**2-(A@v)**2))<1e-11;checks+=1
    x,xp=rng.normal(size=(2,3));n,np_=rng.normal(size=(2,3));rho=rng.uniform(.1,2)
    def q(n,x): return np.sin(n@np.ones(3))+np.cos(x@np.ones(3))+2*rho*(n@x)
    assert abs(q(n,x)-q(n,xp)-q(np_,x)+q(np_,xp)-2*rho*((n-np_)@(x-xp)))<1e-11;checks+=1
print('PASS',checks,'unique shared edge, quaternion projection, mixed rectangle assertions')
checks=0
for _ in range(500):
    C=rng.normal(size=4);c2=C@C
    U=rng.normal(size=4);U/=np.linalg.norm(U)
    M=c2*np.eye(4)-np.outer(C,C)
    Ys=[]
    for i,j in combinations(range(4),2):
        E=np.zeros((4,4));E[i,j]=1;E[j,i]=-1
        Y=M@E@M@U
        assert abs(Y@U)<1e-10 and abs(Y@C)<1e-10;checks+=2
        Ys.append(Y)
    u=U-C*(C@U)/c2
    assert abs(sum(Y@Y for Y in Ys)-2*c2**4*(u@u))<1e-8;checks+=1
print('PASS',checks,'smooth skew frame tangency, radial conservation and completeness assertions')
