import itertools
import numpy as np
def comm(a,b):return a@b-b@a
h=[np.array([[1,2],[2,3]],dtype='int64'),np.array([[2,-1],[-1,4]],dtype='int64'),np.array([[-3,-1],[-1,-5]],dtype='int64')]
H=sum(h); D=H
assert np.array_equal(H,np.diag([0,2]))
count=0
for q in itertools.product(range(-5,6),repeat=3):
    A=sum(x*y for x,y in zip(q,h)); C=comm(H,A); B=comm(H,C); v=A[:,0]
    rhs=sum((q[y]-q[x])*(q[z]-q[x])*comm(h[z],comm(h[x],h[y]))[0,0] for x,y,z in itertools.product(range(3),repeat=3))
    m=lambda j:int(v@np.linalg.matrix_power(D,j)@v)
    assert rhs==4*m(1)
    assert -comm(C,comm(H,C))[0,0]==2*m(3)
    assert comm(B,comm(H,B))[0,0]==2*m(5)
    count+=3
print('PASS',count,'exact integer moment identities')
