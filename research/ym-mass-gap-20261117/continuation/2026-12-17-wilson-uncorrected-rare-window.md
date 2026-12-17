# An uncorrected Wilson exceptional source is exponentially small on resolved windows

December 17 UTC · Track A C/D1 · original compact spatial SU(2) Wilson vacuum, continuous Hamiltonian time, fixed lattice units. The [previous extensive compensated estimate](2026-12-17-wilson-aggregate-soft-wall-collar.md) requires adding explicit sources. This note instead quantifies the error of removing the **uncompensated** exceptional mark from the unchanged rest stress on an explicitly restricted frequency range. It leaves the deep infrared open.

## 1. Exact source and weighted dynamic norms

Use H=−aΔ+κW, a=(2κ)⁻¹, A=H−E₀, actual ψ. Homogeneous magnetic representative M=V⁻¹ᐟ²Σ_x M_x with M_x=2κΣ_{p anchored at x}w_p, partitioning the plaquettes exactly. For each anchor x choose a fixed-size nearby patch and smooth cutoff β_x as in the [actual compact local-excess argument](2026-12-17-wilson-local-excess-stress-hessian-debit.md). Its support and every derivative support are contained in E_x={D_x≥τ/2} (choose strict margins). For derivatives up to any fixed finite order choose the same smoothing at fixed τ uniformly on the finite stencil J_x. Set
`Q=V⁻¹ᐟ²Σ_x Q_x,quad Q_x=β_x M_x,quad R=M−Q.`
This is a mathematical comparison only: the original observable remains M with only stationary H omitted. Neither changes the physical operator A or its vacuum. Derivatives of Q_x through order five have norms at most C_τκ and vanish off E_x. The supports J_x have bounded incidence in link coordinate indices. The actual local-excess weighted heat and ground-state localized form estimates give, uniformly in x and V,
`∫_(E_x)|ψ|² + Σ_{e in J_x'}∫_(E_x)|∇_eψ|² ≤ C_τ e^(−c_τκ)`
for the bounded enlarged stencil J_x' needed below. The ground-derivative part follows by adjoining its ports to the exact exterior floor and using a smooth cutoff identically one on E_x and supported on D_x≥τ/4; the vacuum Caccioppoli formula pays its derivatives without assuming spectator independence. Choose κ sufficiently large for the τ-dependent floor.

Let ν_Q be the actual positive-frequency spectral measure of Qψ. Then
`∫ ω dν_Q + ∫ ω³ dν_Q ≤ C_τ κ e^(−c_τκ) =: ε².`
For the first moment the exact ground transform gives a∫|∇Q|²ψ². For each link e at most m gradients ∇_e Q_x are nonzero. Square their sum by bounded incidence before integrating, and sum x: aκ²V⁻¹Σ_x∫_(E_x)ψ²≤Cκe^(−cκ).

For the third term use the [exact third-moment quadratic form](2026-12-17-wilson-rest-third-moment.md) for an arbitrary smooth real multiplier, with X=2a∇Q, S=∇X, d=div X and U=κW. Its terms are 2a(2S²−∇_X S) on ∇ψ and the multiplication X(XU)−a div(S∇d)+(a/2)X(Δd), one half of the associated double commutator. Compact smooth form domain and spectral absolute moments follow from the vacuum elliptic regularity at fixed finite box.
- Every X, S or higher derivative coefficient is a sum of finite-range stencil entries of size C/√V times 1_(E_x). For S² and ∇_X S, only bounded-neighbor pairs contribute to any nonzero contraction. Charge each term to the originating S stencil x (one rare factor suffices); the other factor is bounded, and every derivative port falls in a bounded enlargement J_x'. Apply 2|uv|≤|u|²+|v|² link by link. The integrated kinetic cost is at most Ca V⁻¹Σ_xΣ_(e in J_x')∫_(E_x)|∇_eψ|².
- Scalar terms with a are local contractions of the same type; product covariant differentiation does not couple disjoint link coordinates. Derivatives of X through order four suffice, i.e. order five of Q. Thus their sum is bounded by Ca V⁻¹Σ_x 1_(E_x).
- X(XU)=(∇_X X)U+Hess U(X,X). Both ∇U and Hess U have only bounded local incidence with entries O(κ), and the two X- or derivative-X terms cost C/V and at least one rare factor as above. This gives the scalar pointwise bound Cκ V⁻¹Σ_x 1_(E_x).
Integrate each with the original law. This argument cannot be replaced by bounding the absolute many-patch multiplication sum by V times one packet norm. In particular no sign choice for cross-correlations has been made. The same first/third moments give ||A Qψ||²≤ε² by spectral Cauchy–Schwarz.

## 2. Use the estimate on the original signed observable

On any window [η,Λ] with 0<η≤Λ (or include all higher frequencies), the absolute difference in inverse-fifth **amplitudes** between M and R is at most ε η⁻³, by the spectral triangle inequality and ω⁻⁵≤η⁻⁶ ω. On [Λ,∞), the sharper ε Λ⁻⁴ follows instead from ω⁻⁵≤Λ⁻⁸ ω³. Write U_M=||1_[η,Λ](A) A^(−5/2) Mψ|| and E=εη⁻³. The observable's squared window response satisfies
`(U_M−E)_+² ≤ U_R² ≤ (U_M+E)².`
This is a statement about the **unchanged** source and a controlled alternative; the two terms are not treated as uncorrelated. It is uniform as volume grows and tends to zero even for lattice frequencies η=e^(−θκ) whenever 6θ<c_τ. It does not establish boundedness of U_R. In first-moment norm the error is at most ε at all scales: the [original dynamic lower bound](2026-12-17-wilson-rest-dynamic-lower.md) thus survives after this clipping at large κ in these lattice units. Similarly the difference of the physical-weighted vacuum responses with multiplier ω exp(−tω) is bounded by 2ε sqrt(m₁(M))+ε² uniformly for t≥0.

**Physical scale qualification.** If a later justified normalization has H_phys=A/ℓ and multiplicative scalar calibration Z_ℓ, a fixed physical frequency lower edge δ has a squared error ≤Cκe^(−c_τκ)|Z_ℓ|² ℓ⁻¹ δ⁻⁶. For example, if κ≥γ log(1/ℓ) and |Z_ℓ|≤Cℓ^(−z), c_τγ>1+2z would suffice at fixed δ (κ times an exponential is absorbed with any strict margin). No such inequality or physical calibration is asserted for the actual limit. This is not a relative bound for a Wilson loop or for an arbitrarily small signal.

## 3. Limitation and pivot

The **deep** frequencies below that window remain unpaid, as do any ordinary trace component, common thermal energies and the continuum D1 target. A line of weight exp(−cκ) times a positive power of a very small frequency can satisfy both of these moment bounds while dominating inverse fifth; the [rare-collar three-state control](2026-12-17-wilson-rare-collar-soft-band-control.md) and exact Maxwell/log-soft controls are consistent with this. The result has not conditioned out correlated exterior means or excluded hidden states. Two successes on the rare part do not amount to a mechanism on the ordinary signal; prioritize a direct connected estimate there, rather than another rare derivative or smaller cutoff.

[Exact fixture](verify-wilson-uncorrected-rare-window-2026-12-17.mjs): 36,208 supported-overlap, window and companion-transfer checks. Earlier analytic compact Wilson estimates and the exact double-commutator form are inputs, not simulated.
