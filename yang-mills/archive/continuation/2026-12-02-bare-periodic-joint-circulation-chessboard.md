# Unconditional bare Wilson bound for joint transported-circulation failures

2026-12-02 UTC. This closes the probability screen for the **first actual block from a bare periodic input** on compatible finite periods. It averages over the whole exterior rather than assuming a favorable boundary. It does not treat the already blocked fine law.

## A local energy charge with the correct averaging weight

Put a complete padded predictor footprint strictly inside one fine tile of side b. Denote its largest relevant fine plaquette chord by \(\epsilon_{\max}\) and its [common-root transported fine log circulation](2026-12-02-intrinsic-calm-chart-circulation.md) by \(\mathcal F\). The relevant cube event is
\[
 B=\{\epsilon_{\max}>\epsilon\}\ \cup\
   \{\epsilon_{\max}\le\epsilon,\ \|\mathcal F\|>u\}.
\]
Take a principal log on the small chart. Its norm is bounded by an absolute constant times group chord. For every offset planar fine \(L\times L\) square, peeling its unit faces one at a time writes its boundary holonomy as an ordered product of transported unit holonomies, one for each face (possible inversions do not change the chord). Thus bi-invariance and the chord triangle inequality bound the norm of its log by C times the sum of those face chords. The common-root transport for \(\mathcal F\) preserves each norm. Summing the nonnegative offset weights gives, without requiring that the face colors align,
\[
 \|\mathcal F\|\le C\sum_q \zeta(q)\,\mathrm{chord}(U_q)
       \le C\|\zeta\|_2\sqrt{2S_{\rm tile}} ,
\]
where \(\zeta=w*\mathbf1_{L\times L\ {\rm area}}\) and \(S_{\rm tile}=\sum_{q\ \mathrm{internal}}\mathrm{price}(U_q)\). This is exact at the level of the inequality, including revisits of the same face among different offsets by its total weight. The [area calculation](2026-12-02-gaussian-shared-flux-and-chart-tail.md) gives \(\|\zeta\|_2^2\le C/J^2\). Using \(\mathrm{price}=\mathrm{chord}^2/2\), every B imposes
\[
  S_{\rm tile}\ge E_0=\min(\epsilon^2/2,\ c J^2u^2).
\]
The same charge holds after reflections, regardless of the field outside the tile.

## Even-count dissemination directly for the Wilson kernel

The [previous bond-reflection check](2026-11-26-wilson-exterior-chessboard-weight.md) used a dyadic count of tiles. For this bare weight an explicit operator estimate also allows any **even** count \(q=n/b\ge2\) on a periodic side n. Along one coordinate, use the spatial links of each cut slice as the slice state, with product probability Haar; each transverse plaquette weight is split in halves at the appropriate two slab endpoints, while temporal links and all plaquettes involving them are integrated within their slab. A product of bounded nonnegative tile insertions strictly inside one slab gives a real bounded measurable integral kernel \(A_i\) from its first slice to its last. It is Hilbert–Schmidt on the compact slice Haar space. The full periodic unnormalized integral is \(\operatorname{Tr}(A_1\cdots A_q)\): concatenate the slice integrations and use the Hilbert–Schmidt kernel trace identity (for q≥2 all products in the trace are trace class). Reflection of the whole slab, including the events and link orientations, transposes the kernel by invariance of Haar and of the Wilson action. No temporal gauge-fixing of the periodic cycle is needed.

Schatten Hölder and even q give
\[
 \big|\operatorname{Tr}(A_1\cdots A_q)\big|
 \le \prod_i \|A_i\|_{\mathcal S_q},
 \qquad
 \|A_i\|_{\mathcal S_q}^{q}
    =\operatorname{Tr}\big[(A_i A_i^*)^{q/2}\big].
\]
The last trace is exactly the integral with that slab repeated in alternating reflected orientation. Dividing by the bare Z cancels the same factors on both sides. Apply this slab inequality successively along the four coordinate axes, each time using the composite slab events reflected in the previous axes. Distinct-axis reflections commute; empty event slots carry 1. The result is the usual chessboard product of one-tile full disseminations, each to the inverse number of tiles. This is the finite Wilson slab proof of the form of the [chessboard inequality](https://www.math.ucla.edu/~biskup/PDFs/papers/forbidden-gap-final.pdf), Theorem 2.4, with the even-count extension justified by the explicit transfer kernel, not generalized to arbitrary reflection-positive models.

Let \(M=q^4\) be the total number of tiles. A fully disseminated B has energy at least \(M E_0\) since the charged faces are internal to disjoint tiles. Its unnormalized integral is at most \(\exp(-\beta M E_0)\) against probability Haar. The bare periodic normalizer is at least \(\exp[-C n^4\log(2+\beta)]\): require all individual links in a Haar cap of radius \(c/\sqrt\beta\), so all \(6n^4\) plaquette prices are \(O(1/\beta)\), with cap probability at least \(c'\beta^{-3/2}\) per link. Take the M-th root. The joint probability for k specified tile events of the stated type is at most
\[
  q_{\rm bare}^{\,k},\qquad
  q_{\rm bare}=\min\{1,\exp[-\beta E_0+C b^4\log(2+\beta)]\}.
\]
The thresholds and charge must be invariant under the geometrically reflected copies; one may use different base events in different tiles provided the same lower charge holds. The probability is unconditional in the Wilson exterior.

## First-block conclusion at the selected numerical scales

Use \(N=m+1\) so the incoming fine state is genuinely bare. Its actual coupling is comparable to \(\widehat\beta_m\) by the shooting band and the [adjacent hatted identity](2026-12-02-coherent-fine-flux-crosses-coarse-monitor.md). Choose \(u=\theta_m/4\), \(\epsilon=c_0\sqrt{\theta_m}/H^2\) with \(c_0\) sufficiently small, and \(b\asymp H\) large enough to pad every placement. Off B the real predictor has \(\mathrm{chord}(Q_p)\le\theta_m/2\) by the actual calm-chart comparison. The two possible bare penalties satisfy
\[
 \beta\epsilon^2\gtrsim \sqrt{\widehat\beta_m}\,\mathrm{monitor}(m)/H^4,\qquad
 \beta J^2u^2\gtrsim J^2\mathrm{monitor}(m)^2.
\]
The length and depth bounds make \(H\) polylogarithmic in \(\widehat\beta_m\). Thus the first exceeds the second asymptotically and the second dominates \(b^4\log(2+\beta)\): \(\mathrm{monitor}(m)^2=\exp[2(\log\log\widehat\beta_m)^2]\) grows faster than every fixed power of \(\log\widehat\beta_m\). In particular \(q_{\rm bare}\le\exp[-cJ^2\mathrm{monitor}(m)^2]\) for all sufficiently deep m in this setting. This dominance uses the explicit monitor, not only small coupling.

The actual first block adds independent central noises given the complete fine field and tags. Outside B on a selected tile, the [four-edge bound](2026-12-02-stopped-wilson-noise-and-flag-density.md) then bounds the chance of a bad coarse plaquette by \(\delta_m\le C e^{-c b_{\rm kernel}\mathrm{monitor}(m)^2}\). For selected coarse faces in disjoint padded tiles, conditioning and expanding \(\prod_p(1_{B_p}+\delta_m)\) shows the joint bad-coarse-face probability is at most \((q_{\rm bare}+\delta_m)^k\). This is a real first-step probability, not an independent-field approximation.

The [native period builder](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Price/Waits.lean#L86-L104) uses \(4(M_0+p+1)\), and the [engine](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/PhysicalNext/RG_NEXT_COMPLETE_REPEATABLE_NONLINEAR_STEP/Pane/Divisors.lean#L20-L43) provides arbitrarily large divisible periods. Taking b a multiple of L for coarse alignment, this gives infinitely many compatible periods at a fixed stage by requesting a period multiple of \(2b\). It does not make every selected period sequence compatible, nor supply a fixed-volume full-mesh limit of this one-step estimate.

The [even-slab fixture](2026-12-02-even-slab-chessboard-fixture.mjs) tests 384 exact integer two-state transfer cases including non-dyadic counts. Independent internal reviews checked the Wilson slab construction and the gauge-invariant energy argument. Neither an already blocked Gibbs replica nor the joint fine/coarse conditional under given later predictors is covered by this bare argument. The next obstruction is how much of the product energy estimate survives one additional exact noisy blocking, without a false reflection equivalence. No signed forced ratio, trace decay or mass gap follows.
