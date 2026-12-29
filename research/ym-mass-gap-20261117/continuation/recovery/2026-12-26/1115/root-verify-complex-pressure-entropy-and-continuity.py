import numpy as np
from scipy.linalg import expm
rng=np.random.default_rng(1115);checks=0
def herm():
 x=rng.normal(size=(4,4))+1j*rng.normal(size=(4,4));return (x+x.conj().T)/2
def norm(A,p):
 return np.sum(np.linalg.svd(A,compute_uv=False)**p)**(1/p)
def powpos(A,p):
 v,u=np.linalg.eigh(A);assert min(v)>-1e-10
 return (u*np.maximum(v,1e-15)**p)@u.conj().T
for _ in range(100):
 S=herm()+4*np.eye(4);T=herm();H=S+1j*T;t=.4
 C=expm(-t*H)
 for p in [2,3,4,7]:
  assert norm(C,p)<=norm(expm(-t*S),p)+1e-10;checks+=1
 rho=expm(-S);rho/=np.trace(rho);d0=herm();d=d0.conj().T@d0+.1*np.eye(4)
 for r in [1.3,1.8,2,3]:
  p=2*r;A=powpos(rho,1/(2*r));m=norm(powpos(d,.5)@A,p)**2
  rhs=norm(A@d@A,r)
  assert abs(m-rhs)<1e-10;checks+=1
  assert rhs<=np.trace(rho@powpos(d,r)).real**(1/r)+1e-10;checks+=1
  s0=herm();sig=s0.conj().T@s0;sig/=np.trace(sig)
  rr=r/(r-1);Z=powpos(rho,-1/(2*r))@sig@powpos(rho,-1/(2*r))
  K=norm(Z,rr);renyi=r*np.log(K)
  assert abs(renyi-np.log(np.trace(powpos(Z,rr)).real)/(rr-1))<1e-10;checks+=1
  qd=powpos(Z,rr-1);q=powpos(rho,-1/(2*r))@qd@powpos(rho,-1/(2*r))
  assert abs(np.trace(sig@q).real/norm(A@q@A,r)-K)<1e-8;checks+=1
 hs=[herm() for _ in range(4)];H=sum(hs);rho=expm(-.1*H);rho/=np.trace(rho)
 def comm(x,y):return x@y-y@x
 B=np.array([[np.trace(rho@comm(x,comm(H,y))).real for y in hs] for x in hs])
 assert np.max(abs(B-B.T))<1e-10 and np.max(abs(B.sum(axis=1)))<1e-10
 f=rng.normal(size=4);assert abs(f@B@f+.5*np.sum(B*(f[:,None]-f[None,:])**2))<1e-10;checks+=2
print(checks,'complex Schatten, weighted duality, Rényi normalization and conservation fsum matrix checks passed')
