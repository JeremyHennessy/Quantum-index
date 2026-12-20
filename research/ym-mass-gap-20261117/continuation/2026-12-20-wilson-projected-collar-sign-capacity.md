# Weak-isotropic Wilson collars suppress the complete cut sign record

Track A C/D1 · base `b035f4094a82f2b89abdd2b35bbba4fd97074085`. With a thick projected collar retained, the entire spatial cut plaquette-sign record is nearly uninformative about the exterior *full signed* plaquette field, not only about another isolated sign. At fixed physical separation the error can be made smaller than any prescribed polynomial in the spacing on the weak isotropic path. After conditioning on these projected collars, the gauge-invariant exterior signal can receive at most three further bits, plus the proven small error, from the two complete spatial cut lifts. Those bits and the ordinary continuous projected signals are not discarded or declared harmless.

## 1. Statement at the original coupling and period

Use the actual compact SU(2) Wilson law μ on the four-dimensional periodic torus of [ambient sign screening](2026-12-19-wilson-ambient-sign-screening.md), in particular its side assumptions and all original weights. Let R be a deterministic set of shared-collar links; P(R) is the set of plaquettes having all their links in R. As in [mixed-projection source localization](2026-12-20-wilson-mixed-projection-source-localization.md), B(R) consists of faces of P(R) incident to a cube with some face outside P(R). Let Σ⊂P(R) be **all** desired cut plaquettes, at dual-graph distance at least r from B(R), and let D=(d_p)_(p∈Σ) be their actual negative-trace bits. Write Q=Q_R for all SO(3) links of the collars. Write Z_out for the full vector of original plaquette traces strictly outside P(R). It includes the signs and magnitudes of the exterior traces, not just their projected magnitude surrogates.

With L_* the shortest original side and u_β,ρ the actual sign-screening quantities, set
    ε_R = min(1, C |Σ| u_β^(1/2) (ρ^(r+1)+ρ^(L_*²))/(1−ρ)).
Then, with total variation defined as the supremum over events,

    E_Q TV( Law(Z_out,D|Q), Law(Z_out|Q)⊗Law(D|Q) ) ≤ ε_R.           (1)

For any real outside plaquette-trace mark F with finite L⁴(μ) norm, put m=E[F|Q,D], m₀=E[F|Q], and center F with its actual original mean. The sharper source-weighted statement is

    ||m−m₀||²₂ ≤ (1/2) E[(F(U)−F(U′))² 1_bad]
              ≤ 2 ||F−EF||₄² ε_R^(1/2).                            (2)

The first bound in (2) is especially useful for rare source configurations; no relative observable bound follows from a small absolute clipped norm. The native signed scalar is included whenever the particular plaquette packet is strictly outside the collars; all its physical weights remain unchanged. A winding line or non-gauge-invariant open-link observable is not presumed invariant under the switch.

## 2. Swap the observed sign record, not the exterior

Sample Q from its actual marginal and then U,U′ independently from the original law given Q. They share neither the exterior projected fields nor the exterior full lifts. Their relative sign disagreement on P(R) is a coboundary and is closed on all cubes wholly in P(R) regardless of defects of the individual replicas. For each connected relative disagreement component that meets Σ, consider the event that it neither touches B(R) nor is homologically nontrivial. Extend it by zero to the torus; it is closed. Choose a center one-cochain with this component as its coboundary and multiply both replicas by it. Do this for the union of the specified components, selecting the primitive deterministically as a function of the unchanged relative disagreement on the shared set. For each resulting stratum this is a fixed product Haar translation and involution, preserving the conditioning Q.

On a switched plaquette the two traces have exactly the same magnitude, so the product Wilson weight is unchanged when their signs are exchanged. On every other plaquette the coboundary is zero: its original trace is **identically unchanged** in both copies. Thus the whole record D is exchanged between replicas, and the full original exterior vectors Z_out are unchanged. This last claim holds even if a chosen primitive acts on exterior links; only its coboundary changes traces. The good/bad event itself is invariant. The proof differs from the earlier localization of a sampled inner source against projected tests: here it is the *entire observed cut sign record* which swaps, while arbitrary full exterior plaquette observations are kept fixed. The classical tools around this step are [disagreement percolation](https://doi.org/10.1214/aop/1176988728) and [periodic SU(2) center constraints](https://arxiv.org/abs/hep-lat/0002031); their hypotheses are not substituted for the original Wilson marginal.

If a marked relative component touches B(R), it supplies a connected set of size at least r+1 in the union of the two actual negative-face sets. A homologically nontrivial closed component supplies at least L_*² faces. Both replicas have the original Wilson marginal after averaging over Q; no unconditional independence is used. The original chessboard and rooted-animal estimate pays these two events, and the union over Σ gives P(bad)≤ε_R. No conditioning on the complete complement being typical is used.

For any fixed Q, compare a test of (Z_out,1,D₁) to the crossed pair (Z_out,1,D₂). On good configurations the above involution makes their integrals identical, and on bad configurations an indicator difference has magnitude at most one. This proves the conditional TV inequality with P(bad|Q), hence (1). For the weighted statement test against H(Q,D) in L². Conditional independence of the two copies given Q gives exactly
    ⟨m−m₀,H⟩ = (1/2) E[(F₁−F₂)(H₁−H₂)].
The good part cancels since only H is exchanged. On the bad part use Cauchy–Schwarz and E[(H₁−H₂)²]≤2||H||₂². Duality proves the first inequality of (2); one Hölder estimate under the original marginals proves its second. No norm was evaluated in a modified reference ensemble.

## 3. What the two actual spatial cuts can still transmit

Now take R to be two disjoint collars about full spatial slicing planes of the original time torus; Σ is every spatial plaquette on their central slices. Put an original plaquette packet F in one intervening arc and G in the other, both strictly outside the projected collars. Let U_C be the complete original SU(2) fields on the two slices, including all their spatial links. Conditioning on U_C makes the two arcs independent in the true Wilson law, because no native plaquette skips the separating slices. Adding Q_R retains this property: the extra projected observations factor into functions in the separate arcs and on their already fixed slices.

On each slice, two admissible lifts with fixed Q and fixed D differ by a closed spatial center cochain. After a vertex-center gauge it is specified by a class in H¹(T³;F₂)=F₂³. Simultaneous multiplication of both slices by the same global spatial seam extends to an exact symmetry of the whole Wilson law and of every exterior plaquette trace. Thus at fixed Q,D a single **relative** class h, with at most eight values, specifies the lift up to transformations preserving the conditional laws of the two measured packets. To label it it suffices to choose one reference lift per slice; changing references only permutes the h labels. Additional projected gauge stabilizers can make some of them equivalent, but need not be used. The argument applies also to the joint law of all exterior traces. It is finite discrete center symmetry, not a statement that all continuous harmonics have three bits of information.

Denote K=(Q,D,h). The full conditional independence plus the invariance just proved yields the exact three-term connected decomposition:
    Cov(F,G) =
       Cov(E[F|Q],E[G|Q])
       + E Cov(E[F|Q,D],E[G|Q,D] | Q)
       + E Cov(E[F|K],E[G|K] | Q,D).                                (3)

The middle term is now suppressed quantitatively, its magnitude bounded by
    2 ||F−EF||₄ ||G−EG||₄ ε_R^(1/2),
with the more precise two weighted errors if useful. This leaves both the ordinary projected exterior-mean covariance and the relative h contribution. The h term in (3) uses **thick projected conditioning** and need not coincide with the earlier [thin reflected-cut sector decomposition](2026-12-20-wilson-holonomy-stress-sector-bound.md); its anisotropic heat-trace result is not silently imported here.

For completeness, the entropy price of the whole record satisfies
    I(Z_out;D | Q) ≤ ε_R |Σ| log 2 + h₂(ε_R)                      (4)
when ε_R≤1/2. At a fixed q the joint-versus-product TV is the average over Z_out of the TV of its conditional D-law from the unconditional D-law at q. Coupling the two finite D-laws and conditioning on whether they agree gives the entropy difference bound δ log(2^|Σ|)+h₂(δ); average and use concavity. Hence
    I(Z_out;U_C | Q_R) ≤ 3 log 2 + ε_R |Σ| log 2 + h₂(ε_R).
Here U_C→(D,h) is a sufficient description for the exterior trace law at fixed Q_R by the exact center symmetries, so the stated inequality is for the entire lift, not just the separately constructed label.

## 4. Physical scope and checks

At fixed positive physical collar width and bounded nondegenerate original side ratios along a→0 with logarithmic β, the number of observed faces is at most polynomial, r is of order a⁻¹ and L_*² of order a⁻². The error in (1), (2), (3) and (4) then beats any polynomial normalization. For a prescribed polynomial accuracy, a sufficiently wide *fixed number of lattice layers* can suffice along a lower-bounded logarithmic coupling path, using ρ≤e^(−cβ); the width depends on that accuracy and the source’s polynomial envelope. No claim is made for colliding marks, arbitrary joint thermodynamic limits with a short winding side, or exponentially rare relative stress/loop normalization. An uncontrollable soft neutral response can still be carried entirely by Q (as with a Maxwell control with no discrete sign debit), and hidden states and finite-period nearly degenerate common energies remain. The three discrete bits can carry order-one information and are **not** a mass gap, nor does this bound rule out coherent long-wavelength curvature.

[Independent exact fixture](verify-wilson-projected-collar-sign-capacity-2026-12-20.mjs) checks 1,222,752 finite cochain, full exterior-trace swap, exact conditional norm and information/TV-control identities. In its 625 mixed probability models, 620 have nonzero retained variance. The first TV fixture overstated TV by a factor of four from the marginal denominator, was rejected, and was corrected before acceptance. These internal checks support the identities; the physics estimate comes from the original Wilson sign-switch and chessboard argument. No priority claim. Next seek a continuous SO(3) covariance bound or a genuinely source-weighted bound for the remaining finite h term at weak isotropic coupling, not another refinement of the already-paid local sign information.
