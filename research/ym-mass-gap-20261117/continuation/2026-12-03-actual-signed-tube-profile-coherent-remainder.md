# Actual signed tube compensation leaves a coherent exterior mean

2026-12-03 UTC. This tests the exact endpoint profiles left by the [dense temporal support splitting](2026-12-02-actual-dense-temporal-mark-support-splitting.md). For a specified linear combination of actual temporal and spatial Wilson prices the leading quadratic endpoint profiles cancel, but the correlated exterior mean and some linear endpoint profiles cannot be dropped. No identification with the complete native stress trace or estimate of its covariance is made.

## A genuine conditional compact comparison

Keep one actual successful Wilson tube in the setting of the [centered compact tube chart](2026-12-02-actual-typical-induced-tube-coupling.md): true frozen exterior, fixed normal transports, four spatial staples per transverse active link, and logarithmic buffers on both sides of the central pair. In a common hub frame write d_(s,a) for the rescaled tangent coordinate of its four actual frozen staples, j_s=Σ_a d_(s,a), and μ_s for the mean in the comparative linearized Gaussian. Its precision is tridiagonal, with central entries 6+o(1) on the diagonal and −1 off-diagonal; endpoint contributions are treated as in the buffered chart. The true compact conditional pair matches its central moments to o(1) with polylogarithmic moment envelopes, even when μ varies with the actual exterior. No unconditioned or ambient Gaussian law is asserted.

With X,Y the two centered tangent vectors, covariance vI at each end and rvI across, the limiting constants are

    v=1/√32,  r=3−√8,  d=μ_0−μ_1.

For the actual temporal F=βh_t and actual spatial star sums S_s=βΣ_(a=1..4)h_(s,a), the comparison gives

    F ↔ ½|X−Y+d|²,
    S_0 ↔ ½Σ_a|X+μ_0−d_(0,a)|², and likewise at time 1.

Errors for these degree-two observables are o(1) in the conditional L² regime on the verified good exteriors. More explicitly, in the true compact-to-Gaussian comparison the log-relative error on the chart is polylog(β)/β and off-chart tails are superpolynomial in β. Bound polynomials on the chart and use the original bounded β-price envelopes on the true complement, with Gaussian tail moments on the comparison complement. The actual central covariance replaces the displayed v,r with o(1) errors also after the fixed polynomial factors in the centered-drift expansion.

For conditional profiles, finite moment convergence alone is not enough. The needed stability follows directly from the same likelihood estimate. For a bounded residual R with E_G[R|X]=0 under the comparison law, the actual conditional L¹ norm is the supremum of expectations against measurable g(X) with |g|≤1; likelihood difference on the common chart costs at most C||R||∞ TV. The L² squared norm is at most ||R||∞ times that L¹ bound. For the actual polynomial residuals, application on a common log cutoff followed by the true and Gaussian tails gives o(1), since the envelope is polylogarithmic and the TV error is polylog(β)/β. The two true additive normal equations from [the uncapped decomposition](2026-12-02-actual-dense-two-sided-neutral-tube-source.md) are uniformly invertible in centered L² because ρ<1. Therefore vanishing conditional residuals give o(1) errors in both actual additive profiles. This is not a comparison of their far-field covariances.

## One can cancel the quadratic endpoint profiles, but not the coherent mean

The additive normal equations for ½|X−Y+d|² are solved explicitly. Conditional Gaussian expectation multiplies degree-one Hermites by r and centered radial quadratic by r². The two centered additive profiles are

    f(X)=c(|X|²−3v)+d·X,
    g(Y)=c(|Y|²−3v)−d·Y,
    c=(1−r)²/[2(1+r²)]=1/3.

The actual conditional mean is 3v(1−r)+½|d|²+o(1). Each spatial sum S_s has quadratic profile coefficient 2 and linear coefficient 4μ_s−j_s, at leading order. Its mean is 6v+½Σ_a|μ_s−d_(s,a)|²+o(1). Hence the signed **genuine Wilson** compensator F−(1/6)(S_0+S_1) cancels both quadratic profiles. Its two residual linear profiles at leading order are

    [d−Δμ_0/6]·X,    [−d−Δμ_1/6]·Y,

where Δμ_s=μ_(s−1)+μ_(s+1)−2μ_s. The relation 4μ_s−j_s=Δμ_s is the tridiagonal mean equation in the limit; the actual small diagonal correction is retained in the o(1) estimate. After removing the common thermal constant the exterior-dependent part of the compensated conditional mean is

    ½|d|² − (1/12) Σ_(s=0,1;a=1..4)|μ_s−d_(s,a)|² + o(1).

This leaves a square of the coherent temporal difference, and a different sign for the spatial misalignment. In particular, putting all four staples equal to an affine tangent b_s=b+ks on the logarithmic block yields μ_s=b_s+o(1) at its center, with the endpoint error geometrically small by the inverse tridiagonal matrix and the original true tube boundary comparison. The compensated conditional mean tends to ½|k|² and its linear profiles still have d=−k. A fixed exterior realizes this genuinely in the compact law: move its four distinct far parallel links in the fixed local normal-transport frames, with each transported staple set to the desired same unit quaternion. Those links and not the active tube can be chosen. Small-angle affine configurations on O(logβ) sites remain inside the proved chart.

## A frequency test, and actual support in the ordinary Wilson law

Take instead a two-color rotating tangent b_s=B(cos(ωs)e1+sin(ωs)e2) common to all four staples, at any fixed nonzero frequency. Write λ=2−2 cosω, κ=4/(4+λ). Then μ_s=κ b_s+o(1) in the center. After subtracting the common thermal constants, the conditional means are ½κ²B²λ for each temporal mark and κ²B²λ²/32 for each individual spatial face. Any fixed linear combination using finitely many offsets of these marks along this tube thus leaves

    κ²B² [A λ/2 + B_weight λ²/32] + o(1)

where A and B_weight are the total temporal and spatial weights. This cannot vanish at all frequencies unless both totals vanish. The tuned combination itself is κ²B²(λ/2−λ²/24)>0 on this rotating family, while zero-sum staples with nonzero tangential dispersion leave a negative mean under the same compensation. There is no general sign or total cancellation. This tests this class of linear probes, not arbitrary transported native polynomials or zero-total-weight derivatives. Neither this error estimate nor the affine test alone is relative to a vanishing frequency.

The prescribed exterior profile is not merely outside the support of the true law. For one embedded tube of length O(logβ), condition on the complement of the four private far parallel pivots per time, including the actual active spins and fixed normals for this filling argument. By true local action tails and a finite union, the event that every incident face and every active temporal face has βh≤K logβ has probability tending to one, with large fixed K. Its projection onto the complement admits a good old pivot assignment and has probability at least as large. The actual frozen active spins in transported coordinates then lie within O(log^(3/2)β/√β) of their central hub by telescoping, and each previous staple is within O(√logβ/√β) of its active spin.

For each such complement, fill the private pivot caps of radius η/√β around the target affine or rotating staple profiles selected using this hub, inverting each fixed staple isometry. All changed pivot displacements from a good old assignment are O(log^(3/2)β/√β). By the chord triangle bound every changed incident face costs at most O(log³β) in scaled action, even when an incident face contains multiple selected pivots. There are O(logβ) such faces. The conditional unnormalized incident density normalizer is at most one, since the prices are nonnegative and Haar is normalized. The product Haar cap volume is exp(−O(log²β)), with the same conclusion even for additional polylogarithmic narrowing of η. It follows that the ordinary Wilson probability of an exterior admitting the target profile (some transported hub and directions) is at least exp[−C(logβ)^4]. This event describes only the inactive data; freezing the actual active spins to select the hub was a device in the lower-bound proof. Positive margins on the compensated mean persist on sufficiently narrow tubes around a fixed nonzero slope or frequency. The lower bound is a^{o(1)} on the logarithmic clock in the sense that it rules out a uniform upper by a fixed positive power of a for this exterior event. It is not a source-tilted probability or a lower bound on a normalized connected pairing.

Only the local thermal quadratic profiles have been paid by this particular signed subtraction, not the physically normalized separated trace's exterior mean. The calculation makes no inference from a perturbative response to spontaneous covariance, and does not turn off Maxwell, soft modes, or hidden singlets. [Fixture](2026-12-03-verify-actual-signed-tube-profile-coherent-remainder.mjs) checks the Hermite equations and frequency formulas. Independent internal review checked the true tube geometry, phase signs, coherent residuals, and non-power-small bare support. No missing moment or mass-gap result follows.
