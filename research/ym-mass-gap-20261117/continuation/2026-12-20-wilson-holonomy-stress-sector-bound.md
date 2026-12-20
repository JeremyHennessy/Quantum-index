# Source-weighted holonomy bound in the original reflected Wilson measurement

Track A C/D1 · base `f4e6b2674ab70b133e7dc0b5b7de88c000089873`. This pays the *source-weighted* relative-holonomy term in an actual reflected Wilson two-point function by the original physical center-electric sectors, not by the chance of a raw mismatch. The comparison is exact at all finite couplings; the new winding estimate makes the term exponentially small in a nonzero **anisotropic** interval. No weak-isotropic physical limit, ambient exterior-mean decay, or mass gap is claimed.

## 1. Exact reflection conditioning and the physical center sectors

Take the finite compact periodic four-dimensional SU(2) Wilson system with even original period N=2L, and two fixed spatial slices at times 0,L. Use normalized product spatial Haar λ and the positive physical Wilson transfer T=MKM with a Gauss projector; its positive link-integral kernel includes the temporal gauge integrations. Compare [Lüscher’s transfer construction](https://bib-pubdb1.desy.de/record/396349). Set A(u,v)=T^L(u,v), Z=Tr(T^(2L))=∫A² dλ². Let B(u,v) be the actual half-path kernel with a real signed gauge-invariant plaquette mark F supported inside that half, with no altered coefficients, and let θF be its reflection. Conditional on the two complete spatial slices u,v, the halves are independent, and E[F|u,v]=E[θF|u,v]=B/A. Consequently their original connected covariance is Var_μ(B/A), with endpoint density A²/Z.

Let Γ=(Z₂)^3 be the group of spatial center seams. Its unitary twists U_g commute with T and the Gauss projection; they preserve every ordinary plaquette mark under the simultaneous center change on a half. Write P_χ=|Γ|⁻¹ Σ_g χ(g)U_g, P_ch=Σ_(χ≠1)P_χ, ρ=T^(2L)/Z and p_ch=Tr(ρ P_ch). These are genuine sectors of the same transfer, not label-sum energies or an invented Bohr threshold. Compare the classical Fourier treatment of electric flux sectors in [de Forcrand–von Smekal](https://arxiv.org/abs/hep-lat/0107018).

Retain at each of the two slices its SO(3) links and its actual spatial plaquette-sign curl d. Apart from the original trace-zero null sets, two full lift configurations of a slice with the same (Q,d) differ by a closed link-sign cochain, hence by vertex-center gauge and a representative of Γ. On every finite Haar fiber the unweighted relative seam label is uniform by this finite-group symmetry. The conditional measure from the actual full Wilson law instead weights it by A_g², where A_g=A(u,U_g v); analogous B_g. Center gauge cancels in A and B. Independent projected stabilizer gauges which preserve Q and d can make some relative labels equivalent, automatically leaving A_g,B_g constant on the redundant cosets. Thus no special representative choice or exclusion of the gauge artifact in [the slab obstruction](2026-12-20-wilson-projected-slab-holonomy-switch.md) is needed.

Use the eight-character orthonormal Fourier convention A_χ=|Γ|⁻¹ Σ_g χ(g) A_g, similarly for B. Let H_F be the mean conditional variance of B/A at fixed (Q,d) at both slices, i.e. precisely the relative-holonomy part of the reflected covariance. The other two nonnegative terms are the variances from retained Q and additional spatial signs d. Exact conditioning and Parseval give

    H_F = Z⁻¹ ∫ min_c Σ_χ |B_χ−c A_χ|² dλ² .                       (1)

Indeed the conditional variance of B_g/A_g under weights proportional to A_g² is the squared distance from B to the vector A divided by the conditional total weight; integrating over the actual endpoints cancels that denominator. The Fourier kernel A_χ is T^L P_χ, B_χ is the actual marked operator multiplied by P_χ. In particular ∫Σ_(χ≠1)|A_χ|² = Z p_ch. This statement does **not** replace E[F|u,v] by an ordinary conditional expectation under uniform twists.

## 2. A source-weighted upper estimate, including the exact temporal mark

Choose c=B₁/A₁ in (1), well-defined because all unmarked half weights A_g are positive. This cancels the trivial sector and gives

    H_F ≤ (2/Z) Σ_(χ≠1)||B_χ||²_HS + 2√(7 p_ch) ||F||_(L⁸(μ))².    (2)

Here is the bound for the second term, so the source is never debited only by an unweighted probability. Put R=Σ_(χ≠1)|A_χ|²≤7 A₁² and let C be the half kernel with mark F⁴. Jensen under the positive uniform-twist path law gives |c|⁴≤C₁/A₁. Therefore

    ∫R c² ≤ (∫R)^(1/2) (∫R c⁴)^(1/2)
           ≤ (Z p_ch)^(1/2) (7∫A₁ C₁)^(1/2).

Parseval contraction and Cauchy bound ∫A₁C₁≤||A||₂||C||₂. Ordinary path Jensen gives C²≤A K_(F⁸), so ||C||₂²/Z≤E_μ[F⁸] at the **same** period. This yields (2). If the raw seam classes are uniformly spread and F is insensitive to them, (1) is zero even though two independent seam labels disagree with probability 7/8. Raw mismatch rarity is not needed and would be an overly restrictive target.

For a packet term with kernel T^a O T^b, a,b≥0, a+b=L, with real self-adjoint O commuting with Γ (spatial plaquette multiplier or the exact temporal insertion described next), the genuine Hilbert-Schmidt price satisfies

    Z⁻¹ Σ_(χ≠1)||T^a O T^b P_χ||²_HS ≤ Tr(ρ P_ch O²).              (3)

In the original transfer eigenbasis apply weighted arithmetic-geometric mean to λ_i^(2a) λ_j^(2b), and sum the two equal trace bounds using self-adjointness. This does not assume any eigenvalue cutoff, any low common energy, or a diagonal source. Separate terms in a signed native sum can use the triangle inequality in the direct sum of Hilbert-Schmidt spaces.

For a time-link plaquette, K_e is the convolution marked by its actual trace (or a stated affine linear function of that trace) at one link, including its original Haar and coupling convention. It commutes with the product central K, with Gauss, and with Γ. In the physical Gauss space, write K^(1/2)M=V T^(1/2) in its exact unitary polar frame. Then its actual one-step marked transfer is

    M K_e M = T^(1/2) O_e T^(1/2),
    O_e = V* (K^(-1/2) K_e K^(-1/2)) V.

The inner operator is the precise link-convolution eigenvalue ratio, **not** a Casimir or an auxiliary electric label. For the temporal trace it is I′_(j+1)(β)/I_(j+1)(β)−1/β on its link in the unnormalized exponent convention with normalized unmarked kernel; if using a deficit or coupling derivative, add exactly its specified constants and weights. This formula follows by differentiating e^(β t) on that link before normalizing the mark. Its finite powers are polynomially bounded at fixed β by the Bessel power series ratio (the growing leading term is j/β); K has factorial eigenvalue decay. In the polar frame T is K^(1/2)M²K^(1/2), so Tr(ρ O_e^4) is finite by smoothing and boundedness of M. Formula (3) follows with fractional a,b placing the temporal mark at its native midpoint. It applies to spatial and electric terms of the ordinary signed plaquette stress together, keeping their weights before estimating the norm.

Finally Tr(ρ P_ch O²) ≤ √(p_ch Tr(ρ O⁴)), because the sector projection commutes with both observables and the transfer. Thus for the actual sum of these packet terms,

    H_F ≤ 2√(p_ch) [(Σ_a (Tr(ρ O_a⁴))^(1/4))² + √7 ||F||₈²].     (4)

All norms retain original normalization; the exact identity (1) preserves cancellation, while (4) explicitly loses cross-cancellation in the upper bound. At fixed regulator the true excited-center sector is thermally suppressed as N grows, since the strictly positive kernel has a simple positive center-neutral Perron eigenvector. This by itself has no weak-coupling uniformity. The finite-strength estimate below supplies a spatial control in a qualified interval.

## 3. Actual winding bound in the positive anisotropic block interval

Use the original [positive native block bridges](2026-12-20-wilson-block-bridge-finite-magnetic-cooling.md) with fixed electric β and a block length m with q_m≤1/8192. Keep nonzero magnetic s allowed on |s|≤1/[8192(2m+1)], and any original N≥m partitioned into native blocks of lengths m,…,2m−1. The probability for an open coarse electric link or grouped magnetic plaquette conditional on the complete coarse and fine fields is ≤ε=1/2048; the indicators of distinct groups are independent under that conditioning. This applies without unconditional independence.

A twist g in the periodic trace Z_g=Tr(T^N U_g) changes only the projected-gauge endpoint at the last block: in that block the final spatial links acquire the flat sign seam z_g. Consider an entire fixed open-flag pattern. In the last block form a spatial graph of the edges of the open electric links and the four sides of the open magnetic groups. When z_g restricted to this graph is a vertex coboundary, absorb it by the change of the last block’s seam gauge variables g_v by the corresponding vertex signs. On every open support its bridge endpoints become exactly the original endpoints, so its electric remainders and normalized fine bridges are identical. Closed electric and magnetic weights are constants; inactive fine bridges integrate to one even if their unused endpoints change. Endpoint magnetic factors are gauge- and flat-center-invariant. Thus the entire fixed-pattern unnormalized weight is exactly the same in Z_g and Z on this event. This argument uses a different vertex relift on separate connected active components and does not assume that a seam is an exact gauge transform on the full spatial torus.

If the restriction is not exact, some occupied spatial component contains a cycle with odd winding in a direction where z_g is nontrivial. It crosses every coordinate cut in that direction. An electric group or a plaquette group crosses at most one cut per direction, so there must be at least L_sp distinct connected open groups in the last block, where L_sp is the shortest spatial side. In the potential group graph with adjacency by spatial vertex there are 6V possible roots and degree ≤72 (at most eighteen potential groups per vertex, four vertices per group). A rooted connected k-group set has a plane spanning-tree encoding, hence at most (4·72)^(k−1) choices through a specified root. Its probability under the original normalized untwisted flag law is ≤ε^k by conditioning. Thus the bad mass is at most C V (288ε)^L_sp, with 288ε≤9/64<1/4.

The same good unnormalized weight is contained in the positive twisted integral. Since Z_g≤Z by the exact ordinary trace of a commuting unitary involution, this proves

    0≤1−Z_g/Z≤ C V (288ε)^L_sp,
    p_ch=1−(1/8)Σ_g Z_g/Z ≤ C V (288ε)^L_sp.                     (5)

The constants do not depend on the original period or volume; the explicit V counts possible roots (in a long anisotropic box no stronger root estimate is claimed). Combining (4) with (5) gives the actual reflected **source-weighted holonomy debit**, exponentially small in the shortest spatial side up to √V and the displayed true source moments. Every common energy retained by the original trace is included. This is not an unweighted estimate of how often relative slab classes mismatch.

## 4. Limits and next step

This pays an interacting relay contribution in a nonzero interval, and gives an all-coupling charged-sector inequality. It does not pay the remaining sign-curl variance or the ordinary continuous projected exterior means at isotropic weak coupling. In the isotropic law the previous positive flags can be supercritical; (5) cannot be substituted for its actual flux weight. Gapless Maxwell and log-soft controls can carry the whole scalar response in their neutral sector; a genuinely gapped extensive thermal system can still have near-degenerate neutral common energies. Hidden states, coherent continuous curvature, raw perimeter suppression and rare relative amplification are neither excluded nor folded into a fake threshold. The first physical inverse-5/2 moment and the common mass gap are open. Next test whether the **source-weighted** charged projector can be paid in the original weak law without demanding globally small flux-sector traces, or isolate the neutral exterior contribution where this estimate is insufficient.

[Exact independent finite checks](verify-wilson-holonomy-stress-sector-bound-2026-12-20.mjs) verify the normalized Fourier wedge, matched-charge HS trace, source-moment comparisons, vertex untwisting and winding group count: 109,258 integer assertions, including 30 symmetric matrix controls and 1,000 topology patterns. These are algebra/geometry controls; the interacting inequalities are proved above. Internal verification only.
