import numpy as np
from numpy.linalg import norm,eigh
rng=np.random.default_rng(3281)
checks=0
# Direct matrix Neumann remainder and projected rectangle tests on PSD V.
for size in (4,7,10):
 for rep in range(48):
    h=size//2; q=size-h
    g=10.; c=3.
    T=np.diag(np.r_[rng.uniform(0,1,h),rng.uniform(c+g,c+2*g,q)])
    Y=rng.normal(size=(size,size)); V=Y@Y.T/size
    H=T+V; X=V[:h,h:]; QV=V[h:,h:]; D=H[h:,h:]
    M=norm(V,2); R=np.linalg.inv(D-c*np.eye(q)); powers=[R,R@R,R@R@R]
    for delta in (0.02,0.1,0.5,1.,2.):
      ei,ej=c+rng.uniform(0,delta),c+rng.uniform(0,2*delta)
      Ri=np.linalg.inv(D-ei*np.eye(q)); Rj=np.linalg.inv(D-ej*np.eye(q))
      x,y=ej-c,ei-c
      W=V[:h,:h]-X@(Ri+Rj)@X.T+X@Rj@QV@Ri@X.T
      W2=V[:h,:h]-X@sum((x**k+y**k)*powers[k] for k in range(3))@X.T
      W2+=X@sum(x**m*y**n*powers[m]@QV@powers[n] for m in range(3) for n in range(3-m))@X.T
      bound=100*M*M/g*(1+M/g)*(delta/g)**3
      assert norm(W-W2,2)<=bound+1e-12; checks+=1
# Construct actual nearly degenerate positive compact-matrix control.
# For epsilon=0 A=cI+XR X*, so H has two eigenvectors at c.
# T and V_Q do not commute. Perturb A to create a genuine nonzero Bohr tie.
c=3.; g=10.
Tp=np.zeros((2,2)); Tq=np.diag([13.5,15.5,17.5])
Vq=np.array([[3.,.7,.3],[.7,2.,.4],[.3,.4,2.5]])
X=np.array([[.8,.2,-.4],[.1,.7,.4]])
D=Tq+Vq; R=np.linalg.inv(D-c*np.eye(3)); powers=[R,R@R,R@R@R]
A=c*np.eye(2)+X@R@X.T
errors=[]
for eps in (0.8,0.4,0.2,0.1,0.05,0.025):
    V=np.block([[A+np.diag([0,eps]),X],[X.T,Vq]])
    T=np.block([[Tp,np.zeros((2,3))],[np.zeros((3,2)),Tq]])
    H=T+V; E,U=eigh(H); assert min(eigh(V)[0])>0
    i,j=0,1; p=U[:2,:2]; ei,ej=E[:2]; x,y=ej-c,ei-c
    Ri=np.linalg.inv(D-ei*np.eye(3)); Rj=np.linalg.inv(D-ej*np.eye(3))
    assert norm(U[2:,0]+Ri@X.T@p[:,0])<2e-14
    assert norm(U[2:,1]+Rj@X.T@p[:,1])<2e-14; checks+=2
    W=V[:2,:2]-X@(Ri+Rj)@X.T+X@Rj@Vq@Ri@X.T
    true=U[:,j]@V@U[:,i]
    assert abs(true-p[:,j]@W@p[:,i])<2e-14; checks+=1
    es=[]
    for degree in (0,1,2):
      Wd=V[:2,:2]-X@sum((x**k+y**k)*powers[k] for k in range(degree+1))@X.T
      Wd+=X@sum(x**m*y**n*powers[m]@Vq@powers[n] for m in range(degree+1) for n in range(degree+1-m))@X.T
      es.append(abs(true-p[:,j]@Wd@p[:,i]))
    gap=ej-ei
    errors.append([gap,*es,es[2]**2/gap**5])
    assert es[2] <= 100*norm(V,2)**2/g*(1+norm(V,2)/g)*(gap/g)**3+1e-14;checks+=1
errors=np.array(errors)
assert np.all(errors[:,4] > 0)
for order in range(1,4):
 slope=np.polyfit(np.log(errors[:,0]),np.log(errors[:,order]),1)[0]
 assert abs(slope-order)<.12,(order,slope)
 print('actual full-state finite matrix control error degree',order-1,'slope',slope);checks+=1
print('gap, degree0, degree1, degree2, inverse-five weighted cubic squared error:')
print(errors)
print('PASS',checks,'checks; finite matrix controls only, not physical Wilson numerical evidence')
