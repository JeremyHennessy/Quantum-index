# Localizing the unchanged Wilson source in the continuous projected field

Track A C/D1 · base `f0c3cb4ff2738e3742c1e82cbb670e0e4e29a268`. A two-copy switch with **only the local projected links shared** localizes the actual conditional mean of the signed plaquette source. The two exteriors are genuine different interacting Wilson exteriors, not frozen or sampled from a simplified action. This gives an ordinary local SO(3) observable for each marker at controlled physical precision, not a bound on the connected covariance of the surviving continuous variables.

## 1. Setup and source-norm estimate

Use the original isotropic periodic SU(2) Wilson law μ, with the side and β conditions of [ambient sign screening](2026-12-19-wilson-ambient-sign-screening.md). Write Q for the full projected SO(3) links, ν for their law, and Q_R for the links in any deterministic patch R. Let P(R) consist of the faces whose four links are in R. Its unsafe faces B(R) are those incident to a 3-cube which has a face outside P(R). Distances below are in the original dual face graph; an empty unsafe set has distance infinity. For a signed native plaquette packet take

    F=Σ_(p∈A) a_p β(1−t_p),   t_p=Tr(U_p)/2,   A⊂P(R),
    f=Eμ[F|Q],   f_R=Eμ[F|Q_R],   d_p=dist(p,B(R)).

The coefficients are the original fixed coefficients, with their original scalar normalization. Let L_* be the shortest original periodic side, and let u_β and ρ<1 be the original-law sign-screening quantities. The estimate is

    ||f−f_R||_(L²(ν))
        ≤ C β u_β^(1/4) (1−ρ)^(-1/2)
                   ∑_(p∈A)|a_p| (ρ^((d_p+1)/2)+ρ^(L_*²/2)).      (1)

For a general F depending only on the traces of faces in A (including their signs), the more intrinsic bound is

    ||f−f_R||²₂ ≤ (1/2) E[(F(U)−F(U′))² 1_bad(A)].                (2)

The expectation in (2) is under the mixed two-copy original-law coupling below; its marked bad event is a union of connections to an unsafe face or homological defects. Thus weighted and rare source amplitudes can be kept rather than debited as an unweighted probability. For example an original finite L⁴ norm gives ||f−f_R||₂ ≤ √2||F||₄ P(bad(A))^(1/4). The plaquette-trace restriction matters: an arbitrary link color, open Wilson line or allowed winding-loop insertion is not covered by this switch.

## 2. Two mixed-background replicas and the exact switch

Draw Q_R from its actual law, then draw U,U′ independently from μ given only these local projected links. In particular exterior projected fields Q and Q′ need **not** coincide. Each full marginal is still μ. On each shared link U′_e=ε_e U_e for a center sign ε_e. Subtracting the actual negative-plaquette bits on P(R) hence gives the relative coboundary δε (trace-zero sets are null under the original Haar-density law). This relative set is closed on every cube whose six faces are shared. No background closedness or removal of frustrated plaquettes is required. The relevant periodic sign constraint is classical; see [Alexandru–Haymaker, *Vortices in SO(3)×Z(2) simulations*](https://arxiv.org/pdf/hep-lat/0002031) and [Haymaker–Alexandru, *Connections between Thin, Thick and Projection Vortices*](https://arxiv.org/pdf/hep-lat/0205002). The estimate here uses different continuous exteriors in the two-copy switch, unlike the full-background conditional switch.

Consider a connected component C of the relative disagreement within P(R), using adjacency across incident 3-cubes. If C avoids B(R), every cube touching C is shared and all its relative disagreement faces lie in C. Thus C extended by zero across the rest of the torus is a closed two-cochain. If it has zero torus cohomology, pick a center link cochain γ with δγ=C. The same central link translations by γ in U and U′ swap exactly their signed plaquette traces on C, since their magnitudes there are identical. Outside C each trace stays put, **even if γ acts on nonshared links**; its plaquette coboundary outside is zero. All projected links in both replicas are unchanged, not merely Q_R.

The product Wilson density and product conditional Haar are invariant under this map. More precisely decompose into strata with given shared relative disagreement; the component, and hence a predetermined γ, is constant on each invariant stratum. On the stratum the map is a fixed Haar translation and an involution. It keeps the conditioning Q_R and all projected test functions. This avoids a Jacobian assumption for a sample-adapted continuous map. If a component avoids the unsafe set but is not exact, its dual two-cycle projects with odd winding onto some coordinate two-torus, so its size is at least L_*². For an embedded nonwrapping rectangular patch it cannot wind: evaluate the six torus periods on parallel coordinate tori outside the patch.

For one marked p, define bad(p) to occur if its relative disagreement component reaches B(R) or is closed but not exact; if p is not in disagreement its trace difference is zero. The first bad case supplies a connected set through p of size at least d_p+1 in the union of the two negative-face sets. The second supplies one of size at least L_*². The earlier Wilson chessboard/animal estimate applies **without assuming the replicas are independent after Q_R is integrated**: each specified occupied union set can be assigned to one replica per face, and one of the original marginal estimates pays its large residue class. Explicitly,

    P(bad(p)) ≤ C u_β^(1/2) (ρ^(d_p+1)+ρ^(L_*²))/(1−ρ).             (3)

For several marks use bad(A)=∪_(p∈A)bad(p). On the jointly good event, switch the union of the relevant exact components once; it exchanges the whole tuple of local marked traces, leaves every projected coordinate unchanged, and preserves that good event.

## 3. Duality, plus actual distant source transport

For an arbitrary real H(Q) in L²(ν), the conditional covariance identity and tower property give

    ⟨f−f_R,H⟩ = (1/2) E[(F(U)−F(U′))(H(Q)−H(Q′))].

One direct check is to expand all four terms: each same-copy term integrates F·H under μ, each crossed term equals E[E(F|Q_R)E(H|Q_R)]. The two-copy switch cancels the good event exactly; it need not know H or respect its support. Since E[(H(Q)−H(Q′))²]≤2||H||²₂, duality gives (2). For the linear packet use the one-face switch separately, β|t_p(U)−t_p(U′)|≤2β, then sum and apply (3). Constants from centering drop out exactly. This proves (1) with no cutoff on the common thermal energy. It is an equal-measure path statement, not a claim about a projected transfer Hamiltonian.

This also controls changes to the **retained source itself**, not just the previous projected density rectangle. If T keeps Q_R fixed and T_*ν has density g∈L²(ν), then

    ||f∘T−f||_(L¹(ν)) ≤ (1+||g||₂)||f−f_R||₂.                   (4)

Proof: substitute f_R∘T=f_R and use Cauchy–Schwarz against g. In particular (4) applies to the previously admitted prescribed exterior rotations with ||g||₂≤exp(12β||Z||²₂), now with a collar/separation cost from (1); it also applies to measure-preserving arbitrary exterior resampling, with g=1. It does not assert a density bound for a field-dependent aligned transport. For two independent replicas conditionally on Q_R the squared difference of their retained amplitudes is exactly 2||f−f_R||²₂.

## 4. Use at fixed physical separation and exact remaining obstruction

For two separated signed packets F,G choose disjoint deterministic projected patches R,S whose collars fit strictly within the separation. The full signed covariance differs from the genuine local projected covariance Covν(f_R,g_S) by at most

    E|Covμ(F,G|Q)| + ||f−f_R||₂||G−EG||₂ + ||g−g_S||₂||F−EF||₂.   (5)

The first term is paid by [ambient sign screening](2026-12-19-wilson-ambient-sign-screening.md) with its own distance and winding term. The other two terms are now paid by (1), not a uniform bound on the error of a sign convention. All retained terms use the original coefficients and signed conditional projections. At fixed strictly positive physical separation on a bounded nondegenerate box and β bounded below by a positive constant times log(1/a) along the logarithmic path, errors in (5) beat any prescribed polynomial in a for polynomially normalized marks, by choosing a sufficiently wide **fixed lattice collar** for that prescribed accuracy. Indeed ρ≤e^(−cβ), the number/coefficient sizes and norms contribute only powers of a⁻¹, and the winding debit is superpolynomial. A genuinely fixed physical collar also works. Spatially wrapping local-time slabs keep the same winding debit and require no invented embedding into a smaller physical torus.

This achieves localization of the complete retained projected **plaquette** source for the normalized separated-covariance comparison. It does not prove that the two ordinary local projected fields weakly correlate. Taking the projection to be the identity in a gapless Maxwell control makes the localization error exactly zero while its physical correlations remain. The same locality is compatible with logarithmically soft spectra, high-common-energy near-degeneracies in genuinely gapped extensive models, hidden neutral states, and coherent non-Abelian curvature. No replacement by a small absolute relative error for perimeter-suppressed loops, physical Bohr-frequency inequality, inverse-5/2 moment, continuum existence or dense threshold follows. Next test a genuinely continuous, finite-period, two-local-marker correlation inequality on ν; a better center bound is no longer needed to localize these markers.

[Independent finite check](verify-wilson-mixed-projection-source-localization-2026-12-20.mjs) exhausts 576 compact interior star cases and 2,880 unsafe-boundary cases on the 4D period-five cochain control, all six nonexact winding sheets, and 225 exact mixed-projection weight models (200 with nonzero retained exterior variance). It executed 1,461,680 geometry, product-weight and rational conditional-variance assertions. This checks the finite steps separately; the Wilson estimate follows from the original-law coupling, exact switch and chessboard bound, not the fixture as a surrogate field theory. Internal verification only, no priority claim.
