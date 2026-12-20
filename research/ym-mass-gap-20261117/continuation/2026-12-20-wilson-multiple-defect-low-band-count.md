# Multiple coherent Wilson defects in the actual low physical band

Track A C/D1 · original isotropic compact SU(2) transfer, fixed spatial regulator, original time step h. Extends the [single prescribed slab switch](2026-12-20-wilson-coherent-center-slab-escape.md) to locations and families without assuming independent defects. It bounds exponential moments in **every actual low-band state** and pays the entropy of large connected supported flips. It does not control the retained adjoint sector or assign a spectral gap.

Use the original [positive Wilson transfer](https://bib-pubdb1.desy.de/record/396349), its vacuum probability π and centered energy H≥0, P=e^(−hH). For a fixed spatial link cochain S let C=δS and A_S(b) be the event that −Σ_(p∈C) Re tr(U_p)/2≥b>0. In the prior theorem `||1_A E_η||²≤exp(hη−2βb)`, E_η=1_[0,η](H). This is spectral localization, independent of any assumption about the static frequency of A. The measure below is `dP_ψ=|ψ|² dπ` for any normalized ψ in ran E_η.

## 1. Joint probabilities without independence

For a predetermined family (S_i,b_i) with **pairwise disjoint changed plaquette supports** C_i=δS_i, but possibly shared *links*, let S_J be the symmetric difference of S_i over a nonempty subset J. Then δS_J is exactly the disjoint union of C_i, i∈J. On ∩ A_i, its energy-improvement parameter is at least Σ_J b_i. Use the original positive transfer and one fixed slab switch with S_J to conclude
`P_ψ(∩_(i∈J) A_i) ≤ e^(hη) exp(−2β Σ_(i∈J)b_i).`
The prefactor e^(hη) is charged only once, not once per defect. Slab endpoint cost disappears for that fixed combined cochain at that regulator. No switching choices are made after observing the path.

For Z=Σ_i 1_(A_i), expand ∏[1+(e^t−1)1_(A_i)] for t≥0. This proves
`E_ψ e^(t Z) ≤ 1+e^(hη)[∏_i(1+(e^t−1)e^(−2βb_i))−1].`
In particular, when b_i≥b and there are M events,
`P_ψ(Z≥k)≤min(1,e^(hη) binom(M,k)e^(−2β b k))`
by the kth factorial moment. This bounds high local-defect counts for a normalized low physical state even if the underlying Wilson measure has nontrivial long-range correlations. For a family whose overlapping-support graph admits χ colors, apply the product bound in each color and Hölder to combine; the resulting factors use tχ inside each color and power 1/χ. Do not multiply occupancy costs for overlapping changed plaquette supports directly: their symmetric difference can cancel. Repeated identical cuts are an immediate countertest to counting them as independent.

## 2. Unknown locations and large connected contours

A spatial plaquette is a dual edge; use dual edge adjacency through vertices. The degree is at most Δ=10, and there are at most Δ^(2(m−1)) connected m-edge sets through a fixed root, by a deterministic spanning-tree traversal. For each such set C that is an admissible coboundary on the spatial torus, choose one fixed S(C). The event depends only on C, so multiple fillings are never counted. Nontrivial homology cycles that are not coboundaries are not flipped on their own. With r>0, count only supports with total signed gain parameter ≥r m, not merely large unsigned area or many weakly weighted signs.

For a fixed root p and threshold m₀, set ρ=Δ²e^(−2βr). If ρ<1, the low-state probability of an improving connected C of size at least m₀ through p is at most
`e^(hη) Δ^(−2) ρ^m₀/(1−ρ).`
This is just the sum of proved single-support spectral localizations. On V_s sites the corresponding bound for any root has prefactor 3V_s. The bound is uniform in ψ, so it is an operator inequality for the localization of the full original low band on the union event, despite using a different fixed path transformation in each proof. On a bounded physical box with h polynomial in a, β→∞ and fixed r>0, connected defects of size m₀≥a^(−γ), γ>0, are smaller than every power of a in any fixed physical low band. A polynomially normalized test supported on that union inherits the corresponding norm debit: `||E_η F||²≤||1_union E_η||² ||F||²`. This is a statement about the supported term, not the part outside the union.

The disconnected double walls have a separate cheap count. On a cubic L³ torus there are at most 6L² oriented strip choices (direction of flipped links, distinct normal direction, start and width), each with 2L² changed plaquettes. If the combined signed gain parameter is at least 2rL², low-state mass of the existence of such a strip defect is at most
`6L² exp(hη−4βrL²).`
No assumption that a specified orientation, width or position was chosen by the user of the estimate, and no one-wall homology drop. Arbitrary winding surface shapes or collective sign patterns near degenerate in energy are **not** included in this strip count.

## 3. Scientific decision

[Exact replay](verify-wilson-multiple-defect-low-band-count-2026-12-20.mjs): 11557 exact multi-defect checks, covering the disjoint-support symmetric difference even with shared links, translated strip supports, and factorial-moment expansion. The count of spatial animals and transfer inequality are proved analytically, not sampled. This pays low-band localization for enumerable action-improving strata. A sign ambiguity between nearly equal-action lifts does not trigger these strictly positive signed-gain events. No conclusion follows for surviving adjoint or near-degenerate configurations, the complete signed source, inverse-5/2 moment, or mass gap. Do not extend the controlled entropy estimate to an unconstrained field-adapted history. Next decisive question is whether the actual source-weighted near-degenerate sector can be controlled without a static energy-improvement hypothesis. Maxwell, log-soft, hidden and rare-relative controls remain.
