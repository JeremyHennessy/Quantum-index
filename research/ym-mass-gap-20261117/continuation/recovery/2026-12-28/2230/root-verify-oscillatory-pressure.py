import numpy as np
from scipy.special import ive
from scipy.linalg import expm
rng=np.random.default_rng(2230);n=0
def ck(c):
 global n
 assert c
 n+=1
# Direct finite selfadjoint matrix comparator to verify weak log-majorization of nonselfadjoint propagator.
for d in (3,5,9):
 for _ in range(8):
  x=rng.normal(size=(d,d));H=x@x.T/d;F=np.diag(rng.uniform(-1,1,d));B=2.5;omega=2*np.pi/B;N=300;dt=B/N;Z=np.trace(expm(-B*H))
  for s in (-.5,.2,1.):
   U=np.eye(d);V=np.eye(d);cost=0.
   for j in range(N):
    t=(j+.5)*dt;g=s*np.sin(omega*t)/omega;M=expm(g*F);Hg=expm(-g*F)@H@M;A=(Hg+Hg.T)/2;C=max(0,np.linalg.eigvalsh(H-A).max());cost+=dt*C;U=expm(-dt*Hg)@U;V=expm(-dt*(H-s*np.cos(omega*t)*F))@V
   sv=np.linalg.svd(U,compute_uv=False);eig=np.linalg.eigvalsh(H);bound=np.exp(-B*eig+cost);ck(np.all(np.cumsum(np.log(sv))<=np.cumsum(np.log(bound))+1e-9));ck(sum(sv)<=sum(bound)+1e-9);ck(abs(np.trace(U)-np.trace(V))<1e-3)
# Exact harmonic time Fourier concentration check (actual stable oscillator, not Wilson estimate).
for B in (1.,3.,20.,100.):
 for m in (1,3,10):
  w=2*np.pi*m/B
  for r in (.01,1.,4.):
   for lam in (.1,1.,3.):ck(lam**2/(B*(w*w+r))<=lam**2/(B*w*w))
# SU2 distortion averaging pressure elementary pointwise bound for actual Haar convolution coefficient.
def k0(x):return 2*ive(1,x)/x if x else 1.
for beta in (.001,.1,1.,10.,100.,1000.):
 for k in (.1,.25,.5,.75,.99):
  for h in np.linspace(0,2,101):
   r=np.sqrt((1+k)**2-2*k*h);ck(r-k-1+h>=(1-k)*h-1e-10);ck(k0(beta*r)/k0(beta*k)>=(k/(1+k))**1.5-1e-10)
# Paired local finite shift identity, exact sign for quaternion coordinate even when oriented oppositely.
for _ in range(100):
 q=rng.normal(size=4);q/=np.linalg.norm(q);u=rng.normal(size=3);u/=np.linalg.norm(u);kap=rng.uniform(1,100);eps=.2;ang=eps/np.sqrt(kap);p=np.cos(ang)*q[0]-np.sin(ang)*u@q[1:];m=np.cos(ang)*q[0]+np.sin(ang)*u@q[1:];ck(abs(kap*((1-p)+(1-m)-2*(1-q[0]))-2*kap*(1-np.cos(ang))*q[0])<1e-10)
print(n,'finite time-propagator, harmonic bound, Haar pressure and paired shift checks')
