# The original vacuum stress has a quasi-local charged-force representation without assuming a neutral gap

December 21 UTC · C/D1 · actual compact SU(2) spatial Wilson Hamiltonian in continuous time. An exact source identity plus a spatial truncation with a **volume-uniform normalized shell error**. No infrared bound for the remaining neutral commutator is claimed.

## 1. Correct the shifted-metric prefactor

Keep H=aK+κW, K=−Δ (unit-round links), W=Σ_p(1−tr U_p/2), G=H−E₀, V spatial sites, P the physical spectral projection of G onto [0,γ/2]. The true vacuum is Ω. Write D_i for the skew-adjoint derivative in one of the three left-multiplication directions of an oriented link, and F_i=D_i W for its bounded real multiplication force. The index i includes the link and direction. The [actual charged-intermediate floor](2026-12-18-wilson-charged-intermediate-floor.md#1-use-the-true-ground-state-not-a-bare-electric-energy) is γ=8a/6 uniformly in volume: D_i and F_i take a physical vector into a local adjoint at the link tail. This follows by covariance under the one tail rotation and commutation with all others. The charge estimate concerns vacuum-relative G, not an electric occupation. No lower bound in the physical neutral sector is used.

The linked December 18 note gets the operator identity κΔW=2Σ_i D_i*G D_i−{G,K} right, but its subsequent display uses a vacuum-relative energy correction **twice**. With the shifted metric G−(E_j+E_i)/2 the correct off-diagonal prefactor is **−12κ**, not −κ[12+(E_i+E_j)/a]. The latter prefactor belongs with the **unshifted** G. Indeed Σ_i D_i* D_i=K, and ΔW=12(P_faces−W), where P_faces=3V is a scalar face count. No charged gap or earlier Maxwell counterexample changes. The old report is preserved and this is an additive correction.

## 2. Exact same-source operator on the whole band

Choose a smooth bounded real odd g with g(x)=1/x for |x|≥1/2 and g=0 near zero, and set g_γ(x)=γ^(−1)g(x/γ). Define the bounded operator
```
Z_i = ∫ f_γ(t) τ_t(F_i) dt,      ∫ f_γ(t)e^(itω) dt = g_γ(ω),
```
where τ_t is the **actual** H evolution. Its inverse Fourier density f_γ is imaginary odd, integrable, with ∫|f_γ|≤C/γ and ∫_(|t|>T)|f_γ|≤ C_N γ^(−1)(1+γT)^(-N) for every N. To see this, subtract x/(1+x²) from g to get an L¹ difference and a bounded inverse transform at zero; away from zero repeated integration by parts uses that all positive-order derivatives of g are in L¹. Scaling gives f_γ(t)=f(γt). Strong operator integration suffices even though the link kinetic generator is unbounded. This is the usual inverse-frequency filter mechanism from [quasi-adiabatic locality](https://authors.library.caltech.edu/records/yetgy-16c28), applied to an exact charged transition, not a hypothesized gap of the full neutral theory.

Since [G,D_i]=−κ F_i, for physical input of energy E≤γ/2 and charged output of energy b≥γ one has `(D_i)_(b,E)=−κ (F_i)_(b,E)/(b−E)`. The Fourier filter is exact on these energy differences. Thus D_i P=−κZ_i P and the reverse also holds by skew adjointness on the smooth core. F_i preserves that core. Consequently the multiplication identity [F_i,D_i]=−D_i²W gives
```
    P(ΔW)P = κ P Σ_i [F_i,Z_i] P .
```
This includes the diagonal; the face constant drops after vacuum subtraction. The commutator is self-adjoint since F_i is self-adjoint and Z_i is skew-adjoint. Summing three directions makes the term at each link a scalar under its tail rotation; all other rotations already leave it invariant. For the complete signed stress S=(aK−κW)/√V, the vacuum-centered positive-frequency vector on this band is exactly that of
```
    A = κ²/(6√V) Σ_i [F_i,Z_i].
```
Indeed S=(G+E₀−2κW)/√V and the G term vanishes on Ω. Hence every nonzero vacuum matrix element in the band has its original normalization and sign. Neither a spectral division by a neutral energy nor replacing the source by a high-pass variant is required. No high-common-energy thermal pairs are being compared.

## 3. Pay the approximation error after the original extensive normalization

Replace the time dynamics in Z_i by the Wilson Hamiltonian with on-site terms on a spatial radius-r neighborhood of the force support and only plaquette interactions wholly inside it. Call this Z_(i,r). The local Hamiltonian still respects every gauge rotation, and the summed commutator stays an invariant scalar. Bounded finite-range interactions of size O(κ) and independent, possibly unbounded on-site Casimirs allow the [interaction-picture Lieb–Robinson bound, Nachtergaele–Sims–Young §3.2.2](https://arxiv.org/pdf/1810.02428#page=24). In particular the full vs local evolution of the bounded fixed-stencil force costs C exp(−c r + c'κ |t|), capped by twice its norm. Use |t|≤c''r/κ and the filter tail outside to get, for every N,
```
 ||Z_i−Z_(i,r)|| ≤ C_N γ^(−1) (1+r/L_γ)^(-N),   L_γ=1+κ/γ .
```
Constants are independent of the torus; radii that already cover it are exact. The norm tail estimates by themselves do not pay a sum over V.

Write A_r for the same extensive commutator using Z_(i,r). Telescope each remainder as bounded local self-adjoint shells supported at radius j+O(1), j≥r, with norms `w_j≤C_N γ^(−1)(1+j/L_γ)^(-N)`; absorb the fixed stencil and direction count per site. For any such pair of terms at centers x,y and radii j,k, use the full actual Lieb–Robinson bound, capped by twice the product norms. Its exponential tail can be written with exponent −c(d(x,y)−j−k−vκ|t|) and at most product support-cardinality prefactor. Count y in a ball of radius j+k+vκ|t| plus its exponential tail using cubic growth. This gives the following deliberately nonoptimized finite bound including support volumes:
```
 Σ_y ||[τ_t(E_(x,j)),E_(y,k)]||
  ≤ C w_j w_k (1+j)^6 (1+k)^6 (1+κ|t|)^3 .
```
The sum over x cancels the original 1/V from the pair of normalized source factors. This argument uses no vacuum clustering, and in particular does not take the squared operator norm of the whole extensive sum. Equivalently the commutator expectation of A−A_r is bounded by Cκ⁴(1+κ|t|)^3 B_r², where `B_r=Σ_(j≥r)(1+j)^6 w_j`.

Use the [positive-on-positive-energy odd filter](2026-12-17-wilson-diagonal-to-rest-maxwell-sharp.md) h_η(ω)=(ω/η) sinc(ω/(20η))^10. It is bounded below by a positive constant on [η,2η], nonnegative on ω>0, and has an inverse transform in L¹ with constant norm and support |t|≤C/η (a scaled derivative of a finite convolution of interval indicators). Its oddness picks out the commutator in the vacuum spectral representation; subtracting the static component is automatic. This yields
```
 ||1_[η,2η](G) (A−A_r)Ω|| ≤ C κ² (1+κ/η)^(3/2) B_r.
```
For 2η≤γ/2, the same bound is the error from replacing the **unchanged signed scalar source** on the vacuum shell by A_r. This is an error estimate on vectors, not an assumption that their spectral measures are comparable pointwise.

On the running path a=(2κ)^(-1), κ≤C log(1/ℓ), take any fixed physical shell η=ℓ ε with ε>0 and any spatial cutoff r=⌈ℓ^(−s)⌉, 0<s<1. Then 2η≤γ/2 for small mesh, L_γ is only polylogarithmic, and the right-hand side is smaller than any prescribed power of ℓ, by choosing N in its already established tail bound. It is uniform in V and the physical radius ℓr tends to zero. The same holds with any fixed polynomial physical source calibration and inverse-fifth spectral multiplier on that fixed positive physical shell. No claim about arbitrarily small ε at a fixed mesh, a uniform whole inverse moment, or simultaneous thermal amplitudes follows.

## 4. Decision and falsifiers

The original source can now be represented on fixed positive vacuum shells by an invariant charged-force commutator concentrated in a physically shrinking neighborhood, with an actual normalization-preserving error. The remaining task is a genuinely interacting estimate on the **neutral connected correlations of that same commutator**. A charged gap and operator locality do not suffice: the [charged Maxwell return](2026-12-18-wilson-charged-return-neutral-shell.md) preserves its critical outgoing shell despite an exact gapped intermediary. Hidden neutral and log-soft states remain unexcluded. The original continuum existence, inverse-5/2 and common threshold remain open.

[Exact arithmetic and shell fixture](verify-wilson-exact-charged-force-localization-2026-12-21.mjs): 198874 checks of sign, shifted/unshifted identity including the old prefactor discrepancy, periodic shell counts and the positive-window filter. The compact Hamiltonian and locality estimates follow from the analytic argument, not the fixture.
