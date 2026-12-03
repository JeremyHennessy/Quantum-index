# Finite-period trace data identify the bounded transition measure with a stable wrap bound

December 2, 2026 UTC. This supplies a quantitative spectral calibration of the actual pinned trace. It extends the [higher wrap estimate](2026-12-02-higher-spatial-trace-differences-control-thermal-wrap.md) in a different way: many adjacent-delay measurements can be used together to recover bounded tests of the direct transition-difference measure, and their **combined periodic error is not multiplied by the exponentially large monomial coefficients**. It does not control the remaining singular inverse moment or identify the absolute energies of excited pairs.

## Use the same physical source before and after varying separation

Use the same native real scalar packet, with a self-adjoint insertion of width 2s, as in the [exact bare transfer cut](2026-12-02-spatial-trace-transfer-commutator.md). Choose a fixed even integer r_0>2s and step Δ>0 an even integer. All centers thereby match the native grid and every fixed sampled separation has the ordered mesh, then volume, limit. Everything at finite regulator below is at one **identical** transverse volume, cutoff, period P, coupling and source normalization.

Let C_P(r) be the actual unfiltered thermal two-point function of this source, with or without a fixed constant subtraction. In the self-adjoint transfer matrix representation the exact diagonal contribution is independent of r; it may include equal-energy off-diagonal matrix elements, not just the vacuum. For unequal positive transfer eigenvalues, let ρ be the actual unordered-pair measure from the [spatial transfer anchor](2026-12-02-spatial-transfer-anchor-and-low-difference-test.md), and set

    η(dd)=exp[−(r_0−2s)d] ρ(dd),        M=∫η≤C_P(r_0),
    z=exp(−Δd),   μ = pushforward of (1−z)η to [0,1].

Here d is the positive **difference** of the two energies, not either absolute energy. The bound on M follows from the direct term in the positive trace representation at r_0. The unfiltered anchor remains bounded on the ordered tails by actual separated-source convergence. Positivity holds even if the source itself is signed under the field law.

For the adjacent differences D_k=C_P(r_0+kΔ)−C_P(r_0+(k+1)Δ), the direct and wrap terms give exactly

    D_k = ∫ z^k μ(dz)
          − ∫ exp[−(P−2r_0)d] (exp(Δ d)−1) exp(kΔd) η(dd).

This identity requires all indicated separations and packet widths to fit, and makes no fixed-period vacuum projection. The wrap term is negative here, in contrast to the positive wrap of the reflected second-difference square. Centering changes no term in the difference.

## Combine the measurements before charging the periodic error

For real Lipschitz f on [0,1] let its degree-K Bernstein polynomial be

    B_K f(z) = Σ_(j=0)^K f(j/K) binom(K,j) z^j(1−z)^(K−j)
             = Σ_(k=0)^K a_k z^k.

The binomial representation gives ||B_K f−f||∞≤Lip(f)/(2√K), (Kge1). Expanding the powers and taking absolute values gives Σ|a_k|≤3^K||f||∞. That exponential factor is a genuine error cost if the individual delay readings have independent or unstructured error bounds. It need not multiply the deterministic wrap bias, because summing the exact wrap terms first gives the same Bernstein polynomial evaluated outside the unit interval.

Indeed on x≥0,

    |B_K f(exp x)| ≤ ||f||∞(2 exp x−1)^K ≤ ||f||∞ exp(2Kx).

The last inequality is ((e^x-1)^2≥0). Take (KDelta≤P/8), (P) sufficiently large relative to r_0 and Δ. Then the exact combined wrap is bounded by the η mass times the supremum of

    ||f||∞ Δd exp[−(P−2r_0−(2K+1)Δ)d],

which is at most C||f||∞Δ/P. Thus the finite-regulator reconstruction obeys

    |∫ f dμ − Σ_k a_k D_k|
        ≤ (M Lip(f))/(2√K) + C M ||f||∞ Δ/P.

This is a new uniform **combined** estimate on the actual finite-period trace. The cancellation of exponential amplification here does not use a bound on the source's coincident norm or a gap. It is different from taking the triangle inequality on K individually wrapped delay measurements.

For example a bounded interval filter with ramps of width h has Lip(f)≤1/h. Lower and upper ramps then give two-sided bounds on the weight of any specified fixed transition-frequency interval, with errors at most (C M/(hsqrt K)+C MDelta/P). If one uses measured differences with certified absolute error ε, add (3^Kepsilon) for these unit-height ramps. This is a finite-delay diagnostic even if the actual direct low-difference bound is not known.

## Identification in the prescribed ordered limits and its exact shortfall

In the continuum after the prescribed limits let ν be the actual positive scalar energy measure of this reflected packet (including any constant vacuum or phase atom before it cancels). Fixed-delay differences have moments of the measure μ_∞ obtained by weighting its positive-energy part with (e^{-r_0 E}(1-e^{-Delta E})) and pushing forward by (z=e^{-Delta E}). For every fixed K the sampled actual D_k converge to these continuum moments. The finite-period estimate above transfers the Bernstein tests, tending to zero wrap as P→∞ after the mesh limit. Taking K large after those limits gives weak convergence to μ_∞ for bounded continuous tests (Lipschitz functions are uniformly dense on [0,1]). In particular any fixed band with endpoints carrying no μ_∞ atoms is identified. This does not claim a numerical convergence rate of the separated source: if the actual errors to the continuum differences are bounded by ε_K, the quantitative comparison has the additional (3^K||f||_inftyepsilon_K) cost and the approximation errors for the two bounded measures.

The original D1 target is exactly a **singular** test at z=1, not one of these bounded tests. The fixed-reflection directional continuum shell calculation of the [higher cut criterion](2026-12-02-higher-spatial-trace-differences-control-thermal-wrap.md) gives the inverse seventh moment in positive transfer energy against the unfiltered anchored measure, equivalent to the inverse squared-mass moment (s^{-5/2}). The additional factor (1-zasymp E) in μ_∞ therefore gives precisely

    ∫_(z near 1) (1−z)^(-8) μ_∞(dz).

For a concrete regularized test (f_arepsilon=(max(arepsilon,1-z))^{-8}) the uniform bound and Lipschitz constant cost (O(arepsilon^{-8})) and (O(arepsilon^{-9})). One can calibrate each fixed ε by the finite-delay estimate, but not pass uniformly to ε→0 without a new low-frequency inequality. Weak convergence and all fixed bounded delay checks permit, in an abstract positive measure example, additional η mass (d_P^6) at (d_Pdownarrow0). Then the added μ mass is order (d_P^7) and all fixed moments change by at most that size, yet its inverse-eighth contribution is order (d_P^{-1}). This is not a Wilson counterexample; it quantifies exactly what bounded calibration fails to pay. It is also consistent with separating phase vacuum constants and with logarithmically softened gapless spectra.

## Effect on the proof route

The direct measure of unequal transitions is now calibratable from the **actual** separated source, with a combined stable wrap error and exact bounded-band identification in the ordered limits. Neither conditional covariance estimates nor the mixture plateau have to be guessed to carry out that calibration. What remains is a source-weighted bound on the singular accumulation at (z=1), or an interacting moment upper by another method. This does not identify the common energy of two thermal states with small difference, provide a uniform physical trace estimate, exclude hidden light states, or give a mass gap. Free Maxwell satisfies the transfer calibration too. Stop refining spectral diagnostics absent a genuine interacting tail bound.

Independent review and [finite Bernstein and spectral fixtures](2026-12-02-verify-trace-bernstein-calibration.mjs) checked the exact exponents, monomial and outside-interval bounds, moment estimates and a hidden small-mass diagnostic.
