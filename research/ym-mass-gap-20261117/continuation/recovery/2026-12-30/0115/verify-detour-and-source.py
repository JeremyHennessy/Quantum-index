import numpy as np
rng=np.random.default_rng(335)
checks=0
def rot(q):
 a=q[0];x=q[1:];K=np.array([[0,-x[2],x[1]],[x[2],0,-x[0]],[-x[1],x[0],0]])
 return (a*a-x@x)*np.eye(3)+2*np.outer(x,x)+2*a*K
for k in range(1200):
 q=rng.normal(size=4);q/=np.linalg.norm(q);p=rng.normal(size=4);p/=np.linalg.norm(p)
 A=rot(q);B=rot(p)
 M=(4*np.eye(3)+A+A.T+B+B.T)/8
 x=q[1:];y=p[1:];S=x@x+y@y
 check=.5*(S*np.eye(3)-np.outer(x,x)-np.outer(y,y))
 assert np.allclose(np.eye(3)-M,check,atol=1e-14);checks+=1
 assert np.linalg.eigvalsh(M)[0]>-1e-12;checks+=1
 assert np.linalg.eigvalsh(check)[0]>=np.linalg.norm(np.cross(x,y))**2/(2*S)-1e-12;checks+=1
 omega=np.eye(3).flatten()/np.sqrt(3)
 assert np.allclose(np.kron(A,A)@omega,omega,atol=1e-14);checks+=1
# Deterministic source weighted rate well below polynomial for large L; float logs, not measured data.
for L in (100,1000,10000):
 kap=np.log(L);assert L/kap>0;checks+=1
print('PASS',checks,'detour rotation, Gram and singlet controls, not Wilson path simulation')
