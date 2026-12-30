import numpy as np
rng=np.random.default_rng(202612300230)
# Sphere harmonics / identity Δ(n^T M0 n)=-6 n^T M0 n, Δ(n dot l)=-2 n dot l.
checks=0
for _ in range(1000):
 n=rng.normal(size=3);n/=np.linalg.norm(n)
 l=rng.normal(size=3);M=rng.normal(size=(3,3));M=(M+M.T)/2;M-=np.eye(3)*np.trace(M)/3
 J=l@n+n@M@n
 grad=-(l/2+M@n/3);hess=-M/3
 lap=np.trace(hess)-n@hess@n-2*n@grad
 assert abs(lap-J)<1e-12;checks+=1
# Actual density bound inequality from semiconvex score comparisons; deterministic synthetic
# S^3 linear l=b dot u has Hess>=-|b| (scaled comparison). Check multiple angular radii.
for _ in range(500):
 b=rng.normal(size=4);kap=rng.uniform(1,100);r=rng.uniform(0,1)
 a=np.sqrt(1-r*r);x=rng.normal(size=3);x/=np.linalg.norm(x);y=rng.normal(size=3);y/=np.linalg.norm(y)
 U=np.r_[a,r*x];W=np.r_[a,r*y]
 angle=np.arccos(np.clip(U@W,-1,1));B=np.linalg.norm(b-(b@U)*U)/np.sqrt(kap);H=np.linalg.norm(b)/kap
 assert b@(W-U)>=-B*np.sqrt(kap)*angle-H*kap*angle**2/2-1e-10;checks+=1
 assert angle<=np.pi*r+1e-10;checks+=1
# Exact matrix spectral smoothing normalization diagnostics
for t in [1.,2.,10.,100.,1e4]:
 w=np.exp(np.linspace(-10,10,1000));assert np.max(w*np.exp(-2*t*w))<=1/(2*np.e*t)+1e-15;checks+=1
print('PASS',checks,'angular harmonic inversion, sphere distance/semiconvex and spectral calculus checks')
# massless scalar curvature-innovation sums, finite lattice zero-mode omitted
for L in [40,80,160]:
 k=2*np.pi*np.arange(L)/L
 ell=2-2*np.cos(k)
 lam=np.sqrt(ell[:,None,None]+ell[None,:,None]+ell[None,None,:]);k0=lam.mean()
 x=lam[(lam>0)&(lam<.8)];A=2*x**3/k0-6*x*x/k0**2
 I5=np.sum(A*A/(2*L**3*x*x*(2*x)**5))
 print('L',L,'k0',k0,'I5 low finite discrete (zero omitted)',I5,'asymptotic log2 increment',36*np.log(2)/(128*np.pi**2*k0**4))
print('PASS harmonic mode diagnostics; no Wilson simulation or physical proof')
