# An equal-arc low-band estimate that uses no hybrid tail

December 8, 2026 UTC · Track A C/D1 · actual finite positive compact Wilson transfer. The [rare hybrid obstruction](2026-12-08-hybrid-rare-endpoint-gapped-obstruction.md) rules out deducing a useful hybrid tail from its starting marginals. There is an alternative: on the **same original even period**, combine an original-law p-moment of the balanced residual with a fourth-moment oscillation bound for the genuine low physical eigenfunctions. This yields a power of small common energy without clipping and without a hybrid source moment. The new wavefunction budget is not automatic, and neither the complete native stress nor a spectral threshold is thereby paid.

## The three laws and the exact shared density

Use the positive Wilson transfer A=T/||T|| ([Lüscher](https://bib-pubdb1.desy.de/record/396349)), normalized positive vacuum Ω, spatial configuration Haar on the finite gauge quotient, mesh a, half τ=ma, and the unchanged original period N=2m. Let Z=Tr A^(2m). Put π(dx)=Ω(x)^2 dx and P^m(x,dy)=A^m(x,y)Ω(y)dy/Ω(x), the genuine vacuum Doob transition.

For the two endpoints use μ for the ordinary periodic law, ν₀ for the stationary vacuum edge, and ρ=π⊗π for two independent vacuum configurations. All three are probability laws and their densities relative to Haar are
```
μ(x,y)=A^m(x,y)^2/Z,
ν₀(x,y)=Ω(x) A^m(x,y) Ω(y),
ρ(x,y)=Ω(x)^2 Ω(y)^2.
```
Thus ν₀²=Z μρ pointwise. Here ν₀ is absolutely **not** π_N P^m, the hybrid with thermal starting slice; ρ is used only as an auxiliary weight in an inequality, not as a replacement for the actual Wilson law. Keep the exact bridge decomposition G=h(x)+h(y)+R of the [endpoint-balanced construction](2026-12-06-wilson-balanced-bridge-low-common-energy.md), including h in any subsequent analysis of G. The remainder R is real symmetric and has zero P^m row means at both endpoints. Its physical scalar normalization, if it is that of a native identified source, must be kept unchanged.

## Original-law interpolation with low-band control

Let Δf=f(x)−f(y), and represent the eigenfunctions of A on vacuum coordinates by f_i=ψ_i/Ω, so the conjugated transfer has eigenvalues exp(−aE_i). For a pair of real normalized vacuum-coordinate test functions f,g the exact balance identity gives
```
⟨f,K_R g⟩=−(1/2) E_(ν₀) [R Δf Δg].
```
For p>2, use ν₀=Z^(1/p) μ^(1/p) ν₀^(1−2/p) ρ^(1/p). Hölder with exponents (p,p/(p−2),p) gives, without clipping R,
```
|⟨f,K_R g⟩| ≤ (Z^(1/p)/2) ||R||_(L^p(μ))
       · (E_(ν₀)|Δf Δg|)^(1−2/p)
       · (E_ρ |Δf Δg|²)^(1/p).
```
This is an estimate on the genuine marked operator, not an equivalence of three correlators or a presumption that the different distributions have the same tail. Every measure and normalizing factor is at the stated treatment of time; equality of the arcs is essential to this particular density factorization.

Write Π_b for the actual physical projection 0≤E≤b, d_b=rank Π_b, and
```
J_b = sup { ||Δf||_(L^4(ρ)) : f∈Π_b L²(π), ||f||_(L²(π))≤1 } .
```
Differences ignore any constant shift. On the compact finite regulator J_b is finite: a fixed bounded band is finite dimensional, its eigenfunctions of positive eigenvalue are continuous by the integral kernel, and Ω has positive minimum there. This establishes no uniform bound as a decreases. In the vacuum edge law E_(ν₀)(Δf)^2≤2(1−exp(−τb))||f||². By Cauchy–Schwarz under ν₀ and ρ, and testing in the low band, the interpolation yields
```
||Π_b K_R Π_b|| ≤ (Z/4)^(1/p) ||R||_(L^p(μ)) (1−exp(−τb))^(1−2/p) J_b^(4/p).
```
As usual K_R denotes the same marked operator after the vacuum unitary change; physical spectral weights are not changed by that notation. In particular the original strictly positive forward weight on this band, W_b=Z^(-1)Σ_(E_i<E_j≤b)|K_(R,ij)|² at equal arcs, satisfies
```
W_b ≤ d_b/(2Z) · (Z/4)^(2/p) · ||R||_(L^p(μ))²
                  · (1−exp(−τb))^(2−4/p) · J_b^(8/p).
```
The factor one half uses symmetry and discards all equal-energy contributions with their nonnegative squares. One may replace d_b/Z by exp(2τb) since each low eigenvalue contributes at least exp(−2τb) to Z; doing so leaves the displayed power of global Z visible. Conversely if d_b is separately bounded, Z^(2/p−1) incurs no blow-up. At p=4 this gives linear smallness in τb using the fourth moment of R in μ, with **no eighth moment trade or additional hybrid distribution moment**. The price is exactly the new J_b input and the stated trace/rank factor, not an unconditional physical uniformity claim.

There is a useful pair-specific variant. For distinct-energy nonvacuum real orthonormal f_i,f_j, their π means and correlation vanish. Independence in ρ gives
```
E_ρ (Δf_i Δf_j)^2 = 2 [1+||f_i f_j||_(L²(π))²].
```
This follows by multiplying the two squared differences; before orthogonality the correlation term is 4(Eπ f_i f_j)^2. Then the squared pair bound can use the smaller quantity
```
Z^(2/p) ||R||_(L^p(μ))²
 · [(1−exp(−τE_i))(1−exp(−τE_j))]^(1−2/p)
 · [(1+||f_i f_j||_(L²(π))²)/2]^(2/p).
```
A row involving the vacuum vanishes by exact balance. Controlling common support of low wavefunctions in the actual gauge law might be cheaper than their individual fourth norms; the required summation is separate. An alternative sufficient input for J_b is a 2→4 bound for the genuine stationary P^ell on an integer physical arc t=ell·a, since on Π_b one may apply it to exp(tE)f and pay exp(tb). This uses the actual transfer clock, not an electric or update label, and does not assume arbitrary fractional P is Markov. For classical hypercontractivity background see [Gross](https://doi.org/10.2307/2373688); no such Wilson estimate is proved here.

## Adverse controls and the next experiment

J_b cannot be paid from positivity, bounded Z, or even a vacuum gap. In the [three-state gapped control](2026-12-08-hybrid-rare-endpoint-gapped-obstruction.md) the physical eigenfunction of energy approaching 1 is localized at the precursor A. In the symmetric generator its diagonal at A is 1+ε², separated from the C/B diagonal for large L; the off-diagonal norm tends to zero. The eigenvalue close to 1 has a unit vector with A component bounded below, by projecting its eigenvector equation onto the B/C diagonal complement. The relative wavefunction therefore has L⁴(π) norm at least c·π(A)^(-1/4)≥c/ε. Its mean is zero, so E_ρ(Δf)^4=2Eπ f^4+6(Eπ f²)^2 and J_b can diverge at fixed b=2 even for that gapped family. This negative control does not identify the behavior of interacting Wilson low-energy states.

Independently decoupled spectators need not be paid via a global Z: when G acts only in a product factor, balance is inherited in that factor and K_R is the active K_R tensor the spectator A^m. At equal arcs the spectator squared eigenvalues divided by Tr A_s^(2m) sum to one, and the combined band cutoff can only remove active pairs, proving W_b^total≤W_b^active. The general Wilson theory is not such a product. The estimate is compatible with gapless systems, and controls neither high common-energy near-resonances nor a detuning exponent. The h endpoint term, interacting wavefunction overlap, original normalized R moment, and missing ∫s^(-5/2)σ(ds) remain open. Next test a genuine Wilson low-band overlap or finite-time smoothing bound rather than claim the shifted assumption is already paid.

**Verification:** [Exact rational fixture](verify-wilson-hybrid-free-equal-arc-interpolation.mjs) passed 864 stationary/factorization checks, 73,008 bilinear and p=4 comparisons, 324 spectator weight bounds, 42 rare-state scaling checks, and 676 centered pair-moment identities. A missing parenthesis in an added fixture assertion was fixed before execution. The proof is analytical at the finite actual regulator; fixtures are comparators, not continuum calculations. Separate mathematical referee and all release gates unchanged.
