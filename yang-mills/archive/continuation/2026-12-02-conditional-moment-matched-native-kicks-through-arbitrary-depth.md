# Conditional moment matching protects a physical signed output from microscopic native center kicks through arbitrary depth

December 2, 2026 UTC. This is a nonperturbative comparison of the entire true compact descendants for a specified local class of microscopic stochastic center edits. The perturbation expansion is of a one-link likelihood; the actual tag selectors and the composed field map are never expanded or assumed smooth. It does not identify actual coherent curvature motion with these edits.

## Actual kernels on the same visible record

At any marked native noise slot fix the visible past, including the actual frame/bond tags used in the predictor, its arbitrary nonflat compact center q, and its stage penalty lambda. The alternatives first draw a **hidden** tangent vector gamma in the imaginary quaternions, then use the genuine central native noise at center exp(gamma)q. They expose only the resulting visible link; later actual maps never see the hidden kick. On the same visible history both alternatives use exactly the same q, tag laws and unedited kernels as functions of that history, but their evolving histories need not be equal in law.

The two conditional kick distributions can depend on the actual realized past, and must satisfy |gamma|<=delta, E gamma=0, and equality of their raw tensor moments of orders two and three at that **same** past. One example is uniform weight over the six axis directions and the uniform sphere, both at the same fixed radius; both have covariance delta² I/3 and zero odd moments. They are different fourth-order laws. No smallness of the pre-existing Wilson field, true native noise, or selector margin is imposed.

The moment-cancellation motivation is the [Lindeberg replacement principle](https://arxiv.org/abs/math/0508519). Here its Taylor step is on the compact one-link likelihood, not on a smooth test of the full descendant map.

## A fourth-order relative density comparison

For one such gamma write q_t=exp(t gamma)q and p_t(v)=exp(lambda v·q_t)/Z_lambda, 0<=t<=1, with p_0 at the true center. The derivatives at t=0 are p_0 times homogeneous polynomials in gamma of their respective orders. Thus integration in the two conditional kick laws cancels the Taylor terms of orders zero through three exactly.

To bound the remainder in its correct relative norm, let Y=lambda v·q'_t, Z_2=lambda v·q''_t, Z_3=lambda v·q'''_t and Z_4=lambda v·q''''_t. Then

    p_t^(4)/p_t = Y^4 + 6Y² Z_2 + 3 Z_2² + 4Y Z_3 + Z_4 .

The [exact native tangent-score log moment](2026-12-02-source-weighted-wilson-shift-entropy-action.md) gives under p_t fixed-order L^k norms of Y at most C_k sqrt(lambda) |gamma|. Also |Z_2|<=lambda |gamma|², Z_3=−|gamma|²Y, and |Z_4|<=lambda |gamma|⁴ because the center path is a unit-speed-scaled great circle. Therefore the displayed fourth derivative ratio has L⁴(p_t) norm at most C(1+lambda)² |gamma|⁴.

Independently, the exact vMF center likelihood moment gives
E_(p_t)[(p_t/p_0)²]=E_(p_0)[(p_t/p_0)³]<=exp(C lambda |gamma|²).
For example the third-power normalizer has vector 3q_t−2q with squared length 1+6|q_t−q|²; log Z is 1-Lipschitz and sqrt(1+x)<=1+x/2. Thus Cauchy under p_t transfers the fourth derivative to L²(p_0) relative to p_0 at cost exp(C lambda delta²). The integral Taylor remainder and the exact cancellations imply

    ||(p_B−p_A)/p_0||_(L²(p_0))
       <= C (1+lambda)² delta⁴ exp(C lambda delta²),

where A,B denote the two actual mixtures. For either mixture Jensen also gives p_A/p_0>=exp(−C lambda delta²) pointwise: E gamma=0 removes its first tangent moment and |E exp(gamma)−1|<=C delta². Consequently the conditional chi-square of the two **visible** laws satisfies

    chi²(p_B || p_A) <= C (1+lambda)^4 delta^8 exp(C lambda delta²).

The conditional comparison uses actual normalized probabilities; it does not divide by a signed physical effect or by a possibly rare selector event.

## Arbitrary-depth actual nonlinear propagation

At fixed terminal bare field U compare the two full descendant seed/output laws over just the visible records, integrating hidden kicks at each marked slot. With a deterministic envelope epsilon_j for the preceding conditional chi-square, likelihood increments satisfy E_A[L_j²|past]<=1+epsilon_j. Iterating the actual conditional likelihoods gives

    E_A[(R−1)²|U] <= exp(sum_j epsilon_j)−1

for the full record likelihood R, even for adaptive kick choices under the common-history assumptions. No independence after conditioning on downstream observations is invoked. A construction that exposed kick directions to later rules would not fall under this estimate.

Fix a physical output stencil m and its actual bounded backward halo, including all tag branches. Mark any allowed deterministic subset of its stage-i slots or mark adaptively inside that deterministic set with the same rule on common visible histories. There are at most C_m a_i^(-4) slots at each i. If delta_i<=C a_i and lambda_i<=C_m(1+log(1/a_i)) as on the admitted clock, then, uniformly in every finite terminal N,

    sum_(i>=k) sum_(marked j at i) epsilon_j
       <= C_m a_k^4 (1+log(1/a_k))^4.

This uses geometric decay of the actual meshes and is a comparison through the full actual nonlinear map, not an iteration of presumed one-step predictor contraction.

For a signed output O and the real signed bare packet pair A_N on the opposite side of a complete transverse reflection from the entire halo, use exactly the [remote separated four-point norm](2026-12-02-signed-physical-source-heat-floor-arbitrary-depth.md). At fixed U, E_A[R−1|U]=0, so Cauchy bounds the mean output difference by the conditional standard deviation of O in A times the likelihood L² cost. The resulting bound is

    |E_B[A_N O]−E_A[A_N O]|
       <= C_m a_k²(1+log(1/a_k))² sqrt(M_4)
                             (E_μ Var_A(O|U))^(1/2),

for the deep tail, with M_4=E[A_N reflection(A_N)] the actual separated reflected norm. There is no coincident bare-source norm and no bound on a signed source's supremum. Both output laws have the same actual bare Wilson input. At fixed m one may use O=a_m^(-4) times a centered coarse plaquette; for moving m the factor a_m^(-4) cannot be ignored and k=m does not in general give small physical error. A central or overlapping ancestry does not qualify for the separated norm step.

## Why the second moment cannot simply be discarded

Compare a single untouched stage with the independent isotropic fixed-radius kick delta=c a at that stage on n of order a^(-4) marked native noise slots. Conditional on the tagged prior and all predictors at that layer, X=V·q is observable in the complete visible tagged record. In the baseline E X=r_lambda, in the kicked law E X=r_lambda cos(delta), with r_lambda the native real mean. Indeed X=W_0 cos(delta)−(W_vec·u)sin(delta) in the chosen kick direction u. The radial–tangent covariance vanishes, and native radial moments give variance at most C(lambda^(-2)+delta²/lambda); the baseline obeys the same bound. The conditional distributions are independent over marked slots and the displayed scalar means and bounds do not depend on those predictors. When lambda→infinity along the native clock and lambda delta²→0, the empirical mean separation is of order a², whereas each mean's standard deviation is at most C a²/lambda. A midpoint test therefore distinguishes the two **full tagged histories** with sum of errors O(lambda^(-2)). This proves TV tending to one for that full-record comparison. It does not prove that the ultimate stopped field or the normalized physical trace can distinguish the two laws. Matching higher-order features does not pay a mismatched quadratic moment.

## What this changes

For the specified stochastic microscopic edits, the higher conditional kick moments can be discarded with a terminal-depth-uniform, signed physical source bound, even when the real compact selectors change across histories. The coherent conditional mean and the actual quadratic action of the true paired curvature displacements remain to be derived. Actual coherent rotations can be spatially correlated and need not be centered or locally moment-matched; this proof does not authorize replacing them with independent kicks. Perimeter washout, rare-event relative errors of actual non-matched histories, Maxwell, soft gapless logarithmic examples, neutral carry and hidden states remain unresolved. No ordinary fixed-output convergence, new inverse moment, or mass gap. Independently checked internally; [224,329 finite moment and likelihood checks](2026-12-02-verify-conditional-native-matched-kicks.mjs); no formal certification or novelty claim.
