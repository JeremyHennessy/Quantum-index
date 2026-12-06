# Which original Wilson coupling profiles can suppress the first neutral strip mode?

Track A C/D1 · December 6, 2026 UTC · base d34f122bebd8977f733e5ec233ebb24876ada560

The [growing isotropic strip calculation](2026-12-06-isotropic-adjacent-growing-acoustic-score.md) finds low-frequency weight for the spatially uniform full log score. This test determines exactly when reweighting actual Wilson plaquette couplings can kill its first **vacuum-to-singlet leg**, keeping the original period and Gauss projection. Nonnegative central spatial weighting with nonnegative temporal weights cannot do so. Even zero spatial mean need not help.

## Compact source and Gaussian limit

At the equal coupling point in the r-face, r+1-path geometry (equal path length g), vary the original spatial face coupling by β exp(u w_i). Vary the original temporal link-plaquette coupling along path l by β exp(u v_l); weights differing within a path may be replaced by their mean **only for the limiting covariance derivative**. Hold all raw fields fixed when taking the derivative at u=0. As before normalize by the top transfer scale at u=0; changing that normalization adds a transfer multiple and does not affect unequal transitions. Each weighted source is the same finite sum of exact one-step derivative kernels used in the fixed-graph estimate, now multiplied by the listed real coefficients. The fixed-graph given proof applies termwise: arbitrary central path densities, spatial real traces and simultaneous inversion commute on the physical invariant space; differentiated first odd corrections cancel, and the weighted tail envelope costs at most a constant depending on the fixed weights and geometry. No uniformity in r is assumed.

Let B be the face-by-path adjacent difference matrix. In the thermal chart Q=g B Bᵀ governs Gaussian kinetic increments, and the spatial quadratic coefficient is M=I. To first order, M′=diag(w), Q′=−g B diag(v) Bᵀ, from the sum of independent original Gaussian link increments with reciprocal coupling variances. Normalized kinetic densities are included (scalar multiples drop out away from the diagonal). In eigenmode j with normalized sine eigenvector e_j and variance ζ_j, put w_j^*=e_jᵀ diag(w)e_j and t_j^*=g e_jᵀB diag(v) Bᵀe_j/ζ_j. These are exactly the relative diagonal spatial perturbation and minus relative variance perturbation in this mode. In particular t_j^* is a weighted average of the path scores with nonnegative coefficients summing to one.

Only the diagonal quadratic terms in mode j have matrix elements between the vacuum and its two-quantum radial singlet. Cross terms contain a single odd factor in at least one mode, so integrating against its vacuum gives zero; terms on other diagonal modes give zero by orthogonality in mode j. For the relevant one-mode family, writing μ for the spatial quadratic coefficient and ζ for the increment variance, the kernel exponent is −(1/(2ζ)+μ/4)(x²+y²)+xy/ζ. The normalized ground-state exponent is α=√(μ/ζ+μ²/4), obtained by integrating against exp(−α y²/2). Its logarithmic derivative along source u at μ=1 is exactly

    d_j = ((ζ_j+2)w_j^*+2t_j^*)/(ζ_j+4).

Differentiating the normalized Gaussian vacuum against the normalized radial two-quantum state gives amplitude −√(3/8)d_j (normalize the three two-quantum summands). Differentiate the vacuum eigenequation: the off-diagonal score multiplies this overlap by the vacuum-minus-pair eigenvalue difference, 1−exp(−2κ_j), κ_j=2 asinh(√ζ_j/2). Dividing by the geometric mean of the two transfer eigenvalues gives 2 sinhκ_j; thus the squared relative amplitude is exactly (3/2)sinh²κ_j d_j². An independent direct differentiation of the pure spatial multiplier gives relative coefficient −coshκ_j/(4α) times w_j^* for the unnormalized radial raising operator, the same result. The first singlet pair is a single energy eigenstate and is the lowest nonvacuum singlet (there is no one-color one-particle singlet). Different higher modes or degeneracies do not invalidate the lower bound from a chosen leg.

With both ordered signs and balanced blank arcs at original even period N, the positive contribution of the selected vacuum leg is exactly

    W_j^(vac) = (3/Z_N) exp(−Nκ_j) sinh²κ_j d_j².

No thermal excited legs were subtracted; they can only increase a positive-window sum, and vanishing of d_j does **not** establish cancellation of the other legs.

## Consequences and scope

Write h=r+1. For nonnegative w with sum of weights in the central region h/4≤i≤3h/4 at least c r, e_1(i)²=(2/h)sin²(π i/h)≥1/h there, so w_1^* is bounded below. If v≥0 then t_1^*≥0 and d_1≥w_1^*/2. At N/h in a compact positive interval, Z_N≤the uniformly bounded full thermal product checked in the preceding cycle. Hence W_1^(vac)≥c′r⁻² (or c′r⁻³ per face) in lattice units. Even nonnegative temporal weighting alone survives if t_1^* is bounded below. Exact removal of this leg instead requires a sign-sensitive cancellation against the squared sine and squared discrete derivative weights; no statement follows when the coefficients vanish near the relevant mode or are tuned.

Zero unweighted mean is not the required cancellation: w_i=cos(2πi/h)+1/r, v=0 has Σ_i w_i=0 but w_1^*=−1/2+1/r by finite cosine orthogonality (h≥3). Therefore even this signed mean-free profile retains the first vacuum leg at the same order. This is an admissible signed derivative at positive couplings, not an action with negative plaquette coefficients.

For each fixed r,N, exact weak compact convergence yields the mark estimate in the corresponding positive window by the complete-cluster continuity already proved. A chosen diagonal can retain its lower bound, not a quantitative joint coupling result. No native stress identification, no estimate of the actual interacting exterior or of near-degenerate excited legs, and no dimensionless-to-physical mass-gap inference. At physical mesh proportional to 1/r the first frequency may stay nonzero. A free acoustic comparator can share the mechanism. Do not continue optimizing strip exponents; the next question must use actual physical source normalization or interactions.

**Verification:** separate internal referee; [finite checks](verify-isotropic-adjacent-weighted-acoustic-overlap.mjs) cover 569344 integer identities and 216 numerical dispersion/profile and differential cross-checks.
