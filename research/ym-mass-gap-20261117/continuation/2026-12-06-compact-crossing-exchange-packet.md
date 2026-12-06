# The positive exchange packet survives in the actual compact Wilson row

Dec 6, 2026 UTC · Track A C/D1 · base 49c9b89ef4ee21bb8e565eba8c06c3f17df8cbb1. In the four-face Wilson strip with two weak middle faces, recover the actual **positive self-source spectral weight**, not just the time covariance, in a shrinking scaled window around the exchange identified in the [projected oscillator calculation](2026-12-06-isotropic-crossing-block-projected-exchange.md). No compact eigenvector tracking, individual level simplicity, or exclusion of finer near-zero detunings is assumed.

## Positive original-period measure and comparison nodes

Work with the actual compact physical transfer after common Gauss projection, normalized by its top eigenvalue. Let E_i≥0 be its log energies, and Z=Tr exp(−NH) the original-period normalization. Use the thermal-centered strong left plaquette source F=βh(p_left) minus its actual thermal expectation. Assume λ↓0, λ≥β^(−κ), fixed κ<1/15, and even N with N√λ in a compact positive interval. The restriction to even N serves this finite polynomial grid. The nonnegative midpoint measure is

    μ = λ⁻³ Σ_(i,j) Z⁻¹ exp[−N(E_i+E_j)/2] |F_ij|² δ_(|Ei−Ej|/√λ).

It includes the entire zero-frequency plateau; ordering both indices is part of its definition. For any integer ℓ with |ℓ|≤N/2 the actual centered covariance at lag N/2+ℓ, divided by λ³, equals ∫cosh(ℓ√λ ω)μ(dω). Positivity uses the self source, not the signed cross source. Compact F is bounded for every fixed β, so these finite-lag traces are well defined.

Set h=floor(N/32), d=h√λ, x=cosh(dω). The eleven moments of the Chebyshev polynomials T_j(x), j=0,…,10, are exactly the measured eleven lattice lags N/2+jh. Each lies a fixed fraction of the period away from both ends. The [joint compact comparison](2026-12-06-joint-compact-crossing-block-bounds.md), with both marks on the same strong end (the same polynomial endpoint bound), controls their normalized error by Cβ⁻¹ᐟ² λ⁻¹⁵ᐟ² log β.

Compare to the Gaussian trace with the two high vector modes in their common vacuum, and with both soft frequencies at their exact finite-λ Gaussian values a_λ=e_soft,1/√λ and b_λ=e_soft,2/√λ. The normalized Gaussian midpoint moments differ from this soft-only approximation by O(λ⁻³ exp(−cN)). To verify this, project onto the high vacuum and its complement on each of the two thermal arcs. If at least one arc has a high excitation, its positive heat factor is exponentially small since both arcs are at least 3N/16. Polynomial source matrix elements have uniformly bounded coefficient and polynomial occupation growth, and unprojected partition products at a fixed fraction of the period are bounded because the soft q are bounded away from 1. The Gaussian positive projected denominator is ≥1 after top normalization. The high-vacuum compression of the source adds a constant to the soft quadratic, which cancels on centering; any remaining high contribution to the mean is exponentially small by the same trace bound. This accounts also for pairs with tiny high-mode detunings without approximating their denominators.

The soft-only projected original-period trace has exactly five nodes, at scaled frequencies 0, b_λ−a_λ, 2a_λ, a_λ+b_λ, 2b_λ. Its positive weights are bounded and approach the exact previous values for N√λ→T. Let μ⁰ denote that reference measure, with the same λ⁻³ convention. All eleven moment differences are O(η), where

    η = β⁻¹ᐟ² λ⁻¹⁵ᐟ² log β + λ⁻³ exp(−cN),

for constants on the fixed period interval. This tends to zero in the claimed joint regime.

## Finite positive filter, including the unresolved plateau

For the exchange node x_e=cosh[d(b_λ−a_λ)], let L_e(x) be the Lagrange cardinal polynomial of degree 4 for the five nodes in the x variable. Their separations are uniformly positive for the fixed positive period interval, since d lies in a compact subset of (0,∞) and the five limiting frequencies are distinct. Thus P=L_e² (degree 8) and Q=(x−x_e)²P (degree 10) have uniformly bounded coefficients in the Chebyshev basis. They are nonnegative, with ∫P dμ⁰ equal to the reference midpoint exchange mass M_e^0 and ∫Q dμ⁰=0. Therefore

    ∫P dμ = M_e^0 + O(η),       0 ≤ ∫Q dμ ≤ Cη.

There is no equality constraint on the actual plateau. Outside a frequency window |ω−(b_λ−a_λ)|<r about the positive node, monotonicity and a uniformly positive local derivative of cosh(dω) give |x−x_e|≥c r for all small r. The P-weighted mass outside that window is ≤Cη/r²; inside it P=1+O(r). The zeroth moment uniformly bounds the total mass. Consequently the directly unfiltered measure of the window is M_e^0+O(r+η/r²). Taking r=η^(1/3) proves a shrinking-window packet of positive limiting weight even if its individual compact transitions split.

For N√λ→T the midpoint packet coefficient is 2 exp(−T(b−a)/2) w_ex, with a=√11/2, b=√19/2, and the positive lower-endpoint coefficient w_ex computed before. Undoing midpoint weighting on this isolated packet gives actual compact lower-endpoint weight λ³(w_ex+o(1)); its p-th inverse energy contribution is λ^(3−p/2)(w_ex/(b−a)^p+o(1)), for any fixed p>0. This is a packet statement, not an upper bound on the full inverse moment.

## Verification and boundaries

[The fixture](verify-compact-crossing-exchange-packet.mjs) checks degree 8/10 polynomial-to-Chebyshev conversion, nodal normalization and leakage behavior in 3,048 independent exact integer comparisons. At T=1 the scaled center is about 0.5211371, midpoint mass coefficient 0.0001652884, lower-endpoint coefficient 0.0001072447, and fifth inverse-power packet coefficient 0.00279008. Those coefficients are from the projected Gaussian formula; the convergence proof, not discrete compact numerical diagonalization, transfers them.

The degree-ten filter can control other fixed separated packets as well, but it does not bound their inverse weight at zero: the polynomial centered at the static node has only quadratic sensitivity in ω through cosh(dω)−1. A small move of a plateau atom to positive ε can have negligible finite-lag effect and huge inverse effect. The [all-lattice-lags countercontrol](2026-12-06-all-lattice-lags-exact-bohr-nonidentifiability.md) remains applicable. No field-theoretic physical limit, native normalized stress comparison, or common gap is proved. Next test whether an actual source suppression rule, not a better fit to finite lags, controls the compact almost-zero packet.
