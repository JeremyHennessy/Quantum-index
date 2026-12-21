# Physical seam mismatch survives exact gauge alignment and UV preservation

December 21 UTC · Track A A3/D1 · falsification of an overlap-based mechanism, not an infrared bound. This complements [the unaligned-frame obstruction](2026-12-20-wilson-unaligned-replica-interface-overlap.md) and [the center-label obstruction](2026-12-20-wilson-aligned-seam-center-overlap.md). Neither gauge alignment nor registering all center labels fixes a discontinuity in a **gauge-invariant, center-even** observable across a cut. The first result uses the interacting Wilson Hamiltonian at a fixed spatial regulator and actual thermal period; the second uses full transverse Maxwell with only physical-momentum modes switched.

## 1. A Wilson plaquette witness without gauge-frame or center information

On a finite spatial SU(2) torus with distinct links in a spatial plaquette, take the [Wilson/Kogut–Susskind Hamiltonian](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395) H=−αΔ+V, α>0, V the full bounded multiplication magnetic potential with original Wilson coefficients. Restrict to the physical invariant subspace. At period B>0 let P denote two independent stationary Euclidean periodic histories, and Q be the law after swapping the interior spatial slices of a nontrivial time slab. Arbitrary separate spatial gauge alignments on any slice and global center twists are allowed provided the cut still assigns each entire slice to its same donor. Only the two cut time observables are needed, so the estimate applies on every skeleton including them. At a cut take 0 outside and ε inside, with 0<ε<B, and let f=Tr(U_p)/2 for a fixed spatial plaquette p. f is real smooth, center-even under spatial winding twists, and gauge invariant on each slice.

With Z=Tr_phys(exp(−BH)), stationarity gives
    E_P[(f(ε)−f(0))²] = 2(C(0)−C(ε)),
    C(t)=Z⁻¹ Tr_phys(exp(−(B−t)H) f exp(−tH) f).
The spectral sum for C is a positive sum of real exponentials in t, hence convex. At 0 the double commutator gives
    −2 C'(0+) = Z⁻¹ Tr_phys(exp(−BH)[f,[H,f]]) = 2α E_B[|∇f|²].
This can also be justified by pairing n,m in the spectral expansion, which produces the nonnegative boundary derivative sums (E_m−E_n)(exp(−BE_n)−exp(−BE_m))|f_nm|² for E_m≥E_n. The first form moment is finite: shift H by a constant to be nonnegative; smooth multiplication is bounded on its form domain, and the compact heat trace including one H factor is finite. No spectral cutoff is made. Thus the mean-square jump is ≤K ε for K=2α||∇f||∞². The magnetic interaction is not dropped; it commutes with f in the local commutator, but remains in the full Gibbs trace and marginal.

Under Q, the values at the same cut are independent with the one-time Wilson marginal λ, regardless of the frame choices and winding twists. This follows from their donors plus invariance of f, not any independence of neighboring plaquettes. λ has a bounded density m on [−1,1]: the exact physical coordinate density is Z⁻¹ Σ_n exp(−BE_n)|ψ_n|² relative to product Haar; the physical heat diagonal is bounded above by the full compact elliptic heat diagonal by taking an orthonormal simultaneous gauge-invariant/noninvariant decomposition. The latter is bounded at B>0. Haar pushes f to (2/π)√(1−x²) because p has four distinct independent links. These constants are for fixed spatial regulator and B; no scaling uniformity is claimed.

For A={|f(ε)−f(0)|≤δ} with 0<δ≤1,
    P(Aᶜ) ≤ K ε/δ²,             Q(A) ≤ 2m δ.
Consequently with Λ=min(dP,dQ) relative to a common dominating measure,
    ∫dΛ ≤ K ε/δ² + 2m δ,
    Aff(P,Q)=∫√(dP dQ) ≤ √(K ε)/δ + √(2m δ).
Taking δ=ε^(1/3) for ε≤1 gives O(ε^(1/3)) total overlap and O(ε^(1/6)) affinity. These are sufficient upper rates, not claimed sharp. By Cauchy–Schwarz, any original signed two-source weight W satisfies ∫|W| dΛ ≤ ||W||_(L²(P)) (∫dΛ)^(1/2). This does not assume its sign or change its normalization. It only controls the accepted part when this norm is bounded; the discarded contribution has no such bound. Exact finite-step isotropic comparison is not established by this Hamiltonian-time result.

More generally the same witness works for a proposed physical-scale comparison if its original adjacent same-copy readings converge to the same variable, its independently copied readings converge to independent variables with a non-atomic distribution, and the cut still strictly exchanges the two donor readings. Choose a fixed continuity threshold δ first, then send δ down to zero. No assumption concerning exponential decay, a gap, or convergence in total variation is needed. This is a sufficient obstruction, not a claim that any chosen Wilson observable already meets the physical scaling hypotheses.

## 2. Exact parity of two boundary ports in transverse Maxwell

Use periodic noncompact transverse lattice Maxwell at isotropic spacing a, remove spatial momentum zero, and retain the full original time period N. For each real transverse Fourier scalar of nonzero spatial momentum k, the exact common scalar precision (after removing the irrelevant overall positive scale) has Q diagonal d=2cosh ω and nearest-neighbor periodic entries −1, where 2(cosh ω−1)=4Σ_i sin²(k_i/2). This follows by expanding the discrete squared time differences and the spatial curl squared on the transverse subspace. A gradient adjustment is invisible to these coordinates. Leave *all* untested Fourier modes in place, and switch only this scalar across a proper contiguous slab of ℓ slices and its complement n=N−ℓ, with ℓ,n≥2. No change of either normalized law away from the switched modes.

Orthogonally separate the two replicas into their common and difference coordinates. The common one is unchanged. In the difference coordinate the swap is a sign reversal on the slab; averaging old and new precisions simply removes the two seam entries. A determinant Gaussian integral gives the exact Hellinger affinity for this scalar:
    Aff = [ det Q / (det A det D) ]^(1/2)
        = [ 2(cosh(Nω)−1) sinh²ω /
            (sinh((ℓ+1)ω) sinh((n+1)ω)) ]^(1/2).
Here A,D are the unchanged path principal precisions. The cycle determinant follows by multiplying d−2cos(2πj/N) over j. The path determinant follows by the recurrence p_j=d p_(j−1)−p_(j−2), p_0=1, p_1=d. This calculation is on physical variables, not on a gauge-fixed proxy for an auxiliary singular coordinate.

A second expression is useful for testing whether weakening the move saves it. Let
    g_m=sinh(mω)/sinh((m+1)ω),  h_m=sinh(ω)/sinh((m+1)ω),
    λ_±=(g_ℓ±h_ℓ)(g_n±h_n).
The endpoint inverse block of a path is [[g_m,h_m],[h_m,g_m]] by cofactors. Match the endpoint order across both seams. The two nonzero squared singular values of the whitened cross precision are λ_±; therefore the determinant ratio equals (1−λ_+)(1−λ_−). For any orthogonal two-copy mixing O on the slab, the average cross precision in copy space is multiplied by (I+O)/2. If c_j are its singular values, the affinity is
    ∏_(j=1,2) ∏_(s=±) [(1−λ_s)/(1−c_j² λ_s)]^(1/2).
This includes the exact swap (c_1,c_2)=(1,0). For a rotation by θ both c_j=|cos(θ/2)|. All formulas come from block determinant factorization, retaining the positive normalized partition functions.

Fix a nonzero physical momentum with ω/a→u>0, Na→T and ℓa→L∈(0,T). For each sign,
    (1−λ_±)/a → d_±
    d_±=u[coth(Lu)∓csch(Lu)+coth((T−L)u)∓csch((T−L)u)]>0.
(The two plus/minus combinations equal tanh and coth of the half argument.) Thus a full swap of just one physical transverse scalar has affinity asymptotic to a√(d_+d_−), even though every UV mode was preserved. Independent switched scalars multiply these costs. Any fixed nonidentity planar rotation has order a² affinity, and angles θ→0 have affinity bounded away from zero precisely when sin²(θ/2)=O(a). A finite nonzero ratio sin²(θ/2)/a yields ∏_s d_s/(d_s+lim ratio). A rotation small enough to retain overlap is not an order-one transfer of the collective mode. The same estimates hold for a gapped Gaussian comparator with a fixed positive physical mass by replacing u by √(|k_phys|²+m²). Therefore the obstruction is not diagnostic of a missing or present gap.

## 3. Interpretation and next decisive test

The Wilson witness is interacting and gauge invariant but at fixed spatial regulator in continuous Euclidean time. The Maxwell result is exact at native steps and survives physical scaling even if only one nonzero physical mode is exchanged. Together they exclude relying on **unconditional** whole-slice ownership exchange and simple Hellinger overlap, including after center registration, gauge alignment or leaving ultraviolet fields alone. A move that actually reconditions or stitches neutral boundary values is not excluded, but it must pay for those retained values and their signed source dependence; neither result controls the original exterior-mean covariance, normalized stress, or low physical spectral weight. Shift to genuine conditional innovations or a signed connected inequality on the ordinary fields, not another frame-only swap. No implication for the inverse fifth, hidden spectral states, logarithmic-gapless control, or common mass gap.

[Reproducible verifier](verify-wilson-neutral-seam-overlap-2026-12-21.mjs): 1,682,526 finite assertions, chiefly exact division and determinant comparisons, including 546 finite parameter combinations and 300 numerical scaling checks. These checks confirm the Gaussian formulas, not an interacting Wilson simulation or external referee review.
