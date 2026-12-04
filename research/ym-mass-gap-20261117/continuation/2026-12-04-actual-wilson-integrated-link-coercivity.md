# Integrated Wilson link coercivity and the exact gauge-orbit cancellation of its diagonal gain

December 4, 2026 UTC. Track A / C,D1. Initial base `04d40f31fd5b8409afc41dc59dc166d05171f68c`. This follows the [negative Gibbs-curvature typicality result](2026-12-04-actual-wilson-negative-gibbs-curvature-typicality.md). Instead of requiring the pointwise Bakry–Émery curvature tensor to be positive, we pay its diagonal link blocks by part of the true weighted derivative term. A completed-square identity gives uniform integrated coercivity of order beta times the staple length, retaining one third of the same-link derivative. This is an integrated estimate in the ORIGINAL Wilson ensemble, not a new probability model or a physical mass gap. Its full interaction extension is not automatic: we exhibit exact gauge-orbit cancellation of the order-beta diagonal gain in the full one-form quadratic form. No claim of publication originality or independent mathematical referee. Classical background: the weighted Bochner and Witten one-form identities; Li, Ma and Zhang, [On the spectral gap of Boltzmann measures on the unit sphere (2021)](https://doi.org/10.1016/j.spl.2020.108963), gives two-sided estimates for spherical exponential tilts and sharp one-dimensional estimates. The present calculation is a direct completed-square bound for the one-form block of this particular S³ bath, with residual derivative budget and its embedding in the interacting Wilson form. We have not exhausted the prior art on sharper spherical spectral-gap or one-form estimates.

## 1. Original probability and pointwise curvature

Work on a finite nonaliasing four-dimensional periodic SU(2) Wilson lattice, all spatial and temporal plaquettes present, probability Haar on each link. Use the product unit-radius S³ metric and action

    V=beta sum_p (1-W_p),   W_p=Re Tr(U_p)/2,
    d mu=exp(-V) d Haar / Z.

The weighted scalar generator is L=Delta-grad V dot grad with diffusion coefficient one, NOT the physical transfer Hamiltonian. Identify real one-forms with tangent vector fields w by the product metric. Its weighted Hodge one-form quadratic form is

    H[w] = ||d omega||²_mu + ||delta_mu omega||²_mu
         = E_mu [sum_(e,f) |nabla_f w_e|² + <(Ric+Hess V)w,w>].

Here omega=w^flat, delta_mu is the adjoint of d in the genuine original measure, and all derivatives and norms use this metric. The identity is the standard integrated Bochner formula; it includes the complete mixed-link Hessian. On smooth fields it is exact on the compact manifold; the form extends by closure. H is nonnegative irrespective of the sign of the pointwise curvature.

At a link e condition on all other links. Its six original oriented staples sum to S_e. Write s=|S_e|, b=beta s (0<=b<=6 beta), and x=U_e dot S_e/s for s>0. Then Q_e=U_e dot S_e=s x, and the original conditional measure is the axial probability

    d nu_b = exp(b x) d Haar / Z_b.

When s=0 take any fixed unit pole and b=0. The diagonal link curvature block is (2+beta Q_e)I=(2+b x)I, by the Ricci tensor of unit S³ and the exact geodesic second derivative of each incident plaquette. No alignment or Gaussian assumption is needed. The problem is that 2+b x is negative on a substantial range when b is large. The preceding report quantifies how such directions occur in the actual full ensemble on the pinned logarithmic clock.

## 2. Pay the negative diagonal by an exact weighted square

For any smooth real tangent vector field w on this single conditional sphere (or a section of a metric bundle with a metric connection in the link variable), define

    alpha(x)=(1-x)/2,
    X=b alpha(x) grad x,
    y=1-x².

The gradient of x has squared norm y and Delta x=-3x. The weighted divergence is div_(nu_b) X=div X+b grad x dot X, so that

    div_(nu_b) X = -3 b alpha x + b alpha' y + b² alpha y,
    |X|² = b² alpha² y.

Metric compatibility gives the exact integration-by-parts identity

    integral |nabla w|² d nu_b
      = integral |nabla w+X tensor w|² d nu_b
         + integral [div_(nu_b) X-|X|²] |w|² d nu_b.

All terms are smooth in the variable being integrated, including at the poles; there is no boundary contribution on S³. If b=0 the vector X is zero. Spending two thirds of the derivative cost on this identity gives

    integral [(2/3)|nabla w|²+(2+b x)|w|²] d nu_b
      = integral [(2/3)|nabla w+X tensor w|²+P_b(x)|w|²] d nu_b,

where the scalar polynomial simplifies exactly to

    P_b(x) = 2 + b(4 x²/3 - 1/3) + b²(1-x²)²/6
           = b - 2/3 + [b(1-x²)-4]²/6.                  (1)

For b>=4 its minimum over x is b-2/3; for 0<=b<=4 the minimum is 2-b/3+b²/6 >=11/6. In particular define

    c_b=max(11/6,b-2/3) >= (1+b)/3.

The exact integrated conclusion for every fiber is

    integral [|nabla w|²+(2+b x)|w|²] d nu_b
        >= (1/3) integral |nabla w|² d nu_b
                    + c_b integral |w|² d nu_b.          (2)

This pays arbitrary fields depending on the link and not only scalar gradients, WITHOUT an estimate of the probability of the negative-curvature set or a bounded supremum of w there. The integration is with the genuine normalized conditional law. No assumption on the other links, or their distribution, enters (2). In the full application S_e is held fixed in the e differentiation only; no derivative with respect to neighboring variables of its normalized direction is needed. This also covers zero staple.

For a strong staple s>=3 at large beta, the right-hand mass coefficient is at least 3 beta-2/3. The negative local curvature directions can therefore be compensated at the correct thermal rate after weighting by their actual conditional probability and derivative cost. This is not a positive pointwise curvature bound.

## 3. Consequence for the exact scalar link bath

For the conditional generator L_b=Delta+b grad x dot grad, apply (2) to w=grad f and the usual integrated Bochner identity

    integral (L_b f)² d nu_b
       = integral [|Hess f|²+(2+b x)|grad f|²] d nu_b.

An eigenfunction of -L_b with nonzero eigenvalue lambda satisfies integral (L_b f)²=lambda integral |grad f|². The smooth positive compact conditional density gives the standard discrete spectrum and simple constant nullspace. Hence its first positive eigenvalue obeys lambda_1(b)>=c_b, and

    Var_(nu_b)(f) <= c_b^(-1) integral |grad f|² d nu_b. (3)

A transverse coordinate z on S³ has conditional mean zero and |grad z|²=1-z². By axial symmetry and the identity integral L_b x=0,

    E_(nu_b) z²=(1/3) E_(nu_b)(1-x²)=r(b)/b,
    r(b)=E_(nu_b) x,  b>0.

Its Rayleigh quotient bounds lambda_1(b)<=b/r(b)-1. At b=0 the exact sphere gap is 3. To see the large-b upper asymptotic, set u=b(1-x) in the axial density. The resulting density is proportional to exp(-u) sqrt(u) sqrt(2-u/b) on [0,2b]. On u<=b, its last factor differs from sqrt(2) by O(u/b); the tail u>b costs an exponentially small error in fixed moments. This gives E u=3/2+O(1/b), so r(b)=1-3/(2b)+O(b^-2). Thus the conditional scalar gap is squeezed between b-2/3 and b+1/2+O(b^-1): its leading coefficient one is recovered by (2).

The existing literature studies the same spherical Boltzmann distributions; this conditional scalar consequence is not a priority claim. The reason to derive (2) directly is that it also pays the weighted ONE-FORM block and keeps the other derivative budget. In particular, taking the genuine conditional expectation given the complement of e, (3) yields the actual-law inequality

    E_mu[(f-E_e f)²] <= E_mu[c_(beta |S_e|)^(-1) |grad_e f|²].

It holds for arbitrary smooth full-field f. It does not compare the complete lattice diffusion gap to beta: neither the product of these local gaps nor their minimum can be used without controlling coupled conditional means.

## 4. Exact full-ensemble diagonal compensation and its limit

Split the original Hodge form into a diagonal-link form D and the mixed Hessian contribution C:

    D[w] = E_mu [sum_(e,f)|nabla_f w_e|²
                     + sum_e (2+beta Q_e)|w_e|²],
    C[w] = E_mu [sum_(e!=f) <w_e,(Hess V)_(e,f) w_f>],
    H[w]=D[w]+C[w].

Apply (2) on each true conditional link sphere with the other variables fixed, then integrate over their ORIGINAL marginal. No conditional independence across different links is assumed. This gives

    D[w] >= E_mu [
          sum_(e,f!=e)|nabla_f w_e|²
          +(1/3) sum_e |nabla_e w_e|²
          +sum_e c_(beta |S_e|) |w_e|²].                 (4)

In particular D is a strictly coercive positive form with a lower bound 11/6 uniformly over pages, and a local order-beta coefficient on strong staple fibers. The mixed term C is unchanged by this manipulation. For each finite page its operator is a bounded symmetric multiplication matrix, so D defines a positive self-adjoint operator by its form and the bounded normalized mixed operator D^(-1/2) C D^(-1/2) is well defined. The full Hodge form is nonnegative, so its spectrum is bounded below by -1 in this normalization of C.

Can (4) imply H >= epsilon D for a fixed epsilon>0 as beta grows? There is an exact negative control in the full actual gauge law, not a Maxwell replacement. Fix a lattice vertex v and a nonzero constant imaginary quaternion Z. Define the smooth vector field w^v to be the infinitesimal gauge action generated by exp(tZ) at v and identity at all other vertices. Each outgoing link has curve exp(tZ)U, and each incoming link has curve U exp(-tZ); all other links are unchanged. These are unit-sphere geodesics with constant speed |Z| on each of the eight incident links. The product curve is a geodesic and preserves every original Wilson plaquette trace. Therefore

    Hess V(w^v,w^v)=0   pointwise for every U.

On each incident link, the component is a left- or right-invariant Killing field. For the chosen bi-invariant unit-radius SU(2) metric, covariant derivatives in an invariant orthonormal frame have norms given by half the Lie bracket (the sign may change for right-invariant fields). The bracket is twice the cross product, so the squared derivative norm summed over the three frame directions is 2 |Z|² per incident link. There are no derivatives of this component in other link variables. Consequently exactly

    H[w^v] = 4 ||w^v||²_mu,
    D[w^v] = 4 ||w^v||²_mu
                   + beta sum_(e incident v) E_mu Q_e |Z|².          (5)

The one-face [original marked-action moment](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times) on compatible pages implies beta E_mu(6-Q_e)=O(1), uniformly in the volume, since all six incident deficits have bounded thermal first moments. Thus the second equality in (5) is (6 beta+O(1))||w^v||²_mu. The mixed Hessian exactly cancels the diagonal order-beta contribution:

    C[w^v]/D[w^v] = -1 + 4/(6 beta+O(1)).
    inf spectrum(D^(-1/2) C D^(-1/2))
           <= -1+4/(6 beta+O(1)),  beta→infinity.        (6)

The Rayleigh quotient in (6) uses D^(1/2)w^v, which belongs to L² by the smooth form domain. In particular a uniform bound strictly above -1 on the normalized mixed interaction on ALL one-forms is impossible. This does not say the full one-form gap tends to zero in its ordinary L² norm, since the denominator D grows with beta. It does not contradict the positive full form H, and it does not rule out a positive spectral gap of the actual scalar diffusion at a different scale.

The gauge-orbit trial is deliberately vertical. It is divergence free for product Haar (each component is Killing), and dV(w^v)=0 by exact gauge invariance. Thus delta_mu (w^v)^flat=0, and w^v is orthogonal in L²(mu) to every scalar gradient. Pointwise, gradients of gauge-invariant scalar sources are also orthogonal to such vertical directions. A fixed-site fixed-Z field is not in general itself an invariant horizontal one-form under the whole gauge group. We do NOT infer a failure of coercivity on horizontal gradients or on the gauge quotient from (6). Rather, a proof on the physical sources must explicitly exploit the horizontal/exact subspace or pay the complete mixed-link operator there; a uniform all-one-form block comparison cannot supply it for free. There is no identified equality of the resulting stochastic inverse with the physical transfer spectrum.

## 5. Verification and priority boundary

[Executed fixture](verify-wilson-integrated-link-coercivity.py), exact Git blob `9d5c844f63b37cf0a642c0fa54f830104fad26df`, matches the working-container file byte-for-byte. Python 3.13.5, SciPy 1.17.0. Exact rational evaluations test (1) and its lower bounds. Exact integer quaternion derivatives test the full product geodesic action at a gauge-orbit variation, including inverse link orientations and the complete six-face incidence. These tests use prescribed quaternion configurations, not samples of the original Wilson ensemble. Numerical axial integration independently checks the integrated identity with scalar radial test fields and radial multiples of constant-norm Killing fields, and checks the transverse-coordinate Rayleigh quotient against the ordinary Bessel formula. These comparisons are floating-point numerical checks, not interval certificates of eigenvalues. The integrated inequalities and gauge-orbit calculation are analytic.

Observed output:

    b 0.0 lower 1.8333333333333333 upper 3
    b 0.01 lower 1.8333333333333333 upper 3.000016667
    b 0.1 lower 1.8333333333333333 upper 3.00166632
    b 1.0 lower 1.8333333333333333 upper 3.163306118
    b 2.0 lower 1.8333333333333333 upper 3.617578746
    b 4.0 lower 3.3333333333333335 upper 5.078590701
    b 8.0 lower 7.3333333333333335 upper 8.765036018
    b 16.0 lower 15.333333333333334 upper 16.62473931
    b 32.0 lower 31.333333333333332 upper 32.56045541
    b 64.0 lower 63.333333333333336 upper 64.52975857
    b 128.0 lower 127.33333333333333 upper 128.5147634
    b 256.0 lower 255.33333333333334 upper 256.5073529
    versions 3.13.5 1.17.0
    exact square-completion cases 1809
    exact gauge orbit plaquette Hessians 768
    exact gauge orbit global cancellation 32
    exact Killing derivative norms 343
    numerical integrated form identities 132
    numerical coordinate Rayleigh checks 12
    exact total 2952 numerical total 144

Counts include repeated algebraic comparisons, not independent field experiments. Separate independent review of the derivation has not been obtained. The classical inputs and the identified spherical Boltzmann spectral-gap literature are acknowledged; no novelty claim is warranted without broader comparison.

## Disposition

The negative pointwise diagonal curvature is not by itself an obstruction to the integrated link block. We recover b-O(1) coercivity in the original conditional bath, retaining a derivative fraction and showing explicitly where the full mixed interaction enters. The exact gauge-orbit trial excludes a uniform all-one-form transfer of this diagonal thermal gain, but is orthogonal to the physical source gradients. Next examine the genuine mixed-link operator on horizontal/exact fields or obtain an actual interacting source-weighted estimate; do not claim a physical gap from this auxiliary stochastic result. The native scalar's normalized low-frequency weight, critical invariant-mass inverse moment, common physical threshold and full continuum construction remain open. Frozen manuscript, readiness classification B, authoritative Calvin receipt and approved UI/main preserved. No Phase 15, publication, outreach or priority certification.
