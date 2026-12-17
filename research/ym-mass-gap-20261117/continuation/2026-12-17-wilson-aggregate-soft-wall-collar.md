# The complete sum of compensated Wilson collars has a volume-uniform inverse fifth

December 17 UTC · Track A C/D1 · original compact periodic SU(2) Wilson vacuum and its physical positive spectrum, continuous time, fixed spatial regulator. This closes the previous **extensive summation** problem for a precisely specified compensated rare-source construction. The compensation remains part of the claim; this is not a bound on the original uncompensated trace.

## 1. Replace a Dirichlet wall by an auxiliary bounded local floor

Let H=−aΔ+κW, a=(2κ)⁻¹, A=H−E₀, with exact vacuum ψ. For each translate x of a fixed patch S, use the true conditional excess D_x and the actual bounded-volume exterior-floor comparison of the [local excess proof](2026-12-17-wilson-local-excess-stress-hessian-debit.md). Use the fixed smooth χ_x,β_x of the [earlier Dirichlet construction](2026-12-17-wilson-exceptional-vacuum-collar-compensation.md), with χ_x=1 near supp β_x and χ_x supported at D_x≥τ/2. Set F_x=β_x 2κΣ_{p in packet x}w_p, **without** V⁻¹ᐟ² at this stage. Then ||F_x||≤Cκ, ||F_xψ||≤Cκe^(−cκ), and ||χ_xψ||≤Ce^(−cκ), from actual vacuum patch localization.

Choose an auxiliary nonnegative smooth bounded potential B_x, supported on the same finite link stencil, identically κτ/4 at D_x≤τ/8 and zero at D_x≥τ/4, with 0≤B_x≤κτ/4. Such a cutoff exists with slightly expanded intermediate thresholds if using heat smoothing of the Lipschitz D_x; exact support and plateau thresholds only require margins. Pointwise κD_x+B_x≥κτ/8; χ_xB_x=0, and the exterior-form debit E₀−E_S is o(κ) uniformly in the surrounding volume. Therefore the **whole auxiliary operator** A_x^+=H+B_x−E₀≥gI with g=c_τ κ for large κ, on the ambient Hilbert space (and hence the Gauss space). This is a local added wall, not a physical Wilson gap. Gauge invariance is retained. Auxiliary use does not alter the physical vacuum, generator, spectral projector or source.

Let u_(x,j)=(A_x^+)^(−j)F_xψ. This is a different correction from the old Dirichlet inverse, not its asserted equal. Smooth elliptic regularity on the finite compact link product pays domain issues; on the supports in question the product identity is
`A^3(χ_x u_(x,3))=F_xψ + b_(x,1) + A b_(x,2) + A² b_(x,3),`
`b_(x,j)=[A,χ_x]u_(x,j).`
Indeed A u_(x,j)=u_(x,j−1)−B_x u_(x,j) and χ_x B_x=0. In particular the *original exceptional mark* appears on the right, with its unchanged statistical weight. The b terms are supported in the same configuration-space collar and explicitly retained.

## 2. Bounded quasi-local creation with two-sided rare vacuum norms

Choose a smooth real g_j(ω)=g^(−j)q_j(ω/g), with q_j=0 for ω≤1/2 and q_j(ω)=ω^(−j) for ω≥1. Its inverse Fourier kernel has absolute moments of all orders by L² derivative estimates and weighted Cauchy–Schwarz; in this convention ∫|k_j(t)||t|^m dt≤C_(j,m)g^(−j−m). Define
`K_(x,j)=∫k_j(t)e^{it(H+B_x)} F_x e^{−itH}dt,   O_(x,j)=χ_x K_(x,j).`
The positive auxiliary floor implies exactly K_(x,j)ψ=u_(x,j) by applying the two evolutions and spectral calculus. Three estimates follow:
`||O_(x,j)||≤C κ^(1−j),   ||O_(x,j)ψ|| + ||O_(x,j)^*ψ||≤C κ^(1−j)e^(−cκ).`
For the adjoint use O^*ψ=K^*χ_xψ; the rare norm on **both** sides is essential for the ensuing oriented commutator. No clustering assumption is used.

For completeness the operator is quasi-local in physical spatial coordinates despite the full inverse. Approximate the two dynamics by the same radius-R ball (keep all on-site kinetics; remove interactions crossing its boundary). Factor the mixed evolution as τ_t^(H+B_x)(F_x) W_(x,t), where W'=i τ_t^(H+B_x)(B_x) W and W₀=I. At |t|≤cR/κ, the finite-range [Lieb–Robinson estimates with unbounded on-site terms, Nachtergaele–Sims–Young §3.3](https://arxiv.org/pdf/1810.02428#page=24) and the boundary Duhamel formula bound the truncation error for each evolved local observable by its norm times a polynomial in R times exp(−c'R). All non-on-site norms are O(κ), and the single bounded added stencil broadens range only by a fixed amount. The cocycle difference costs an additional O(κ|t|) by unitary variation of constants, not a growing-volume exponential. At longer time bound each mixed evolution by ||F_x|| and use the kernel moments; g is comparable to κ. Thus for each N the bounded operator O_(x,j) is approximated by one supported in the radius-R ball with norm error ≤C_N κ^(1−j)(1+R)^(−N). Constants are uniform over periodic boxes; when a ball covers the torus the truncation error is zero. This uses the known two-dynamics tool from the [fixed electric cut](2026-12-17-wilson-cut-coherent-source-locality.md) with the new **local potential floor and rare adjoint estimate**, not a physical quasi-adiabatic gap.

## 3. Odd positive filter pays the extensive signed sum

Write O_x=O_(x,3), O=V^(−1/2)Σ_x O_x, and ν_O for the actual positive A spectral measure of Oψ. Use h(ω)=ω/(1+ω²) represented by k(t)=−(i/2)sgn(t)e^(−|t|) with h(ω)=∫k(t)e^(itω)dt. For this possibly nonselfadjoint O,
`∫ k(t)<ψ,[O^*,τ_t^H(O)]ψ>dt = ∫ h(ω)(ν_O+ν_(O^*))(dω).`
This follows from the spectral theorem for each ordered product; the adjoint's negative-frequency term has a *plus* sign after the odd filter. Both measures are nonnegative and stationarity cancels. In particular the right side dominates (1/2)∫_(0,1]ω dν_O. Neither vacuum vector is assumed real or known to be selfadjoint.

For each x,y, any time t has the exact crude bound
`|<ψ,[O_x^*,τ_t(O_y)]ψ>|≤||O_xψ|| ||O_yψ||+||O_y^*ψ|| ||O_x^*ψ||≤C κ⁻⁴e^(−cκ).`
The localized-operator approximation independently gives, at |t|≤c dist(x,y)/κ, an operator norm bound C_N κ⁻⁴(1+dist(x,y))^(−N): approximate both endpoints by balls of radius one quarter separation, use disjoint ball Lieb–Robinson, and absorb its fixed-degree volume prefactors in the exponential. The large-time tail of |k| then gives a bound C_N κ⁻⁴(1+dist(x,y)/κ)^(−N) on the **integrated absolute** pair. The minimum of the two bounds is bounded by their geometric mean. Take N>6 and sum the resulting (1+r/κ)^(−N/2) over cubic shells; the sum is ≤C κ³ independently of box size. One factor 1/V from the normalized source cancels the count of origins. The consequence is
`∫_(0,1] ω dν_O ≤ C κ⁻¹e^(−c'κ).`
Unlike an unweighted spatial sum of quasi-local observables, this positive odd-flow test eliminated the stationary block and needed no ambient clustering or finite-volume vacuum gap.

For the complete specified **compensated** aggregate F_comp=A³ Oψ, obtain directly
`∫_(0,1]ω^(−5)dν_(comp)=∫_(0,1]ω dν_O≤C κ⁻¹e^(−c'κ).`
Finite-volume domain follows from the smooth exact vectors, not smoothness of a general bounded quasi-local operator. This bound includes all patches, signed cross terms and arbitrary box size. It is in fixed-regulator lattice units; no stochastic refinement or finite-temperature conclusion is asserted. The comparison stays on the full invariant physical Hilbert space.

## 4. What remains, and an adverse check

The *ordinary minus the three exact collar terms* remains part of the unmodified source once F_comp is separated. A tiny or vanishing compensated measure alone cannot bound its low frequencies. In the [exact reversible rare comparator](2026-12-17-wilson-rare-collar-soft-band-control.md), the λ³ amplitude of the compensated projection coexists with the full surviving λ-line of the uncorrected mark. The rare adjoint is what allowed volume summation here, not what proves cancellation with the original ordinary field. The Maxwell, log-soft, neutral hidden and gapped-extensive checks therefore still apply. Next aim at the actual signed residual under gauge dynamics, not additional powers of the now-paid compensated part. No dense threshold, inverse fifth for the original trace, finite-step/isotropic estimate or mass-gap proof.

[Independent finite arithmetic](verify-wilson-aggregate-soft-wall-collar-2026-12-17.mjs): 143,872 checks including the nonselfadjoint oriented filter, decay interpolation and a separate Cayley comparison; no simulation of the compact Wilson vacuum.
