# Source-local Gaussian midpoint regression on the full Wilson seam

December 3, 2026 UTC. Track A / C,D1. Base `376e4207044fd40ea4d5f8c6397ccded6e190822`. This follows the [filled seam convolution](2026-12-03-full-planar-seam-gauge-convolution-tail.md), [local-score and spectator obstruction](2026-12-03-full-seam-local-scores-and-spectator-obstruction.md) and [matched winding sector](2026-12-03-full-seam-matched-center-and-winding-gram.md). It uses the previously established positive Gaussian split of the compact Wilson kernel, and the classical variance decomposition for Gaussian mixtures (see [Chafaï–Malrieu, 2010](https://www.numdam.org/item/AIHPB_2010__46_1_72_0/) and [Schlichting, 2019](https://doi.org/10.3390/e21010089)). No priority claim for these standard methods. The result is a local conditional regression upper estimate and an obstruction to making it uniform from the latent noise alone, not an infrared decay theorem.

## 1. Actual filled boundary, with an exact positive midpoint

Use the actual homogeneous finite-regulator mirrored spatial split, including both disjoint seams of a periodic split, all crossing plaquettes, all interior Wilson interactions, and the complete original period. Each boundary graph edge e corresponds to a crossing plaquette, with left and right tangent links L_e,R_e. Use probability Haar and quaternion scalar product. Integrate the actual crossing connector gauge variables as in the filled-seam report.

Introduce independent Haar vertex frames alpha and gamma on the two matched boundary graphs and a standard Gaussian z_e in R^4 for each boundary edge. Define X_e=(alpha.L)_e and Y_e=(gamma.R)_e, both unit quaternions; the product measure is the two actual isolated half-path laws, both Haar-frame laws, and the product standard Gaussian measure. Put b=sqrt(beta) and q(z,u)=exp(-beta+b z dot u). The identity

    integral q(z,u)q(z,v) dGaussian(z) = exp[-beta(1-u dot v)]

is exact. Thus tilting the product measure by the two positive half factors product_e q(z_e,X_e) and product_e q(z_e,Y_e) and normalizing gives an augmented probability whose physical internal marginal is exactly the original filled Wilson marginal. Integrating z gives the full plaquette factors; integrating the common gauge frame leaves precisely the Haar relative crossing frame. The extra frame variables have not fixed a periodic holonomy or changed the original Gauss integration. Scalar single-plaquette normalizers can equally be included and cancel in the final probability.

Let F be the real bounded finite-regulator complete signed source confined to the interior of a half, with reflected source F' on the other side. Its physical normalization is fixed. Conditional on Z=(z_e), the two complete half histories and frames are independent and have identical conditional laws. Write

    g(Z)=E[F | Z]=E[F' | Z],      m=E_full F,
    C=Cov_full(F,F')=Var_Z(g).

The midpoint probability density relative to product Gaussian is proportional to H(Z)^2, where H(Z) is the actual single-half expectation of product q, including its independent Haar frame. This is the true augmented marginal; it is generally not a product Gaussian. Under simultaneous boundary gauge transformations of Z the scalar g is invariant, and its quaternion gradient is covariant. The latent variables are not identified with the raw physical cuts.

Let J be a chosen finite patch of boundary edges, j=|J|, and define

    V_J=E Var(g | Z_(J^c)).
    C=V_J+Var(E[g | Z_(J^c)]).

This is the exact contribution of the selected patch beyond its retained complement. If the original half law and interface split into an active factor and an independent spectator factor, with F wholly active, the Gaussian posterior factorizes and g depends only on the active latent variables. A spectator-only patch has V_J=0 regardless of its size or partition factor. Unlike the global support coefficients in the previous report, this residual cannot become small solely because of adding independent spectators. A patch that omits an interacting coherent source variable can still have a small residual while the retained term is large.

## 2. Local source response: exact conditional covariance and original-law product

At finite regulator differentiation of the finite positive half integrals is legitimate for bounded F; all endpoints have unit norm. Exact differentiation of the normalized half posterior gives

    grad_(z_e) g = b c_e(Z),
    c_e(Z)=Cov(F,X_e | Z) (a real four-vector).

Define the nonnegative response R_e=E ||c_e(Z)||^2. Conditional independence of the two identical half histories yields the original augmented-law identity

    R_e=E[(F-g(Z))(F'-g(Z)) (X_e dot Y_e)].

This equality holds even though the displayed integrand has either sign. X_e dot Y_e is the actual crossing plaquette scalar in the relative frame. The conditional mean subtraction is essential: replacing g(Z) by m gives a different expression that can retain background response. R_e vanishes exactly in a truly independent spectator factor because the conditional covariance does. No new physical source normalization, altered Wilson action, global label count or coincident-source uniform bound is used.

For a contractible loop gamma contained in J define L_gamma(Z) as the normalized fundamental trace of the ordered product of the unit directions z_e/|z_e|, with the correct edge orientations. The zero-radius event has probability zero. This statistic is real, bounded by one and gauge invariant in the augmented variables. Put delta L=L_gamma-E[L_gamma | Z_(J^c)]. Then

    |E[(F-m) delta L]|^2
      = |E[(g-E[g|Z_(J^c)]) delta L]|^2
      <= V_J E Var(L_gamma | Z_(J^c)).

This is a source-local contractible-loop response with the actual marginal and conditional centering. It is not the same as the earlier global b_4 or a claim of completeness of loop statistics. It bounds a specified response once V_J is paid.

## 3. A local upper bound from the actual Gaussian mixture

Conditional on the two complete half histories and frames, the independent latent z_e have law N(b(X_e+Y_e), I_4). Hence conditional on Z_(J^c), the actual Z_J law is a mixture of standard-covariance Gaussians with means M_J=b(X_e+Y_e)_(e in J) in R^(4j). The mixing law is the true posterior over the original endpoint variables, not a chosen independent distribution. Its mean support has diameter at most D=4 sqrt(beta j).

For any mixture mu=int N(u,I) dnu(u) with mean support diameter D, and suitable real differentiable f, the following direct bound suffices:

    Var_mu(f) <= [1+(D^2/2) exp(D^2/8)] int |grad f|^2 dmu.

Proof: apply the standard unit-Gaussian Poincare inequality to each component in the variance decomposition. For the between-component variance, write fbar(u)=E_(N(u,I))f. Use

    Var_nu fbar = (1/2) int (fbar(u)-fbar(v))^2 dnu(u)dnu(v),
    (fbar(u)-fbar(v))^2 <= |u-v|^2 int_0^1 E_(N(u_t,I)) |grad f|^2 dt,

where u_t=(1-t)u+t v, by the derivative along the translation and Cauchy–Schwarz. The Gaussian densities satisfy the exact relation

    phi_(u_t)=phi_u^(1-t) phi_v^t exp[t(1-t)|u-v|^2/2]
             <= exp(D^2/8)[(1-t)phi_u+t phi_v].

Integrating gives the displayed constant. For fixed finite-regulator bounded F, g and its gradient are bounded, so differentiation and the mixture integrations apply directly. General Sobolev formulations follow by the usual approximation and are not required here. One may keep the actual conditional essential diameter instead of its universal upper bound; no estimate of that smaller diameter is presumed.

Applying the inequality conditionally to g(Z) with Z_(J^c) fixed, and integrating under the ORIGINAL augmented law, proves

    V_J <= [1+8 beta j exp(2 beta j)] beta sum_(e in J) R_e.

The empty patch has zero residual. The bound contains no dependence on the total number of seam edges except the actual selected responses. For a fixed four-edge loop patch the coefficient grows exponentially in beta, but is polynomial in 1/a if beta=O(log(1/a)). The bound does not guarantee any useful positive mesh power: the source response must pay this factor. It cannot be extended to a growing physical patch by claiming the factor stays fixed.

A more informative exact split avoids paying this crude factor on the genuine Gaussian-noise term. Retain M_J, the actual conditional mean vector determined by the two half histories and frames; conditional on (Z_(J^c),M_J), Z_J is exactly N(M_J,I). With fbar_J(z_out,M)=E_(N(M,I))[g(z_out,Z_J)],

    V_J =
        E Var(g | Z_(J^c),M_J)
        + E Var(fbar_J(Z_(J^c),M_J) | Z_(J^c)).
    First term <= beta sum_(e in J) R_e.

The second term is the variance of source regression against the actual posterior mixture centers, and is not controlled by the first inequality without additional input. This precisely identifies the coherent information that remains after the local independent Gaussian noise has been paid. It is not justified to replace that mixture by one center or to assume its support diameter is small.

## 4. Adversarial controls: why local Gaussian noise cannot suffice

The dependence on the mixing law is real even for radial observables. Consider in R^4 the equal mixture of N(0,I) and the uniform-direction mixture of N(R omega,I), |omega|=1, with R=2 sqrt(beta). These mean vectors lie within the allowed one-edge radius bound. This is an auxiliary rotationally invariant Gaussian-mixture comparator, not a claimed conditional distribution in the actual mirrored Wilson law.

For R>2 let f(z)=clip(|z|-R/2,-1,1). Set s=R/2-1>0 and T=(1+s^2/2)exp(-s^2/2), the exact standard four-dimensional Gaussian norm tail at s. The first component has f=-1 with probability at least 1-T; the second has f=+1 with probability at least 1-T by reverse triangle. The gradient is supported in the annulus R/2-1<|z|<R/2+1, with norm at most one. In either component the probability of this annulus is at most T. Two independent draws of the mixture therefore give

    Var(f) >= (1-T)^2,
    E|grad f|^2 <= T.

For large beta the ratio grows at least exponentially in beta with leading logarithmic rate beta/2. In particular a coupling-independent or polynomial-in-beta Poincare bound for *all* mixtures allowed by the mean-radius constraint is false even for gauge-invariant radial test functions. This does not establish failure for the actual g or for actual Wilson posterior mixtures; it shows why their structure must be used.

A separate finite two-coordinate obstruction: let two signs X,Y be marginally uniform with P(X=Y)=1-epsilon and P(X=-Y)=epsilon, 0<epsilon<1/2, and g=X. The joint distribution is strictly positive. Then Var(g)=1 but E Var(g|Y)=4epsilon(1-epsilon) and E Var(g|X)=0. Thus a sum of single-coordinate conditional residuals need not dominate the full variance with a uniform factor, even in a finite positive law. The analogous interacting approximate tensorization or a multiscale retained-mean estimate is an additional obligation; it cannot be inferred from local patch estimates or spectator cancellation. This is not a counterexample to a proved Wilson-specific estimate.

## 5. Executed reproducibility checks

Python 3 standard library exact rational arithmetic for the conditional replica identity on finite posterior laws with rational unit quaternions. SciPy/NumPy tensor Gauss–Hermite quadrature for a finite-state two-edge Gaussian-split comparator. The latter is explicitly numerical, not interval-certified, not a 4D Wilson calculation. The actual analytic inequalities above do not depend on the numerical tolerances. Executed script:

```python
from fractions import Fraction as Q
from itertools import product
import numpy as np
from scipy.special import logsumexp
from scipy.special import roots_hermitenorm
from scipy.stats import ncx2, chi2

exact=0
for seed in range(32):
    p=[Q(1+(seed+3)*(i+2)%11) for i in range(4)]
    p=[x/sum(p) for x in p]
    F=[Q((seed*3+i*i+2*i*seed)%17-8,5) for i in range(4)]
    m=sum(x*y for x,y in zip(p,F))
    U=[(Q(1),Q(0),Q(0),Q(0)),(Q(0),Q(1),Q(0),Q(0)),
       (Q(3,5),Q(0),Q(4,5),Q(0)),
       (Q(-1,2),Q(1,2),Q(1,2),Q(1,2))]
    for shift in range(4):
        X=U[shift:]+U[:shift]
        c=[sum(p[i]*(F[i]-m)*X[i][d] for i in range(4)) for d in range(4)]
        sq=sum(x*x for x in c)
        replica=sum(p[i]*p[j]*(F[i]-m)*(F[j]-m)*
                    sum(x*y for x,y in zip(X[i],X[j]))
                    for i,j in product(range(4),repeat=2))
        assert sq==replica>=0
        exact+=1
print('Exact posterior replica identities:',exact)

spins=np.array(list(product([-1.,1.],repeat=2)))
def fixture(seed,beta,n):
    prior=np.array([1+(seed+3)*(i+2)%11 for i in range(4)],float)
    prior/=prior.sum()
    f=np.array([(seed*3+i*i+2*i*seed)%17-8 for i in range(4)],float)/5
    b=np.sqrt(beta)
    w=prior[:,None]*prior[None,:]*np.exp(beta*(spins@spins.T))
    w/=w.sum()
    means=(b*(spins[:,None,:]+spins[None,:,:])).reshape(-1,2)
    weight=w.ravel()
    x,gh=roots_hermitenorm(n); gh/=np.sqrt(2*np.pi)
    noise=np.array(list(product(x,repeat=2)))
    qw=np.outer(gh,gh).ravel()
    def posterior(z):
        logits=np.log(prior)+b*z@spins.T
        p=np.exp(logits-logsumexp(logits,axis=1,keepdims=True))
        g=p@f
        mean_u=p@spins
        grad=b*((p*f)@spins-g[:,None]*mean_u)
        return p,g,grad
    z=(means[:,None,:]+noise[None,:,:]).reshape(-1,2)
    wz=(weight[:,None]*qw[None,:]).ravel()
    p,g,grad=posterior(z)
    m=np.sum(w*f[:,None])
    c=np.sum(w*(f[:,None]-m)*(f[None,:]-m))
    cov=np.sum(wz*(g-m)**2)
    z2=z[:,1]
    lp=np.log(weight)[None,:]-(z2[:,None]-means[None,:,1])**2/2
    wm=np.exp(lp-logsumexp(lp,axis=1,keepdims=True))
    G=np.zeros(len(z2))
    for mu in np.unique(means[:,0]):
        marginal=wm[:,means[:,0]==mu].sum(axis=1)
        zz=np.column_stack([np.tile(mu+x,len(z2)),np.repeat(z2,n)])
        _,gg,_=posterior(zz)
        G+=marginal*(gg.reshape(len(z2),n)@gh)
    res=np.sum(wz*(g-G)**2)
    grad1=np.sum(wz*grad[:,0]**2)
    rep=np.sum(wz*beta*np.sum(p*(f-g[:,None])*spins[None,:,0],axis=1)**2)
    coarse=np.sum(wz*(G-m)**2)
    bound=(1+8*beta*np.exp(2*beta))*grad1
    return np.array([cov-c,res+coarse-c,grad1-rep,res,bound,grad1])

num=0; max_ident=0.; max_refine=0.
for seed,beta in product(range(3),[.25,1.,2.]):
    low=fixture(seed,beta,16); high=fixture(seed,beta,24)
    err=max(abs(high[:3])); ref=np.max(abs(high[:4]-low[:4]))
    max_ident=max(max_ident,err);max_refine=max(max_refine,ref)
    assert err<2e-3, (seed,beta,high)
    assert high[3]>=-1e-10 and high[3]<=high[4]+1e-9, high
    num+=1
print('Gaussian-mixture quadrature cases:',num)
print('Maximum absolute identity residual (24-node quadrature):',f'{max_ident:.6g}')
print('Maximum refinement difference (16 vs 24 nodes):',f'{max_refine:.6g}')

for beta in [16.,32.,64.,128.]:
    R=2*np.sqrt(beta); lo=R/2-1;hi=R/2+1
    def interval(df):return df.cdf(hi**2)-df.cdf(lo**2)
    p=.5*(interval(chi2(4))+interval(ncx2(4,R*R)))
    tail=(1+lo*lo/2)*np.exp(-lo*lo/2)
    assert p<=tail+1e-13
    print('radial comparator beta',int(beta),'annulus probability',f'{p:.6g}',
          'upper tail',f'{tail:.6g}',
          'Poincare lower certificate',f'{(1-tail)**2/tail:.6g}')
```

Observed execution output:

    Exact posterior replica identities: 128
    Gaussian-mixture quadrature cases: 9
    Maximum absolute identity residual (24-node quadrature): 1.80069e-05
    Maximum refinement difference (16 vs 24 nodes): 5.32273e-05
    radial comparator beta 16 annulus probability 0.0308274 upper tail 0.0610995 Poincare lower certificate 14.4279
    radial comparator beta 32 annulus probability 0.000116038 upper tail 0.000231392 Poincare lower certificate 4319.67
    radial comparator beta 64 annulus probability 2.92204e-10 upper tail 5.83882e-10 Poincare lower certificate 1.71267e+09
    radial comparator beta 128 annulus probability 6.05278e-26 upper tail 4.31893e-22 Poincare lower certificate 2.31539e+21

Annulus probabilities are floating-point CDF differences and can suffer cancellation at large beta; the analytic Gaussian tail upper and derived lower certificate, not those numerical probabilities, establish the obstruction. The quadrature gradient check is the same analytic conditional-covariance expression in two evaluation forms; the 128 rational posterior checks independently exercise the replica algebra. None is external mathematical verification or numerical continuum evidence.

## Disposition

Source-local conditional variance, exact local quaternion response in the original augmented law, and a finite-patch upper estimate with explicit beta and patch-size cost. The two-radius countermodel and correlated-coordinate control prohibit a claim of uniform physical decay from local Gaussian noise or summing local residuals. The genuine retained mixture-center response is the next obligation: exploit the actual interacting posterior at fixed physical separation, rather than improving generic mixture constants. Need the physically normalized source responses, a source-specific control of the retained-center term, and ordered continuum/volume passage. No D1 closure, physical threshold, scientific priority or mass-gap claim. This additive note is not independently reviewed; preserve Calvin's receipt/register, frozen manuscript, approved application, operating guide, scheduler and main.
