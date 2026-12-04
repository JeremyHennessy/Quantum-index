# A common quartic subtraction removes leading weight in the actual Wilson microscopic band

December 4, 2026 UTC · Track A / C–D1 · reviewed base `c83cf397fed25aef6ba63a1156aa2a699a9cf4da`. This derives a joint comparison from the [actual original-period band extraction](2026-12-04-actual-wilson-common-quartic-spectral-band.md) under its exact inherited mesoscopic chart and moment hypotheses. It does not establish those hypotheses independently.

Keep the original compact periodic isotropic Wilson transfer, partition function, source centering, two-step insertions, and original-period unequal-pair measure. Let \(Q\) be the thermal-scaled symmetric quartic mark, \(J\) the removed common marginal quadratic regression term, and \(W=Q-J\), exactly as in that report. On the selected band \(I_d=[\log(8/7)/d,48\log(2)/d]\), take the matrix-element vector \(v_F\) of a mark \(F\) multiplied entrywise by the **square root of the original nonnegative weight** \(\lambda_{\rm hi}^{N-4}/Z_N\) and restricted to the common band. Each entry uses the same unordered eigenpair convention. In particular \(v_Q=v_J+v_W\), even when there is arbitrary signed interference between the two summands.

The previous two-sided band bounds give \(\|v_J\|^2=\Theta(d^{-8})\), \(\|v_W\|^2=\Theta(d^{-16})\). The reverse triangle inequality now yields
\[
\frac{\|v_Q-v_J\|}{\|v_J\|}=O(d^{-4}),\qquad
\frac{\|v_Q\|^2}{\|v_J\|^2}=1+O(d^{-4}).
\]
Cauchy–Schwarz also gives absolute interference at most \(O(d^{-12})\), with no orthogonality assumption. Normalized vectors have distance at most \(2\|v_W\|/\|v_J\|\), so their squared distance is \(O(d^{-8})\) (the real part of their overlap is \(1-O(d^{-8})\)). Conversely \(W\) retains only \(\Theta(d^{-8})\) **of the band mass of \(Q\)**. The actual centered quartic source and the removed term therefore have the same leading band mass; the small residual cannot cancel the removed part on this band.

This tightens the source-equivalence diagnostic: common regression is not merely removing a term with some nonzero separated transition, it removes the leading mass of this selected band of the full comparator. It cannot be used as a source-preserving estimate without independently paying the removed term or a compensation. This comparison is conditional on the inherited chart estimates and applies to the explicit quartic comparator, not the literal native stress trace. The band consists of dimensionless lattice transitions of order \(1/d\), which are large physical energies \(1/(ad)\) along the logarithmic refinement. It gives **no** bound in the physical infrared and no answer to D1. Do not optimize this microscopic scale further: a genuinely normalized physical long-distance estimate is still needed.

The independent internal referee checked the shared weighted space and relative, squared, and interference estimates. Exact fixture checks include a deliberately opposing pair of vectors; this is neither an ensemble simulation nor external review.
