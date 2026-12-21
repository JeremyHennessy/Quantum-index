# Exact finite positive-time audit cannot certify the inverse-fifth trace weight

Track A C/D1 · base 81559ce665967fd8639f775e03b50174133f341d. Falsification of an inference from finitely many **exact** positive-time, off-contact conserved-tensor checks plus arbitrarily good uniform absolute approximation. The countermodel is relativistic and reflection positive with an ordinary nonzero trace; it is not the Wilson theory, and its conserved improvement tensor is not a Noether stress tensor. It complements the [matched Wilson transport result](2026-12-21-wilson-occupied-link-signed-source-transport.md), which pays the transport discrepancy, not an infrared inequality on the surviving source.

## 1. Construct positive relativistic tensors

For s>0 let C_s(x) be the massive scalar Euclidean covariance in four dimensions,

    C_s(x) = integral_(0,infinity) (4πt)^(-2) exp(-|x|²/(4t)-ts) dt,

understood distributionally on all of space. For a finite nonnegative mass-squared measure μ of bounded support use the [Lehmann spectral mixture](https://inspirehep.net/literature/40929) C_μ=∫C_s μ(ds) for a centered generalized free scalar φ. At positive times, the spatial Fourier transform of the reflected covariance is exp(-E_s(p)(t+t'))/(2E_s(p)), E_s(p)=sqrt(|p|²+s). Its test form is the integral of squared Laplace transforms against positive weights, so the mixture is reflection positive; the Gaussian field inherits positivity by its Wick construction ([Osterwalder–Schrader background](https://projecteuclid.org/journals/communications-in-mathematical-physics/volume-31/issue-2/Axioms-for-Euclidean-Greens-functions/cmp/1103858969.pdf#page=1)). Causal commutators in the corresponding generalized free field follow by integrating the individual massive scalar commutators, each supported in the light cone.

Apply the real differential operator L_(μν)=∂_μ∂_ν−δ_(μν)Δ to φ. The symmetric tensor T_(μν)=L_(μν)φ is conserved identically; it transforms as a tensor under reflection, and its smeared positive-time tests pull back to positive-time scalar tests since L* preserves their support. Its trace is −3Δφ. Away from contact, Δ C_s=s C_s, so the actual positive scalar trace spectral measure is σ(ds)=9s² μ(ds). In particular the weaker inverse-second mass-squared budget on (0,1] is finite whenever μ is finite there. The construction asserts the conservation Ward identity only, not the normalization of translation generators, a trace anomaly, or a Wilson stress tensor. Its integrated improvement charge is not the Hamiltonian.

## 2. Exactly preserve any finite eligible transcript

Fix I=[u,v] with 0<u<v<1 and a low tail cutoff 0<δ<u. Start with μ₀=1_I ds. Let f₁,...,f_m be any finite list of real analytic functions of s∈(0,1) whose integrals against the tail below are finite in absolute value. Examples include components of finitely many off-contact Euclidean tensor evaluations, compactly supported smears bounded away from contact, finitely many positive-time derivatives, scalar normalization, and the weaker inverse-second budget itself (a constant test on this μ). This does not include an exact projector onto (0,δ), or the target inverse-5/2 functional, which is infinite for the proposed tail. Include only independent functions; analytic continuation implies restriction to I preserves independence. The Gram matrix G_ab=∫_I f_a(s)f_b(s) ds is strictly positive: vanishing of an analytic linear combination almost everywhere on I implies it vanishes throughout the connected domain.

On (0,δ) put

    ℓ(s) = s^(-1/2)/log(e/s),    m_a = ∫_0^δ f_a(s)ℓ(s) ds.
    h(s) = −f(s)^T G^(-1)m    on I.

Then μ_ε=μ₀+ε[1_(0,δ)ℓ(s)+1_I h(s)]ds is nonnegative for ε>0 small enough that ε||h||∞≤1/2, and ∫f_a dμ_ε=∫f_a dμ₀ **exactly**. This includes nonlinear decisions based only on these numbers and a finite adaptive audit evaluated on μ₀: use the finite tests on its gapped transcript, and identical answers reproduce the same choices. Finite numerical error is not the reason for the failure. For each off-contact positive-time derivative above, analyticity in s>0 follows by taking the heat integral for complex s with Re s>0, locally dominated at t=∞ by the mass exponential and at t=0 by the off-contact Gaussian. Integrability at s=0 follows from the derivative bounds below. Add the constant test whenever exact total mass or budget is needed.

Both tensors retain a genuinely nonzero high-mass trace and have no atom at zero. Their measures agree exactly above v and differ by arbitrarily small total variation on the full mass range. The gapped model has finite inverse 5/2. The second has σ density 9ε s^(3/2)/log(e/s) below δ, therefore

    integral_0^δ s^(-5/2) σ(ds) = 9ε integral_0^δ ds/[s log(e/s)] = infinity.

Dyadic mass-squared shells have weighted contributions comparable to ε/j and unweighted Ward-budget contributions comparable to ε·2^(-j/2)/j. Thus the test still fails for a logarithmically improved spectrum and a finite weaker moment. Taking a finite tail truncation changes the conclusion about the complete model, so fixtures may not stand in for this limiting argument.

## 3. Absolute error and the actual long-distance difference

For x≠0, derivatives of the Gaussian heat kernel of order k are bounded by C_k t^(-k/2) times a Gaussian with a widened variance. Integrating over t while dropping exp(-ts) proves |∂^k C_s(x)|≤C_k |x|^(-2-k) uniformly in s≥0. Hence the difference of full tensor covariances, including any fixed finite number j of additional derivatives, is bounded by C_j ||μ_ε−μ₀||_TV |x|^(-6-j), uniformly at all separations bounded away from contact. The norm here is total variation of a finite signed measure; it can be arbitrarily small independently of the divergent moment.

Nevertheless the positive trace two-point function of the second model has a genuine tail of order ε r^(-7)/log r as r=|x|→∞; the first is exponentially decreasing. For the low part use C_s(r)=r^(-2) C_(r²s)(1). After setting w=r²s, its contribution is

    9ε r^(-7) integral_0^(δr²) w^(3/2) C_w(1) / log(e r²/w) dw.

On 0<w≤r, log r divided by the denominator is bounded and tends to 1/2 at fixed w. For w>r use C_w(1)≤C exp(-c sqrt(w)), obtained by reserving half of the two heat exponents and applying AM–GM to the other half, then dropping a remaining nonpositive term. The tail beyond r is negligible even after multiplication by log r. Dominated convergence gives the strictly positive leading constant (9/2)∫_0^∞ w^(3/2) C_w(1)dw. The part supported on I is exponentially decreasing by the same bound. Thus uniform absolute closeness and exact finite inspection can coexist with a qualitative change in the long-distance mechanism.

## Scope and pivot

This rules out promoting any finite set of these spectral diagnostics, even exact on its gapped benchmark, to a physical decay certificate by positivity, conservation and a Ward budget alone. It does not refute actual Wilson-specific source overlap suppression or a uniformly weighted infinite-scale inequality. The countermodel is vacuum/relativistic and independent of the already-verified finite-period excited Bohr control; matching it does not explain Wilson's correlated exterior or prove hidden modes there. What must now be tested is an interacting bound on the unchanged retained source over all fine positive shells, with a summable remainder; the comparison accuracy already obtained is not that bound.

[Exact fixture](verify-positive-time-finite-audit-hidden-trace-2026-12-21.mjs): 5,460 rational assertions for a discrete dyadic analogue, exact compensated moments, positivity, and the inverse-moment shell factors. The analytic proofs above handle arbitrary eligible tests, continuum positivity, and the tail.
