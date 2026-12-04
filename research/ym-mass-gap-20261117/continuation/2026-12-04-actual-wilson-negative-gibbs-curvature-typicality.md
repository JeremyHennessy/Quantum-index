# Actual Wilson negative Gibbs curvature persists alongside non-Abelian color screening

December 4, 2026 UTC. Track A / C,D1, falsification of a proposed comparison mechanism. Initial base `6d5eba8b0a284f5d315f13ca559a3ac8e446de03`, reconciled with concurrent `bb85d216df3d2776d43e2814e28656b284f6eeb1` and its [fundamental determinant neutral-source obstruction](2026-12-04-wilson-fundamental-determinant-neutral-source-obstruction.md). Instead of another auxiliary determinant estimate, ask whether the [actual adjoint connection-Laplacian coercivity](2026-12-04-actual-wilson-adjoint-covariant-green-screening.md) can be used to establish pointwise positive curvature of the original Wilson Gibbs diffusion. The answer is negative on the qualified logarithmic clock, even on typical original fields. This is about a pointwise curvature tensor of a diffusion on link configuration space, NOT its full spectral gap, a gauge-quotient curvature tensor, or the physical Hamiltonian. Classical background: Shen, Zhu and Zhu, [A stochastic analysis approach to lattice Yang–Mills at strong coupling](https://doi.org/10.1007/s00220-022-04609-1), [arXiv:2204.12737](https://arxiv.org/abs/2204.12737), establishes functional inequalities and decay in its stated strong-lattice-coupling regime through stochastic methods. We do not claim novelty for the Bakry–Émery criterion, the spherical conditional density or the finite graph packing argument. The additional observation here is an original-law quantitative count of negative curvature directions on growing fixed-physical pages and its coexistence with auxiliary color coercivity. No separate independent mathematical review or scientific-priority certification.

## 1. Exact original configuration-space tensor

Use the original four-dimensional homogeneous SU(2) Wilson action, with probability Haar on each link and

    V(U)=beta sum_p (1-W_p),     W_p=Re Tr(U_p)/2.

All spatial and temporal plaquettes are retained. Use nonaliasing periodic tori with spatial and temporal physical lengths bounded above and below by positive constants, and the compatibility and bounded log(2+beta)/N hypotheses of the [unshifted marked-action theorem](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times). Each link has six distinct incident faces. The configuration manifold is the product of unit-radius S³ factors; the sphere's Ricci tensor is 2g in this convention. We use its product metric, not an independently rescaled Lie algebra convention.

At link e, holding the other links fixed, the exact conditional law of U_e in unit quaternion coordinates is proportional to exp(beta U_e dot S_e), with S_e the sum of six unit oriented staple targets. Define

    s_e=|S_e|<=6,       Q_e=U_e dot S_e=sum_(p incident e) W_p.

The diagonal link block of the Hessian of V is exactly beta Q_e I_3: along a unit-speed geodesic each incident face's scalar trace has second derivative minus itself, also when the link enters inversely. The curvature tensor used in the weighted Bochner formula for the Gibbs diffusion with generator Delta-grad V dot grad is therefore

    R_W = Ric+Hess V,
    (R_W)_(e,e) = (2+beta Q_e) I_3.                      (1)

If two links occur together in no original plaquette, their off-diagonal Hessian block vanishes. The product Ricci tensor has no off-diagonal blocks. In particular a deterministic collection of such links yields a block-diagonal RESTRICTION of the quadratic form R_W, without implying that it is an invariant subspace of R_W as a matrix.

This is a different operator from the adjoint connection Laplacian. The latter acts on color vectors at lattice sites at fixed U. The tensor R_W acts on tangent vectors at link coordinates of the Gibbs configuration space and is the zeroth-order curvature term in its weighted Bochner identity. A pointwise positive lower bound on this tensor is a sufficient input for the classical Bakry–Émery method, not a necessary condition for a Poincare inequality. The full Witten Laplacian on one-forms also includes a nonnegative weighted derivative term and is not just R_W.

## 2. A large deterministic collection of conditionally independent baths

Fix any spatial orientation. Consider either all its links on one specified time slice (d=3 for the size of the candidate set), or its links on the entire spacetime lattice (d=4). Every candidate link shares a plaquette with at most six other parallel links. Greedy coloring or a maximal independent-set construction produces a deterministic collection I of m links of size at least one seventh of the candidate count, with no original plaquette using two selected links. Thus m is bounded above and below by positive page-dependent constants times a^(-d). This statement includes the genuine temporal plaquettes in the incidence count.

Let E retain all original links except I. Conditional on E the selected links have the product of their true one-link Wilson baths. Their staples are fixed by E. This is an exact conditional factorization; no independence of the retained staples or of different original configurations is presumed.

Call a bath field strong if s_e>=3. The event that a specified field is not strong forces

    sum_(p incident e) (1-W_p) = 6-Q_e >= 6-s_e > 3

in every possible completion. If fewer than m/2 fields are strong, the sum of the 6m distinct original marked plaquette prices is at least 3m/2. The unshifted marked-action theorem gives, for a sufficiently small fixed delta>0,

    E_W exp(delta beta sum_(all these faces) h_p) <= exp(C_B m).

Markov yields

    Pr_W(fewer than m/2 strong fields) <= exp(C_B m - 3 delta beta m/2)
                                        <= exp(-c beta m)             (2)

for all sufficiently large beta. The E-measurable event (2) concerns the actual retained data; the original sampled links are used only to bound its probability. No assumption that s_e is close to six uniformly over the lattice is made.

## 3. A lower probability of negative curvature in every strong bath

Fix eta in (0,1/4]. Given any strong bath, put b=beta s_e in [3 beta,6 beta] and x=U_e dot S_e/s_e. The axial probability density with respect to dx is proportional to exp(bx)sqrt(1-x²), x in [-1,1]. We use the interval

    -2 eta <= x <= -eta.

Its numerator in the probability-Haar normalization is at least (sqrt(3)/pi) eta exp(-2 eta b). The denominator Z(b) satisfies

    Z(b) = (2/pi) exp(b) integral_0^2 exp(-by)sqrt(y(2-y))dy
         <= sqrt(2/pi) exp(b) b^(-3/2),

by dropping the upper integration cutoff and replacing sqrt(2-y) by sqrt(2). The conditional interval probability is therefore bounded below by

    sqrt(3/(2pi)) eta b^(3/2) exp[-(1+2 eta)b]
      >= p_beta := eta beta^(3/2) exp[-6(1+2 eta)beta].    (3)

The last step uses b>=3 beta and b<=6 beta. This lower bound is conservative but explicit. It is uniform over all strong bath exteriors and never compares a tilted ensemble with the actual one.

On this interval Q_e=s_e x<=-3 eta. Hence (1) gives curvature at most 2-3 eta beta in every tangent direction supported on the single link. For beta>=4/(3 eta) this is at most -(3 eta/2) beta. Let J be the number of such successful links among strong baths in I. Given E, successes are independent Bernoulli events with probabilities at least p_beta, and on the good-field event at least m/2 trials occur. A multiplicative Chernoff lower-tail bound, applied to their true product conditional distribution, gives

    Pr_W(J < m p_beta/4) <= exp(-c beta m) + exp(-m p_beta/16).   (4)

For completeness, on at least m/2 trials the mean is >=m p_beta/2 and the usual half-mean tail is <=exp(-mean/8); it follows from exponential Markov and the product moment bound for independent Bernoulli variables. No unconditional product assumption has been used.

As no original plaquette meets two selected links, R_W restricted to the 3J-dimensional subspace of variations on successful links is at most (2-3 eta beta) times the identity. By the finite-dimensional min-max principle, the full pointwise curvature tensor has at least 3J eigenvalues at most 2-3 eta beta. The conclusion does not require vanishing of its cross-blocks with unselected links. It also does not assign independent eigenvectors of the full tensor to individual links; only the dimension of a negative trial subspace is asserted.

In particular, with probability at least one minus the right side of (4), the number of eigenvalues of R_W at most -(3 eta/2) beta is at least 3 floor(m p_beta/4). The event and eigenvalue count are gauge invariant, since gauge transformations act by isometries preserving V. This does NOT prove a curvature bound on the tangent space of the gauge quotient or on gradients of gauge-invariant functions. In particular projecting the trial subspace horizontally could alter the Hessian quadratic form. We do not use such a projection.

## 4. Coexistence on the qualifying logarithmic clock

Suppose beta tends to infinity and beta<=c_* log(1/a) on the stated compatible fixed-physical pages, with

    6(1+2 eta)c_* < d.

Then m p_beta >= c eta beta^(3/2) a^[-d+6(1+2 eta)c_*], which diverges at least as a positive power of 1/a. Both terms of (4) vanish faster than every fixed mesh power. Thus a growing count of genuinely negative Gibbs-curvature directions is typical even though each selected local event is rare.

The [previous pinned SU(2) convention calculation](2026-12-03-wilson-connected-strip-physical-endpoint-screening.md) identifies the conditional logarithmic slope 11/(3pi²) for the specified running witness, assuming its running comparison; it is not a new verification of that witness's continuum assumptions. Choose eta=1/20 and c_*=2/5, which is above 11/(3pi²) and satisfies the condition in both d=3 and d=4. The explicit lower count, up to fixed constants and integer rounding, is at least

    c beta^(3/2) a^(-9/25)   for a specified spatial slice's trial subspace,
    c beta^(3/2) a^(-34/25)  for a full spacetime trial subspace.

Each eigenvalue in the resulting count is <=-3 beta/40 for sufficiently fine pages. The full pointwise tensor is the same in both cases; the spatial slice case means directions supported on that slice, not the curvature of a marginal slice measure. The slice estimate can hold simultaneously on all original time slices by the union bound over O(a^(-1)) slices, because (4) has superpolynomially small failure probability. Counts from different slice arguments are not added without checking their mixed Hessian blocks.

On the other hand the [adjoint Green screening report](2026-12-04-actual-wilson-adjoint-covariant-green-screening.md) derives a high-probability floor c/log²(1/a) for the original-field dimensionless adjoint connection Laplacian on a slice or on the full lattice. The [subsequent growing-spin result](2026-12-04-actual-wilson-growing-spin-green-screening.md) has an independently checked extension to the admitted nontrivial spins. On the shared compatible pages, intersect the good transport event with (4); the union bound suffices, without independence. On that intersection:

    auxiliary color-transport floor > 0,
    pointwise Gibbs-curvature tensor has many eigenvalues of negative order beta.

For every prescribed fixed q>0, the intersection has probability >=1-C_q a^q on sufficiently fine pages, with the transport-floor constant allowed to depend on q. This is the sought counter-test to importing the auxiliary floor as pointwise positive Gibbs curvature. It uses the actual field ensemble, not an adversarial frozen exterior or a Gaussian model.

Neither a few unfavorable configurations nor this growing typical count rules out an integrated, weighted, gauge-quotient or source-restricted Bochner estimate. The actual positive one-form Witten operator may have compensation from the weighted derivative term. No conclusion of slow physical propagation, violation of a physical mass gap, or nonexistence of a continuum theory is implied. The missing useful step would need to control that compensation for the genuine scalar source, or establish its actual physical transfer bound without a global pointwise curvature hypothesis. Do not infer the original Gibbs diffusion's spectral gap from the site connection Laplacian.

## 5. Executed checks

Python 3.13.5, SciPy 1.17.0, standard-library exact fractions for algebra. The fixture independently checks quaternion geodesic second derivatives, actual periodic packing including temporal faces, exact conditional Bernoulli generating-function comparisons, and the axial probability lower bound by numerical integration in log coordinates. These are algebraic/geometry and numerical consistency tests, not simulations of the full Wilson ensemble or certified interval quadrature. The probability and curvature estimates are analytic and use the existing marked-action and frame theorems, rather than numerical estimates of rare-event frequencies.

```python
from itertools import product, combinations
from collections import Counter
from fractions import Fraction as F
from math import exp, sqrt, pi
import random
import scipy
from scipy.integrate import quad
import sys
rng=random.Random(20261204)
C=Counter()

def mul(a,b):
    w,x,y,z=a;W,X,Y,Z=b
    return (w*W-x*X-y*Y-z*Z,w*X+x*W+y*Z-z*Y,w*Y-x*Z+y*W+z*X,w*Z+x*Y-y*X+z*W)
def conj(a):return (a[0],-a[1],-a[2],-a[3])
I=(F(1),F(0),F(0),F(0))
Q=[]
for i,j in combinations(range(4),2):
    for s,t in product((-1,1),repeat=2):
        q=[F(0)]*4;q[i]=F(3*s,5);q[j]=F(4*t,5);Q.append(tuple(q))
for i,s in product(range(4),(-1,1)):
    q=[F(0)]*4;q[i]=F(s);Q.append(tuple(q))
for k in range(240):
    U=rng.choice(Q);A=rng.choice(Q);B=rng.choice(Q);Z=tuple(F(int(i==k%3+1)) for i in range(4));eps=(-1)**k
    first=mul(Z,U);second=mul(mul(Z,Z),U)
    if eps<0:U,first,second=map(conj,(U,first,second))
    P=mul(mul(A,U),B);P2=mul(mul(A,second),B)
    assert P2[0]==-P[0]
    V=tuple(F(rng.randint(-4,4)) for _ in range(3));Zv=(F(0),)+V
    G=mul(mul(Zv,Zv),rng.choice(Q))
    assert mul(Zv,Zv)==(-sum(x*x for x in V),F(0),F(0),F(0))
    C['exact quaternion geodesic Hessian']+=1

for sides in [(5,5,5,5),(5,6,7,5),(6,5,8,6),(8,8,6,6)]:
    vertices=list(product(*(range(n) for n in sides)))
    def sh(x,d):return tuple((z+(i==d))%sides[i] for i,z in enumerate(x))
    faces=[((x,i),(sh(x,i),j),(sh(x,j),i),(x,j)) for x in vertices for i,j in combinations(range(4),2)]
    for direction in range(3):
        for slice_only in (False,True):
            cand={(x,direction) for x in vertices if not slice_only or x[3]==0}
            graph={e:set() for e in cand};counts=Counter()
            for f in faces:
                hits=[e for e in f if e in cand]
                for e in hits:counts[e]+=1;graph[e].update(u for u in hits if u!=e)
            assert all(counts[e]==6 and len(graph[e])<=6 for e in cand)
            chosen=set();unseen=set(cand)
            while unseen:
                e=min(unseen);chosen.add(e);unseen.difference_update(graph[e]|{e})
            assert 7*len(chosen)>=len(cand)
            assert all(sum(e in chosen for e in f)<=1 for f in faces)
            C['exact independent-set geometries']+=1
            C['selected link incidence checks']+=len(chosen)

from math import comb
for m,p in product(range(2,41),(F(1,10),F(1,4),F(1,2))):
    g=(m+1)//2
    t=m*p/4
    cutoff=(t.numerator+t.denominator-1)//t.denominator-1
    actual=sum(F(comb(g,k))*p**k*(1-p)**(g-k) for k in range(min(g,cutoff)+1))
    if cutoff>=0:
        assert actual*F(1,2)**cutoff <= (1-p/2)**g
    C['exact binomial generating-function comparisons']+=1

for beta,ratio,eta in product((1,2,4,8,16,32,64,128),(3,4.5,6),(.01,.05,.2)):
    b=beta*ratio
    den=quad(lambda z: exp(-z)*sqrt(max(0.,z*(2-z/b))),0,2*b,epsabs=1e-11,epsrel=1e-10)[0]/b**1.5
    num=quad(lambda x:exp(b*(x+eta))*sqrt(1-x*x),-2*eta,-eta,epsabs=1e-13)[0]
    import math
    logp=math.log(num/den)-b*(1+eta)
    lower=math.log(eta)+1.5*math.log(beta)-6*beta*(1+2*eta)
    assert logp>=lower-1e-10
    C['numerical conditional Haar interval comparisons']+=1
eta=F(1,20);c=F(2,5)
assert F(3)-6*(1+2*eta)*c==F(9,25)
assert F(4)-6*(1+2*eta)*c==F(34,25)
C['exact clock margins']+=2
print('Python',sys.version.split()[0],'SciPy',scipy.__version__)
for k,v in C.items():print(k,v)
print('exact cases',sum(v for k,v in C.items() if not k.startswith('numerical')),'numerical cases',sum(v for k,v in C.items() if k.startswith('numerical')))
```

Observed output:

    Python 3.13.5 SciPy 1.17.0
    exact quaternion geodesic Hessian 240
    exact independent-set geometries 24
    selected link incidence checks 8235
    exact binomial generating-function comparisons 117
    numerical conditional Haar interval comparisons 72
    exact clock margins 2
    exact cases 8618 numerical cases 72

The listing omits only explanatory comments from the executed script. Counts include repeated algebraic and selected-link incidence comparisons, not independent experiments. The numerical comparisons confirm the conservative interval probability lower bound on the listed finite bath parameters, not the joint original-law large deviation. No independent mathematical referee of this derivation.

## Disposition

A pointwise curvature route to ambient scalar suppression is blocked even on typical original Wilson configurations with screened auxiliary color transport. At the qualified logarithmic clock, the pointwise configuration-space curvature tensor has a growing negative index with superpolynomially high probability. This is a falsification of a proposed simple comparison, not a new upper bound for separated native scalar covariance. The existing strong-coupling stochastic results are unaffected. A future integrated or gauge-invariant source-specific comparison must genuinely address the full weighted operator and the retained scalar response. The interacting normalized stress weight, critical inverse-5/2 moment, dense-family positive threshold and continuum construction remain open. Preserve the concurrent Calvin receipt, frozen manuscript, approved app, prior register and protected main. No Phase 15, publication, outreach or priority claim.
