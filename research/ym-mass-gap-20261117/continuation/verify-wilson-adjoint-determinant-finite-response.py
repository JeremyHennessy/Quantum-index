from itertools import product, combinations
from collections import Counter
from fractions import Fraction as Q
from math import pi, ceil
import sys
import numpy as np
import scipy
from scipy.linalg import cho_factor,cho_solve
from scipy.sparse import coo_matrix, eye
from scipy.sparse.linalg import splu,eigsh
from sympy import Matrix,eye as seye,Rational
import sympy
c=Counter(); rng=np.random.default_rng(20261204)
# Exact block determinant and trace derivative, via coefficient extraction
# of det(L+s A+t B). Jacobi formula cross derivative of log det at zero.
for seed,n in product(range(8),(4,6,8)):
    X=Matrix(n,n,lambda i,j: ((i+1)*(j+2)+seed*(i-j))%9-4)
    L=X.T*X+seye(n)*(seed%3+1)
    A=Matrix.zeros(n);B=Matrix.zeros(n)
    A[0,0]=2;A[0,1]=A[1,0]=1;A[1,1]=3
    B[n-2,n-2]=1;B[n-2,n-1]=B[n-1,n-2]=-1;B[n-1,n-1]=2
    # A and B have independent disjoint rank-two supports. Coefficient of st
    # obtained by multilinearity in columns, separately from inverse trace.
    def coeff(cols):
        M=L.copy()
        for j,Z in cols:M[:,j]=Z[:,j]
        return M.det()
    z=L.det();za=sum(coeff([(i,A)]) for i in (0,1));zb=sum(coeff([(j,B)]) for j in (n-2,n-1))
    zab=sum(coeff([(i,A),(j,B)]) for i in (0,1) for j in (n-2,n-1))
    G=L.inv()
    d=(zab*z-za*zb)/(z*z)
    assert d==-(G*A*G*B).trace();c['exact determinant mixed derivative']+=1
    assert (G*A).trace()==za/z and (G*B).trace()==zb/z;c['exact first derivatives']+=2
    # Explicit Schur localization to the two supported coordinates.
    gx=G.extract([0,1],[n-2,n-1]);ax=A[:2,:2];by=B[-2:,-2:]
    assert d==-(ax*gx*by*gx.T).trace();c['exact mixed support trace']+=1
# geometry: every positive spatial plaquette based at a unique root; affected roots
# count <=4K; actual deterministic rows with removed good roots.
def sh(x,d,n,k=1):return tuple((v+(i==d)*k)%n for i,v in enumerate(x))
def face(x,i,j,n):return [(x,i,1),(sh(x,i,n),j,1),(sh(x,j,n),i,-1),(x,j,-1)]
for n in (5,6,7,8):
    X=list(product(range(n),repeat=3));by={}
    for x in X:
        for i,j in combinations(range(3),2):
            for y,d,s in face(x,i,j,n):by.setdefault((y,d),set()).add(x)
    assert all(len(v)<=4 for v in by.values())
    for K in (1,2,5,10,25):
        for seed in range(20):
            es=list(by); ids=rng.choice(len(es),K,replace=False);affected=set().union(*(by[es[i]] for i in ids))
            assert len(affected)<=4*K;c['exact modified-root incidence']+=1
for R,K in product((1,2,3,5,7),(0,1,2,4,7)):
    length=(4*K+2)*R+7
    for seed in range(12):
        good=set(range(0,length,R));bad=set(rng.choice(sorted(good),min(4*K,len(good)),replace=False));after=good-bad
        assert all(any((x+i)%length in good for i in range(R)) for x in range(length))
        Rp=(4*K+1)*R
        assert all(any((x+i)%length in after for i in range(Rp)) for x in range(length));c['exact robust run comparisons']+=1
# Numerical consistency of finite mixed response.
# Quaternion rotations in the actual adjoint link form, fixed 5^3 torus.
def quat_rot(q):
    w,x,y,z=q/np.linalg.norm(q);return np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
def rotpath(axis,angle):return quat_rot(np.r_[np.cos(angle/2),np.sin(angle/2)*axis])
def skew(v):x,y,z=v;return np.array([[0,-z,y],[z,0,-x],[-y,x,0]])
n=5;X=list(product(range(n),repeat=3));ix={x:i for i,x in enumerate(X)};V=len(X);N=3*V
es=list(product(X,range(3)));ea=((0,0,0),0);eb=((2,2,2),1)
sa=[ix[ea[0]],ix[sh(ea[0],ea[1],n)]];sb=[ix[eb[0]],ix[sh(eb[0],eb[1],n)]]
ia=np.array([3*i+j for i in sa for j in range(3)]);ib=np.array([3*i+j for i in sb for j in range(3)]);assert not set(ia)&set(ib)
ell=min(sum(min(abs(a-b),n-abs(a-b)) for a,b in zip(X[i],X[j])) for i in sa for j in sb)
for seed in range(6):
    base={e:quat_rot(rng.normal(size=4)) for e in es}
    if seed%2:
        for e in es:
            if e[0][0]==0:base[e]=np.eye(3)
    axes=[rng.normal(size=3) for i in range(2)];axes=[x/np.linalg.norm(x) for x in axes];angles=[.2+seed*.07,-.4+seed*.03]
    def build(s,t,mu):
        rows=[];cols=[];vals=[]
        for i in range(N):rows.append(i);cols.append(i);vals.append(6+mu)
        DA=np.zeros((6,6));DB=np.zeros((6,6))
        for e in es:
            x,d=e;i=ix[x];j=ix[sh(x,d,n)];R=base[e]
            if e==ea or e==eb:
                k=int(e==eb);R=rotpath(axes[k],angles[k]*(t if k else s))@R
                dr=angles[k]*skew(axes[k])@R;D=DB if k else DA;D[:3,3:]=-dr;D[3:,:3]=-dr.T
            for a,b in product(range(3),repeat=2):rows.extend((3*i+a,3*j+b));cols.extend((3*j+b,3*i+a));vals.extend((-R[a,b],-R[a,b]))
        L=coo_matrix((vals,(rows,cols)),shape=(N,N)).tocsr()
        return L,DA,DB
    def ld(s,t,mu):
        L,_,_=build(s,t,mu);lu=splu(L.tocsc());return float(np.log(np.abs(lu.U.diagonal())).sum())
    for mu in (0.,.01):
        for s,t in ((0.,0.),(.3,.7),(1.,1.)):
            L,A,B=build(s,t,mu);lu=splu(L.tocsc());G=lu.solve(np.eye(N)[:,ib])[ia,:]
            trace=-np.trace(A@G@B@G.T)
            h=1e-3;fd=(ld(s+h,t+h,mu)-ld(s+h,t-h,mu)-ld(s-h,t+h,mu)+ld(s-h,t-h,mu))/(4*h*h)
            assert abs(trace-fd)<3e-7;c['numerical mixed Hessian checks']+=1
            assert abs(trace)<=6*np.linalg.norm(A,2)*np.linalg.norm(B,2)*np.linalg.norm(G,2)**2+1e-14;c['numerical supported trace envelope']+=1
            # Chebyshev envelope uses actual smallest eigenvalue for the test,
            # not an uncertified prediction of Wilson small-ball probability.
            gamma=float(eigsh(L-mu*eye(N),k=1,which='SA',return_eigenvectors=False,tol=1e-10,v0=np.ones(N))[0]);assert gamma>0
            bound=2/(gamma+mu)*np.exp(-2*ell*np.sqrt((gamma+mu)/(12+mu)))
            block=max(np.linalg.norm(G[i:i+3,j:j+3],2) for i,j in product((0,3),repeat=2));assert block<=bound+1e-10;c['numerical Green envelope']+=1
        # 6x6 Gauss-Legendre integration of the exact Hessian compared with
        # four independently factored determinants for finite replacements.
        u,w=np.polynomial.legendre.leggauss(6);u=(u+1)/2;w=w/2
        total=0.
        for s,t in product(range(6),repeat=2):
            L,A,B=build(u[s],u[t],mu);G=splu(L.tocsc()).solve(np.eye(N)[:,ib])[ia,:]
            total-=w[s]*w[t]*np.trace(A@G@B@G.T)
        direct=ld(1,1,mu)-ld(1,0,mu)-ld(0,1,mu)+ld(0,0,mu)
        assert abs(total-direct)<1e-9;c['numerical finite rectangle integral']+=1
        print('configuration',seed,'mu',mu,'distance',ell,'mixed logdet',format(direct,'.9g'),'quadrature discrepancy',format(abs(total-direct),'.3g'),flush=True)
print('versions',sys.version.split()[0],np.__version__,scipy.__version__,sympy.__version__)
for k,v in c.items():print(k,v)
print('exact total',sum(v for k,v in c.items() if k.startswith('exact')),'numerical total',sum(v for k,v in c.items() if k.startswith('numerical')))
