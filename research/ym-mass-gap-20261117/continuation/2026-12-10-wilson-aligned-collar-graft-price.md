# An original-increment price for a gauge-aligned Wilson collar graft

December 10, 2026 UTC · Track A, C/D1 · exact research base 20c371be72cf5f7fcacfa18aec271a499ca85ceb.

**Result.** For two independent original compact SU(2) Wilson fields, a graft that keeps the lower cap of the first field and installs a gauge copy of the second field's upper cap must change the **original coherently transported crossing plaquette increments** by a thermal squared price at least \(c m/w\). Here \(w\) is the number of normal steps in the collar and \(m\) is a packing count of unused plaquettes in its upper cap. This holds outside a failure at most \(\exp(-c'm)\), even after arbitrary nonnegative source reweighting measurable off a specified set of cap pivots. It includes adaptive interior link repair and arbitrary endpoint gauge choices. It does not follow from the cost of a raw unaligned slab swap; there is no residual independent-gauge entropy factor in this estimate.

## 1. The exact nonflat transport inequality

Use the original compact isotropic Wilson action on a nonaliasing periodic four-dimensional lattice, and a simple normal interval with distinct caps \(t=0,w\). For the transport calculation unwrap the interval, with no wrap edge included twice. Tangential edges are identified between layers by translation. Let \(U\) be the first original configuration, \(V\) the independent second, and \(R\) an arbitrary proposed graft, possibly selected from both inputs with additional randomness. Suppose \(R_0\) is gauge equivalent to \(U_0\), and \(R_w\) is gauge equivalent to \(V_w\), as configurations on their full tangential link sets. No condition is placed on every link between the endpoints.

For each of \(U,R\), perform normal gauge on the collar by multiplying successive original normal links from its lower cap. Choose the lower gauge of the graft so its tangential links there equal those of \(U\) exactly. This is only a coordinate operation on the collar. Let the resulting tangential connection at layer \(t\) be \(A_t^X\) for \(X=U,R\), and define
\[
 D_{t,e}^X=(A_{t,e}^X)^{-1}A_{t+1,e}^X.
\]
These are actual oriented normal plaquette holonomies based at the terminal tangential vertex, transported to the common lower-cap chart. The orientations can all be reversed with no change in the angle estimate. A common lower gauge conjugates both \(D^X_{t,e}\) by the same terminal-site rotation. If the lower cap has a stabilizer, the claim below holds for every choice of lower alignment; independently optimizing one gauge at each plaquette is not this construction.

Use \(d\) for the bi-invariant angular distance on \(SU(2)/\{\pm 1\}\) induced from the unit quaternions, and \(b(Q)=d(1,Q)\) for the folded class angle. By repeated multiplication of the increments and bi-invariance, for every \(e\),
\[
 d(A_{w,e}^U,A_{w,e}^R)
 \le \sum_{t=0}^{w-1}d(D_{t,e}^U,D_{t,e}^R),\qquad
 d(A_{w,e}^U,A_{w,e}^R)^2
 \le w\sum_{t=0}^{w-1}d(D_{t,e}^U,D_{t,e}^R)^2.
\]
At the upper cap, a based Wilson loop is a product of the four edge values or their inverses. The reverse triangle inequality at the identity, followed by the product triangle inequality, gives
\[
 |b(U_{w,p})-b(V_{w,p})|
 \le \sum_{e\in p}d(A_{w,e}^U,A_{w,e}^R).
\]
Here \(b\) discards the conjugation of the literal loop by the upper gauge and is unchanged by the equivalence between \(R_w\) and \(V_w\). It also discards center signs, so allowing arbitrary additional center edits to individual cap edges has no effect. For edge-disjoint plaquettes \(\mathcal P\) with union of edges \(E_{\mathcal P}\), the two exact inequalities give
\[
 \boxed{\quad
 \beta\sum_{t,e\in E_{\mathcal P}}d(D_{t,e}^U,D_{t,e}^R)^2
 \ge {\beta\over4w}\sum_{p\in\mathcal P}|b(U_{w,p})-b(V_{w,p})|^2 .
 \quad}
\]
Full SU(2) angular distance on the left can only increase it. One can also use the literal *relative* Wilson loss \(\beta\sum_{t,e}(1-\operatorname{Re}[(D_{t,e}^U)^{-1}D_{t,e}^R])\) at a changed numerical constant: \(1-\cos r\ge 2r^2/\pi^2\) for \(r\in[0,\pi]\). This is a price on **differences from the corresponding original increments**, not a lower bound on the much larger bare action of the grafted collar. No Taylor expansion, fixed gauge frame of the second field or special exterior is used. Equivalently, the first bound shows that moving the field while leaving all the original anchored crossing increments intact is impossible unless the cap matches up to the lower alignment's transport. The same calculation works with \(U,V\) exchanged for the second arm of a two-copy graft.

## 2. The mismatch has an original-law, source-relative lower bound

Select \(m\) upper-cap spatial plaquettes as in the [original adjacent-slice bath comparison](2026-12-03-actual-adjacent-cut-gauge-distance-obstruction.md): disjoint plaquette patches, with one active link in each, pairwise nonconflicting in the **full** Wilson action. Choose them off any relevant marked links. A bounded degree packing suffices, so \(m\) can be a positive fraction of a standard unmarked transverse volume. The extension here uses two independent copies, not an independence assumption on neighboring plaquettes of one field. Condition on the entire first field \(U\) and all links of \(V\) outside these pivots. Then the pivot laws factor exactly into compact S³ baths, left/right transported into their plaquette holonomies; the single-link field norm is at most \(6\beta\). For any frozen target folded angle \(b(U_{w,p})\), the uniform compact shell bound in the cited adjacent-slice proof gives a mismatch exceeding \(\delta/\sqrt\beta\) with conditional probability at least \(1/2\) for a fixed \(\delta>0\). This includes unfavorable inactive fields and all target angles, not just typical near-identity charts.

For clarity, the shell bound uses a centered angular ball of radius \(C/\sqrt{1+\kappa}\) with bath tail at most \(1/4\); S³ latitude area inside that ball is \(O((1+\kappa)^{-1})\). With normalized bath density at most \(C(1+\kappa)^{3/2}\) and two folded latitude intervals of total length \(O(\delta/\sqrt\beta)\), the remaining mass is \(O(\delta\sqrt{(1+\kappa)/\beta})\). For \(0\le\kappa\le6\beta\), \(\beta\ge1\), choose \(\delta\) so the sum is at most \(1/2\). Chernoff for the independent indicators conditional on the entire frozen data gives
\[
 \Pr(\#\{p:|b(U_{w,p})-b(V_{w,p})|>\delta/\sqrt\beta\}<m/4
       \mid U,V_{\rm inactive})\le e^{-cm}.
\]
For example apply Markov to \(2^{-\#}\) and use a factor \(3/4\) per pivot, giving \(2^{m/4}(3/4)^m<e^{-cm}\). The estimate is uniform over the conditioned data. On its complement the boxed original-relative cost is at least \(\delta^2 m/(16w)\). There is no union bound over candidate repairs: the event concerns only the input upper caps and the estimate is simultaneous for all repairs and gauges.

For **any** nonnegative integrable \(W(U,V_{\rm inactive})\) of positive mean, the same exceptional probability under \(W\,dP/E_PW\) is at most \(e^{-cm}\), because it can be put inside the conditional expectation. The mean of the source weight does not have to be bounded below. For example the result applies to the absolute two-replica contrast or its square for exact marks supported off these pivots. Any physical normalization may remain in the mark as long as its **complete** support has that property. This is not a justification to delete part of the native source merely to achieve support separation. If a mark does touch the pivots, the general explicit Hölder bound is \(\|W\|_p(E_PW)^{-1}e^{-cm(1-1/p)}\), \(p>1\), whenever finite; no a priori source ratio is asserted.

## 3. Scaling, sharpness and scope

For a fixed positive physical transverse region with an unused positive-volume packing, \(m\asymp a^{-3}\). At width \(w\le C/a\) the price is at least \(c a^{-2}\) at the original Wilson normalization, with the stated relative failure bound. It excludes a path with vanishing overall **original-relative crossing-increment price** at fixed physical width even if it makes arbitrary dense repairs. Smoother per-link changes do not suffice by themselves: cumulative transverse mismatch is the obstruction. If some cap links are permitted to change, the same proof pays
\[
 \sum_{p\in\mathcal P}\Delta_p^2
 \le 8\sum_{e\in E_{\mathcal P}}d(A_{0,e}^U,A_{0,e}^R)^2+
       8w\sum_{t,e\in E_{\mathcal P}}d(D_{t,e}^U,D_{t,e}^R)^2
\]
for an exact graft upper cap and arbitrary lower-cap error in the chosen aligned lower charts (no alteration of the endpoint comparison). Alternatively omit any upper-cap witness whose four edges were edited. In particular allowing fewer than \(m/8\) upper-cap edge edits cannot erase the conclusion at a changed constant: each edit spoils at most one of these edge-disjoint witnesses. If controls preserve the mark but place a new collar intersecting its support, the exceptional estimate must be reverified.

The \(1/w\) factor in the deterministic theorem is sharp. In a commuting quaternion circle take the original increments all identity, one bottom loop trivial, and make its top loop rotate by \(\theta\in(0,\pi/2)\) by changing one tangential edge. The interpolation with that edge angle \(t\theta/w\) and all normal links identity spends exactly \(\beta\theta^2/w\), or \(\beta w(1-\cos(\theta/w))\) in Wilson-loss units. Distributing the same loop angle equally over all four oriented edges instead saturates also the factor 4 in the boxed metric estimate. Disjoint witnesses can be realized on disjoint boundary edge sets. This is a sharp geometric comparator, not a typicality claim about that interpolated side configuration. In a linearized Abelian Gaussian chart the same summation inequality is just the gradient-clock Cauchy bound. On a gauge-regulated Gaussian lattice with conflict-free pivots of stiffness of order \(\beta\), the surviving scalar curl differences again have uniformly nonconcentrated thermal width conditional on the other links. Thus this price by itself detects neither interacting mass generation nor a gap. It also cannot compare only the bare plaquette **traces** (changes of orientation can preserve those traces), nor bound signed cancellation from its unsigned metric.

**Consequence.** The raw orbit-averaged swap paid a Haar rank penalty even before any coherent alignment. This result removes that issue and identifies a different obstruction for a proposed route based on making the total original-relative geometric increment cost vanish by interpolation. That strong pathwise criterion cannot work, even with interior repair. It does **not** prove a lower bound on the difference of total actions, an upper bound on Hellinger affinity of *arbitrary* aligned laws, or any statement on the actual selected-source spectral measure. A viable next comparison must exploit signed/action cancellation in a genuine normalized Wilson law or bypass pathwise closeness by a source-specific interacting energy estimate (A1/A2). The covariances of exterior means and the inverse-5/2 moment remain open. The old adjacent-slice shell bound and general compact metric geometry are credited; the contribution recorded here is their original-increment, arbitrary-width, source-relative graft obstruction. No originality or external-review claim.

[Verification fixture](verify-wilson-aligned-collar-graft-price.mjs) independently constructs transported original and repaired plaquettes from raw normal links, changes gauges separately, checks the arbitrary-width product bound, and verifies the saturated commuting displacement. It passed 1,935,844 checks across 3,072 nonflat collars and 96 coherent widths. Analytic reconstruction checked the direction of both independent endpoint gauges and reassigned the probability bound directly to the original inactive sigma algebra. This is an internal calculation, not separate referee or external review.
