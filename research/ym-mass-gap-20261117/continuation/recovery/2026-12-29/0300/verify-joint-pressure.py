"""Finite structural checks; not a proof of FK, named pressure or continuum."""
import itertools, math
import numpy as np
from scipy.linalg import expm
from scipy.special import logsumexp
rng=np.random.default_rng(29290300)
checks=0
# Convex combination of named sets exactly reconstructs weights; finite
# logMgf checks against arbitrary correlated positive vector distribution.
for n in range(1,9):
 for _ in range(50):
  p=rng.integers(1,100,20).astype(float);p/=sum(p)
  V=rng.integers(0,12,(20,n)).astype(float)/4
  a=rng.integers(0,17,n)
  named_C=0.
  for mask in range(1,1<<n):
   ids=[i for i in range(n) if mask>>i&1]
   named_C=max(named_C,logsumexp(V[:,ids].sum(axis=1),b=p)/len(ids))
  logm=logsumexp(V@(a/16),b=p)
  assert logm<=named_C*a.sum()/16+1e-11;checks+=1
  r=np.zeros(n,dtype=int)
  for h in range(1,17):r+=a>=h
  assert np.array_equal(r,a);checks+=1
# Time-varying actual Hermitian/skew generator finite surrogate.
# Check exterior powers and log-Hölder; not replace actual gauge law.
for n in (2,3,4,5,7):
 for _ in range(35):
  nsteps=7; B=1.25;dt=B/nsteps
  U=np.eye(n,dtype=complex); energies=[]
  for j in range(nsteps):
   A=rng.normal(size=(n,n))+1j*rng.normal(size=(n,n));K=(A+A.conj().T)/2
   A=rng.normal(size=(n,n))+1j*rng.normal(size=(n,n));S=(A-A.conj().T)/2
   energies.append(np.linalg.eigvalsh(K))
   U=expm(-dt*(K+S))@U
  eig=np.array(energies)
  logs=np.log(np.linalg.svd(U,compute_uv=False))
  logtarget=-dt*eig.sum(axis=0)
  assert np.all(np.cumsum(logs)<=np.cumsum(logtarget)+2e-10);checks+=n
  bound=logsumexp(logtarget); holder=np.mean(logsumexp(-B*eig,axis=1))
  assert logsumexp(logs)<=bound+1e-10;checks+=1
  assert bound<=holder+1e-10;checks+=1
# Exact trigonometric discrete orthogonality for finite resolved harmonics.
for M in (2,4,8,16,32,64):
 B=7.; t=np.arange(1024)*B/1024
 m=np.arange(1,M//2+1);om=2*np.pi*m/B
 G=np.column_stack([np.sin(np.outer(t,om))/om,np.cos(np.outer(t,om))/om])*2/B
 gram=G.T@G*(B/len(t));expected=np.diag(np.tile(2/(B*om**2),2))
 assert np.max(abs(gram-expected))<1e-12;checks+=M*M
 for _ in range(30):
  v=rng.normal(size=M);v/=np.linalg.norm(v);g=G@v
  assert max(abs(g))<=2*math.sqrt(M)/(B*om[0])+1e-12;checks+=1
  assert np.sum(g*g)*B/len(t)<=2/(B*om[0]**2)+1e-12;checks+=1
print('PASS',checks,'weighted pressure, wedge, Hölder and joint primitive structural checks')
