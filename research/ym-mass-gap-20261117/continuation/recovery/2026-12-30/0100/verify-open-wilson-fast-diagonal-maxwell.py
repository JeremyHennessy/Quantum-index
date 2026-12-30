import math
import numpy as np
checks=0
for L in [3,4,5,8]:
    D=np.zeros((L-1,L))
    for i in range(L-1): D[i,i]=-1;D[i,i+1]=1
    vals=np.linalg.svd(D,compute_uv=False)[::-1]
    assert np.allclose(vals,[2*math.sin(math.pi*n/(2*L)) for n in range(1,L)])
    checks+=L-1
    trans=0
    for k in np.ndindex((L,L,L)):
        d=np.array([2*math.sin(math.pi*n/(2*L)) for n in k if n])
        if not len(d):continue
        A=np.dot(d,d)*np.eye(len(d))-np.outer(d,d)
        expected=[0]+[np.dot(d,d)]*(len(d)-1)
        assert np.allclose(np.linalg.eigvalsh(A),expected)
        trans+=len(d)-1;checks+=1
    assert trans==3*L*L*(L-1)-(L**3-1)
    checks+=1
coef=3/(64*math.pi**2)
assert math.isclose(3/(2*math.pi**3)*2*(math.pi/2)/32,coef)
checks+=1
# Octant dyadic inverse-fifth annuli; normalized by log 2, approaches coefficient.
prev=None
for R in [8,16,32,64,128]:
    i,j,k=np.ogrid[1:R+1,1:R+1,1:R+1]
    rr=i*i+j*j+k*k
    annulus=(rr>(R/2)**2)&(rr<=R*R)
    ratio=(3/(32*math.pi**3))*np.sum(rr[annulus]**(-1.5))/math.log(2)
    err=abs(ratio-coef)
    if prev is not None:assert err<prev
    prev=err;checks+=1
    print(R,ratio,coef)
print('checks',checks,'tensor/Hodge and Gaussian mode sums only, no Wilson simulation')
