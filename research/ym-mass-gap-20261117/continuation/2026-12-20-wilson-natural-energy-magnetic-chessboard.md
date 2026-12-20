# Natural-energy tails of the original Wilson magnetic source

Track A C/D1 · base `e20439a2e2b3890398723f2f39049ac4332adf20`. Combines the actual Hamiltonian exponential-energy estimate with spatial site reflections to obtain **uniform local exponential moments in κ w_p**, not merely in the unscaled plaquette defect. This removes the weak-coupling factor in the local magnetic vacuum norm and prices local far-field clipping in the original relative graph norm. The long-distance connected source and physical inverse-fifth moment remain open.

## 1. Disseminate actual spatial plaquette marks, on the original time law

Use the same compact SU(2) spatial Wilson Hamiltonian H=−aΔ+U, a=(2κ)⁻¹, κ≥1, U=Σ V_p, V_p=κw_p. Take finite periodic spatial boxes with even side lengths at least four (an even subsequence, not every regulator). Let N be the number of spatial sites. At any central time, the vacuum measure μ=Ω²dHaar is reflection positive across opposing spatial **site** planes: on finite Euclidean cylinders condition on all fixed-plane link trajectories. Every plaquette interaction is in one closed half; the two halves have independent Brownian references and exactly reflected conditional weights. Fixed-plane interactions go into the positive retained measure. The disintegration works for bounded closed-half functions including shared-plane data, as in the [actual reflected first-current Gram](2026-12-20-wilson-reflected-force-front-boundary-gram.md). Positivity passes to the vacuum limit of the bounded expectations.

For the original physical Gibbs trace at B, use the [exact Gauss-period bridge construction](2026-12-14-wilson-radial-chessboard.md) with the time continuum limit taken at the fixed box and period. In its spacetime Trotter representation the spatial Wilson, temporal heat plaquette and periodic Gauss gluing factors are local. A spatial **site** reflection splits them into a half times its reflection once the fixed-plane data (including temporal-strand data) are retained; a factor supported entirely on the planes belongs to the retained positive measure. A temporal plaquette that touches a fixed plane and extends one spatial step lies in one closed half, not both interiors. Thus equal-time spatial marks satisfy the same site RP. No partition function of a restricted or different thermal model is substituted. Boundedness at each finite box permits taking the original Trotter limit before using the inequality uniformly.

For a subset S of distinct spatial plaquettes, attach the marked faces to their lower-corner unit cubes. Let m(S) count occupied cubes. A single such cube has at most one mark per orientation, pulled back to its reflecting face (possibly the upper transverse boundary). When that cube is disseminated over all N translated unit cubes by site reflections, each oriented plaquette participates at most twice: both planar intervals are fixed by its planar anchor and only the transverse coordinate has the two neighbor-cube choices. Reversal of orientation leaves w_p unchanged. Thus, for one disseminated cube with local mark exp(s Σ V_p), the total exponent is at most 2s U. The standard reflection Cauchy–Schwarz [chessboard estimate](https://www.math.ucla.edu/~biskup/PDFs/private/2008-2010/Biskup-LNM08.pdf#page=50), with closed-block functions because the shared boundary remains in the positive form, yields

    E exp(s Σ_(p∈S) V_p) ≤ [E exp(2s U)]^(m(S)/N).

This uses neither independence of marks nor a comparison of their original law to a Gaussian. It is the Hamiltonian counterpart of a [previous isotropic staple estimate](2026-12-17-wilson-staple-exception-chessboard.md), with a different way of paying the fully disseminated average.

## 2. The actual global exponential is paid uniformly without a partition-ratio log κ

From the prior [global weighted heat estimate](2026-12-17-wilson-exceptional-source-band.md), a|∇U|²≤16U and ||exp(θ(t)U)e^(−tH)||≤1, θ(t)=tanh(4t)/4. Take t=1, s=θ(1)/2>0. In the vacuum this gives Eμ exp(2sU)≤exp(2E₀). In the physical Gibbs trace for B>2, Hilbert–Schmidt factorization gives E_B exp(2sU)≤Z(B−2)/Z(B). The original [weak-Wilson energy budget](2026-12-17-wilson-weak-rest-fsum.md) gives E₀≤C N, and ⟨H⟩_(B−2)≤C_bN for B≥2+b log(2+κ), any fixed b>0, so the heat-trace ratio is bounded by exp(2C_b N). These are extensive exponents before taking a chessboard root. We obtain

    E exp(s Σ_(p∈S) V_p) ≤ K_b^m(S).

The constants are independent of κ and volume on the scoped vacuum/cold-period path. Fixed finite packets thus have all local moments uniformly and simultaneous large local magnetic energies pay a cost exponential in their sum; the actual spatial correlations are not removed. In particular ||V_p Ω||≤C, replacing the previous O(√κ) norm estimate. This does not assert operator-norm control on arbitrary low-band states (they were not used as reflection-positive input states).

## 3. Local smooth clipping in the **original** vacuum graph norm

For L≥1, take a fixed smooth cutoff χ(t) between zero for t≤0 and one for t≥1, and put R_L=g_L(V_p)Ω, g_L(x)=xχ(x−L). Exponential moments give ||R_L||≤C exp(−c L). All derivatives have finite stencil. For each relevant unit D, a|D²V_p|≤C, a|D V_p|²≤C V_p, and therefore a|Δg_L(V_p)| and a|D²g_L(V_p)| are bounded pointwise by C(1+V_p)² 1_{V_p≥L}; a|Dg_L(V_p)|² is bounded by C(1+V_p)³ times the same indicator. Apply the [actual local vacuum relative form](2026-12-20-wilson-vacuum-local-energy-and-quadratic-ward.md) in its score version to f=Dg_L(V_p): a²||f Du||²_μ≤a²K||f||²_μ+a²||Df||²_μ with aK bounded. Because G=H−E₀ and G(g_LΩ)=−a(Δg_L+2∇g_L·∇u)Ω, the same exponentially small bound now holds for the full exact graph norm:

    ||R_L|| + ||G R_L|| ≤ C exp(−c L).

This is a cutoff at natural magnetic energy L, not at an O(κ) geometric staple-excess threshold. It includes plaquette defects for which incident forces cancel. It prices absolute error of one local original vacuum source, without granting an inverse moment or an extensive source truncation. Terms from many separated patches may add coherently.

## 4. Immediate improvement to the real mixed bound

The last [vacuum mixed Ward estimate](2026-12-20-wilson-vacuum-local-energy-and-quadratic-ward.md) now has a **constant** Cauchy bound on each kinetic/magnetic commutator in the vacuum: both local vectors have uniformly bounded norm. Keep the former cone Cκ(1+|t|) exp(−c d+c′|t|) outside a radius proportional to 1+|t|+log(2+κ). The signed rest cancellation and inversion are unchanged. The second-distance moment of the commutator row then costs only C(1+|t|+log(2+κ))^5, and the actual tested mixed form obeys

    |Re D_(h_r)(M_θ,E_θ)| ≤ C |θ|² [r⁻¹+log(2+κ)]^5,  0<r≤1.

This replaces the former multiplicative κ in the fixed-resolution bound by an additive logarithmic length. The first-moment Cauchy alternative remains available. This is absolute, not relative to the small original stress shell. Gaussian massless Maxwell also permits bounded local energy moments while the full rest inverse fifth diverges. Hidden neutral common weights, exterior covariance, low-frequency relative normalization and the full continuum claim remain open. Next use the actual curvature tails to control one **connected**, physically normalized low-band term; do not keep optimizing local clipping or treat a source in an arbitrary low state as reflection positive.

[Independent fixture](verify-wilson-natural-energy-magnetic-chessboard-2026-12-20.mjs): 66,962 dissemination, angular derivative, cutoff and weighted score checks. The estimates on the real Wilson law, the graph domain and the Gibbs limit follow from the analytic argument, not from a Wilson sample. No external review or mass-gap claim.
