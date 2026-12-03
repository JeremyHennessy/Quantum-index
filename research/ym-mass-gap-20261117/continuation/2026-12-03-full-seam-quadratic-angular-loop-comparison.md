# Actual filled Wilson seam: quadratic angular-loop comparison and a matched-kernel coherent obstruction

December 3, 2026 UTC. Track A / C,D1. Initial base `bb6b596ab456ff5f10e4958211638d310faf0d94`; reconciled with concurrent head `05d2fea40b13a0f22eec291eeefebc9e8eeffc9b`. The concurrent [radial screening report](2026-12-03-full-wilson-seam-radial-midpoint-screening.md) proves a sharper SU(2) reflected alignment constant and radial information estimate. Preserve it. This note adds a conditional arbitrary-measure Gaussian Fourier comparison, a quadratic angular-loop bias bound on the actual original Wilson law, and a gauge-invariant angular obstruction using the matched positive kernel itself. It uses [the true Gaussian midpoint](2026-12-03-full-seam-source-local-gaussian-regression.md) and [the full seam representation](2026-12-03-full-planar-seam-gauge-convolution-tail.md). Fourier positivity, Gaussian integration and character methods are classical; no novelty claim or independent referee for this new note.

## 1. Conditional alignment, including reflected signed-source forms

Use the original finite-regulator homogeneous SU(2) Wilson action with mirrored halves, both crossing interfaces where periodic, all true plaquettes and the original period. Keep the two identical half path/frame laws and Gaussian variables of the cited augmentation. Set b=sqrt(beta), X_e,Y_e unit quaternions in the actual rotated endpoint frames, T_e=beta(1-X_e dot Y_e)=(beta/2)|X_e-Y_e|^2. For a finite patch J and O=Z_(J^c), fix O. Its positive Gaussian half factors make a common conditional half prior (including the frame), with remaining endpoint law given by two copies of this prior tilted by

    K_J(X,Y)=exp[-sum_(e in J) beta |X_e-Y_e|^2/2].

The conditional statement is important: after conditioning on BOTH physical endpoint halves the priors would not be identical. Here only the exterior Gaussian data are fixed. The same conditional construction works if the entire augmented law is tilted by nonnegative reflected internal marks HH'/E[HH'] as in the concurrent report, on its positive-mass exterior data.

For any finite real signed measure nu on R^(4j), with j=|J|, and any positive strengths lambda_e, Gaussian Fourier inversion gives

    Q_lambda(nu) = integral exp[-sum_e lambda_e |x_e-y_e|^2/2] dnu(x)dnu(y)
      = prod_e (2 pi lambda_e)^(-2)
          integral |nu_hat(xi)|^2 exp[-sum_e |xi_e|^2/(2 lambda_e)] dxi.

Fubini is legitimate since nu has finite total variation and the Fourier Gaussian is integrable. If lambda'_e=(1-theta_e)lambda_e, 0<=theta_e<1, every integrand exponential decreases, hence

    0 <= Q_lambda'(nu) <= prod_e (1-theta_e)^(-2) Q_lambda(nu).

This is a dimension-free per-mark comparison (independent of the number of unmarked edges), without Haar absolute continuity or a source envelope. Apply it to the pushforward of the common half prior. The genuine conditional original law satisfies

    E[exp(sum_e theta_e T_e) | O] <= prod_e (1-theta_e)^(-2).

The stronger SU(2) power 3/2 from the concurrent report also holds conditionally: on raw endpoint edge coordinates the normalized central convolution multipliers are monotone in beta, so the normalized softened kernel is PSD-dominated before any gauge averaging. Its unnormalized scalar ratio is at most (1-theta_e)^(-3/2), by substituting y=(1-theta_e)t in the Haar radial integral. The comparison holds for signed finite measures by uniformly convergent compact character kernels or by smooth approximation. We keep the independent Fourier constant 2 in the bounds below to avoid any reliance on that improvement.

In particular each selected edge satisfies E[T_e|O]<=2 (differentiate the inequality at theta=0 from the right), and E[T_e^2|O]<=32 (x^2<=8 exp(x/2) for x>=0 and E exp(T_e/2)<=4). These inequalities also hold with the common nonnegative reflected tilt. They neither require independent edges nor control unequal-half priors.

There is also a useful genuinely signed formulation. Let f_L=F_L-E[F_L|O], with its identical reflected counterpart f_R, and let g=E[F_L|all Z]. Push forward the signed measure f times the conditional common half prior to the selected endpoints. The same quadratic comparison, using the ORIGINAL conditional normalization, yields

    0 <= E[f_L f_R exp(sum theta_e T_e) | O]
       <= prod_e (1-theta_e)^(-2) E[f_L f_R|O]
       = prod_e (1-theta_e)^(-2) Var(g|O).

The last identity uses conditional independence given all Z and the exact common mean. This is a bound on a signed reflected exponential pairing, not a positive event probability or a bound on E|f_L f_R|. It is valid also when that signed unmarked pairing is zero. No sign is claimed for individual marked-action derivatives or non-PSD event kernels. This avoids replacing a physical source norm by a coincident absolute source norm in this particular comparison.

## 2. Actual angular loop: cancellation of first-order endpoint discrepancy

Take a simple contractible boundary cycle gamma of ell distinct edges, contained in J. All orientations are respected; inverses of unit quaternions are quaternion conjugations, extended linearly when evaluating non-unit intermediate vectors. Define L(x)=scalar part of the ordered quaternion product along gamma. This multilinear real function obeys |L(x)|<=prod |x_e|. On the true augmented law define the midpoint angular loop L_Z=L((Z_e/|Z_e|)_e) and the symmetric bare endpoint loop L_sym=(L(X)+L(Y))/2. The scalar holonomies are invariant under the true endpoint frame gauge transformations. Zero Z_e occurs with probability zero. The full source remains unchanged and internal.

Write m_e=(X_e+Y_e)/2, d_e=(X_e-Y_e)/2, D_e=|X_e-Y_e|^2, and w_e=m_e/|m_e| when m_e is nonzero (any unit direction otherwise). On -1<=t<=1 each m_e+t d_e is a convex combination of unit quaternions, hence has norm at most one. The second derivative of L(m+t d) is bounded by sum_(e!=f)|d_e||d_f| <= (ell-1)sum |d_e|^2. Taylor with integral remainder, averaging t=1 and t=-1, cancels the first derivative. Therefore

    |L_sym-L(m)| <= (ell-1)/8 sum D_e.

Telescoping the product, |L(m)-L(w)|<=sum (1-|m_e|)<=sum |d_e|^2, using |m_e|=sqrt(1-|d_e|^2). This includes antipodal endpoint pairs and the arbitrary zero-center convention. Thus

    |L_sym-L(w)| <= (ell+1)/8 sum D_e.

Given the complete half histories and frames and O, the remaining latent variables are independent N(M_e,I_4) with M_e=b(X_e+Y_e). Let alpha(r) be the mean directional projection of a standard Gaussian shifted by r times a unit vector. Rotation symmetry gives E[Z_e/|Z_e||histories,O]=alpha(|M_e|)w_e, with alpha(0)=0 and |alpha|<=1. The direction normalization inequality |(M+xi)/|M+xi|-M/|M||<=2|xi|/|M| gives

    1-alpha(r) <= min(2,8/r^2) (r>0).

When D_e<=2, r^2=beta(4-D_e)>=2 beta; otherwise the trivial bound 2 is at most D_e. This gives 1-alpha<=4/beta+D_e everywhere. Independence of the actual Gaussian noises given the histories, multilinearity of the loop and telescoping products then prove for bar L=E[L_Z|histories,frames,O]

    |bar L-L_sym| <= 4 ell/beta + (ell+9)/8 sum_(e in gamma) D_e.

This is a deterministic conditional bias inequality, not a claim that each noisy angular loop is close to the endpoints with this power. It uses the actual selected noises; no independence of physical link histories is asserted.

## 3. Original-law source overlap and quadratic rate

Since D_e=2 T_e/beta, section 1 gives ||D_e||_(L2|O)<=2 sqrt(32)/beta. By Minkowski,

    ||bar L-L_sym||_(L2|O) <= A_ell/beta,
    A_ell=4 ell + ell(ell+9)sqrt(32)/4.

In particular the conditional mean square of this bias is at most A_ell^2/beta^2. The linear endpoint discrepancy has been removed by the symmetric comparison, not by assuming the two endpoint holonomies coincide.

For any actual real square-integrable internal source F, the exact conditional expectation and conditional Cauchy–Schwarz give

    |Cov(F_L,L_Z|O)-Cov(F_L,L_sym|O)|
       <= (A_ell/beta) sqrt(Var(F_L|O)).

Indeed F_L is measurable given the histories and O, so L_Z can be replaced by bar L within its pairing with F_L-E[F_L|O]. This proof also holds in the positive reflected tilted law with the identical conditional prior. Independent spectators cancel under the same conditional identities. The covariance is centered in that actual law, not Haar centered. After averaging the conditional covariance difference costs at most (A_ell/beta) sqrt(E Var(F_L|O)). This is a reduction of a contractible auxiliary directional-loop response to a symmetric actual boundary-loop response with a quantified error.

The result does NOT prove that the actual bare loop response is small, does not provide a uniform variance budget for the complete running-normalized stress source, and does not permit growing loops or summing an entire physical seam at this cost. The constant grows with ell; 1/beta is not a mesh power. A small individual loop overlap is not completeness of the boundary loop family. This is a source-specific comparison, not D1 closure.

## 4. Stronger angular obstruction within the matched positive-kernel class

The concurrent report's aligned-mean example has exactly aligned endpoints by construction. Here instead use the actual matched-kernel sampling rule for an auxiliary four-edge cycle with SU(2) variables. The common half prior is the equal mixture of the two gauge orbits of (1,1,1,1) and (1,1,1,-1), with independent Haar vertex frames. It is a compact gauge-invariant probability measure (singular, allowed in the Fourier argument), not the interior Wilson side marginal. Let F(X) be its fundamental loop sign, +/-1. Tilt two independent draws from this SAME prior by the genuine positive Wilson crossing kernel exp[-beta sum |X-Y|^2/2], then use the exact same conditional Gaussian augmentation. Given Z, the half laws are independent and identical. Simultaneous center flip of the last edge interchanges signs and preserves the weight; E F=0 and Var(F)=1.

For x,y in opposite orbits the holonomies differ in quaternion norm by 2. The telescoping product bound gives 2<=sum_e |x_e-y_e|<=2||x-y|| in R^16, so the orbits have separation at least 1. The nearest-orbit classifier applied to Z/(2 sqrt(beta)) identifies F(X) whenever ||X-Y||<1/2 and ||xi||<sqrt(beta)/2, since

    ||Z/(2 sqrt(beta))-X|| <= ||X-Y||/2+||xi||/(2 sqrt(beta)) < 1/2.

Section 1 with theta=1/2 bounds the first exceptional probability by 4^4 exp(-beta/16). The same bound applies to the second, by E exp(||xi||^2/4)=2^8 in dimension 16. Thus the classifier error is at most 2*4^4 exp(-beta/16). Since posterior expectation minimizes squared prediction error,

    E Var(F|Z) <= 8*4^4 exp(-beta/16),
    Var(g) = 1-E Var(F|Z) -> 1.

But the exact gradient formula from the prior Gaussian regression note gives

    E sum_e |grad_(z_e)g|^2
      = beta sum_e E ||Cov(F,X_e|Z)||^2
      <= 4 beta E Var(F|Z) -> 0

exponentially, since each endpoint has norm one. Thus even the identical-half prior, genuine positive Wilson crossing kernel, strong endpoint alignment and gauge-invariant contractible-loop observable do NOT imply a coupling-uniform or polynomial-in-beta gradient-to-variance comparison across this class. The angular collective mode remains while radial alignment holds. The comparator is not the actual interacting Wilson half law and proves nothing about its continuum spectrum. It rules out the generic inference and requires additional interior Wilson dynamics.

## 5. Executed checks

The following are the actual local execution results from two Python 3 scripts, using standard-library fractions plus NumPy and SciPy for the numerical comparisons. Exact finite-group/quaternion algebra is distinguished from floating-point matrix and Gaussian quadrature checks. No full Wilson simulation or independent referee was obtained.

### Alignment and gauge-orbit checks

```python
from fractions import Fraction as Q
from itertools import product
import numpy as np

axes=[tuple(s*int(k==j) for k in range(4)) for j in range(4) for s in (-1,1)]
exact=0; max_ratio=Q(0)
for j in (1,2):
    states=list(product(axes,repeat=j))
    for seed in range(12):
        idx=[(seed*7+k*11+k*k)%len(states) for k in range(min(12,len(states)))]
        pts=[states[i] for i in idx]
        p=[Q(1+(seed*5+i*i+3*i)%17) for i in range(len(pts))]
        for q in (2,3,5):
            for sel in [s for s in product((0,1),repeat=j) if any(s)]:
                full=Q(0); soft=Q(0)
                for i,k in product(range(len(pts)),repeat=2):
                    d=[sum((x-y)**2 for x,y in zip(u,v)) for u,v in zip(pts[i],pts[k])]
                    assert all(x%2==0 for x in d)
                    a=p[i]*p[k]*Q(q)**(-sum(d))
                    full+=a;soft+=a*Q(q)**sum(d[e]//2 for e in range(j) if sel[e])
                ratio=soft/full
                assert 1<=ratio<=4**sum(sel)
                max_ratio=max(max_ratio,ratio);exact+=1
print('exact rational anisotropic alignment cases:',exact)
print('max observed exact ratio:',float(max_ratio))

rng=np.random.default_rng(20261203)
checks=0; min_rel=1.; max_r=0.
for j,beta,seed in product((1,2,4),(0.25,1.,4.,16.,64.),range(6)):
    n=24
    points=rng.normal(size=(n,j,4)); points/=np.linalg.norm(points,axis=2,keepdims=True)
    if seed%2==0:
        points[1:6]=points[0]+rng.normal(scale=0.03,size=(5,j,4))
        points[1:6]/=np.linalg.norm(points[1:6],axis=2,keepdims=True)
    dist=((points[:,None]-points[None,:])**2).sum(axis=-1)
    strengths=beta*np.linspace(0.75,1.25,j)
    theta=np.linspace(0.2,0.6,j)
    K=np.exp(-0.5*np.einsum('ije,e->ij',dist,strengths))
    Ks=np.exp(-0.5*np.einsum('ije,e->ij',dist,strengths*(1-theta)))
    factor=np.prod((1-theta)**-2)
    D=factor*K-Ks
    rel=np.linalg.eigvalsh(D)[0]/np.linalg.norm(D,2)
    assert rel>=-2e-12
    min_rel=min(min_rel,rel)
    p=rng.lognormal(mean=0,sigma=2,size=n); p/=p.sum()
    ratio=(p@Ks@p)/(p@K@p)
    assert 1-1e-12<=ratio<=factor*(1+1e-12)
    max_r=max(max_r,ratio)
    signed=rng.normal(size=n)*p
    assert signed@Ks@signed <= factor*(signed@K@signed)+1e-12
    deficit=np.sqrt(strengths)*(2-np.sqrt(np.maximum(0.,4-dist)))
    assert np.max(deficit-np.sqrt(strengths)*dist/2)<1e-9
    checks+=1
print('numerical matrix/prior/center comparisons:',checks)
print('minimum relative eigenvalue of comparison difference:',format(min_rel,'.8g'))
print('max observed anisotropic moment ratio:',format(max_r,'.8g'))

for q in (2,3,5,10,100):
    opposite=Q(1,1+q**4)
    assert opposite*Q(q)**2+(1-opposite)<=4
print('exact antipodal alignment controls:',5)

def mul(a,b):
    x,y,z,w=a; A,B,C,D=b
    return (x*A-y*B-z*C-w*D,x*B+y*A+z*D-w*C,x*C-y*D+z*A+w*B,x*D+y*C-z*B+w*A)
def inv(a): return (a[0],-a[1],-a[2],-a[3])
def hol(links):
    h=(1,0,0,0)
    for link in links: h=mul(h,link)
    return h
I=(1,0,0,0); minus=(-1,0,0,0)
orbits=[]
for sign in (I,minus):
    base=[I,I,I,sign]
    orbit=[]
    for tail in product(axes,repeat=3):
        g=[I,*tail]
        x=tuple(mul(mul(g[i],base[i]),inv(g[(i+1)%4])) for i in range(4))
        assert hol(x)==sign
        orbit.append(x)
    assert len(set(orbit))==512
    orbits.append(orbit)
assert len(set(orbits[0]) & set(orbits[1]))==0
min_d=100
for x,y in product(orbits[0],orbits[1]):
    d=sum((u-v)**2 for a,b in zip(x,y) for u,v in zip(a,b))
    assert d>=1
    min_d=min(min_d,d)
print('exact disjoint gauge-orbit pair distances:',len(orbits[0])*len(orbits[1]))
print('minimum squared distance on Q8 subgroup:',min_d)
```

Observed output:

    exact rational anisotropic alignment cases: 144
    max observed exact ratio: 1.9299311617890242
    numerical matrix/prior/center comparisons: 90
    minimum relative eigenvalue of comparison difference: 2.3312212e-11
    max observed anisotropic moment ratio: 1.6498966
    exact antipodal alignment controls: 5
    exact disjoint gauge-orbit pair distances: 262144
    minimum squared distance on Q8 subgroup: 4

The Q8 subgroup orbit-distance enumeration does not give the minimum distance for the continuous SU(2) orbits; the analytic product inequality proves the latter lower bound.

### Angular cancellation and Gaussian directional checks

```python
from fractions import Fraction as Q
from itertools import product
import numpy as np
from scipy.special import roots_hermitenorm

def mul(a,b):
    x,y,z,w=a; A,B,C,D=b
    return (x*A-y*B-z*C-w*D,x*B+y*A+z*D-w*C,x*C-y*D+z*A+w*B,x*D+y*C-z*B+w*A)
def hol(xs):
    h=(1,0,0,0)
    for x in xs:h=mul(h,x)
    return h[0]
def conj(x): return (x[0],-x[1],-x[2],-x[3])
axes=[tuple(Q(s*int(k==j)) for k in range(4)) for j in range(4) for s in (-1,1)]
U=axes+[(Q(1,2),)*4,(Q(3,5),Q(4,5),Q(0),Q(0)),(Q(5,13),Q(0),Q(12,13),Q(0))]
checks=0; maxratio=Q(0)
for ell,seed in product((4,6,8),range(256)):
    X=[];Y=[]
    for e in range(ell):
        x=U[(seed*3+e*5+seed*e)%len(U)];y=U[(seed*7+e*3+seed*e*2+1)%len(U)]
        if (seed+e)%3==0:x=conj(x);y=conj(y)
        X.append(x);Y.append(y)
    m=[tuple((u+v)/2 for u,v in zip(x,y)) for x,y in zip(X,Y)]
    d2=sum(sum((u-v)**2 for u,v in zip(x,y)) for x,y in zip(X,Y))
    diff=abs((hol(X)+hol(Y))/2-hol(m))
    bound=Q(ell-1,8)*d2
    assert diff<=bound
    if bound:maxratio=max(maxratio,diff/bound)
    checks+=1
print('exact signed quaternion midpoint cancellations:',checks)
print('maximum observed cancellation ratio:',float(maxratio))

x,w=roots_hermitenorm(16);w=w/np.sqrt(2*np.pi)
noise=np.array(list(product(x,repeat=4)))
weights=np.prod(np.array(list(product(w,repeat=4))),axis=1)
assert abs(weights.sum()-1)<1e-12
rng=np.random.default_rng(20261203)
quad=0
for r in (0.,0.5,1.,2.,3.,4.,8.,16.,32.,64.):
    z=noise.copy();z[:,0]+=r
    dirs=z/np.linalg.norm(z,axis=1)[:,None]
    a=weights@dirs
    assert np.max(np.abs(a[1:]))<1e-12 and abs(a[0])<=1+1e-12
    if r>0: assert 1-a[0]<=min(2,8/r**2)+1e-10
    quad+=1
print('Gaussian directional quadrature cases:',quad)

def npmul(a,b): return np.array(mul(a,b),dtype=float)
def nphol(xs):
    h=np.array([1.,0.,0.,0.])
    for v in xs:h=npmul(h,v)
    return h[0]
checks=0; maxratio=0.
for ell,beta,seed in product((4,6),(1.,4.,16.,64.),range(12)):
    X=rng.normal(size=(ell,4));X/=np.linalg.norm(X,axis=1)[:,None]
    Y=X+rng.normal(scale=(1 if seed%3==0 else 1/np.sqrt(beta)),size=(ell,4))
    Y/=np.linalg.norm(Y,axis=1)[:,None]
    if seed%5==0:Y[0]=-X[0]
    M=np.sqrt(beta)*(X+Y);rr=np.linalg.norm(M,axis=1);mhat=[];alph=[]
    for q,r in zip(M,rr):
        if r<1e-12:mhat.append(np.array([1.,0.,0.,0.]));alph.append(0.);continue
        mhat.append(q/r);z=noise.copy();z[:,0]+=r
        alph.append(float(weights@(z[:,0]/np.linalg.norm(z,axis=1))))
    bar=np.prod(alph)*nphol(mhat);sym=(nphol(X)+nphol(Y))/2
    d2=np.sum((X-Y)**2);bound=4*ell/beta+(ell+9)*d2/8
    assert abs(bar-sym)<=bound+1e-10
    maxratio=max(maxratio,abs(bar-sym)/bound)
    checks+=1
print('full directional loop quadrature comparisons:',checks)
print('maximum observed full comparison ratio:',format(maxratio,'.8g'))
```

Executed output (OPENBLAS_NUM_THREADS=1 for directional tests):

    exact signed quaternion midpoint cancellations: 768
    maximum observed cancellation ratio: 0.29914529914529914
    Gaussian directional quadrature cases: 10
    full directional loop quadrature comparisons: 96
    maximum observed full comparison ratio: 0.06819489

The directional quadrature and floating-point matrix comparisons are consistency tests, not certified numerical enclosures; the bounds are proved analytically.

## Disposition

The generic radial-mixture obstruction has been narrowed: conditional actual matched endpoints have a uniformly paid alignment moment, and the concurrent radial KL theorem remains the stronger SU(2) radial result. A contractible midpoint loop now has a quadratic bias comparison to the symmetric actual endpoint loop, and conditional reflected-source exponential comparison uses its true signed normalization. The gauge-invariant matched-kernel comparator proves that alignment plus the actual form of the seam convolution alone cannot deliver a uniform angular regression estimate. The decisive remaining question is actual interior Wilson source-to-loop response at physical separation, with an appropriate source norm and retained collective information. Do not keep optimizing general Gaussian estimates after this obstruction; pursue the true interior spatial-transfer or multiscale mechanism. Neither C nor D1, the required inverse stress moment, the dense physical family threshold nor the mass gap is established. Independent mathematical review is pending. Preserve concurrent research receipt/register, frozen manuscript, approved public app, operating guide, scheduler and main. Additive research only; no Phase 15 or publication.
