# A certified separated Wilson vacuum anchor on a genuinely 3D spatial cube

**December 1. Actual isotropic compact SU(2) model, fixed open spatial cube, strong coupling.** At β=1/5 an explicit analytic bound separates a nonzero two-step vacuum plaquette covariance from the bias of finite open time. This is a small-geometry positive control for the [open-time measurement and boundary certificates](2026-12-01-wilson-open-time-pilot.md), not a continuum anchor.

## Bound the true ground projection with all six spatial interactions present

The spatial graph is the elementary cube: eight vertices, twelve edges, six faces, no boundary identification. The time transfer uses all spatial and temporal faces of the ordinary Wilson action, with equal coupling β. Normalize each one-link temporal convolution so its constant eigenvalue is one; its spin-j/2 eigenvalue is r_j=I_(j+1)(β)/I_1(β). Work on the gauge-invariant link Haar space. This is the same character normalization used in the [temporal cutoff](2026-11-30-character-cutoff-transfer-spectrum.md). An invariant spin network with any nonzero spin has no vertex of degree one in its nontrivial support, so there is a cycle. Girth is four, and each nontrivial link factor is at most r₁. If K is the full normalized gauge-compatible kinetic step, then

    0≤K−|1⟩⟨1|≤r₁⁴ I.

The multiplication M=exp((β/2)Σ_(six faces) Re U_p) keeps all spatial interactions. Write T=MKM=|v⟩⟨v|+R with v=M1, m=v/||v||. By Haar mean zero of each face and Jensen ||v||²≥1. Take η=e^(6β)r₁⁴; then 0≤R≤ηI, the ground eigenvalue 1≤Λ≤e^(6β), and λ₂/Λ≤η by the variational bound on v⊥. Choose positive ground Ω. Projecting its equation off m gives ||Q_m Ω||≤η, hence ||Ω−m||≤√2η. With ground-normalized U=T/Λ and open endpoint v, the nonvacuum weight ε_b of the normalized U^b v obeys

    ε_b≤η^(b+1)/sqrt(1−η²)

when η<1. This is quantified from the actual kinetic rank-one term, not computed from a worst-case gauge-tree contraction.

## A strictly positive true vacuum plaquette covariance

Let F be the fundamental SU(2) character of one spatial face (twice the half trace, ||F||∞≤2), A=F−⟨Ω,FΩ⟩ and C(n)=⟨Ω,A U^n AΩ⟩. Under link Haar, F has mean zero and norm one, and carries spin one-half on exactly four links, so K F=r₁⁴F. Take u=F−a, a the mean with respect to the positive weight MΩ. Then ||u||²=1+a²≤5, and ⟨u,M AΩ⟩=∫(F−a)² MΩ by cancellation of the constant term. The weighted variance obeys

    ∫(F−a)² MΩ ≥ L_* = e^(−9β) − 16 e^(3β)√2η.

To see this, replace Ω with m in the integral, paying at most 16||M||∞||Ω−m||; the remaining weight M m=M²/||M||≥e^(−9β) pointwise and ∫(F−a)²≥1. On span{1,F} the kinetic eigenvalues are at least r₁⁴. Cauchy–Schwarz with u, positivity on the remaining subspace, and Λ≤e^(6β) yield, when L_*>0,

    C(1) ≥ e^(−6β)r₁⁴ L_*²/5,     C(2) ≥ C(1)²/C(0) ≥ C(1)²/4.

The second inequality is Jensen (or Cauchy–Schwarz) in the positive vacuum spectral measure, with variance C(0)≤4 for any law on F∈[−2,2].

## Outward-checked numerical budget

At β=1/5, the positive Bessel series bounds (β/4)e^(−β²/8)≤r₁≤β/4. Thus η<2.08×10⁻⁵, L_*>.164, C(1)>9.8×10⁻⁹ and **C(2)>2.4×10⁻¹⁷**. The [rational fixture](2026-12-01-open-cube-anchor-rational-fixtures.mjs) uses power-series remainder enclosures, not nominal round-to-nearest output, and independently checks these inequalities analytically. For an open time cylinder with three steps before and after the pair, the symmetric version of the [open-boundary covariance error](2026-12-01-wilson-open-time-pilot.md) with ||A||≤4 bounds |C_open(2)−C(2)|<8.7×10⁻¹⁸ using ε₃≤η⁴/sqrt(1−η²). Thus this explicit interacting finite cylinder has a certified nonzero separated ground signal that survives its qualified open-boundary error. The same result for the affine plaquette defect is scaled by 1/4.

Separate internal review checked gauge support, rank-one projection, weighted variance and buffer arithmetic. These are conservative bounds, not a measured value of C(2). At β=2.5 on the earlier 4³ torus, and along logarithmic refinement, η is not small under this estimate; its volume/spatial action factor cannot be exported. The cube is genuinely three-dimensional in space and compact, but its physical width shrinks with the lattice spacing and this is a strong-coupling calibration only. **Next:** seek a localized replacement for the global magnetic norm and retain a non-degenerate source at a fixed physical width; do not infer any continuum mass gap.
