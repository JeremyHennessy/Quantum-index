# Pointwise and fixed-tuning bounds for the original Wilson placement correction

December 19 UTC · Track A C/D1 · actual original-step Wilson transfer, all common thermal energies. This isolates the only part of the exact spatial placement correction still needing an inverse-first input. It also gives an almost-everywhere **single fixed tuning multiplier** across a chosen summable refinement sequence, not permission to select different parameters at every mesh or a claim at a prescribed physical coupling.

## 1. Pointwise inverse fifth for the analytic remainder

Use the genuine normalized spatial source A_p=kW/sqrt(V) and write δ=hω>0 in the original true transfer basis. The complete mark minus the midpoint derivative contains the exact [native placement term](2026-12-19-wilson-boundary-clock-subtraction.md)

    B_fi = −(cosh δ−1)(A_p)_fi/2.

Set B_2=−δ² A_p/4 and B_rem=B−B_2. These are signed matrices on the same physical Gibbs pairs, not independent Markov observables. On 0<δ≤1,

    |B| ≤ (11/40) δ² |A_p|,
    |B_rem| ≤ (1/40) δ⁴ |A_p|.

For the remainder use ∑_(l≥2)1/(2l)!≤(1/24)/(1−1/30)<1/20. Let m_1(A_p)=Σ_(0<δ≤1)(w_i−w_f) δ |(A_p)_fi|². The [native spatial first-moment estimate](2026-12-19-wilson-native-spatial-signed-fsum.md) proved m_1(A_p)≤C k²(1+z⁻¹)^4 uniformly in volume and original period N≥2. Without any tuning or additional Gibbs assumption, for a dimensionless window 0<δ≤η≤1 and I_j(F)=Σ (w_i−w_f)ω^(−j)|F_fi|² there,

    I_3(B) ≤ (11/40)² h³ m_1(A_p),
    I_5(B_rem) ≤ (h⁵η²/1600) m_1(A_p),
    I_5(B_2) = (h⁵/16) Σ (w_i−w_f) δ⁻¹ |(A_p)_fi|².

In particular, the exact full signed mark J and the signed comparison J−B_rem belong to the same inverse-fifth square-summability class at every fixed regulator or uniformly controlled sequence; their inverse-fifth **norms**, when finite, differ by at most sqrt(I_5(B_rem)). The joint source and all cross terms pass through this norm statement, not through separate claims about signed spectral densities. The finite result is pointwise and includes frequencies arbitrarily close to zero. It does not bound the leading B_2 term pointwise, nor the remaining underlying signed response.

## 2. A single generic tuning suffices for the placement term in a summable sequence

The [exact unchanged-period spatial susceptibility](2026-12-19-wilson-native-placement-susceptibility.md) uses p(k)=(NV)^−1 log Tr T_k^N and the original paired observations, as in the [Wilson transfer description](https://luscher.web.cern.ch/luscher/lectures/LesHouches88.pdf#page=8). At fixed z,N,V,h with N≥4,

    Σ_(0<δ≤1) (w_i−w_f) δ⁻¹ |(A_p)_fi|² ≤ (k²/2) p''(k).
    ∫_[k_-,k_+] I_5(B_2) dlog k ≤ (h⁵ k_+/32) (⟨W⟩_(k_−)−⟨W⟩_(k_+))/V.

This follows from coth(δ/2)≥2/δ and the original directional pressure derivative p'=−⟨W⟩/V. Since 0≤W≤6V, the last bound is at most (3/16) h⁵ k_+. For the exact B itself replace 1/16 in the first-line identity for I_5(B_2) by (11/40)² as an upper bound, giving the same form with a universal constant. A vacuum version of the bound is available by Fatou at fixed spatial regulator as in the original placement proof. Nothing requires a uniform mass gap, mixing rate, or global Gibbs partition ratio.

Now prescribe any sequences h_j↓0, spatial volumes V_j, original periods N_j≥4, temporal couplings z_j and reference spatial couplings κ_j>0. Compare at **k_j(a)=a κ_j with the very same multiplier a at all meshes**, ranging over a fixed interval [a_−,a_+] strictly inside (0,∞). At each j only this spatial coefficient varies; keep the original clock, temporal coupling, volume and period fixed across the comparison. Permit an external scalar normalization Z_j(a) with |Z_j(a)|≤D_j uniformly in a. By the exact averaged estimate just obtained,

    ∫_[a_−,a_+] Σ_j I_5(Z_j(a) B_j(a)) dlog a
       ≤ C a_+ Σ_j D_j² h_j⁵ κ_j.

This is Tonelli on the nonnegative exact spectral weights. Thus if the right hand series converges, there is a full-measure set of **single fixed** multipliers a for which the placement correction's inverse-fifth costs are summable across the whole prescribed sequence. More quantitatively, any deterministic β_j>0 with Σ_j D_j² h_j⁵ κ_j/β_j<∞ gives I_5≤β_j eventually for almost every a, by Markov and the first Borel–Cantelli lemma. For instance, on dyadic h_j and D_j≲h_j^(−s), κ_j≲h_j^(−γ) with 5−2s−γ>0, choose β_j=h_j^(5−2s−γ−ε) for 0<ε<5−2s−γ. The placement norm then tends to zero without moving the favorable a at each j. No exceptional set is excluded at any one fixed externally chosen a, and this argument does not change the actual definition of J.

## 3. Sharp boundary of the inference

A first moment cannot pay B_2's inverse fifth. In the earlier [cold two-level spatial pencil](2026-12-19-wilson-native-placement-susceptibility.md), a spatial mark of bounded offdiagonal amplitude has one line δ→0 and a nonvanishing dissipative Gibbs weight when Nδ≥1. The first moment tends to zero while I_5(B_2) grows like 1/δ at fixed h. This also tests the direction of the pointwise bound: the quartic residual instead decays. The counterexample does not model the compact spatial Wilson plaquettes. Averages and almost-everywhere tuning do not supply a uniform bound at the prescribed isotropic diagonal; in this proof z_j is independent of a and the diagonal point may be in the null exceptional set. The actual physical scale may also fail the assumed D_j²h_j⁵κ_j summability. Generic good tuning for this correction is not a continuum existence or common-gap argument.

Decision: the analytic placement tail above order two is paid pointwise, and the complete placement correction is summable along a common generic tuning under the quantified sequence condition. Work on the unchanged signed midpoint/leading physical source or a genuine Wilson-specific pointwise low-shell bound. Do not spend further cycles refining this k-average or another clock filter in place of the retained infrared problem.

[Exact coefficient replay](verify-wilson-native-pointwise-placement-tail-2026-12-19.mjs): 13,056 rational checks of the two-term Taylor bound and both frequency weights. The volume, original-period and tuning statements follow from the analytic estimates.
