# Paired compact comparisons need not pay for unchanged route escapes

2026-12-02 UTC. This improves the **actual one-layer clipped-versus-unclipped error**, not the probability of the quiet chart itself. It responds directly to the [subpower chart-escape obstruction](2026-12-02-quiet-route-blanket-error-lower.md).

Condition on the actual earlier predicted field Q and couple its noisy version U and \(U^u\) using the same inherited independent central W, clipped to identity beyond a fixed chord u in the second version. In the deterministic fine footprint of a selected output plaquette, let C mean that at least one link was actually clipped. Use the same local frame-tag, bond-tag and output-noise seeds when C fails. The full local kernel inputs then agree, so both outputs have exactly the same plaquette value, regardless of which branches are selected or what the exterior fields do. When C holds and both charts are admitted one can use the [shared full-strength noise coupling in centered gauges](2026-12-02-nonflat-best-branch-relative-influence.md). When the charts are not admitted, use the bounded observable difference. All choices of output coupling have the correct conditional marginals, including when chosen based on U and \(U^u\).

## Price escape jointly with a marked changed edge

Suppose Q has a \(\delta/2\) quiet-route chart with \(\delta\) the fixed positive margin used in the [actual route comparison](2026-12-02-exact-quiet-predictor-noise-route-clipping.md). Write A for escape from the comparison chart by either U or \(U^u\). Fix \(0<u<\delta/8\). In \(A\cap C\), mark any actually clipped edge e and union over the \(O(H^4)\) possible e. If \(\mathrm{chord}(W_e)>\delta/8\), its probability is at most \(C e^{-c\lambda\delta^2}\). Otherwise condition on \(W_e\) with \(u<\mathrm{chord}(W_e)\le\delta/8\). On a simple route containing e, its relative noise word has one fixed factor of chord at most \(\delta/8\), or identity for the clipped word. Move this factor through the other independent central noises: it only changes them by deterministic conjugations. For routes missing e there is no fixed factor. In either case the remaining noises have their original independent marginal laws for that word. The previous quaternion martingale estimate, with a fixed fraction of the margin remaining and \(H/\lambda\) sufficiently small, bounds conditional escape along any route by \(Ce^{-c\lambda\delta^2/H}\), uniformly in the conditioned value. No independence of the different routes or of the two compared fields is used. The union over their \(O(H^8)\) routes and the unconditional clipping tail thus give
\[
 \Pr(A\cap C\mid Q\text{ specified quiet})
 \le CH^4 e^{-c\lambda\delta^2}
     +CH^{12}e^{-c\lambda u^2}\,e^{-c\lambda\delta^2/H}.
\]
This estimate uses the *joint event*, not a fictitious improved upper on \(\Pr(A)\).

For the actual random Q without an assumed chart, inherited W are independent of its earlier state and tags at fixed numerical rate. On a nonquiet Q only C matters for a potentially different output. Therefore the additional bad-prior probability in the paired comparison is at most \(CH^4 e^{-c\lambda u^2}\Pr(Q\text{ not quiet})\), not the bare probability of a nonquiet Q. A prior-measurable integrable weight S may also be used on this part:
\[
 E[|S|\,|\Delta F|;Q\text{ not quiet}]
 \le C H^4 e^{-c\lambda u^2} E[|S|;Q\text{ not quiet}]
\]
for the difference of one output plaquette chord or trace. This does not cover a weight depending on the same or later noises.

On the good comparison chart the local relative bound still applies with \(D_1=\sum_e\mathrm{chord}(W_e){\bf1}_{\mathrm{chord}(W_e)>u}\); its \(L^2\) contribution is at most \(CH^4 e^{-c\lambda u^2}/(L^{3/2}\sqrt{J\lambda})\). Off the chart add a constant times the square root of the paired exceptional probabilities above. In particular, at large j on the [actual clock](2026-12-02-actual-clock-flat-predictor-control.md), fixed u and margins give a positive mesh power for this local **absolute** one-layer \(L^2\) error, since \(\lambda\gtrsim\log(1/a_j)\) and H is polylogarithmic. Even the trivial total coupling bound on C alone has a mesh power; the joint estimate additionally separates the relative good-chart response and chart-crossing effects.

This is full-strength compact comparison on one local layer, with paired-event weighting instead of an all-escape penalty. It is not enough for the required physical source: its terminal-depth propagation, a sufficiently strong power compared with source renormalization, and control of weights sharing the changed noise have not been proved. The [long-loop relative obstruction](2026-12-02-physical-perimeter-clipping-relative-obstruction.md) still applies, and neither coherent curvature, neutral propagation, massless comparator behavior nor hidden light states are addressed by a local absolute estimate. Independent internal review checked conditional seed coupling, the marked-edge calculation and the distinction between the probability of escape and the paired discrepancy.
