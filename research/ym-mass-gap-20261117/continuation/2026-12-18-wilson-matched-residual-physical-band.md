# Matched-handle residual has small physical low-band norm in the actual Wilson vacuum

December 18, 2026 UTC · Track A, C/D1. This strengthens the previous [matched neutral marker](2026-12-17-wilson-matched-neutral-handle.md) from comparing two-time scalar values to comparing the vectors in every bounded spectral band of the **same** interacting Hamiltonian. It does not bound the remaining unchanged neutral signal.

Let G=H−E0 on the physical Gauss-invariant Hilbert space of the finite compact SU(2) spatial Wilson Hamiltonian; Ω is its normalized vacuum. Work first at finite regulator/volume and at the exact Hamiltonian clock. For each elementary plaquette p use the earlier long common handle and define W_p=1−Re tr(U_p)/2, the matched square Y_p, and the **signed residual** D_p=Y_p−W_p. Let δ be the largest conditional midpoint TV error among the handles in the sum. The earlier pointwise domination and Haar mean give |E(D_p|exterior)|≤CδW_p, with no division by W_p.

## Two residuals, one conditioning, and genuine spectral projection

Take t0=3/κ in lattice time (the half-width of each conditioning interval is 1/κ). For each ordered pair p,q, expose the complement and endpoints of both disjoint time intervals using that pair's two sets of selected edges. W_p(0), W_q(t0) are measurable with respect to this complement. The two sets of bridges are independent conditional on that complement even if their spatial paths meet; there is no common unknown time interval, and the uniform Haar-error estimate applies with the additional outside information. Consequently,

    |E[D_p(0)D_q(t0)]| ≤ C δ² E[W_p(0)W_q(t0)].
    |E D_p E D_q| ≤ C δ² E W_p E W_q.

This is a signed-residual estimate, not a claim that the much larger E[Y_pY_q] or W correlations factorize. Set d=(2κ Z/√V)Σ_p(D_p−E D_p), with exactly the source factor of the original rest mark F, and F_Y=F+d on the ground state. Sum the two bounds using 0≤W_p≤2 and O(V) plaquettes. With v=dΩ, stationarity and the exact Feynman–Kac transfer give

    0 ≤ <v,e^(−t0 G)v> = ||e^(−t0 G/2)v||² ≤ C |Z|² κ² V δ².

If Z is complex use the conjugate in the first insertion. For any Borel set I⊂[0,b], positivity and pointwise 1_I(x)≤e^(b t0)e^(−x t0) now prove

    ||1_I(G)(F_Y−F)Ω|| ≤ C |Z| κ √V δ exp(b t0/2).
    | sqrt(ν_FY(I))−sqrt(ν_F(I)) | ≤ C |Z| κ √V δ exp(b t0/2).

The second inequality is the reverse triangle inequality on the exact same spectral subspace. Thus the comparison really is simultaneous on all bounded bands, including all windows inside a fixed low band, and does not require guessing spectral measures from finitely many sampled Laplace values. No recentering is omitted. The variance at coincident time need not be small. Using t0 in microscopic Hamiltonian units is essential: if E_phys=G/ℓ, put b=ℓ B for a fixed physical energy bound B. At fixed physical box, κ=O(log(1/ℓ)), handles of length ≳ℓ^−1 and polynomially bounded |Z|, the right-hand side is superpolynomially small in ℓ. This is an actual fixed-physical-band measurement comparison after the earlier handle estimate, not just comparison of separated time values.

## Falsification and exact limitation

The norm estimate gives an absolute window tolerance, not a summable error weighted by an inverse power of the lower endpoint. A spectral line δ² at ε has exactly the allowed O(δ²) positive-time residual cost, yet contributes δ²ε^−5 to the inverse fifth. With ε=δ and δ→0 this diverges. Orthogonality to Ω or excluding the stationary atom does not prevent the example. At a fixed physical box and cut-off B a projection comparison is valid; arbitrarily late time, volume-uniform transition control and exchanging these limits do not follow. A Maxwell-strength original source remains Maxwell-strength after such a replacement in the fixed-window continuum comparison. Neither damping the handle nor any gap for auxiliary rotor noise gives a gain for the original neutral source.

This closes the finite-band **measurement** debit for the split at the original vacuum Hamiltonian clock. It does not pay D1, change the sharp Maxwell benchmark, or prove the corresponding isotropic or common-energy thermal estimate. Next investigate a source-specific interacting gain for the retained normalized mark, not further refinements of the auxiliary handle noise.

[Structural fixture](verify-wilson-matched-band-star-priority-2026-12-18.mjs) separately checks the signed conditional-product budget and finite-band positivity on rational synthetic spectra. It does not simulate Wilson fields.
