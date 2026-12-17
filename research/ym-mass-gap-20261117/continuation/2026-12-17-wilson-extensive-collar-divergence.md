# An extensive Wilson collar current has a volume-uniform physical inverse-power bound

December 17 UTC · Track A C/D1 · original finite periodic compact SU(2) Wilson Hamiltonian, continuous time, fixed spatial regulator. This pays a specific term of the **real leading collar**, not the inverse fifth of the original trace.

## 1. Keep the actual collar; split its two different mechanisms

Use H=−aΔ+κW, a=(2κ)⁻¹, A=H−E₀, genuine positive vacuum ψ. Write ν=ψ² Haar and L=ψ⁻¹Aψ, so L=−a div_ν ∇ with the original physical spectrum and form a||∇v||²_ν. Consider all translates of a fixed finite patch (or finitely many exact types); number at most C V. For each x, use exactly the cutoffs χ_x and original signed packet f_x from the [Dirichlet collar identity](2026-12-17-wilson-exceptional-vacuum-collar-compensation.md). In particular χ_x is identically one near supp(f_x), and the estimates are specified-stencil, independent of all retained links. With u_(x,j)=A_(D,x)^(−j) f_x and v_(x,j)=u_(x,j)/ψ, the known true Dirichlet floor g≥c_τ κ yields
`||v_(x,j)||_ν≤g^(−j)||f_x||,  a||∇v_(x,j)||²_ν≤g^(1−2j)||f_x||²,`
where the second estimate uses the *full* vacuum-transformed Dirichlet form on the extension by zero; the domain is not cut off in spectator coordinate direction. Also ||f_x||≤C κ V^(−1/2) e^(−cκ), with the original source normalization.

The exact conjugated collar is
`ψ⁻¹[A,χ_x]u_(x,j) = D_(x,j)+T_(x,j),`
`D_(x,j)=−a div_ν(v_(x,j)∇χ_x),  T_(x,j)=−a ∇χ_x·∇v_(x,j).`
The signs and the factor two follow from the product rule. Each term is defined using the same original vacuum and cutoff; no replacement of exterior means, action or source. Gauge transformations preserve the entire form and this split. Smoothness on the cutoff support follows from the original Dirichlet construction; all pairings also hold by the form identity.

## 2. Sum before estimating: the divergence part is paid without a volume debit

Let D_j=Σ_x D_(x,j). For each gradient link index e, at most m fixed-stencil translates have a nonzero ∇_eχ_x; **no spatial support of v_(x,j)** is assumed. For arbitrary u in the true physical form domain, integration by parts and Cauchy–Schwarz by link coordinate give
`|<D_j,u>_ν|² ≤ J_j <u,L u>_ν,`
`J_j=a ||Σ_x v_(x,j)∇χ_x||²_ν ≤ a m sup_x||∇χ_x||_∞² Σ_x ||v_(x,j)||²_ν ≤ C_τ κ^(1−2j) exp(−c_τ κ).`
For the first inequality use (a||vector||²)(a||∇u||²); for the second use |Σ_{x:e} g_x|²≤mΣ_{x:e}|g_x|² pointwise. This is the part that was not obtained by separately norm-bounding each patch. The u test is an actual physical state; its exterior derivatives and correlations are not decoupled. Duality on positive spectral truncations gives `||L^(−1/2)D_j||²_ν≤J_j`. Thus:
- Leading divergence D₁ contributes at most 2η J₁ on the real shell [η,2η], uniformly in V.
- The divergence part of the second collar, L D₂, has shell weight at most (2η)³ J₂.
- The divergence part of the third collar, L² D₃, has entire inverse-fifth moment at most J₃, since multiplying its measure by ω⁴ leaves the inverse-first moment of D₃. Even the restriction to (0,1] is not needed for this subterm.

No assertion is made about the total compensated vector summed over patches: its original fixed-patch bound cannot be summed naively. Nor can the drift pieces be silently dropped. In particular the actual first leading drift T_(x,1) has stationary component `∫ T_(x,1)dν=−<ψ,f_x>`, because the divergence integrates to zero, χ_x f_x=f_x, and the vacuum annihilates A. The stationary part is removed in the physical test, but the equation warns that T is not a centered divergence by default. For a fixed patch one can use its support plus the actual low-band rare-event operator norm to bound soft overlap additionally: ||T_(x,j)||_ν≤C_τ sqrt(a) g^(1/2−j)||f_x||, and multiplication by its supporting collar followed by P_[0,η] costs an additional exp(−c'κ) for fixed τ and bounded η. This is not a frequency factor or a bound uniform in V for the whole summed drift.

## 3. Check on the exact rare-state negative control

In the [three-state reversible comparator](2026-12-17-wilson-rare-collar-soft-band-control.md) with χ=f=1₂ and u=f/d for its actual killed floor d, write the discrete product commutator using reversible rates q_ij:
`[A,χ]u(i)=Σ_j q_ij(χ_i−χ_j)u_j.`
Use the edge average (u_i+u_j)/2 for its divergence and the difference (u_j−u_i)/2 for its remainder. The first is exactly Aχ/(2d), so its overlap with h at λ is (λ/2d)r/2. The remaining overlap is (λ/2d−1)r/2. Summing independent copies with V^(−1/2) normalization retains the entire remainder's soft weight, as before. This independent edge-form control leaves the diffusion identity's scope intact but demonstrates why bounded currents and suppressed divergence are not a proof of suppressed drift even in positive dynamics. The exact transverse Maxwell and logarithmically gapless controls also remain compatible: the leading η gain is much weaker than η⁵ in squared rest weight. No assumption of small coherent curvature, cancelled rare relative errors, ambient gap or a local vacuum heat trace enters the estimate.

**Decisive next test:** the signed ordinary source must be paired with the **drift** term, including its correlated exterior means. Controlling the divergence discharged a real extensive piece. It did not pay the unbalanced original signal, typical nonflat regime, finite-step thermal readout, inverse-fifth D1, or a dense physical threshold. Do not repeat powers of the same collar. [Independent exact fixture](verify-wilson-extensive-collar-divergence-2026-12-17.mjs), 15,624 polynomial-product and reversible-edge checks; it does not simulate the Wilson vacuum.
