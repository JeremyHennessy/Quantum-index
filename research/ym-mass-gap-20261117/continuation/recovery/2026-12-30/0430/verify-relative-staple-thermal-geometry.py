import numpy as np
rng=np.random.default_rng(430)
def mul(a,b):
    return np.r_[a[0]*b[0]-a[1:]@b[1:], a[0]*b[1:]+b[0]*a[1:]+np.cross(a[1:],b[1:])]
def expvec(v):
    t=np.linalg.norm(v)
    return np.r_[np.cos(t),np.sin(t)*v/t] if t else np.r_[1.,0.,0.,0.]
maxrel=0.;maxres=0.;n=0
for kappa in [2,10,100,1000,10000]:
    for _ in range(250):
        U=rng.normal(size=4);U/=np.linalg.norm(U)
        C=np.array([mul(expvec(rng.normal(size=3)*rng.uniform(0,2)/np.sqrt(kappa)),U) for j in range(4)])
        A=rng.normal(size=(4,3));A-=A.mean(axis=0)
        Q=np.linalg.norm(A)
        h=np.sum((C-U)**2,axis=1)/2;V=kappa*h.sum()
        delta=sum(mul(np.r_[0.,v],c) for v,c in zip(A,C))
        z=abs(delta@(U-C[0]))
        bound=Q*h.sum()
        if bound>1e-14:maxrel=max(maxrel,z/bound)
        assert z<=12*bound+1e-10
        for eps in [0.1/Q,1/(np.sqrt(kappa)*Q),-0.05/Q]:
            diff=sum(mul(expvec(eps*v),c)-c for v,c in zip(A,C))
            D=-kappa*diff@C[0];R=-kappa*diff@(U-C[0])
            alpha=abs(eps)*Q+(eps*Q)**2+abs(eps*Q)**3*np.sqrt(kappa)
            maxres=max(maxres,abs(R)/(alpha*(1+V)))
            assert abs(R)<=20*alpha*(1+V)+1e-9
            direct=kappa*sum((C[j]-mul(expvec(eps*A[j]),C[j]))@U for j in range(4))
            assert np.isclose(direct,D+R,atol=1e-9,rtol=1e-9)
            n+=1
print('finite quaternion relative thermal residual and potential split checks',n,'max ratios',maxrel,maxres)
