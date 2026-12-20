# The exact static Schur operator and linear clock can still hide the inverse-fifth source

Track A C/D1 · base `36b72b9eb128cd9467cc45d846c11fd84bfae2fe` · vacuum-side diagnostic for [the actual compact Wilson high-spin Schur reduction](2026-12-19-wilson-static-schur-source.md). This is a reversible positive-kernel countercontrol, **not** a construction of soft states in SU(2). It addresses the proposed upgrade from multiplicative low counting to a *source* estimate using the exact Schur operator and its full zero-energy clock derivative. It is distinct from [rare conditional-memory loss](2026-12-19-conditional-rare-memory-hides-soft-response.md): the discarded block has a fixed hard floor, no rare event is used, and both the exact Schur operator and its linear time correction are kept.

## 1. Exact retained low-energy equation

For a positive vacuum-relative operator with blocks A,B,D and D strictly positive, let S=A−B*D⁻¹B and G=I+B*D⁻²B. At energy ω below D, the original retained eigenvector u obeys

    [S−ωG−ω²W(ω)]u=0,
    W(ω)=B*D⁻²(D−ω)⁻¹B.

The eliminated component is −(D−ω)⁻¹Bu. For a completely retained mark, there is no eliminated-source dressing, but u is still an eigenvector of the nonlinear pencil, not of S−ωG. Low counting or multiplicative eigenvalue comparison does not replace the above equation. The relevant missing term is quadratic **rotation** of the retained low eigenvector, not an error in the physical clock scale or discarding a component of the source.

## 2. Countercontrol without a rare event

On a real four-dimensional block use

    D=diag(2,4),  B=[[1,1],[2,−2]],
    S=diag(ε,1), A=S+B*D⁻¹B, G=(3/2)I,    w=e₂.

The block operator L is positive for ε>0 by completing the square, and a single simple eigenvalue tends to zero as ε→0 (all three remaining eigenvalues have a strictly positive lower bound by continuity and the rank-one kernel at ε=0). The linear-clock generalized pencil predicts a soft line at 2ε/3 with **exactly zero** mark weight. Yet W₁₂(0)=1/16. For the actual soft line at ω, set the first retained coordinate to 1. Then

    u₂=ω² W₂₁(ω)/[1−(3/2)ω−ω²W₂₂(ω)] = ω²/16+O(ω³),
    ε=(3/2)ω+O(ω²).

The squared norm of the full unnormalized eigenvector tends to 3/2. Thus the actual normalized soft weight is ω⁴/384+O(ω⁵). The full inverse fourth stays bounded, while this line alone contributes (1/384+O(ω))/ω to the inverse fifth. The calculation uses the true source, already in the retained block, and the exact physical frequency. If the operator pencil keeps its quadratic term −ω²W(0), the soft-to-hard coordinate at the *actual frequency* is reproduced to O(ω³); its squared inverse-fifth error tends to zero. This is a coefficient necessity test in the fixed four-mode control, not an estimate for a growing retained subspace. In particular, dropping quadratic operator rotation is different from dropping quadratic source dressing when Qw≠0.

For a positive-kernel realization, take the stationary four-dimensional Gaussian Ornstein–Uhlenbeck process with symmetric drift L and covariance I. The time-h transfer has Gaussian conditional covariance I−exp(−2hL)>0 and is reversible under the standard Gaussian, hence has a strictly positive kernel with respect to that law for every h>0. It is also a positive operator by the self-adjoint semigroup property. The centered first chaos is exactly this four-dimensional block, with the literal conditional expectation onto the first two coordinates acting as this retained projection there. The linear source x₂ has norm one; alternatively use the centered bounded mark sign(x₂). The normalized Hermite coefficients c_k of sign along its own coordinate have sum of squares one and c₁²=2/π. In the diagonal Gaussian basis, its pure-soft level k has squared coefficient |c_k|² |ρ|^(2k), where ρ is the overlap of x₂ with the normalized soft eigenvector. This follows from the Hermite generating function, or conditional Gaussian expectation. The rest of its expansion contains at least one hard oscillator and has bounded inverse moments. Since |ρ|²=O(ω⁴), all pure-soft inverse-fourth terms together are bounded by ω⁻⁴|ρ|², whereas the k=1 term still diverges in inverse fifth. The quadratic Markov surrogate on retained coordinates with drift G⁻¹S keeps the same mark depending only on the hard second coordinate and has no soft contribution. Independent spatial copies preserve the variance-normalized homogeneous source weight; this only checks extensive normalization, not actual spatially connected Wilson dynamics. The uniform high-block assertion in this realization is used **only in first chaos**, not for the entire nonlinear Gaussian Hilbert space.

## 3. Consequence for the Wilson research path

The high-spin D floor in the actual fixed-regulator Wilson reduction justifies analyticity of W in this window. It does **not** control the cross-band form of W₁₂ for the retained true-vacuum stress. Even if a future argument made G scalar and made the static retained source perfectly dark, an O(ω²) rotation can still leave a non-summable inverse fifth. Keeping S,G, and the original source is not sufficient; one must pay the quadratic clock-response coefficient jointly with the signed source, or use the original physical dynamics. The useful next test is an actual Wilson connected estimate on the vacuum-weighted quadratic clock/source cross-band form, not a higher-order Taylor expansion alone. This is not a gap claim for either the stress channel or the dense physical family, no assertion that actual Wilson saturates the debit, and no fixed-period or continuum result. Maxwell and gapless spectral controls remain in force.

[Exact arithmetic replay](verify-wilson-schur-linear-clock-false-darkness-2026-12-20.mjs): 17874 rational checks across 993 prescribed soft frequencies, constructed by solving the determinant equation for ε rather than extracting a rounded small eigenvalue. The analytic Gaussian realization, all-frequency asymptotic and physical scope are separate from the arithmetic replay.
