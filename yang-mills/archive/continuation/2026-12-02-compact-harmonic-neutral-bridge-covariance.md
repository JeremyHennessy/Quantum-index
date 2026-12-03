# A neutral harmonic Wilson bridge carries an exact power-law covariance

2026-12-02 UTC. A concrete gauge-invariant observable in the [true fixed compact half-cylinder weak limit](2026-12-02-compact-wilson-relative-root-orientation-transport.md). This constructs neutral conditional information at arbitrarily many normal steps **after** taking the fixed-geometry weak limit. It is not the normalized stress trace or a physical native double limit.

Take a normalized constant tangential harmonic cochain b on the periodic cross-section, supported in one direction, with κ=0. Use the preceding prescribed endpoint cochains (b u_\pm/\sqrt\beta). At an interior normal step t≥1 form mixed plaquette holonomies, transport their principal imaginary logs to a common upper root by fixed normal-forest paths followed by upper tangential paths, and project onto b. Set F_{β,t} to β/2 times the squared norm of that transported sum. This is an actual gauge-invariant neutral mark: all terms transform by the same root adjoint, with the log equivariant outside its Haar-null branch cut. The mark is spatially averaged, not a local plaquette or a Ward-normalized trace.

In the exact upper-root gauge used previously, all interior normal forest links are one, upper tangent transport tends to identity, and for each fixed interior step the scaled transported plaquette logs converge to the corresponding linear normal differences. Thus F_{β,t} tends to (1/2)|E_t|² where E_t=y_{t+1}−y_t for the harmonic mode. The compact Laplace estimate also gives joint moment convergence: in the fixed quiet chart the scaled logs have a polynomial bound in the rescaled free variables, and outside it the mark is at most O(β) at fixed geometry, with exponentially small probability up to a polynomial factor.

At fixed relative rotation R, the κ=0 Gaussian action for the mode is (rac12\sum_{t=0}^{T-1}|E_t|²) with fixed total (Delta=u_+−R u_-). Thus the increments are independent standard Gaussian vectors conditioned on their sum: their common mean is Δ/T and the centered covariance is ((\delta_{ts}−1/T) I_3). Orthogonal modes and the bottom longitudinal gauge term do not affect this harmonic marginal. In particular for distinct interior steps t,s, the conditional Wick covariance of their half-squared magnitudes is

    Cov(F_t,F_s | R) = 3/(2T²) − |Δ|²/T³.

The conditional means are both (rac32(1−1/T)+|Delta|²/(2T²)). On averaging with the actual limiting R law the complete covariance is therefore

    lim_(β→∞) Cov(F_(β,t),F_(β,s))
       = 3/(2T²) − E_R|Δ|²/T³ + Var_R(|Δ|²)/(4T⁴).                   (1)

With both identity cuts, R is Haar and Δ=0, so (1) is **exactly** 3/(2T²). With fixed nonzero boundary colors the leading term as T grows after the weak limit remains 3/(2T²), but the sign at an arbitrary finite T and arbitrary colors is not asserted. A negative covariance of linear increments due to the fixed endpoint constraint becomes a positive centered neutral quadratic covariance at identity boundaries. The bound holds, for example, when t,s are chosen at normal distances proportional to T for each fixed geometry before taking β large.

This identifies an explicit slow channel even with flat tangential data and no boundary handedness bias. The global harmonic mode and its bridge constraint are essential: this is not an infinite-volume typical Wilson vacuum, a localized physical stress source, evidence for non-Abelian mass generation, or a counterexample to a possible native gap. It shows why discarding high energy and quotient sign paths does not by itself give contraction of all continuous normalized neutral data. The hard next step is a true interacting bound with actual native source, thermodynamic and physical limits, not a different fit of this harmonic power.

Independent internal review checked the transported observable and Wick coefficients; [125 exact integer covariance fixtures](2026-12-02-harmonic-neutral-bridge-fixture.mjs) verified the three-color bridge denominator and contraction algebra.
