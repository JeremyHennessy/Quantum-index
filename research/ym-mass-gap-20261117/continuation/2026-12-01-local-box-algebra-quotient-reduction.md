# Reduce separated bounded local SU(2) box observables to local quotient representatives

**Scope:** full finite-regulator joint laws of local observables in embedded contractible boxes on the actual isotropic dyadic Wilson torus. This extends the [single-plaquette localization](./2026-12-01-localize-periodic-quotient-means.md) and is complementary to the [conditional block shell theorem](./2026-12-01-quotient-shell-approximate-markov.md).

Let B be a full embedded cubical box and P_B its plaquettes. Let Γ contain all primal links in faces within shared-cube graph distance R≥1 of P_B. Require a padded embedded box B⁺ containing B and the primal links dual to the full contractible dual coordinate box containing these padded face cells. A fixed additional cell margin suffices when the resulting box admits a non-wrapping lift. Write Q for the full SO(3) quotient, W=(Q,U outside B⁺), and Y for SU(2) links on B modulo the finite group of site-center transformations on B. Let τ_β<1 be as in the [actual sign-covariance bound](./2026-12-01-periodic-center-replica-cancellation.md). Then

    E_W TV(Law(Y|W), Law(Y|Q_Γ))
       ≤ ε_R := |P_B| τ_β^(R+1)/[400(1−τ_β)].

The independent law is a true marginal conditional on the local quotient, not a free-boundary substitute.

## Supported cochain swap

Use two full true replicas sharing only Q_Γ. On event G, no component of physically disagreeing plaquette signs touching P_B reaches graph distance R from P_B. Every cube incident to a selected component C is then entirely read from the common quotient links. Its disagreement parity is even, and all incident disagreeing faces belong to the same component. Thus C is a closed dual two-chain, inside the protective dual box. A deterministic three-chain filling there is available: project the dual chain to a lower coordinate face and take the intervening cubical prisms of all transverse dual 2-cells, then repeat in each coordinate. The boundary identity ∂H+H∂=I−projection telescopes and the final projected two-chain is zero. Every generated dual 3-cell remains within the coordinate box. Its primal dual link is in B⁺ by construction. Thus there is a deterministic supported link cochain α_C with dα_C=C, not merely an abstract exactness claim without support control.

Toggle full link signs in both replicas by the sum of the α_C. This does not change any quotient or exterior SU(2) link for replica one. The disagreement set and the components are unchanged, so this is an involution on G. The only physical face traces changed lie on the selected components, and their magnitudes agree, hence the two signs and the two weight factors exchange. This preserves the actual conditional product measure. In B all physical face signs exchange, including initially identical signs, while the two Q_B values were already identical. Two lifts of Q_B with the same physical face signs differ by a closed link cochain on B. Since H¹(B;Z₂)=0 it is a site-center transformation on B. Therefore Y,Y′ swap, while W stays fixed. Extend by identity on Gᶜ.

Under the mapped first replica (Y,W) has the original joint law. Before the map (Y′,W) has the product conditional on Q_Γ; the mapped and target pairs coincide on G. The resulting TV of the joint laws bounds the conditional quantity above because the two joint laws share W and disintegrate over it. In a bad pair there is a connected path of at least R+1 disagreeing faces from P_B that can be chosen wholly within Γ. In that common window every disagreeing face is physically negative in at least one replica. Apply the [joint bad-cube estimate](https://hexagonmath.org/pdf/2610.00341v6#page=77) to the two true single-replica marginals by the prior Cauchy–Schwarz witness assignment, then count connected sets and root in P_B. This gives ε_R without needing conditional boundary rarity. Trace zero can be excluded as a Haar-null set.

## Consequence and its boundaries

For bounded F on the box invariant under site-center gauge, define F_Γ=E[F|Q_Γ]. For bounded W-measurable G,

    |E[(F−F_Γ)G]| ≤ 2||F||∞||G||∞ ε_R.

This includes contractible fundamental Wilson loops and arbitrary bounded products in B; invariance under the center subgroup is sufficient for the replacement (full site-gauge invariance yields the usual physical observables). For finitely many boxes with separated padded supports, replace one factor at a time: unprojected other marks read exterior links, projected marks read Q. The same test works for reflected pairings with strictly positive clearance using reflected buffers. For β→∞, τ_β≤1/2 eventually. Taking R of order log²(1/a) gives errors below each cutoff power for polynomial support counts and norm factors, while buffers shrink in physical units. This compares finite-cutoff separated expectations; it does not establish convergence, density of resulting vectors in a continuum Hilbert space, or any exponential decay rate. Winding loops are excluded: a site-center-inequivalent closed link cochain can pair with a winding loop without changing any face sign.

Independently checked the supported dual 2-cycle to 3-chain step on 144 mod-two four-dimensional box fixtures by explicit coordinate prisms; every output matched the input boundary. The preceding two-cube sign checks and this cubical support check are fixtures, not substitutes for the symmetry proof.

**Next test:** use the box pairing theorem and approximate Markov shell to choose a genuinely continuous gauge-invariant separator statistic and measure the residual information. The center-lift problem is no longer the first obstruction for separated finite local observables, but neither result supplies a physical-scale bound on the continuous quotient.