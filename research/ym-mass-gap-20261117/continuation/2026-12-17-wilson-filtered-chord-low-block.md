# A band-pass Wilson energy chord isolates the surviving low block but not the vacuum

December 17 UTC · Track A A1/D1 · reviewed base `f7ea703c4367c44795e7da7172eb445af47749dc`. Finite periodic compact SU(2) spatial lattice, actual interacting gauge-invariant Hamiltonian vacuum. No gap hypothesis uniform in volume or refinement. No isotropic transfer, stress normalization, thermodynamic or continuum conclusion.

## 1. Isolate the spectral obstruction in a true upper bound

Keep the original Hamiltonian and Wilson source normalization of the [local box-chord analysis](2026-12-17-wilson-local-box-chord-shell.md). Write L=H−E₀≥0 on the physical Hilbert space, vacuum Ω, and M=2κW_B/√|B| for a nonempty original anchor box B. A constant shift of M is irrelevant. Choose real even f∈C_c^∞, 0≤f≤1, equal to one on 1≤|ω|≤2, supported in 1/2≤|ω|≤3. Define the bounded self-adjoint operator K by the real-time average of the **exact** dynamics of M with inverse Fourier kernel of f(ω/η). In the physical energy basis K_ab=f((E_a−E_b)/η)M_ab. The integral exists strongly, with ||K||≤C_f||M||, and commutes with every gauge action. The vacuum source weight in the target band is unchanged, while the raw higher-frequency contribution responsible for the previous order-η floor is eliminated. Exact bandlimiting uses all times; do not identify K with a strictly supported spatial packet.

Use P=1_[0,η/4](L), Q=1−P and R=1_(η/4,13η/4](L). Spectral support gives **PKP=0 and QKP=RKP**. In particular all common energies above 13η/4 may be present in QKQ, but none occurs as an endpoint of QKP. For both signs of λ with |λ| ||K||≤η/8, the compressed operator Q(L±λK)Q is at least L_Q/2, by quadratic forms. Introduce the positive operator

    S = P K R (L_R)^(-1) R K P.

These compressions use the original compact interacting physical spectrum, not electric representation labels. Suppose on P one has a relative bound

    S ≤ s P + b L_P,    s,b≥0.                                      (1)

For any d≥0, the shifted Q resolvent of L±λK+d is bounded by 2L_Q^(-1). Completing the square over Q therefore bounds the Schur complement below by L_P + d P − 2λ² S. If 2λ² b≤1 and d=2λ² s, the Schur complement is nonnegative. Thus each shifted Hamiltonian is nonnegative and the finite chord debit

    D = −[inf spec(L+λK)+inf spec(L−λK)]/2 ≤ 2λ²s.                 (2)

The vacuum gives D≥0 since ⟨Ω,KΩ⟩=0. This is uniform in the spacing **between** low physical levels, and requires neither a vacuum gap assumption nor small entrywise signs. It is ordinary operator Schur complementation, not a novelty claim for that method; see [Dusson, Sigal and Stamm, §1](https://arxiv.org/abs/2105.02058). The specific input is the exact frequency support of the **original interacting** source and the quantitative two-band compression it yields. All operators inverted here are coercive independently of the low spacing; bounded perturbations preserve the domain, and the argument works as a form inequality on D(L^1/2).

Vacuum reflection (average L±λK after reflecting the minus operator on Ω) and a second Schur test give D≥λ²∫ f(w/η)² ν_M(dw)/(w+D) when D>0; the D=0 case follows by adding a positive shift and taking it down to zero. Hence

    ν_M([η,2η]) ≤ D(2η+D)/λ² ≤ 4ηs + 4λ²s².                       (3)

For the normalized **local magnetic** shell this identifies a sufficient excess bound s=O(η^(4+ε)), with λ²s=O(η), while allowing b to be large at each finite mesh. The same λ need not work in every volume: (3) then has a uniform right side if s and the leading constant are uniform. This estimate has **not** been obtained. The direct s=||S||≤(4/η)||K||² is too expensive. (1) can equivalently be studied as the positive part of S−bL_P, rather than paying the full low-block norm. A nonzero-width bound on that positive part would be a new quantitative input; just computing ⟨Ω,SΩ⟩ is the original vacuum susceptibility. Also, combining this nonlocal *perturbation* with the earlier spatial packet estimate requires checking its actual tails and physical source scaling, not importing the compact-time cutoff unchanged.

## 2. Exact finite-step control: a hidden state with no vacuum overlap

Consider L=diag(0,ε,3η/2+ε). Let the only nonzero entries of M be M₁₂=M₂₁=1 between the two excited vectors. All these states can be neutral, and K=M because the single transition lies in the plateau. The vacuum has **zero** spectral weight at all frequencies. Nevertheless set 0<λ≤η/8, d=λ²/(8η), ε=d/2. The shifted excited two-by-two determinant is

    (ε+d)(3η/2+ε+d)−λ² < 0,

since ε+d=3λ²/(16η) and 3η/2+ε+d<2η. Both signs therefore give D>d and the certificate term D(2η+D)/λ² is greater than η/4. This excludes any finite-step upper bound using only the filtered vacuum weight. The example can include an independent gapped factor carrying a hard vacuum line: tensor L with the additive gapped factor, add its hard source to M, and choose its gap greater than 3η. The filter deletes the added line exactly without changing the soft chord. Positive unfiltered moment bounds and hard spectral weight do not repair this implication. At a fixed ε>0 and sufficiently small step the zero-vacuum example has D=0; the counterexample concerns estimates uniform over collapsing hidden levels, not failure of ordinary fixed-volume perturbation theory.

The reduction also applies to massless and logarithmically soft comparator spectra, so cannot imply a positive threshold. Coherent curvature, rare source amplification and interacting neutral transmission are retained inside S and not estimated away. The unfiltered perimeter attenuation issue is unchanged. Next decisive Track A test: derive a source-specific relative inequality of the form (1) for the **actual** coherent neutral low block, or abandon energy chords as a route to absolute infrared weight if that inequality only re-encodes uncontrolled low-band propagation. No change to Track B or manuscript readiness.

[Exact arithmetic fixture](verify-wilson-filtered-chord-low-block-2026-12-17.mjs): 338130 exact assertions passed; scaled rational Schur bounds, frequency support and the adversarial two-sign determinant. The fixture is a cross-check of the analytic proof, not a Wilson simulation or external review.
