# Coherent endpoint energy is visible at the local vacuum scale

December 7 UTC · Track A C/D1 · Research branch only. Keep the [filled-cube signed local mark and open buffer](2026-12-07-cube-open-buffer-local-vacuum-comparison.md), but make the left endpoint nonflat and keep the right endpoint flat. This is a probe of the endpoint preparation mechanism, not a claim about the natural distribution of Wilson exterior data.

## Exact resolved endpoint bound

Set L=2b+t+1 with b≥h, f h≤t≤A h and disjoint marked steps i=b, j=b+t. First take compact SU(2) β→∞ at each fixed h,b,t. Pin an actual cotree endpoint given by the linkwise exponential of the inverse-chart vector divided by √β with real transverse coordinate vector x, and pin the other endpoint flat. Here the chart inverse is the inverse of the linear transverse projection on cotree coordinates described in the earlier cube derivation, not a nonlinear identification of gauge orbits. At fixed geometry the pinned weak limit follows by the same tree-gauge dominated Laplace argument: the pins tend to the flat connection, contribute fixed linear shifts in the rescaled adjacent slices, and the positive quadratic form on the free interior variables remains unchanged. One can dominate by a fixed Gaussian times a pin-dependent constant (absorb affine terms by completing the square); spatial action on the free slices supplies chart coercivity and the tree-only action confines the rooted temporal gauges. The root relative rotation causes no extra condition here: the other pin is flat, and a common rotation of the only nonzero pin leaves the marks and normalization unchanged. This is not a statement for two unframed nonflat endpoint fields without treating their relative rotation.

In the limiting transverse mode λ write r=exp(−ε), v=(2 sinh ε)⁻¹, and w_λ=x_λ/√v_λ for each color. Let W²=Σ|w_λ|². The bridge covariance is exactly the flat-pin one; the conditional mean is

    μ_λ(i)=x_λ k_λ(i),   k(i)=(r^i−r^(2L−i))/(1−r^(2L)).

This follows by the two-end Gaussian regression, or from the difference equation (1+r²)k(i)=r[k(i−1)+k(i+1)] with k(0)=1, k(L)=0. Also k(i)−k(i+1)=(1−r)(r^i+r^(2L−i−1))/(1−r^(2L)). Thus each local linear spatial curl or time-difference mean is O(h⁻² exp(−c b/h) W) at either mark: one differentiated mode is bounded by C h⁻³ᐟ²√ε exp(−bε) times |w_λ|; apply Cauchy–Schwarz and sum ε exp(−2bε). The same proof works with a smaller norm Σ exp(−bε)|w_λ|², lowering the exponent constant. Independent gauge-gradient increments have zero mean and no cross covariance at disjoint steps.

Write K_i=Y_i^T S_i Y_i with bounded diagonal coefficients S_i of both signs, where Y_i includes the time differences and the curl at both ends of the marked step. Let C_ij be the centered cross block and m_i the linear mark mean. Wick gives

    Cov(K_i,K_j | x)=2 tr(S_i C_ij S_j C_ji)+4 m_i^T S_i C_ij S_j m_j.
    E[K_i|x]−E[K_i|0]=m_i^T S_i m_i.

The previous h⁻⁴ cross bound and h⁻⁸ vacuum lower bound therefore yield a relative conditional error ≤ C exp(−c b/h)(1+W²). If an endpoint law on the normalized pins is prescribed, mix the normalized bridge laws (not unnormalized weights). The law of total covariance supplies a second term that the estimate at each fixed end cannot see. Cauchy–Schwarz gives the combined bound

    |Cov_mix−Cov_vac| / Cov_vac
      ≤ C exp(−c b/h)(1+E W²+E W⁴).

This is a Gaussian statement for arbitrary such laws with finite fourth moment, and a compact ordered-limit statement for finite mixtures at each fixed geometry. It gives no moment estimate under the natural compact Wilson exterior law. It is possible to work with the filtered version of W in both terms, but no replacement by an ordinary absolute microscopic distance is justified.

## Sharpness: coherent single-mode mixing and the exterior-mean term

Fix b/h and t/h in positive bounded intervals with b≥h. For odd h put one color of the actual k=(1,1,0) transverse eigenmode at the left endpoint, with standardized amplitude W, and no other mode. This is the explicit central-cell polarization (1,−1,0)/√2 from the [local signed mark calculation](2026-12-07-wilson-cube-global-local-signed-cancellation.md). Its single nonzero central curl coefficient is Θ(h⁻⁵ᐟ²), and its local edge coefficients are O(h⁻⁵ᐟ²). Since √v=Θ(√h) and k(i)=Θ(1) at both marks, spatial means are Θ(W h⁻²) and time-difference means O(W h⁻³). The mean of the signed quadratic mark thus shifts by positive Θ(W² h⁻⁴) at both steps. No time/spatial cancellation removes this shift.

For the conditional covariance correction, do not treat the signed cross block as a positive matrix. The leading mean has support only on the two copies of the central 12 curl, with the same sign at both times. For those entries the bridge covariance is a sum of squared curl evaluations times positive same-mode bridge Green functions. The selected mode alone gives Ω(h⁻⁴) at every such cross entry when b/h and t/h stay in the stipulated intervals: for i≤j the Green factor is v r^(j−i)(1−r^(2i))(1−r^(2(L−j)))/(1−r^(2L)). Every contribution involving a temporal mean is O(W² h⁻⁹) by the cross-block bound. Therefore the signed conditional increment relative to the flat-pin covariance is positive Θ(W² h⁻⁸) in this example.

Finally choose the flat left pin or the coherent one with probabilities 1−p and p; the coherent pin may also have a uniformly rotated color orientation without changing the calculation. The retained mean covariance is positive Θ(p(1−p)W⁴ h⁻⁸), exactly p(1−p) times the two deterministic mean shifts. This is a normalized finite mixture of actual compact pin experiments before the ordered limit. The term is not an artifact of noninvariant marks, and it cannot be recovered from the fixed-end covariance alone. For example p=W⁻⁴ as W grows gives vanishing mean-square budget from the spikes and an order-one vacuum-relative exterior covariance. For h-dependent W take the compact limit at each fixed h first; no uniformity in h, W or β is inferred.

## Verdict

The vacuum buffer is robust against controlled normalized coherent endpoints in this ordered benchmark, but only controlling the second moment or the probability of atypical endpoints misses a real source-scale term. The next useful test is an interacting, source-weighted exterior estimate at fixed physical separation (or a multiscale conditioning scheme that controls that term explicitly), not another flat boundary comparison. The bound does not provide that estimate, identify the invariant stress spectrum, prove an inverse moment, or imply a mass gap. This mechanism is compatible with massless transverse Maxwell modes, which are precisely the source of the 1/h scale used here. The prescribed mixture is not a counterexample to ordinary Wilson exterior statistics.

Verification: independent endpoint regression and second-order Dirichlet recurrence; independent centered Gaussian expansion and conditional decomposition; 74,074 exact rational checks of the finite bridge and the mixed Wick identity. The mode sharpness uses the exact filled-cube center polarization and explicit signs, not a numerical fit.
