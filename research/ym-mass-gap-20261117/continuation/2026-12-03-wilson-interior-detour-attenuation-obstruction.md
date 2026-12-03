# Interior Wilson detour replacement is not a uniform contraction: actual-law amplification and adjacent-update covariance

December 3, 2026 UTC. Track A / C,D1. Base `4dd702e7b22e7c2bf02c5dedfb7ff88b30127da3`. This investigates the precise next test in the existing research receipt, following the [interior staple moment hierarchy](2026-12-03-wilson-interior-staple-moment-elimination.md), [signed pivot Gram reduction](2026-12-03-actual-wilson-signed-pivot-gram.md), and [private exterior hinge construction](2026-12-03-actual-wilson-exterior-hinge-residual-lower.md). The single-link heat-bath and integration-by-parts identities are standard; no novelty claim. Two tempting spatial-iteration shortcuts are ruled out, one by an event of uniformly positive probability in the actual law, the other by an explicit actual conditional bath. Neither result concerns the bottom of the physical energy spectrum.

## 1. Exact contrast detours, not a deterministic contracting kernel

Use the original full periodic, nonaliasing four-dimensional SU(2) Wilson law at beta>=1. For regulator-uniform probability and moment assertions below use the compatible pages and bounded log(2+beta)/N budget of the [marked action theorem](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times). All plaquettes and the original action are retained. No gauge-fixed approximation or altered ensemble is used.

At a link e write U for its unit quaternion, z_l (l=1,...,m; m=6) for its oriented unit staple targets, S=sum z_l, s=|S|, R=m-s. Let G_e contain every original link except e. The exact conditional law is proportional to exp(beta U dot S) under probability Haar. Let r(b)=I_2(b)/I_1(b), r(0)=0. The conditional expectation of U is r(beta s) S/s for s>0, and zero for s=0.

Take two oriented alternative paths with unit quaternion transports t,t', both measurable in G_e and with the same endpoints/transformation law as U. In particular they may be distinct original staples. For the signed loop contrast and its detours put

    D(U)=beta U dot (t'-t),
    D_l=beta z_l dot (t'-t),       J=(1/m) sum_l D_l.

Each term is a difference of closed normalized fundamental loop traces times beta, with the appropriate inversions already incorporated into the paths. Direct conditional integration gives the exact identity

    E[D | G_e]=g_beta(s) J,
    g_beta(s)=m r(beta s)/s,       g_beta(0)=m beta/4.

The extension at zero follows from r'(0)=1/4 by Haar symmetry. The identity at zero holds since J=0 there. Gauge invariance of s,J and D is exact. If F is any integrable original signed source supported away from e, then E[F D]=E[F g_beta(s) J]. The original source's running normalization is unchanged.

This looks like an average of m loop detours with a gain g_beta(s). The gain is not a fixed scalar and need not be <=1. Even when a source is separated, pulling this coefficient outside a later conditional expectation is not licensed.

## 2. Rigorous non-attenuation in a genuine positive-probability Wilson event

For b>0 the SU(2) axial component x of the tilted Haar quaternion has density proportional to exp(bx)sqrt(1-x^2). Write y=1-x. Integrate the derivative of y^(3/2)(2-y)^(1/2) exp(-by) over [0,2]; both boundary terms vanish and the last integrand is integrable. This gives

    b E_b y = 3/2 - (1/2) E_b[y/(2-y)] <= 3/2.

Thus 1-r(b)<=3/(2b). Also integrating the derivative of exp(bx)(1-x^2)^(3/2) gives 3r(b)=b E_b(1-x^2), so r(b)/b<=1/3 for b>0 and g_beta(s)<=m beta/3 everywhere including zero.

For m=6 and 5<=s<=6,

    g_beta(s)-1 >= R/s - 9/(beta s^2).

In particular on {beta R>=2, R<=1},

    g_beta(s) >= 1+1/(30 beta).

This is an amplification relative to the exact equal-weight average J, not relative to the original random value D(U). It is incompatible with a uniform per-elimination gain at most one. The event is not confined to one prescribed exterior configuration.

To prove a uniform original-law probability lower bound, choose z_1 to be a staple containing a private parallel hinge link v, and z_2 any other distinct staple. As in the preceding private-hinge report, v is a link on the far parallel edge of one plaquette incident to e. On the nonaliasing lattice it appears in z_1 and in none of z_2,...,z_6. Given every other link (including e), varying v changes z_1 by a Haar isometry; its conditional law is exactly a vMF quaternion density of some concentration b_v in [0,6 beta]. The other target z_2 is fixed.

For any cap radius, the probability of a cap under the tilted density is greatest for a cap about the field direction. Indeed the superlevel sets of the density are caps about that direction; by layer cake the intersection of a cap of the given Haar volume with each superlevel set is no greater than the smaller of their volumes, attained for concentric caps. The centered cap probability is increasing in b_v, by the monotone likelihood ratio in x. Consequently at beta>=5, uniformly in the entire conditional exterior,

    Pr(beta |z_1-z_2|^2 >= 8 | all links except v)
      >= Pr_(b=6 beta)(1-x >= 4/beta) >= c_0 > 0.

For the last inequality integrate y in [4/beta,5/beta]. There sqrt(y(2-y))>=2/sqrt(beta), and exp(-6 beta y)>=exp(-30). The full radial normalizer is at most sqrt(2) Gamma(3/2) (6 beta)^(-3/2). One may take c_0=2*6^(3/2)*exp(-30)/(sqrt(2)*Gamma(3/2)). This is merely a sufficient positive constant, not a numerical estimate of typical event frequency.

The minimum sum of deficits of just two unit targets is 2-|z_1+z_2|. Hence for D_12=|z_1-z_2|^2,

    R=min_u sum_l (1-u dot z_l)
      >= 2-sqrt(4-D_12) >= D_12/4.

The preceding event thus implies beta R>=2. Meanwhile for every completion of e, R<=sum_l h_l(U), and the actual marked-action moment supplies E exp(delta beta sum_l h_l)<=C at some fixed delta>0. Markov gives Pr(R>1)<=C exp(-delta beta). Combining these facts yields for all sufficiently large beta (with a threshold depending on the uniform marked-action constants)

    Pr(beta R>=2, R<=1) >= c_0/2.

The bound is independent of the total volume on the qualifying pages. No claim is made that this asymptotic threshold is small or that the lower bound is physically large.

For the actual contrast t=z_1,t'=z_2, J=beta (sum_(l=3)^6 z_l) dot (z_2-z_1)/6. On s>=5 the four-target sum has norm at least 3. Conditional on the private hinge complement, J=0 then occurs only on a nontrivial linear level set in S^3, of Haar measure zero. Thus the gain inequality concerns a nonzero detour average almost surely on the indicated event. At aligned targets s=6 the gain is r(6 beta)<1; that observation alone also does not decide the full average. This proves neither an averaged gain above one nor a lower bound on the long-distance signed source response.

## 3. What is still paid: the fixed local replacement error

Let A=beta sum_l h_l and restrict now to t,t' among the original six staples. The earlier staple Gram inequalities imply |J|<=2 A (equivalently use the sum of nonnegative pairwise target deficits and K<=2m A). On s>=5,

    |g_beta(s)-1| <= R/5 + 9/(25 beta).

For s<5 use g_beta(s)<=2 beta and the actual exponential bound on R>1. The uniform marked-action moment thus gives for every FIXED p>=1

    ||g_beta(s)-1||_(L^p(original)) <= C_p/beta,
    ||(g_beta(s)-1) J||_2 <= C/beta.

Here Holder uses fixed fourth moments of A and of the gain error. No pointwise bound on the full physical source or growth of the local moment order is assumed.

If a centered real gauge-invariant complete source F is supported on the other open reflection half from the tested star, with all local test dependencies and source stencils separated as in the interior hierarchy, let C_F=E[F theta F]>=0 be its actual reflected budget. The reflection-positive Cauchy-Schwarz inequality and the exact conditional identity give

    |E[F D]-E[F J]| <= C sqrt(C_F)/beta.

This is an equivalent fixed-order leading replacement bound to the previous Gram method, now with the exact random gain exposed. It is useful for a fixed local test, but not a spatial contraction. At logarithmic running beta and O(a^(-1)) successive steps through a physical distance, the naive sum of O(1/beta) errors is not small even before allowing detour support growth. Higher fixed inverse powers of beta do not correct that scaling.

## 4. A genuine adjacent-update covariance of order 1/beta

The obstruction to simply replacing random gains by averaged gains can be seen in an explicit original Wilson conditional fixture. Fix all links except the private hinge v to the identity quaternion, including e. This is an admissible prescribed exterior for the exact Wilson bath of v, not an assertion of positive probability of precisely the identity configuration. All six staples of v are then identity and its density is proportional to exp(6 beta x), x=Re v. In the original pivot star, z_1=v or v^(-1), z_2=...=z_6=1, so

    y=beta(1-x),   s=sqrt(36-10y/beta) in [4,6],
    J=(2/3)y,     G=g_beta(s).

The conditional law of y on [0,2 beta] has density proportional to exp(-6 y) sqrt(y(2-y/beta)). By dominated convergence, its fixed moments converge to those of a Gamma random variable of shape 3/2 and rate 6. The same radial scaling in the single-link density gives b(1-r(b))->3/2 as b->infinity (rescale b(1-x) and apply dominated convergence to the normalized radial integral). For fixed y,

    beta(G-1) = beta(6-s)/s - 6 beta(1-r(beta s))/s
             -> (5/36)y - 1/4.

The first term equals 10y/[s(6+s)], and the second is uniformly bounded by 9/s^2; therefore beta(G-1) is bounded by a constant times 1+y throughout the support. The covariance limit follows by dominated convergence with the exact rescaled density:

    lim_(beta->infinity) beta Cov_v(G,J)
      = (5/36)(2/3) Var(Gamma(3/2,rate=6))
      = (5/36)(2/3)(1/24)
      = 5/1296 > 0.

In particular the error from replacing E_v[G J] by E_v[G] E_v[J] has a nonzero leading coefficient at order 1/beta. This is an adjacent (plaquette-sharing) conditional update of actual compact Wilson variables at a specified exterior. It does not commute with eliminating e, and no conditional independence of these neighboring links is available. At each sufficiently large fixed beta continuity in the prescribed exterior gives nearby admissible exteriors with nonzero defect. No regulator-uniform probability of that neighborhood or ambient covariance lower bound is claimed. The fixed exterior is not used to estimate the complete stress source's physical response.

## 5. Executed verification

The Python fixture below was executed locally with Python 3, NumPy, SciPy, OPENBLAS_NUM_THREADS=1. It tests exact quaternion identities, numerical Bessel comparisons and numerical single-hinge integration. The latter uses the scaled variable y and truncates its numerical integral at min(2 beta,25); this is a numerical consistency test, not an interval-certified tail evaluation. The analytic covariance limit above does not require truncation. None of these checks simulates the full lattice or constitutes an independent mathematical referee.

```python
from fractions import Fraction as Q
from itertools import product
import numpy as np
from scipy.special import ive, roots_jacobi
from scipy.integrate import quad

# Exact dot products for unit quaternion staples: contrast and pair roughness.
U=[tuple(Q(s*int(i==j)) for i in range(4)) for j in range(4) for s in (-1,1)]
U += [(Q(3,5),Q(4,5),Q(0),Q(0)),(Q(1,2),)*4,(Q(5,13),Q(0),Q(12,13),Q(0))]
def dot(a,b): return sum(x*y for x,y in zip(a,b))
exact=0
for seed,i,j in product(range(60),range(6),range(6)):
    z=[U[(seed*7+k*k+3*k+seed*k)%len(U)] for k in range(6)]
    assert all(dot(v,v)==1 for v in z)
    S=[sum(v[k] for v in z) for k in range(4)]
    D=2*(1-dot(z[i],z[j]))
    H=sum(dot(v,z[j])-dot(v,z[i]) for v in z)
    assert H==dot(S,[a-b for a,b in zip(z[j],z[i])])
    # R>=D/4 iff s<=6-D/4; square the latter without radicals.
    assert dot(S,S)<=(6-D/4)**2
    exact+=1
print('exact quaternion detour/roughness cases',exact)
# Analytic coefficient and radial tail sanity checks, not certified intervals.
nodes,weights=roots_jacobi(384,.5,.5)
def r(t):
    t=np.asarray(t)
    return np.divide(ive(2,t),ive(1,t),out=np.zeros_like(t,dtype=float),where=t>0)
num=0; min_gain=np.inf
for beta,R in product([8.,16.,32.,64.,128.,256.,512.,1024.],np.linspace(0,1,129)):
    s=6-R; g=6*r(beta*s)/s
    assert g>0
    assert r(beta*s)>=1-3/(2*beta*s)-1e-13
    if beta*R>=2:
        assert g>=1+1/(30*beta)-1e-13
        min_gain=min(min_gain,beta*(g-1))
    num+=1
print('numerical Bessel/attenuation comparisons',num,'minimum scaled gain on selected grid',format(min_gain,'.10g'))
# Private hinge with all other links I: x scalar part; exact conditional density exp(6 beta x).
# Use y=beta(1-x), scaled density exp(-6y)*sqrt(y(2-y/beta)).
# Integrate on [0,min(2 beta,25)] for numerical stability. Tail beyond 25 is negligible numerically, not certified.
def hinge(beta):
    top=min(2*beta,25.)
    def w(y): return np.exp(-6*y)*np.sqrt(max(0.,y*(2-y/beta)))
    def gp(y):
        s=np.sqrt(36-10*y/beta)
        return beta*(6*float(r(beta*s))/s-1)
    def integ(f, tol): return quad(lambda y:w(y)*f(y),0,top,epsabs=tol,epsrel=tol,limit=200)[0]
    def eval(tol):
        z=integ(lambda y:1.,tol); A=integ(gp,tol)/z; B=integ(lambda y:2*y/3,tol)/z
        C=integ(lambda y:gp(y)*2*y/3,tol)/z
        return C-A*B
    return eval(1e-11),eval(1e-9)
limit=5/1296
print('private-hinge beta*cov limit',format(limit,'.12g'))
for beta in (16.,32.,64.,128.,256.,512.,1024.,2048.):
    hi,lo=hinge(beta)
    assert hi>0 and abs(hi-lo)<1e-8
    print('beta',int(beta),'scaled covariance',format(hi,'.12g'),'refinement difference',format(abs(hi-lo),'.4g'))
assert abs(hinge(2048)[0]-limit)<1e-5
print('8 hinge comparisons passed')
```

Actual output:

    exact quaternion detour/roughness cases 2160
    numerical Bessel/attenuation comparisons 1032 minimum scaled gain on selected grid 0.07712689295
    private-hinge beta*cov limit 0.00385802469136
    beta 16 scaled covariance 0.00375847478119 refinement difference 1.095e-13
    beta 32 scaled covariance 0.00380843829465 refinement difference 1.098e-13
    beta 64 scaled covariance 0.00383327870753 refinement difference 1.096e-13
    beta 128 scaled covariance 0.00384566351138 refinement difference 1.115e-13
    beta 256 scaled covariance 0.00385184705533 refinement difference 1.072e-13
    beta 512 scaled covariance 0.00385493661195 refinement difference 1.089e-13
    beta 1024 scaled covariance 0.00385648083634 refinement difference 1.237e-13
    beta 2048 scaled covariance 0.00385725281002 refinement difference 1.304e-13
    8 hinge comparisons passed

## Disposition and research decision

Falsified the uniform local gain-contraction shortcut on an actual positive-probability Wilson event and identified a leading adjacent-update coefficient covariance on a genuine conditional bath. The earlier exact finite-depth local reductions remain valid; these are restrictions on how they can be iterated. No conclusion that actual separated physical responses amplify, no uniform-in-mesh neutral propagation estimate, no inverse moment or mass gap.

Stop optimizing independent one-link attenuation or replacing random detour gains by their means. A genuinely different useful test is a block conditional-mean comparison across a finite PHYSICAL slab, using actual interior transfer or a controlled multiscale mechanism and an original reflected source budget. It must retain the coherent relative loops and account for overlapping update coefficients rather than assuming their independence. If a proposed bound just presupposes spatial mixing, do not count it as progress. Preserve the concurrent manuscript research, existing authoritative receipt/register, frozen manuscript, approved production, operating guide, scheduler and main. This additive report awaits independent internal review. No Phase 15, publication, outreach, or priority certification.
