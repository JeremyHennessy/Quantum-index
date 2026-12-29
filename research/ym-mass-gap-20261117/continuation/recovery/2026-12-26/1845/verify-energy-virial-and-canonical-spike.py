import numpy as np
import mpmath as mp
# Independent finite-periodic Fourier and positive-polynomial checks.
for N in range(3,13):
 k=2*np.pi*np.arange(N)/N
 l=4*(np.sin(k[:,None,None]/2)**2+np.sin(k[None,:,None]/2)**2+np.sin(k[None,None,:]/2)**2)
 e=3*np.sqrt(l).mean()
 for mu in [.5,.1,.02]:
  s=np.sqrt(l+mu*mu)
  # One longitudinal and two transverse, 3 colors, divided by four.
  upper=3/4*(mu+2*(s+l/s).mean())
  assert upper>=e-1e-12 and upper-e<=3*mu+1e-12
 for m in [1,2,5,10,30,100]:
  pol=1-(1-l/12)**m
  assert np.all(pol>=0) and np.all(pol<=1)
  kin=1.5*np.mean(pol*np.sqrt(l))
  assert 0<=kin<=e/2+1e-12
 for n in range(1,8):
  virial=3*np.mean(l**(n+.5))
  positive_moment=12*4**(n-1)*np.mean(l**(n+.5))
  assert abs(positive_moment-4**n*virial)<1e-9*max(1,positive_moment)
  nz=l>0
  assert abs(np.mean(l[nz]**1.5 / l[nz])*np.count_nonzero(nz)/l.size-e/3)<1e-12
print('PASS 10 periodic Fourier grids: 30 upper bounds, 60 positive kinetic polynomial lower checks, 70 virial/spectral moment checks')
mp.mp.dps=70
# Exact finite-dimensional positive FK latent comparator; diagonal terms in kinetic permitted only in toy.
# T=b I+b Z+h(I-X), V=b I-b Z, b=sqrt(V_s)/2. Canonical J_R transition=1.
for N in [16,64,256,1024,4096]:
 V=mp.mpf(N);B=V**(mp.mpf(1)/3); b=mp.sqrt(V)/2;h=mp.exp(-V)
 # Avoid cancellation in sinh; exact tanh formula.
 K=mp.tanh(B*h)/h
 assert abs(K/B-1)<mp.mpf('1e-10')
 assert 4*h*h*K < mp.mpf('1e-10')
 # centered total Kubo from 2-level Bloch formula in original thermal law
 def total(theta):
  em=mp.exp(-theta);ep=mp.exp(theta)
  hx=-em*h;hz=b*(em-ep); R=mp.sqrt(hx*hx+hz*hz)
  jx=-em*h;jz=b*(em+ep)
  parallel=(hx*jx+hz*jz)/R/mp.sqrt(V)
  perp=(hx*jz-hz*jx)/R/mp.sqrt(V)
  u=B*R
  return B*parallel**2/mp.cosh(u)**2+mp.tanh(u)/R*perp**2
 # use scaled θ coordinate u=θ B sqrt(V); integral in width constant scaled u
 area=mp.quad(lambda u: total(u/B/mp.sqrt(V))/B/mp.sqrt(V),[-8,-1,0,1,8])
 assert area <= 3/mp.sqrt(V)
 print(f'latent V={N}, K(0)/B={mp.nstr(K/B,8)}, weighted mass={mp.nstr(4*h*h*K,5)}, average spike central area={mp.nstr(area,8)}')
