# Original-period twisted-source control of all eight Wilson flux means

December 9 UTC · Track A C/D1, finite compact spatial regulator. The original signed packet's entire **between-flux-class covariance** is bounded by an untwisted separated four-mark charge and contrasts of the actual signed source across the eight temporal twists. No division by a small sector partition is needed on the right. This does not bound covariance inside any class, even if all twist contrasts vanish.

## 1. Exactly which conditional mean is being measured

Use the actual positive physical Wilson transfer A, normalized as before, and the same finite nonaliasing spatial 3-torus. Let G=(Z/2)^3 act by spatial coclosed center flips U_g on the physical slice. The nonzero physical spectrum and gauge projection are those of the original Wilson transfer, not of the auxiliary tag-inference operator. We use the [exact eight-class identification](2026-12-09-ambient-wire-fixed-classes.md), the [actual native source's center invariance](2026-12-09-wilson-three-step-wire-insertions.md#2-verify-center-invariance-for-the-selected-native-packet-not-merely-a-bare-mark), and the ordinary flux/twist character projection (see [de Forcrand–von Smekal, Eq. (5)](https://link.aps.org/pdf/10.1103/PhysRevD.66.011504#page=2)). No originality claim for this classical projection.

Let Πχ=q^−1 Σ_g χ(g) U_g with q=8, Z=Tr A^N, wχ=Tr(Πχ A^N)/Z, and N even and >4h for the genuine reflection-even signed native packet P=P* of h steps. The original physical time is aN, unchanged in every expression. P reduces each Πχ. Moreover the class sum of one-seam rank-one wires is Aχ=Πχ A, so its one-seam probability is exactly wχ by the [original physical charge](2026-12-09-native-wire-tag-guard-charge.md#1-true-wire-probability-and-heat-normalized-endpoint-lift). Selecting that class in a blank step of the marked trace inserts the same Πχ by cyclicity. Thus the mean below belongs to the actual class decomposition of the original marked trace, not to a guessed spin energy, nor conditioning on flux as an observed raw configuration.

Define μ=Tr(A^(N−h)P)/Z and center with X=P−μA^h; no renormalization or division by the observed source amplitude. For wχ>0 let dχ=Tr(Πχ A^(N−h) X)/(Z wχ), and take vanishing classes to contribute zero. Put

    B = Σχ wχ |dχ|²,
    v_g = Tr(U_g A^(N−h) X)/Z,
    J = Σ_g |v_g|².                         (1)

For the same signed source at two disjoint h-step blocks with both intervening arcs allowed, the connected correlation is exactly the weighted sum of within-class connected correlations **plus B**. This follows by expanding the two signed traces in the reducing sectors and subtracting their common mean, not by postulating positive signed interpolation. The means have no dependence on arc length. The contribution B lies in the exactly zero-Bohr plateau; by weighted Jensen it is at most the complete diagonal zero-Bohr contribution, not necessarily all of it. For two different commuting-with-G sources the mixed between-class term is the covariance of the two centered sector means and is bounded by the geometric mean of their respective B's.

The one-mark twist ratios also have a direct genuine Wilson path meaning. Insert U_g on an unmarked closing seam; the positive transfer connects the last slice to the center-transformed first slice. With Z_g=Tr(U_g A^N) and μ_g the uncentered marked mean in that twisted law, v_g=(Z_g/Z)(μ_g−μ). Use the signed trace definition if Z_g=0. In the strictly positive compact Wilson kernel each such finite-page twisted partition is positive. In particular v_e=0. This controls source **contrast**, not just a twist partition ratio or positive two-tag count.

## 2. A separated fourth-charge bound without inverse sector weights

Keep the actual original-clock separated charge

    Q4 = Z^−1 Tr(A^m X² A^m X²),     m=N/2−2h.

The four X insertions have the two available m-step gaps between consecutive pairs; within a pair the native blank guards separate the stencils. Subtracting the constant block does not alter those supports. This is an original signed four-mark expectation with a nonnegative trace representation. It is not a coincident fourth moment or a uniform scale estimate.

In a joint energy and flux basis write dχ as the mean of λ_i^(−h) X_ii under the Gibbs weights λ_i^N/(Z wχ) in that class. These are **entries**, not use of an unbounded inverse operator on a state. By Jensen and by retaining the i=j terms of the nonnegative squared-matrix-element expansion of Q4,

    Σχ wχ |dχ|⁴
      ≤ Z^−1 Σ_i λ_i^(N−4h)|X_ii|⁴
      ≤ Z^−1 Σ_i λ_i^(N−4h)|(X²)_ii|²
      ≤ Q4.

All terms are finite at the compact regulator by trace-class A and bounded X with positive unused clock. The same proof follows by finite joint spectral truncation; the diagonal and positive truncated sums are legitimate with compact trace bounds. Fourier orthogonality gives J=qΣχ wχ²|dχ|². Now ordinary Hölder with three exponents three gives the new quantitative bound

    B³ ≤ (Σχ wχ²|dχ|²)(Σχ wχ|dχ|⁴)·q ≤ J Q4.      (2)

The factors multiply pointwise to wχ|dχ|² after taking cube roots. There is no use of minχ wχ, any spatial-volume factor or absolute energy cutoff, a small ordinary partition trace, or a coupling-dependent comparison constant. The independently bounded input needed for a physical limit is the **signed** contrast norm J and the real Q4 of the complete normalized source, not of any bare mark. The finite number of twists is fixed.

For scale/precision diagnostics there is also an exact sandwich if s=Σ_(g≠e) |Z_g/Z|<1. Character inversion gives (1−s)/q ≤ wχ ≤ (1+s)/q, whence

    J/(1+s) ≤ B ≤ J/(1−s).

Do not use this stronger linear comparison when the twist partition contrasts do not establish s<1; (2) still applies in that case and through vanishing sector weights.

## 3. Scope and obstruction

* The small-J power 1/3 in (2) is sharp using only J and a bounded Q4. In the strictly positive two-position transfer with character eigenvalues 1 and λ, 0<λ<1, write p=λ^N/(1+λ^N) for the odd weight. Choose diagonal centered source entries X_ii=λ_i^h d_i with d_−=p^(−1/4), d_+=−p^(3/4)/(1−p). This gives Q4=p d_−⁴+(1−p)d_+⁴→1, J=4p^(3/2), and B asymptotic to p^(1/2). Such a finite signed packet can be padded with real blank A factors; strictly positive position kernels admit finite signed marked entries. This is a positive-transfer control, not a claim about the actual stress amplitude or a compact Wilson sharp example.
* Even **exactly** zero J gives no restriction on the interior of a flux block. Tensor any strictly positive two-sector transfer with an independent center-neutral two-level transfer with eigenvalues 1 and exp(−aε), ε>0. In its two-position basis the neutral transfer is strictly entrywise positive. Take P=A_flux^h tensor the neutral midpoint insertion of diag(1,−1) in that basis, with h even and real blank factors on both sides. The marked twisted source mean is the same for every g by the exact tensor trace. Yet the positive-frequency ε weight of the native-clock two-level factor is exp(−haε)/(1+exp(−Naε))→1/2 at fixed original period as ε↓0. The two energies lie in the same center class. This construction keeps the separated four-charge bounded. It precludes promotion to a neutral mixing result even when the static term is absent. The Maxwell, log-soft and hidden-state controls consequently are not bypassed.
* This is not the one-sided orbit projection or a bound on its physical cut-denominator loss. In particular it makes no contrary claim to the [retained relative center-bit obstruction](2026-12-03-relative-center-twist-source-denominator-obstruction.md) or the [actual retained-mean plateau](2026-12-03-actual-wilson-retained-mean-sector-plateau.md).

The signed contrasts in (1) are quantities directly specified by the selected packet at original Wilson coupling. Estimate them and its four-mark charge only if this static plateau matters to the operation being controlled; for strictly positive-frequency weight retain the entire not-yet-bounded within-class part. No actual signed twist decay, interacting spatial estimate, continuum inverse-5/2 moment, common threshold, or readiness/priority change. Internal analytic check and [192 exact synthetic flux fixtures](verify-native-twisted-flux-mean-bound.mjs) (1,728 period-gap decompositions); independent referee pending.
