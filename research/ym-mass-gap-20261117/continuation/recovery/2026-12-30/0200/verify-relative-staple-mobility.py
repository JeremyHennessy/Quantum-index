import numpy as np
rng=np.random.default_rng(523)
checks=0
for _ in range(1000):
 # algebraic identity for mean magnitude and pair differences
 q=rng.normal(size=(4,4));q/=np.linalg.norm(q,axis=1)[:,None]
 mean=q.mean(axis=0);dist=sum(np.sum((q[i]-q[j])**2) for i in range(4) for j in range(i+1,4))
 assert abs(mean@mean-(1-dist/16))<2e-14;checks+=1
 # relative Dirichlet geometry positive definite and sharp norm ceiling
 w=rng.normal(size=(3,3));v=np.sum(w*w);mob=v+np.sum(w.sum(axis=0)**2)
 assert v<=mob<=4*v+1e-12;checks+=1
 # actual loop curvature bracket identity
 a=rng.uniform(-1,1);k=rng.uniform(1,1000);F=k*(1-a)
 assert np.isclose(6*k*(1-a*a),12*F-6*F*F/k);checks+=1
print('PASS',checks,'quaternion relative mean, pullback form and scalar loop bracket tests')
