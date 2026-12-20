# A gapped extensive lattice can retain a sharp ordinary thermal low-frequency response

Track A C/D1 · base `56259c1e6a4579ee1deedfeb450782c521973949`. This is a falsification of a **generic cooling argument**, not a Wilson model or a new assertion about the Wilson low band. It isolates populated, near-degenerate physical transitions of an unchanged local scalar source, without rare large field values or a vacuum soft state. The exact thermal penalty in this control is β exp(−βΔ) times the square of the frequency resolution, not merely an error tending to zero as β grows.

## 1. Local gapped model, unchanged scalar

Use an even periodic three-dimensional cubic lattice of N sites and three fermionic orbitals a,b,c at each site, with the usual finite CAR Fock space. The local Hamiltonian is the second quantization of a diagonal Bloch matrix with entries

    e_a(k)=Δ+t S(k),   e_b(k)=Δ−t S(k),   e_c(k)=−Γ,
    S(k)=cos(k_1)+cos(k_2)+cos(k_3),   Δ>3t>0,   Γ>0.

This is nearest-neighbor hopping plus on-site terms. Subtract its vacuum energy −NΓ. The unique vacuum has every c orbital filled and no a or b particles. The full vacuum-relative gap is at least min(Δ−3t,Γ)>0, uniformly in N; restricting to the vacuum particle-number sector only increases the lower bound. The model is extensive, translation invariant and cubic invariant. Every orbital transforms as a spatial scalar.

Let M=N^(−1/2) Σ_x m_x with

    m_x=a_x† b_x+b_x† a_x+a_x† c_x+c_x† a_x.

The mark is Hermitian, local, even, particle-number neutral and bounded by 2 on every site. It is the exact normalized derivative of the local family H+sΣ_x m_x, with a stable vacuum gap for sufficiently small |s| by the one-particle operator norm estimate on its 3×3 perturbation. Subtracting any multiple of the unperturbed H affects only zero Bohr differences. No truncation is needed to make the mark bounded. At zero temperature a↔b annihilates the vacuum, while c→a has nonzero overlap and excitation energies in [Γ+Δ−3t,Γ+Δ+3t]. Thus the full source is not artificially zero and has a positive vacuum threshold.

## 2. Exact original-temperature spectrum

Use the positive-frequency dissipative measure, with weight (ρ_i−ρ_j)|M_ij|² for E_j>E_i in the *same* original Gibbs state. This is the commutator convention of [Kubo's linear-response formula](https://www.jstage.jst.go.jp/article/jpsj1946/12/6/12_6_570/_article), with no extra frequency denominator. Translation makes the two channels preserve k. Their occupation changes are distinct, so the thermal sum of cross terms is exactly zero in a joint occupation basis, including accidental energy degeneracies. Equivalently Σ over basis entries in each degenerate block gives its invariant Hilbert–Schmidt weight. For a lower orbital l and a higher orbital h at the same k, tracing over every untouched occupation gives

    f_β(e_l)(1−f_β(e_h))−f_β(e_h)(1−f_β(e_l))=f_β(e_l)−f_β(e_h),
    f_β(u)=1/(1+exp(βu)).

Both common energy populations are included; there is no restriction to a globally low-particle state. For 0<ω<Γ+Δ−3t only a↔b contributes. Writing ω=2t|S(k)|, its weight at this k is exactly

    w_β(ω)=sinh(βω/2)/(cosh(βΔ)+cosh(βω/2)).

Exact zero differences give no weight and are not replaced by a positive line. The finite-volume spectral measure below the c→a floor is (1/N)Σ_(k:ω>0) w_β(ω) δ_ω. The sums converge against continuous tests after N→∞; for fixed positive shells considered below their faces have Haar measure zero. Dense low positive differences occur *between* excited physical states; a positive threshold above the vacuum does not forbid them.

## 3. Quantitative obstruction and its sharp scope

The critical values of S are ±3 and ±1 since vanishing gradient forces every sine to vanish. Hence at levels |u|<1 its push-forward of normalized torus measure has smooth coarea density g(u), even under adding π to each coordinate and strictly positive near zero, as witnessed by a regular neighborhood of (π/2,π/2,π/2). The density of positive ω=2t|S| is g(ω/(2t))/t. For fixed β>0,

    dμ_β/dω = [g(0)/t] [β/(2(cosh(βΔ)+1))] ω + O_β(ω³).

In particular, for fixed sufficiently small r_0, 0<r<r_0 and βr≤1, constants independent of r,β give

    μ_β([r,2r]) ≍ β exp(−βΔ) r²,
    ∫_[r,2r] ω^(−5) dμ_β ≍ β exp(−βΔ) r^(−3).

The comparison uses the positive density bounds, sinh z comparable to z for 0≤z≤1, and cosh(βΔ)+cosh z comparable to exp(βΔ). The inverse-p moment near zero is finite for p<2, logarithmically divergent for p=2, and power divergent for p>2 at every fixed positive inverse temperature. In particular, the ordinary inverse-first test passes while the inverse fifth fails, with the vacuum inverse fifth fully finite. In mass-squared units the same target is the inverse-5/2 moment of the push-forward by ω↦ω².

For clarity about ordered limits: fix 0<δ<min(t,Γ+Δ−3t). With infrared cutoff ε, β→∞ and βε→0, the near interval [ε,1/β] contributes comparably to β exp(−βΔ)ε^(−3); the lower bound can use just [ε,2ε]. The remaining interval [1/β,δ] is bounded by C β^5 exp(−β(Δ−δ/2)) and tends to zero, using w_β(ω)≤f_β(Δ−ω/2). It follows that this truncated soft error vanishes **iff** β exp(−βΔ)ε^(−3)→0 in that joint regime. Taking β=(3/Δ)log(1/ε) alone is insufficient; an additive (γ/Δ)log log(1/ε) with γ>1 suffices for this particular truncated limit. Neither this required rate nor the activated energy Δ can be transferred to Wilson. Taking β→∞ first at fixed resolution removes this soft response and is consistent with a gapped vacuum.

## Decision

The paid rare-field debit cannot address this failure: the mark is everywhere bounded, the control is genuinely gapped and extensive, and the term persists with the full Gibbs trace and both common-energy occupancies. Positivity, genuine physical energies, locality, a vacuum gap, source neutrality and exponential fixed-resolution cooling therefore do **not** suffice for the unchanged finite-period inverse fifth. This is a different test from gapless Maxwell or logarithmically improved gapless spectra, the [thermal indistinguishability](2026-12-17-wilson-common-energy-thermal-ambiguity.md) control or a source-bright near-crossing at one fixed Wilson regulator. It does not assert a positive soft thermal coefficient in Wilson, where interacting selection or cancellation could matter. Next seek a Wilson-specific retained-source estimate jointly in positive Bohr frequency and common Gibbs energy, or prove a weighted original-period comparison that justifies the order of the cooling limit. Do not count an exponent in β alone, removal of a stationary contact term, or the latest rare-field clipping budget as paying this debt. The connected low vacuum source, physical calibration, weighted moment and common threshold remain open.

[Internal reproducible check](verify-gapped-ordinary-thermal-bohr-weight-2026-12-20.mjs): 1,915,087 Fock-basis identities, inequalities and independent cubic momentum quadrature assertions. Tested r=1/8 through 1/128; the scaled shell weights and inverse costs stabilize as predicted. The regular level-set argument and sums above, not these numerical checks, establish the exponents. No external referee review.
