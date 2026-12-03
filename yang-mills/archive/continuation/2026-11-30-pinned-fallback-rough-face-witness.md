# An elementary rough face certifies fallback in the actual frame test

**2026-11-30. Actual one-step kernel geometry and a conditional probability bound. This is a lower bound for activity, not subcriticality and not trace decay.**

The [posterior prescribed-path estimate](2026-11-30-pinned-posterior-fallback-path-bound.md) only needs a positive no-fallback probability at a fixed site; its entropy loss prevents a connection bound. For a larger improvement one would need genuine information about how often fallback occurs. The exact native branch test already has a converse obstruction: a sufficiently rough elementary face anywhere inside a patch certifies fallback. Under the actual noisy input each such face has a positive roughness floor even after seeing all coarse observations.

## Elementary and central witnesses

Use the fundamental SU(2) quaternion chord \(\chi(q)=|q-1|=2\sin(\theta(q)/2)\) and fix the actual positive frame threshold \(t=\mathrm{frameCut}\). In the [pinned frame test](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Patch.lean#L99-L110), hold the same center-based axial frame h fixed. For opposite corners x,y of an internal elementary square, the two coordinate orders give the two length-two edge products \(A_1,A_2\). The corresponding values \(G_i=h(x)A_i h(y)^{-1}\) both have chord less than t in the minimizing branch. Their quotient is exactly \(h(x)A_1A_2^{-1}h(x)^{-1}\), whose chord equals that of the plaquette holonomy. For \(0<t<\sqrt2\) the angular triangle inequality yields
\[
  \chi(U_\square)<r(t)=2\sin(2\arcsin(t/2))=\sqrt{4t^2-t^4}<2
\]
whenever the minimizing branch is active. So any internal face exceeding \(r(t)\) forces fallback. Strict threshold equality can be handled with the minimizing test's strict inequalities, but a strictly exceeding event suffices. For one of the squares hinged at the center there is also a sharper witness: take x and y to be its two neighbors of the center. The axial paths from center to x and y are just single bonds. One coordinate route x to y goes through the center and has closed holonomy 1 when framed; the other framed route is exactly the square loop. Hence that face exceeding t forces fallback whenever \(t<2\).

The elementary witness is conditional on \(t<\sqrt2\). [The choice interface](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Branch/Pick.lean#L136-L144) constructs a threshold from a minimizer-uniqueness existence proof, but the released statement retains no numerical upper bound on the selected cutoff. [The later kernel choice](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Next/FOUNDATIONS/Primary.lean#L44-L50) does not authorize choosing a different one now. We have not inserted a convenient value for t or established a numeric activity probability.

## A roughness floor under the true finer posterior

Fix \(N\ge m+2\), and use the true law of \(U_{m+1}\) given the complete output \(V_m\). For a finer bond e the [local Bayes comparison](2026-11-30-pinned-posterior-fallback-path-bound.md) gives a conditional Haar density floor \(e^{-\Lambda_1}\), uniform at fixed m in fine cutoff and period given all other finer bonds and arbitrary observed \(V_m\). For a test face, its holonomy is Haar if its distinguished bond is Haar while the other three remain fixed. Thus, for any \(r<2\), conditional on the other bonds and all \(V_m\),
\[
 \Pr(\chi(U_\square)> r\mid\text{other finer bonds},V_m)
 \ge p_m(r)=e^{-\Lambda_1}\left[1-\frac{\theta-\tfrac12\sin(2\theta)}{\pi}\right]>0,
 \qquad\theta=2\arcsin(r/2).
\]
Choose M edge-disjoint same-orientation faces inside one patch with a distinct distinguished bond per face. Every event from another test is measurable off that bond, so sequential conditioning bounds the probability all these faces are within r by \((1-p_m(r))^M\), without assuming independence. For the many-face threshold \(r(t)<2\), this is an **upper** bound for the probability of minimizing at this site given all coarse observations; the central-face witness gives a fallback floor \(p_m(t)\) when \(t<2\). At fixed m the native patch size, thresholds, and constants are fixed. The formal fact the bound decreases with M does not by itself control a sequence of scales where the constants change.

The group identity was checked in 625 exact quaternion combinations including noncommuting representatives, and the chord conversion was checked at five thresholds. The direction is important: this result does not show fallback is rare, establish a connected active path, or bound its ability to transmit a stress-trace response. Together with the prescribed-path estimate it warns against assuming widespread use of the minimizing branch merely because the fine cutoff tends to zero at a fixed retained scale. What is needed next is an actual cluster or signed influence estimate under the posterior, not a sharper union bound that treats the unknown activity as small.
