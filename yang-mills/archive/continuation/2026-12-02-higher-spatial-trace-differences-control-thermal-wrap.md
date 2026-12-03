# Higher spatial trace differences pay the weighted periodic wrap without losing D1

December 2, 2026 UTC. This advances the finite-regulator verification of the actual normalized trace test. A higher-order signed **actual bare cut** has the same first missing inverse mass moment as before, but suppresses the part of the response taking the long way around its periodic direction throughout any prescribed sublinear period window. The direct low transition-difference term, including possible excited thermal pairs, is still not bounded. This is not a surrogate proof of the moment.

## A higher exact commutator square of the same native source

Use the actual self-adjoint slab insertion B of physical thickness 2s and full physical normalization from the [two-cut commutator proof](2026-12-02-spatial-trace-transfer-commutator.md). The fixed native smear is real, reflection-even in the separation direction and of unit mass, supported with clearance inside the slab. Ordinary positive Wilson transfer T represents that separation direction as before. Choose s a fixed integer and even integer physical r>2s. On the native meshes this gives integer R=r/a and exact centers. At fixed integer m≥1 put the signed coefficients (−1)^j binom(m,j) on the packet centers −(j+1/2)r, j=0,…,m. This is still the original native trace, only with a finite exact linear combination of fixed smears at each r. Identity and phase-constant terms are canceled exactly by the coefficient sum.

Take periodic physical length P with the centers and stencils strictly inside one reflected half-slab. In physical units the outer buffers are u=r/2−s and v=P/2−(m+1/2)r−s. In lattice exponents the exact half insertion is, up to an irrelevant sign,

    A=T^(v/a) ad_(T^R)^m(B) T^(u/a),

because translation of the insertion across one step R trades T^R on its left for T^R on its right, and the two multiplications commute as maps on insertion matrices. The full cut expectation with its true denominator is ||A||_HS² / Tr T^(P/a) by the same two-cut cancellation. In the spectral basis the commutator is multiplication by (λ_i^R−λ_j^R)^m, so every equal eigenvalue pair cancels exactly.

Write nonzero eigenvalues as λ_0 e^(−aE_i), d=|E_i−E_j|>0, t=min(E_i,E_j), and set B_0=B/λ_0^(2s/a), Zhat=Tr(T/λ_0)^(P/a). For each unordered pair with unequal positive eigenvalues put weight exp[−(P−4s)t] |(B_0)_ij|²/Zhat at d, retaining multiplicities. Denote the resulting positive finite-regulator measure by ρ. It is the same as in the [second-difference finite cutoff test](2026-12-02-spatial-transfer-anchor-and-low-difference-test.md) and does not depend on r or m (only the buffer constraints change). Pairing the two ordered terms gives the new complete result

    B^(m)_(a,P)(r) = ∫ (1−e^(−rd))^(2m)
       [e^(−(r−2s)d) + e^(−(P−(2m+1)r−2s)d)] ρ(dd).

Zero eigenvalues do not contribute because both buffers are positive. No high/low splitting was used to cancel the exact diagonal. The wrap here means only the **second exponential term of the paired finite trace**, not the difference between a thermal state and a vacuum.

## The ordered fixed physical anchor pays the wrap over a growing period range

An essential point is to anchor with the **unfiltered** two-point correlation of the same single packet at one fixed separated even r_0>2s. Its positive spectral trace includes all the unequal pairs with direct weight exp[−(r_0−2s)d] and nonnegative remaining terms (including exact diagonals). Hence

    ∫ e^(−(r_0−2s)d) ρ(dd) ≤ C_(a,P)(r_0).

The right side has bounded ordered tails by the previously verified native separated-test convergence; a finite constant at coincident points is not needed. Using a filtered anchor here would lose powers at d=0.

If (P) is sufficiently large, (r_0≤r≤P/[2(2m+1)]) implies (P−(2m+1)r−r_0≥P/4). After the anchor weight is factored out, the wrap multiplier is bounded by ((rd)^{2m}e^{−Pd/4}), at most (C_m(r/P)^{2m}) uniformly in d. Therefore the actual cutoff response satisfies

    0 ≤ Wrap^(m)_(a,P)(r) ≤ C_m (r/P)^(2m) C_(a,P)(r_0),
    Σ_(r_0≤r≤R, r even) r⁶ Wrap^(m)_(a,P)(r)
         ≤ C_m P^(−2m) R^(2m+7) C_(a,P)(r_0).

Fix any γ<1 with γ>0 and choose an integer m with γ<2m/(2m+7). Take R=P^γ. The wrap sum tends to zero as P→∞ after the mesh upper limit at each P, along the prescribed period tail. P is fixed when the mesh limit is taken. No simultaneous growing-volume mesh statement is made. The estimate needs no physical spectral gap, no suppression of excited-to-excited transitions, no zero-plateau assumption, and no replacement by an open temporal law. The exponent follows from a sharp elementary envelope for the sole available anchor: for an abstract positive spectral contribution with d comparable to 1/P and order-one anchored mass, the wrap is of order (r/P)^(2m) for r≪P. This is a spectral control, not an assertion such weights occur under Wilson.

## The stronger signed filter preserves the exact continuum infrared target

For each *fixed* physical r the cut product is a finite sum of actual separated native tests, so the prescribed ordered limit follows from those tests. In the continuum regard the separation coordinate as Euclidean time. The scalar shell spectral formula for the centered same shape has positive nonvacuum weight (|W(E,k)|² e^{−rE}d³k/(2E),sigma(ds)), where E=√(|k|²+s) and W is its Fourier–Laplace transform. Reflection evenness in that coordinate gives the absolute square, and unit mass gives W(0,0)=1. The finite differences multiply this by (1−e^(−r E))^(2m) and remove any genuine constant phase contribution. There is no trace null pole by the established Ward result.

For every **fixed** m and sufficiently small E>0 the integral, or the even-integer sample sum, of r⁶ exp(−rE)(1−e^(−rE))^(2m) over large r is comparable to E^(-7), by scaling and restricting to rE in [1,2] for a lower bound. Sufficiently small E also makes |W| bounded above and bounded away from zero. Integrating the small momentum range against d³k/(2E) then gives a small-mass weight comparable to s^(-5/2), since (int_0^{c} k²(k²+s)^{-4}dkasymp s^{-5/2}). The remaining separated high-energy part is paid by the fixed positive-clearance anchor (or tempering with the bounded smear extent). Therefore the full weighted ordered kinematic criterion is unaltered: every fixed higher difference is summable with r⁶ exactly when (int_{(0,1]}s^{-5/2}sigma(ds)<∞). One cannot let m grow with P or with r in this equivalence without re-qualifying the constants and source.

## Effect on D1

This eliminates the periodic **wrap** as a necessary uncertainty in weighted numerical or analytic tests taken on any fixed sublinear period range, without degrading the continuum criterion. It is stronger than a fixed-delay wrap comparison, but does not move the direct transition-difference term of the actual Wilson trace. That term can still see small positive differences between two excited states and needs a source-normalized interacting bound; fixed separated convergence alone does not determine its moving-radius tail. Likewise the Ward estimate cannot supply the missing weight by using the higher filter. The free Maxwell and logarithmically improved gapless controls pass the wrap comparison because it is a transfer positivity and buffer estimate. No long-distance decay of the complete trace, dense-state threshold, resolution of typical neutral correlations or new mass-gap claim.

Independent internal review and the [finite positive transfer and spectral-envelope fixture](2026-12-02-verify-higher-spatial-trace-wrap.mjs) test the buffer exponents, commutator powers and anchor inequality, not the interacting direct term.
