import numpy as np
from scipy.special import erfc
from scipy.integrate import quad
rng=np.random.default_rng(202612300300)
checks=0
# sign and normalization Fourier transform for actual odd imaginary kernel.
for sig in [.25,1,3]:
 for w in [.01,.2,1,3,9]:
  got=quad(lambda t:erfc(t/(np.sqrt(2)*sig))*np.sin(w*t),0,np.inf,epsabs=1e-12)[0]
  expected=-np.expm1(-sig*sig*w*w/2)/w
  assert abs(got-expected)<1e-9
  checks+=1
# Rectangular matrices as coherent-band norm diagnostics; not testing Wilson.
for _ in range(1000):
 l=np.sort(rng.uniform(0,.7,5));c=np.sort(rng.uniform(1.3,8,9));B=rng.normal(size=(9,5))+1j*rng.normal(size=(9,5))
 sig=rng.uniform(.1,5);gap=c.min()-l.max()
 E=np.exp(-sig**2*(c[:,None]-l[None,:])**2/2)*B
 assert np.linalg.norm(E,2)<=np.linalg.norm(B,2)*np.exp(-sig**2*gap**2/2)*(1+1e-10)
 checks+=1
for a in [1e-3,1e-4,1e-6,1e-8]:
 kap=np.log(1/a);gamma=2/(3*kap);M=8
 sigma=np.sqrt(2*(M+3)*np.log(1/a))/(gamma/2)
 T=sigma*np.sqrt(2*(M+3)*np.log(1/a))
 assert np.exp(-sigma**2*(gamma/2)**2/2)<=a**(M+2)
 assert sigma*np.exp(-T*T/(2*sigma*sigma))<=a**M
 checks+=1
 print('a',a,'native T',T,'physical window',a*T,'normalized exponential paid')
print('PASS',checks,'Fourier, rectangular operator norm, Gaussian tail and physical scaling diagnostics')
