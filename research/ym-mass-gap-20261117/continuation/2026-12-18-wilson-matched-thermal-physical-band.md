# Matched-handle thermal spectral comparison on the full physical Gauss sector

December 18, 2026 UTC · Track A C/D1. In the Hamiltonian Wilson clock, the previous [vacuum matched-residual comparison](2026-12-18-wilson-matched-residual-physical-band.md) extends to a positive physical Gibbs transition measure, including all common thermal energies and arbitrarily small positive differences. The dissipative convention gives a low-band inverse-first estimate for the **measurement difference only**. This does not pay the unchanged ambient signal.

## Original interacting thermal law, without deleting the gauge projector

Take finite spatial lattice, H=−aΔ+κW, a=(2κ)⁻¹, and the heat trace on the Gauss-invariant sector at period β, with ordinary Haar link measure. Write the physical projector as compact gauge average `P=∫R_g dg`. For gauge-invariant multiplication insertions, the projected trace can be written using the positive Feynman–Kac kernel on link configurations with the final configuration a gauge transform of the initial one, then integrated over the initial configuration and g. The insertion clocks can be moved together by trace cyclicity. The twisted temporal boundary is in the retained complement, not used as an independent bridge. Neither a bound on the full thermal partition function nor a cutoff on the two spectral energies is needed.

Use t₀=3/κ; assume β>5/κ. Two conditioning intervals, each with half-width 1/κ and centers separated by t₀, then fit disjointly within the period without crossing its seam. For each pair of marked plaquettes, condition on the twist, endpoints and the complement of the interiors of each set of selected handle links. At this conditioning the omitted Brownian bridges and all their Wilson potential factors split between the two intervals, even when the spatial handles coincide. Within each interval the earlier selection of links with no common plaquette ensures the same endpoint-uniform conditional Haar bound as in the vacuum. This argument uses the actual compact Hamiltonian thermal path, not an auxiliary update dynamics.

Let d=(2κ Z/√V)Σ_p(Y_p−W_p−⟨Y_p−W_p⟩_β), with the unchanged source factor and with thermal centering. The conditional mean bound CδW_p and the product of the two independent conditional residual means give

    0 ≤ C_d(t₀)=Tr_phys(e^{−(β−t₀)H} d* e^{−t₀H} d)/Z_β ≤ K,
    K=C |Z|² κ² V δ².

For the inequalities use a real source, or a common complex scalar times real insertions as written; conjugation then only changes the prefactor to |Z|². The disconnected centering term costs the same O(δ²), even though the two exteriors can be correlated. The lower bound is a Hilbert–Schmidt square, not positivity of individual real-space covariance terms.

## Physical dissipative low band

In an exact physical energy basis, define w=E_j−E_i>0 and p_i=e^{−β E_i}/Z_β. The contribution of i↔j to C_d(t₀) is

    2√(p_i p_j) cosh((β/2−t₀)w) |d_ji|².

The exact energy-block diagonal terms are also nonnegative. Define μ_d on (0,∞) by weights (p_i−p_j)|d_ji|² for the same pairs, summing all common energies. On each pair the ratio of the dissipative weight to the contribution above is

    sinh(βw/2)/cosh((β/2−t₀)w) ≤ e^{t₀w} tanh(βw/2).

Indeed cosh(x−y)≥e^{−y}cosh(x) for x,y≥0, by the two exponential terms. This remains valid if t₀>β/2. Consequently

    μ_d((0,b]) ≤ K e^{t₀ b} min(1,βb/2),
    ∫_(0,b] μ_d(dw)/w ≤ (β/2) e^{t₀ b} K.

The exact same spectral weights make the filter a positive quadratic norm. Thus for **any** Borel I⊂(0,b] the square roots of the dissipative inverse-first integrals of the original source F and the matched readout F_Y differ by at most √((β/2)e^{t₀b}K), by Minkowski on their transition amplitudes. There is no threshold assumption on either E_i or E_j, no diagonal-to-offdiagonal substitution and no cancellation of positive residual weights against stationary pairs. Diagonal energy pairs are included in bounding C_d but contribute exactly zero to μ_d by definition.

If E_phys=E/ℓ, use β=β_phys/ℓ and b=ℓ B. The physical inverse-first estimate picks up ℓ and has prefactor (β_phys/2)e^{t₀ℓ B}K. For fixed physical period and box, logarithmic κ, handles of length ≳ℓ⁻¹ and polynomial calibration, K is superpolynomially small. This gives a controlled comparison in the original continuous-time Wilson Gibbs transfer at fixed resolution and fixed physical period, across **all thermal energies**. No equal-time cluster bound is used.

## What is still missing

The tanh factor is only linear at small w. A line with midpoint square amplitude K at ε and β ε≪1 has dissipative inverse-fifth contribution of order βK ε⁻⁴; the exact finite-level comparator with independent prescribed level spacings can place it arbitrarily deep. Nothing in the bridge argument prevents analogous soft weight in the original interacting source. Fixed β and fixed box precede refinement here; a uniform interchange with β→∞ or growing physical box is not claimed. This does not establish isotropic finite-step transfer, an absolute original signal bound, any infrared gain over the unchanged Maxwell comparator, or a mass gap. Keep the thermal readout result, and pivot from handles to an interacting estimate of the original connected low band.

[Structural fixture](verify-wilson-thermal-matched-triangle-2026-12-18.mjs) tests the exact paired-weight inequality and the arithmetic of the companion, not the full Wilson spectrum.
