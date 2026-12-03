# All-order coordinate-flow derivatives yield a logarithmic-loss Gibbs-tail bound

December 3, 2026 UTC • Track A, D1/C • **Additive mathematical candidate awaiting independent adversarial review.** Developed at edd98234e290d28bcdab9720062705ca01a1c441, attached to edd98234e290d28bcdab9720062705ca01a1c441. This improves the [previous dense coordinate-flow candidate](2026-12-03-dense-haar-coordinate-flow-bohr-bound-CANDIDATE.md) for its precisely specified Wilson strip source. It does not identify that source with the native physical stress trace. No independent referee, priority, or mass-gap claim.

## 1. Scope and notation

Use exactly the finite nonaliasing isotropic SU(2) periodic Wilson geometry of the previous candidate, with beta>=1, N=2L, L>=2, A=T/||T||, Z_N=Tr A^N and physical mesh a>0. D is the generator of the real gauge-equivariant Haar-preserving slice flow with selected-link rotations exp(t w_e V_e/sqrt(beta)); V_e are smooth imaginary unit-ball quaternions depending only on unselected slice links. They are fixed along the flow. Set W=sum_e w_e^2. W=0 is trivial; assume W>0 below. The full action S=beta sum_p(1-Re U_p). Both antipodal cuts are complete and retain the actual spatial magnetic weights and integrated temporal gauges. Write J(x,y)=A^L(x,y)^2/Z_N for their probability density. D acts on x only. Haar is the reference measure; do not differentiate through a field-dependent active-coordinate amplitude.

## 2. All orders of the true marginal square-root derivative

For integer j>=2, the product rule on each plaquette, including inverted link factors, gives

    |D^j S| <= beta^(1-j/2) sum_faces (sum_{e in face} |w_e|)^j
             <= 6*4^(j-1) sum_e |w_e|^j
             <= 8^j W^(j/2).

The middle step uses <=4 marked factors per plaquette and <=6 faces per marked edge in this four-dimensional lattice. For j=2 retain the sharper bound 24W. The same flow may be dense or have mutually adjacent selected links. No Wilson independence is assumed. Derivatives of the V_e along D vanish by the frozen-coordinate condition.

Write Y=D S. Haar integration by parts in the actual full original-period law, for every integer k>=1, gives

    E[Y^(2k)] = (2k-1) E[Y^(2k-2) D^2 S]
              <= (2k-1) 24 W E[Y^(2k-2)].

Therefore ||Y||_(2p) <= sqrt(48p W) for all integers p>=1. Put M=8 sqrt(p W) for the following estimates (M is a derivative-size parameter, NOT an energy threshold). For every 1<=r<=p,

    ||D^r S||_(2p/r) <= M^r.

All L^q norms in this paragraph use the actual original periodic probability. Differentiating the true cut marginal along x, with integration over the other fields unchanged, gives the exact identities

    R_j := (D_x^j J)/J
         = E[(D^j exp(-S))/exp(-S) | x,y],       1<=j<=p.

Smoothness and positivity hold at each finite compact regulator. These identities are about derivatives along the actual same frozen-coefficient flow; they are not about derivatives of a guessed marginal. The normalized full density derivative divided by j! is the coefficient of t^j in the formal series exp(-sum_{r>=1} (D^r S)t^r/r!). By generalized Hölder at exponent 2p/j, every product with weighted degree j has L^(2p/j) norm at most M^j before the explicit factorial denominators. Conditional Jensen passes this estimate to R_j. In particular

    ||R_j/j!||_(L^(2p/j)(J))
       <= M^j [t^j] exp(sum_{r>=1} t^r/r!)
       <= 6 M^j.

The last positive-coefficient series has total value exp(e-1)<6 at t=1. Only derivatives through j are used. There is no assertion of analyticity in t on a complex uniform domain.

Apply the formal square-root expansion to the normalized marginal jet:

    (D^p sqrt(J))/(p! sqrt(J))
       = [t^p] (1+sum_{j=1}^p (R_j/j!)t^j)^(1/2).

The absolute binomial coefficients of order k>=1 are <=1. Hölder for an ordered composition j_1+...+j_k=p uses exponents 2p/j_i, since their reciprocals sum to 1/2. There are binom(p-1,k-1) such compositions. Hence

    ||(D^p sqrt(J))/sqrt(J)||_(L^2(J))
       <= p! M^p sum_{k=1}^p 6^k binom(p-1,k-1)
       <= p! (56 sqrt(p W))^p.

Since sqrt(J)=A^L/sqrt(Z_N) (pointwise nonnegative kernel), the left side squared is exactly the Hilbert-Schmidt derivative budget, not an auxiliary transfer trace:

    ||D^p A^L||_HS^2 / Z_N <= (p!)^2 (3136 p W)^p.          (1)

Every integer p is allowed at each regulator. The constants are explicit and independent of beta, spatial volume, N, and p apart from the displayed growth. This distinguishes (1) from a family of fixed-p separated source moments with uncontrolled constants. The p=1 bound 6W of the preceding Fisher candidate is much sharper. We make no optimality claim for the new constant or logarithmic exponent.

## 3. Direct high-common-energy control of the divided Bohr weight

The flow induces a strongly continuous unitary group on slice Haar L^2, preserving gauge-invariant functions. Its generator D is skew-adjoint; smooth functions are in the domains of all powers by compact smooth flow differentiation. Every eigenvector psi_j of A with positive eigenvalue lambda_j is smooth by the smooth-kernel eigenvector equation. Put E_j=-log(lambda_j)/a, p_j=lambda_j^(2L)/Z_N. The following weighted sums are over the positive spectral support. No division through a zero eigenvalue is made.

Let B=[D,A]/a be exactly the one-strip derivative insertion of the previous candidate. Its matrix element is (lambda_j-lambda_i)D_ij/a. For genuine balanced blank gaps L-1,L-1 define the divided positive pair weight

    nu_ij=(lambda_i lambda_j)^L |D_ij|^2/Z_N

for E_i!=E_j; the undivided source weight is f_a(|E_i-E_j|)^2 nu_ij, f_a(d)=2sinh(ad/2)/a. In particular equal-energy and zero eigenvalue sectors are excluded before division. Let H_R={j:E_j>=R} for any nonnegative energy threshold R and pi=pi_N(R)=sum_{j in H_R} p_j be the actual original-period normalized Gibbs tail. Arithmetic-geometric mean and |D_ij|=|D_ji| give

    sum_{i,j in H_R, E_i!=E_j} nu_ij
       <= sum_{j in H_R} p_j ||D psi_j||^2.

This is an inequality on the entire marked high-common-energy block, not on an independently sampled pair. By the ordinary scalar Holder inequality and the spectral theorem for iD,

    sum_{j in H_R} p_j ||D psi_j||^2
       <= pi^(1-1/p) (sum_j p_j ||D psi_j||^(2p))^(1/p)
       <= pi^(1-1/p) (sum_j p_j ||D^p psi_j||^2)^(1/p)
       <= 3136 p^3 W pi^(1-1/p).                           (2)

The middle step uses Jensen for x^p on the spectral measure of (iD)^2 in each normalized psi_j, not a commuting assumption for A and D. The last step is (1) and (p!)^(2/p)<=p^2. Infinite sums follow by nonnegative summation of the finite spectral partial sums and the finite Hilbert-Schmidt budget. There is no need to assume a fractional spatial-lattice path or an unbounded-operator version of a trace inequality.

If pi=0 the block is absent. If 0<pi<=1 choose p=max(2,ceil(log(1/pi))) so pi^(-1/p)<=e and p<=2+log(1/pi). This yields

    sum_high nu_ij <= 3136 e W pi (2+log(1/pi))^3.           (3)

Thus an almost linear thermal tail, with a cubic logarithmic loss, replaces the fixed exponent 1-1/p for this divided coordinate-flow source. The allowed p may depend on the actual page and pi because the full action derivative estimates paid its explicit growth. No measured or inferred smallness of pi has been introduced. This is an exact finite-regulator upper estimate.

## 4. Small Bohr difference, imbalance and true signed temporal packet

For g,h>=1, g+h=N-2, the genuine divided weight changes by (lambda_i/lambda_j)^((g-h)/2). Restrict to 0<d=|E_i-E_j|<=delta. If both endpoint energies are >=R, (3) gives

    mu_(g,h)({0<d<=delta, min(E_i,E_j)>=R})
       <= 3136 e W delta^2
          exp(a delta(1+|g-h|/2))
          pi_N(R) (2+log(1/pi_N(R)))^3.                     (4)

Use sinh x<=x exp(x); the exact divided version omits delta^2 exp(a delta). The formula at pi=0 is defined as zero. One endpoint >=R+delta in this frequency band also implies both >=R. This uses the *original* period, with the actual unmodified A and Z_N.

For the previous r-step packet B_r=sum_{k=0}^{r-1} c_k A^k B A^(r-1-k) and g+h=N-2r, the same derivation contributes ||c||_1^2 exp(a delta(r-1)) in (4), with the genuine imbalance |g-h|/2 at the new gaps. Retain the positive blank geometry and reflected adjoint; no assumptions on signs of c_k. Dense spatial weights with W=1 cost the same constant, but the physical normalization of the native source has not been identified with this choice.

## 5. Limits, falsifiers, attribution and proposed next test

The Haar derivative and integration-by-parts technique is classical; compare [exact lattice identities using Haar Lie derivatives, Chatterjee et al., arXiv:2608.05415](https://arxiv.org/abs/2608.05415), also [the earlier source-tilted score estimate](2026-12-02-actual-cut-tilted-wilson-density-score.md). The previous [native higher Schatten arcs](2026-12-03-native-higher-schatten-arcs.md) use the established trace inequalities and true signed separated budgets for each fixed p, not the present explicit all-order generator moment bound. Our derivation of (2) uses just scalar Holder and spectral Jensen. These classical ingredients are not novelty claims. The exact combination and its log-loss conclusion remain subject to priority and independent proof review.

The distinction from the full physical source is essential:
- An arbitrary source matrix is not a bounded-coefficient local Haar generator commutator. The diagonal blocks of every such commutator vanish, and an arbitrary coupling perturbation changes transfer eigenvalues. Removing an exact diagonal plateau does not establish a local commutator representation of the remaining off-diagonal matrix.
- The native selected scalar section has not been represented by this insertion; see the [pinned-section obstruction](2026-12-03-pinned-native-section-contracts-do-not-force-divergence.md). Its true physical multiplier and full temporal and spatial stencil must be retained. An artificial spectral division by a tiny frequency is not a controlled flow.
- Even for this source (4) is still conditional on a useful actual Gibbs-tail estimate. In extensive gapped systems the global tail may approach one, so uniform global thermal tightness at fixed period is not a necessary mass-gap criterion. No source-local spectator cancellation theorem for interacting Wilson fields is inferred.
- A quadratic Bohr bound does not pay the required higher inverse moment. The [strict positive Markov counterexample](2026-12-03-flat-rate-markov-ward-order-bohr-control.md) and gapless controls remain decisive.

A worthwhile next test is to use (1) directly on a **proved native component** or obtain a localized, source-weighted replacement for pi_N(R) which does not incorrectly charge remote spectators. If the native source cannot be identified, keep the result limited to the coordinate-flow class, avoid more abstract spectral filters, and return to the physically normalized retained neutral dynamics. D1, C and the continuum/common-threshold obligations stay open. No manuscript readiness change.

## 6. Exact arithmetic checks

The fixture [verify-dense-coordinate-flow-logarithmic-gibbs-tail.mjs](verify-dense-coordinate-flow-logarithmic-gibbs-tail.mjs) was executed:
```json
{
  "higherPlaquetteDerivativeChecks": 2560,
  "orientationPatterns": 16,
  "conditionalSquareRootJetChecks": 843,
  "highEnergySpectralChecks": 40960,
  "equalEigenvaluePairsExcluded": 188544
}
```
The rational quaternion checks cover orders 1 through 10 and every orientation mask. The conditional square-root jet tests use exact formal mixture derivatives and rational recurrence, not samples of the Wilson measure. The high-energy matrix checks independently test the balanced restriction and the p-th power Holder/Jensen inequality after clearing a common denominator. Equal-eigenvalue pair counts include repeated cases across filters. These calculations corroborate the algebra, not the analytic derivative bounds, continuum convergence, or external verification. A separate adversarial review must check (1), the domain arguments and the varying-p optimization before adding to the strongest verified result in the proof register. Calvin's last actual completed-cycle receipt, unified plan, frozen manuscript, existing scientific status, approved production and scheduler are not modified.
