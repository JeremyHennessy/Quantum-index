import numpy as np
from scipy.special import logsumexp
from scipy.integrate import simpson
# Test density comparison and reference sphere inverse cost for an anisotropic Gaussian
# (diagnostic only, not actual Wilson). Stable one-dimensional quadrature in u=n1.
alpha,beta=1.,4.;eps=.3
gamma=(beta-alpha)*(1-eps**2)
assert gamma>alpha
u=np.linspace(-1,1,40001)
for r in [1,2,3,4,5,6,7,8,10]:
 v=-(beta-alpha)*r*r*(1-u*u);Z=simpson(np.exp(v),x=u)/2
 rho=np.exp(v)/Z
 f=np.clip(u/eps,-1,1);df=np.where(np.abs(u)<eps,1/eps,0)
 cross=simpson(r*u*f*rho,x=u)/2
 E=simpson((1-u*u)*df*df*rho/r**2,x=u)/2
 val=cross**2/E
 w=r*r*np.exp(-alpha*r*r)*Z
 assert cross>0 and E>0 and Z>0
 print('r',r,'Zr2',r*r*Z,'log conditional test-cost',np.log(val),'log weighted test-cost',np.log(val*w))
# Monte Carlo check exact density ratio consequence at synthetic angular point pairs.
rng=np.random.default_rng(202612300245);checks=0
for _ in range(1000):
 r=rng.uniform(.01,5);x=r*rng.normal(size=3);x*=r/np.linalg.norm(x);y=r*rng.normal(size=3);y*=r/np.linalg.norm(y)
 A=np.diag([alpha,beta,beta])
 l=lambda z:-.5*z@A@z
 score=np.linalg.norm(A@x);dist=np.linalg.norm(x-y)
 assert 2*(l(y)-l(x))>=-2*score*dist-beta*dist**2-1e-10;checks+=1
print('PASS',checks,'semiconvex density diagnostics; Gaussian radial conditional inverse cost grows, not full-space inverse')
