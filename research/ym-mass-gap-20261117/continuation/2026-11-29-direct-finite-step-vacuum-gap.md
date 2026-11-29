# Direct finite-step Wilson vacuum gap in the joint strong-coupling region

This is a finite-temporal-step result, with constants uniform in the open spatial box. It bypasses the unbounded logarithm derivative, but isolates the vacuum only, not the entire physical first band.

Use the conventions of the [discrete-transfer note](2026-11-29-discrete-transfer-log-obstruction.md): t>0 is the temporal plaquette coupling, v is the spatial plaquette coupling, and the normalized trace has absolute value at most one. On every finite open cubic spatial box, let λ₀ be the largest eigenvalue of T(v)=exp(vV/2)K_t exp(vV/2). For

    k = 2 tanh(t) + 12 tanh(|v|) < 1,

every nonvacuum eigenvalue of T(v)/λ₀ on the full tensor-product space, and hence on the physical subspace, is at most

    η = 2 tanh(t) / [1−12 tanh(|v|)] < 1.

In particular the eigenvalues of −log(T(v)/λ₀) above vacuum are ≥−log η, without a bounded perturbation assertion for that logarithm. The threshold is sufficient, not sharp. The physical free band r₁(t)^4 is much smaller than η at small t, so the comparison does not separate that band from higher physical excitations.

## Unprojected stationary path representation

In temporal gauge the positive kernel of K_t is a product of normalized factors exp(t tr(U'ₑUₑ⁻¹)/2). The local real V is a sum of spatial normalized plaquette traces. In finite volume T has a strictly positive continuous kernel, so its top eigenvector Ω is uniquely positive and continuous. Multiplying each step by Ω(U')/(λ₀ Ω(U)) gives a Markov transition, stationary for Ω²dU. Along time, endpoint Ω factors telescope. The conditional law of any finite set of spatial edge/time variables, given its complement, therefore has density given by the temporal nearest-neighbor terms and the spatial terms meeting that set; at each interior time slice the two half weights combine to vV. This verifies the Gibbs specification directly. No infinite spatial product or gauge fixing of spatial links is needed. The gauge action is the same at all times and the spectral conclusion can be restricted to invariant functions.

## Single-variable influence and weighting in the time direction

A change of one neighboring variable in one factor of coupling a changes the conditional log density at the updated variable by a function of oscillation at most 4|a|. For normalized densities whose unnormalized log ratio has oscillation L, their total variation is ≤tanh(L/4): if the likelihood ratio ranges in [m,M], with M/m≤exp L, the maximal variation for given endpoints and mean one comes from the two endpoints, and optimizing m gives (sqrt(M/m)−1)/(sqrt(M/m)+1). Alternatively, change multiple shared factors one at a time and sum their variation bounds. A spatial link is incident to at most four spatial plaquettes, with three other links each. There are two temporal neighbors. Thus an influence majorant C has a spatial row sum ≤12 tanh|v| and temporal row sum ≤2 tanh t. The same counting holds for columns and at open boundaries. For γ>0 define the weighted row norm of a nonnegative matrix by sup_x Σ_y e^(γ|time(x)−time(y)|) C_xy. The norm is submultiplicative by the triangle inequality, and here it is at most

    k_γ = 2e^γ tanh t + 12 tanh|v|.

When k_γ<1, D=Σ_{m≥0} C^m has weighted norm at most 1/(1−k_γ). The single-site [Dobrushin comparison theorem](https://web.math.princeton.edu/~rvan/dobrushin130819.pdf), or its elementary iterated recursion with this majorant, gives time-decaying conditional expectations. Explicitly, condition on all the edge variables at time zero and compare two conditions. First do the comparison in a finite time interval with arbitrary outer boundaries. The discrepancy injected at a site is bounded by the sum of C into the fixed sites. Iteration over unfixed sites gives matrix paths from the support of the observable to a fixed site. For an observable F at time n>0, all paths ending at time zero carry at least e^(-γn), independently of which links they visit. Outer boundaries similarly contribute O(e^(-γ times their distance from F)). Uniformity allows averaging over the respective outer boundaries in the stationary path measure and taking their distance to infinity. For bounded F at one slice the resulting oscillation of its conditional mean is ≤ e^(-γn) times Σₑ oscₑ(F)/(1−k_γ). In particular for any bounded centered F this yields an autocovariance bound C_F e^(-γn); the prefactor may depend on F and the finite spatial box. The exponent does not.

## Transfer-spectrum consequence

The multiplication map F↦ΩF intertwines the reversible Markov transition with T(v)/λ₀. In the centered autocorrelation the spectral measure is positive and supported on [0,1); positivity of T follows from its electric spectral multipliers and congruence. If a spectral projection above e^(−γ) were nonzero, some centered bounded F would have positive weight there by density in L²(Ω²dU). The corresponding positive contribution would violate its temporal covariance bound as n grows. Therefore the centered spectrum is bounded by e^(−γ) for every γ with k_γ<1. Taking γ up to log[(1−12 tanh|v|)/(2 tanh t)] gives η.

This proves a vacuum gap at strictly positive temporal step, with nonzero spatial coupling allowed, in a region where the explicit single-site comparison contracts. It is a direct strong-coupling application of the comparison theorem, not a literature novelty claim. It does not establish fixed-t all-spin overlap uniformity, first-band isolation at nonzero v, large-t behavior, or a continuum mass gap. Resolving the first band would require a rate and lower-band structure much sharper than this unsigned comparison.
