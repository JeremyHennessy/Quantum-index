# Actual Wilson phase-label smoothing and a surviving exterior-angle obstruction

December 19 UTC · Track A C/D1 · original compact periodic SU(2) path. The [phase-slip comparison](2026-12-19-wilson-native-phase-slip-comparison.md) left two unpaid quantities. Here the fluctuating clock at each plane has a volume-uniform conditional small-ball estimate and admits a two-plane conditional slip bound in terms of the true exterior means. In particular the tempting replacement of phase control by small absolute interplane displacement in thermal units is impossible, including between neighboring planes. The correlated exterior means and the complete screened mismatch remain open.

## 1. Two independent angular sectors in the actual link law

Let N=7n≥14 and A be the transverse plane area. For the tangential yz plaquette deficit D use the precise previous clock, up to its harmless positive rescaling:

    Z_x = (NA)^(-1/2) Σ_(j,y,z) exp(−2πij/N) D_(yz)(x,y,z,j).

The label is nearest-root rounding of its phase. Work with spatial side lengths at least three to avoid repeated links around short cycles. On a fixed plane x choose y-links from two time arcs of half-width π/8 centered at 0 and π/2. Each arc has at least N/16 time slots; their cyclic temporal separation is at least two slots. Within each arc retain a non-adjacent time set, and similarly choose a non-adjacent z-set, allowing every y. The two cycle graphs have maximal-independent-set size at least one third of the candidates. This selects at least NA/144 links in each angular sector. A plaquette cannot contain two selected links: for parallel y-links the only possible neighbor offsets are in the time, x or z axes, and the x coordinate here is fixed. The construction also works simultaneously on two spatial planes at cyclic axial distance at least two.

Condition on all other links H. Each selected quaternion q_l has density proportional to exp(t_l·q_l) relative to Haar, with ||t_l||≤6β, independently conditional on H. The selected contribution to the two-dimensional clock is a real scalar −q_l·s_l times its unit time direction v_l, divided by √(NA); s_l is the sum of the two tangential unit staples. Everything else in that clock is an H-measurable translation. This uses the actual path conditioning, not a law of independent plaquettes.

For real direction a of unit length put z=q_l·a and split t_l into u a plus an orthogonal component of length b. By slicing S³ along z and integrating the conditional two-sphere, the density of z is proportional to exp(uz) sinh(b√(1−z²))/b for b>0, with the continuous limit exp(uz)√(1−z²) for b=0. The log of sinh on positive arguments is increasing and concave; √(1−z²) is concave on (−1,1). Thus the scalar densities are log-concave, for every exterior direction and including no bias. Zero s_l contributes a constant. The product of these one-dimensional laws and its linear image in the plane are log-concave ([Lovász–Vempala, Theorem 5.1](https://faculty.cc.gatech.edu/~vempala/papers/logcon.pdf#page=11)); whenever the two-sector covariance is positive definite the image has an ordinary density.

## 2. Volume-uniform small-ball and an absolute displacement floor

Write p_ε for the original uniform one-plaquette probability of D>ε. The condition |s_l|≥2(1−ε) is H-measurable and fails with probability at most 2p_ε, since if both involved deficits are small, their sampled q has q·s_l≥2(1−ε). By Markov's inequality, loss of more than half the selected links in either sector is exceptional with probability at most 8p_ε. On the other exteriors, the [uniform axial/transverse variance lower bound](2026-12-19-wilson-local-adjoint-dirichlet-debit.md) gives

    Cov(Z_x | H) ⪰ c (1−ε)² (1+β)⁻² I_2.

Indeed pair the surviving directions across the two sectors; for any such unit vectors v,w, vvᵀ+wwᵀ has minimum eigenvalue at least 1−1/√2. The number of pairs is a fixed fraction of NA, canceled by the clock normalization. By covariance normalization in two dimensions, [Lovász–Vempala, Theorem 5.14(e)](https://faculty.cc.gatech.edu/~vempala/papers/logcon.pdf#page=25) bounds the resulting density by C/√det Cov. For ε≤1/2 and every H-measurable complex center b(H),

    Pr(|Z_x−b(H)|≤δ/(1+β) | H) ≤ C δ²             on the good exterior,
    Pr(|Z_x−b(H)|≤δ/(1+β)) ≤ C δ²+8p_ε          in the original ensemble.

This pays the small-radius part of the phase-slip test even when the radius test is centered using exterior data. It has no factor N, A or axial volume. Taking b(H)=Z_y for any distinct plane y (select links only in x here) shows that at sufficiently small p_ε, Pr((1+β)|Z_x−Z_y|>c)≥c′ for numerical positive constants, **uniformly in displacement and refinement** in these thermal clock units. Thus a sufficient hypothesis that assumes this rescaled displacement tends to zero cannot hold. The argument does not show that the relative *angles* differ: large coherent magnitudes could make this noise harmless. Nor does it control the joint signed source by itself.

## 3. Two-plane conditional angular bound

For cyclic axial distance at least two, use the simultaneous selection and condition on one common H. For a selected l, define the exterior-only regularity criteria |t_l|≥6β(1−ε) and |s_l perpendicular to t_l|≤C√ε. If every one of the six involved plaquette deficits is at most ε then both criteria follow: all six unit staples lie within √(2ε) of the sampled q, and their mean and the tangential two-staple mean have the same property. Hence each exterior-only bad event has annealed probability ≤6p_ε. For the tilted S³ law at b_0=|t_l|, its polar angle θ about the bias gives E θ^(2k)≤C_k(1+b_0)^(-k) for k=1,2, by the same Gaussian comparison and cap normalization as the earlier lower-variance estimate. In particular axial variance is ≤C(1+b_0)^(-2) and transverse variance ≤C(1+b_0)^(-1). Decomposing s_l against this axis then gives

    Var(q_l·s_l | H) ≤ C [ (1+β)^(-2) + ε/(1+β) ]

on the link-regular exteriors for β≥1 and ε≤1/2. Off them the fixed bounded scalar has O(1) variance. Thus each whole clock covariance has trace ≤C[β^(-2)+ε/β+fraction of exterior-bad links]. Markov gives the common bound

    tr Cov(Z_x | H), tr Cov(Z_y | H) ≤ C ε/β =: σ²

off an exceptional H set of probability ≤C β p_ε/ε, provided ε≥1/β. The original reflection estimate p_ε≤Cβ^1536 e^(−βε) applies only on its stated reflected boxes; for ε=1546 logβ/β on those boxes the exceptional probability tends to zero with the displayed explicit scaling. The conditional and geometric results require no reflection assumption except when using that marginal bound.

Let m_x,m_y be the exact conditional clock means on this common H. On good exteriors where min(|m_x|,|m_y|)≥Mσ and circular angular separation of the means is at most π/7, one has

    Pr(dist_(Z_N)(J_x,J_y)>n | H) ≤ C exp(−c M).

For proof, every coordinate of a centered conditional clock has a log-concave marginal and variance ≤σ². Its upper survival is log-concave; Chebyshev at ±2σ gives survival values at least 3/4 and at most 1/4, respectively, hence an exponential tail of scale σ on that side, and likewise on the lower side. The two-coordinate union bound applies to the modulus. When both clock deviations are less than sin(π/14) times their mean magnitudes, each angle perturbation is at most π/14. A rounded slip of more than n steps would require an unrounded angular separation at least 2π/7, allowing at most one rounding step in total. Strict inequalities (or neglecting the null boundaries) finish the bound. This is a comparison of the actual joint clocks conditioned on their common exterior; small unconditional means do not substitute for it.

For the original proxy-bound source weight H need not contain f_0f_r. For q>1 use the exact conditional Hölder bound E[|f_0 f_r|1_slip|H]≤(E[|f_0f_r|^q|H])^(1/q) Pr(slip|H)^(1−1/q). This pays the angular fluctuation only on the stated **large, aligned mean event**. On its complement no alignment or frequency gain is proved. When only one plane is resampled the other clock is frozen and the small-ball estimate allows conditional centers, without treating the source itself as measurable if it is not.

## 4. Scope and next test

The estimate pays typical conditional fluctuation for a collective observable, with actual normalization and arbitrary exterior mean. It simultaneously falsifies a simple displacement-small proof. It does not bound the likelihood or weighted influence of misaligned or small exterior means, the two-gap residual, spatially overlapping strips, the total normalized low-energy spectrum, or a positive threshold. The free Maxwell and genuine gapped controls remain compatible: thermal anti-concentration alone grants neither correlation decay nor source screening. Rare conditional exteriors and source amplification cannot be discarded by a raw small probability. The decisive next step is **control of the two conditioned exterior means together**, or a different mechanism that bounds their contribution in the unchanged signed response, not another variance estimate on the independent interior.

The [exact replay](verify-wilson-collective-phase-conditional-2026-12-19.mjs) checks 3,006,159 combinatorial and rational geometry assertions for admissible arcs, independent links including odd sizes, separated covariance directions, and the staple chord estimates. Log-concavity, the thermal cap bounds, and the phase tail are analytic. The replay is not a simulated Wilson spectrum or an external referee.
