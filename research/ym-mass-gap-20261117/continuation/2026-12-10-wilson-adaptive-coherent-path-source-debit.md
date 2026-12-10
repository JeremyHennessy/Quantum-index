# An ambient, source-relative debit for adaptive coherent Wilson paths

December 10 UTC · Track A C/D1 · base a6b52c27d5230bae775278049b0ce69f23dfd43b.

**Result.** In the actual original compact Wilson law, a macroscopic connected path of eligible retained staple loops cannot typically follow a very narrow coherently fitted field: the bound covers **paths chosen after observing the field**, a fixed fraction of matching markers, and a class of fitted reference curves with a controlled metric entropy. Crucially the same bound holds after tilting by **any** nonnegative weight built from the separated original source regions, so no polynomial bound on the physically normalized mark or denominator is needed for this debit. The result excludes this route for the coherent constrained backgrounds used in the widening countercontrol; it does not bound the surviving broad neutral sector.

## 1. Original conditional cap and actual retained loop pivots

Use an even nonaliasing page of the [exact quarter-link elimination](2026-12-10-wilson-dense-anisotropy-score.md). In each eligible eight-mesh cell, take the selected time link at \(x\in8\mathbb Z^4\) and the retained three-edge staples \(V_1,V_2\) in positive spatial directions 1 and 2. Define the closed retained loop \(L_x=V_1V_2^{-1}\), based at the common end (or its inverse with the chosen convention). The direction-0 middle link of \(V_1\) is retained, occurs once in \(L_x\), and is a pivot. Eight-mesh packing makes the six raw loop edges disjoint and prevents any original plaquette from containing two pivots. One can work on a page whose sides are multiples of eight or a nonwrapping buffered box. The assertion is for this explicit marker graph; it does not quantify arbitrary microscopic paths not detected by it.

Condition on every original raw link except all these pivots. This includes the selected links removed in the earlier conditional integration, an exact harmless enlargement of exterior information for the present bound. Given this information the pivots are independent with their actual one-link Wilson laws of density \(e^{\kappa b\cdot q}/z(\kappa)\), \(0\le\kappa\le6\beta\), relative to probability Haar. This is the usual [compact heat-bath conditional](https://doi.org/10.1103/PhysRevD.21.2308), not a joint product-law assumption on the original gauge field. Left/right products and inversion rotate or reflect the pivot when regarded as \(L_x\); all other pivot variables are absent from that loop.

For a quaternion center \(C\) measurable in this exterior and \(0<h\le1\), the exact cap estimate is
\[
 {\Pr}\bigl(|L_x-C|\le h/\sqrt\beta\mid\mathcal H\bigr)
 \le \min\{1,26h^3\}\qquad(\beta\ge1).
\]
Indeed \(E_{\rm Haar} e^{-\kappa(1-b\cdot q)}\ge4[3\pi e(1+\kappa)^{3/2}]^{-1}\) by integrating \(1-b\cdot q\le(1+\kappa)^{-1}\) in the \(S^3\) scalar coordinate. Haar mass of any chord cap of radius \(r\le1\) is at most \(2r^3/(3\pi)\). Multiplication gives a coefficient at most \((e/2)7^{3/2}<26\). In particular no recentering or pole alignment is needed in the upper bound. The exponent three is optimal uniformly over exteriors: fix actual surrounding Wilson links at identity and let \(\kappa=6\beta\). The aligned rescaled tangent-law limit is a three-color Gaussian with covariance \(I/6\), whose small-ball probability is of cubic order in \(h\).

## 2. Adaptive fit and connected-path entropy

Take the nearest-neighbor graph of marker cells (maximum degree eight), excluding the source supports and their finite raw-link clearance. A self-avoiding path of \(m\ge2\) marked vertices has at most \(8N_0\,7^{m-2}\) representations when the graph has \(N_0\) possible starts. Fix a fraction \(0<\theta\le1\). On each path, allow an arbitrary family of center sequences, provided it has an \(\mathcal H\)-measurable cover of size at most \(K_m\) in maximum chord distance \(h/\sqrt\beta\). The path and the member of this family may be selected after all pivots are observed. Only the **cover** must be outside-measurable. In particular the choice of spatial alignment, selected matching vertices, and finite-dimensional fitted parameters is not precommitted.

If the path matches one member at at least \(\lceil\theta m\rceil\) vertices within \(h/\sqrt\beta\), one cover center sequence matches there within \(2h/\sqrt\beta\). Multiply the exact conditional cap probabilities for the selected vertex set, then sum over subsets, cover elements and paths. The conditional probability is bounded by
\[
 \delta_m=8N_0\,7^{m-2} K_m\, 2^m
                \min(1,208h^3)^{\lceil\theta m\rceil}.
\]
In the product of two independent original Wilson laws, condition on the two actual exteriors and allow the successful replica to be chosen separately at each vertex (one common \(\mathcal H\)-measurable sequence cover of the allowed pair targets). The same proof replaces 208 by 416 by a union on the two loops, without choosing a global naming of replicas or a global successful path in advance.

For example with \(h=1/64\), \(\theta=1/2\) and \(K_m\le e^{m/2+\xi(a)}\), the two-replica tail summed over \(m\ge\ell/(8a)\) is \(C N_0 e^{\xi(a)} b_0^{\ell/(8a)}\) with \(b_0<0.93\). Use \(e^{1/2}<5/3\) and \(14(5/3)\sqrt{416/64^3}<0.93\). At fixed physical volume the number of coarse starts is polynomial in \(a^{-1}\); finite-dimensional fit covers of size \((C\sqrt\beta/h)^D\) at fixed \(D\) (or another verified subexponential overhead) do not affect the physical exponential. The theorem can also be applied with a different cutoff \(\theta,h,K_m\) whenever the same entropy inequality holds. It does not allow fitting one unrestricted quaternion per vertex: the field itself would then be a winning template, not a small outside-measurable cover.

The flat-reference special case \(C_x=I\) is invariant under all local gauge choices. Any marked segment whose fixed raw links can be brought within \(h/(6\sqrt\beta)\) of flat local link values has \(|L_x-I|\le h/\sqrt\beta\) by a six-factor triangle bound; the necessary loop test holds independent of the chosen frames, including flat holonomies outside the contractible marker loops. Prescribed noncentral center families instead need actual common frames or a cover of the allowed conjugations. No assertion is made that an unrestricted nonflat reference admits the small cover.

## 3. Source-relative accounting in the ambient law

For the event \(E\) above and any nonnegative integrable exterior-measurable weight \(Q\), the bound lifts unchanged:
\[
 E[Q\mathbf 1_E]\le\delta\,E[Q].
\]
This is exact conditioning, not Hölder plus a global norm guess. If the full signed native source \(F\) is measurable away from the marked pivots, its actual squared weight is allowed, including its prescribed normalization. Equivalently, on the whole \(L^2\) subspace of such source-supported functions, multiplication by \(\mathbf1_E\) has norm \(\le\sqrt\delta\) into the ambient \(L^2\). Any later conditional averaging is a contraction and preserves this **absolute marked norm** bound; it need not preserve a relative bound divided by the size of a projected source.

For two replicas with original local marks \(F,G\), take \(Q=|(F(U)-F(V))(G(U)-G(V))|\), provided the original support condition holds in both copies. Then the signed connected debit for \(E\) is bounded by \(\delta\) times the original absolute cross-packet norm. This is not a relative estimate against an already canceled signed covariance or a perimeter-attenuated Wilson loop. A Gaussian massless comparator may have its own anti-concentration estimate, so this payment by itself cannot discriminate a mass threshold.

This strengthens the [earlier coherent-sheet cap](2026-12-09-wilson-plaquette-anticoncentration-coherent-tube.md) in three ways: closed retained-loop markers, adaptive connected paths and low-entropy fits, and no loss in the source tilt when actual supports respect the pivot split. It pays conditional-flat countercontrols only where they impose this detected geometric restriction. For a full exterior neighborhood of the widened sheet one may place a marker path wholly among fixed links away from its active sheet and integrated neighbors, with original source clearance. An event imposing closeness only on the minimal incident-link boundary need not furnish those markers and is not silently included. Typical paths where many loop phases vary at unrestricted thermal scale are not penalized, nor is an exterior-mean source with unverified nonlocal support. Thus it is an interacting, normalized **exceptional-set** estimate, not a connected ambient-decay bound or the missing inverse-\(5/2\) moment.

[Fixture](verify-wilson-adaptive-coherent-path-source-debit.mjs): 8,473 exact mask, loop, gap and entropy assertions; 100 independent compact aligned-cap quadratures. At \(\beta=1024\) the smallest aligned-cap ratios \(p/h^3\) are about 3.91, consistent with a nonzero cubic limit. No separate referee.

**Next:** the exceptional path debit is finished in this restricted source geometry. Do not enlarge the aperture by ignoring fit entropy. The viable next physical target is the broad neutral sector on the complement, or a spectral projection bound on source weight that does not require this cold-path description.
