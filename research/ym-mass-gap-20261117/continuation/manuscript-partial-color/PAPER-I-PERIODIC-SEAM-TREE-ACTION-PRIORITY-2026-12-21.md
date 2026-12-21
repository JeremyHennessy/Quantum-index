# Paper I: retaining a seam tree removes the area-sized loss from the midpoint action bound

December 21 UTC · Track B1 with a native finite-period consequence for Track A · additive only. The known enhanced temporal-gauge upper bound discards the periodic seam. Retaining a specific **tree of seam plaquettes**, then recursing on the initial spatial torus, improves the frozen Appendix A pressure ratio on the actual four-dimensional isotropic torus: the extra log cost is \(6\log(2+\beta)\), not \(O(S\log(2+\beta))\) with \(S\) spatial sites. This relaxes the thermal aspect-ratio condition on the native midpoint estimate without changing the source, slot, original partition or any proof of the physical mass gap.

## 1. Relevant established results and the difference

* [Chatterjee, *The leading term of the Yang–Mills free energy*, Theorem 2.1, §4 and Lemma 17.1](https://arxiv.org/pdf/1602.01222#page=10) controls a sharper leading free-energy formula for \(U(N)\) on free boxes, using positivity to split into free subboxes, and exact gauge counts. It is not the following finite rectangular torus seam count; the present lemma makes no claim to that free-energy asymptotic.
* The much closer comparison is [Faria da Veiga–O’Carroll, *On Yang–Mills Stability Bounds and Plaquette Field Generating Function*, Theorem 1 (71)–(74), printed p.344, §6.2 pp.351–352, §6.5 pp.353–354](https://repositorio.usp.br/directbitstream/ef6d3c36-bb3e-4609-acf3-305a632492f3/3265110.pdf#page=42). Their free-boundary enhanced temporal integration extracts a one-link Haar factor per retained bond. Their periodic upper in (72) and §6.2 explicitly compares to the free box by dropping the wrap plaquettes; the periodic lower keeps the extra bonds. Their §6.5 uses multiple reflection and the same deletion to bound a generating function, so those ingredients are prior and should be credited explicitly in Paper I. The following tree keeps part of each wrap, enough to replace the boundary-order missing powers by a dimension-only count. Conversely it does not supply their scaled generating function or limiting assertions.

## 2. Exact recursive comparison on the original periodic graph

Use a \(d\)-dimensional rectangular torus with nondegenerate side lengths, \(d\ge1\), probability Haar, and the compact Wilson weight \(\exp(-b\sum_p h(U_p))\), \(h(U)=1-\operatorname{Re}(U)\) for SU(2) in the normalized fundamental trace convention. Write \(z_b=\int e^{-bh(U)}\,dU\) and \(V\) for the number of vertices. Distinguish one axis of length \(N\) and write \(S=V/N\) for its periodic transverse slice. The following proof only needs invariant Haar measure, single-face bounded nonnegative action, and the central/inversion-invariant Wilson integrand.

Retain all \((d-1)S(N-1)\) open-direction plaquettes between neighboring slices within times \(0,\dots,N-1\); retain all plaquettes in the initial transverse slice; and, crucially, on the wrap step \(N-1\to0\), retain the temporal plaquette on **each edge of a spanning tree of the transverse slice graph** (exactly \(S-1\)), discarding other wrap plaquettes. This gives an upper bound by positivity of the discarded Wilson terms, not a replacement of the model in the denominator.

Gauge-fix the open temporal forests to the identity using Haar invariance. At the wrap, the remaining time links \(g_x\) are independent Haar reference variables. Each leaf \(x\) of the transverse seam tree now occurs in precisely one retained wrap factor, with its \(g_x\) appearing once, or once inverted, multiplied on either side by fixed group products (which include spatial links at both ends of the wrap). Integrating it gives exactly \(z_b\), independently of all those variables, even noncommutatively. Prune the tree and continue; the last \(g_x\) integrates to one. Thus every retained wrap factor is extracted without modifying the other factors. Next integrate the spatial links in successive slice order from \(N-1\) down to \(1\). With the wrap factors already gone, each such link occurs in precisely its incoming open step at the time of its elimination, giving exactly \(z_b\) again. The remaining integral is the **periodic** \(Z_{d-1}\) on the initial slice, not its open-boundary version.

Consequently
\[
 Z_d(b)\le z_b^{(d-1)S(N-1)+S-1}\,Z_{d-1}(b)
       \le z_b^{(d-1)(V-1)},
\]
where \(Z_1=1\). The last count follows by induction, since adding \((d-2)(S-1)\) yields \((d-1)(V-1)\). The gauge-fixed lower bound in [Appendix A](MANUSCRIPT.md#appendix-a-compact-wilson-marked-midpoint-action-bound) uses a full spanning tree and hence \((d-1)V+1\) restricted link variables. The two exponents now differ by \(d\), regardless of spatial or temporal sizes. This does not assert that the remaining degrees of freedom are unimportant, flat, or independent in the **actual** measure. The retained plaquette comparison is one-sided.

For \(d=4\), using \(z_{\beta/2}\le C\beta^{-3/2}\) and the original probability-Haar lower bound,
\[
 Z_4(\beta/2)/Z_4(\beta)\le \exp(CV)\,(2+\beta)^6 .
\]
This keeps the same exact positive Wilson partition as the denominator, including the temporal wrap. In contrast, Appendix A's temporal-only numerator pays a log defect proportional to \(S\).

## 3. Precisely what this pays in the native theorem

Keep the original compatible even tile geometry and mark support conditions from the [native midpoint priority map](PAPER-I-NATIVE-MIDPOINT-PRIORITY-MAP-2026-12-21.md). The Appendix A repeated/reflected one-tile pressure ratio is raised to the reciprocal number of tiles, at most \(C_b/V\). Inserting the improved actual torus ratio just proved therefore changes the marked-action per-face log debit from \(C(1+\log(2+\beta)/N)\) to \(C(1+\log(2+\beta)/V)\). The observed plaquette tilt is still the original positive Wilson mark, both couplings are halved only for the comparison numerator, and the exact original normalization is restored. Convexity at zero tilt and the finite-color Hölder step preserve proportionality to the total actual marked weight. Root-envelope and kinetic-midpoint checks in Appendix A use that same marked bound, so the finite-period part of M1 and its allocated same-period Schatten/signed consequences can use \(\log(2+\beta)/V\le B_0\) instead of \(\log(2+\beta)/N\le B_0\). The vacuum norm continuation was already independent of \(N\) and is not newly paid. All pre-existing clearance, blank slot, positivity and bounded-source hypotheses still apply.

This strengthens the conclusion on fixed compatible periods and increasing spatial volumes. It does not erase the log ratio at fixed finite \(V\) with arbitrarily large bare \(\beta\), establish a physical finite-temperature gap, or grant any inverse moment for the normalized stress. The pressure upper estimate by itself also does not supply the native midpoint-root or signed-source requirements; the established prior paper does not settle those merely by its thermodynamic theorem.

**Attribution decision.** Enhanced temporal gauge, Haar one-variable extraction, stability and multireflection are known; credit their exact published statements. Keeping a seam tree and threading the resulting finite-volume ratio into the original-period midpoint comparison is a substantive scope improvement relative to the compared bounds, not a worldwide priority claim. The frozen manuscript and readiness B remain unchanged.

[Exact replay](verify-paper-i-periodic-seam-tree-action-2026-12-21.mjs) checks 64,916 periodic incidence/count and noncommutative leaf-integration assertions, including an independent finite quaternion-group check. The arbitrary compact-group integration above uses invariance, not inference from that fixture.
