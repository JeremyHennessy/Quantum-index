# The native minimum-frame switch has a conditional shell bound

2026-12-02 UTC. An actual compact estimate on the native selector boundary for arbitrary specified earlier predictor Q. It does not require that the prior be quiet. It controls this frame switch only, not the axial eligibility weights, bond selector, or a general physical source error.

## Every nonconstant native check has two private traversals

In the pinned [Patch.usesMin and via](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Patch.lean#L90-L111), using the axial frame at the center gives the holonomy of three ordered coordinate-leg paths \(0\to x\to y\to0\). Work on the embedded, nonwrapping patch. Each path is monotone in each coordinate it traverses, and each coordinate hyperplane between integer coordinates receives exactly zero or two total crossings of the closed triangle, one in either orientation. This is just the crossing count of the three projected coordinate values, independent of how the legs are ordered.

If a crossed hyperplane uses two distinct edges, both edges occur exactly once in the entire word: each crosses only this coordinate hyperplane, whose total count was two. In particular there are at least two distinct singleton edges. If this never happens, every crossed hyperplane has only one geometric edge in the union of the paths. Every such edge separates its endpoints in that union, since any alternative path would require a second edge crossing the same cut. The union is a forest and its closed walk has identically trivial holonomy for every fine field. This class of checks cannot be near a strictly positive cutoff at smaller than half that margin. No commutation of non-Abelian holonomies or probabilistic assumption about cancellations was needed.

## Uniform shell probability under the inherited central law

At \(U_e=W_eQ_e\), condition on the full earlier predictor and all independent central noises except a predetermined singleton edge of a nonconstant check. The remaining holonomy is a left/right translate of \(W_e\) or its inverse. Its density against Haar is bounded by \(C(1+\lambda)^{3/2}\) by the actual SU(2) Haar normalizer. The Haar chord on \([0,2]\) has bounded density proportional to \(c^2\sqrt{1-c^2/4}\). For a fixed selector cutoff and width h this immediately gives a bound \(C(1+\lambda)^{3/2}h\).

For a fixed cutoff strictly in \((0,2)\) improve this to \(C_{\rm cut}\sqrt{1+\lambda}\,h\), for h smaller than half its distance to the endpoints. Indeed by centrality a translated central density has the form \(Z'^{-1}\exp[\lambda\,v\cdot q]\) on unit quaternions q for a unit \(v=(v_0,v_\perp)\), with \(Z'\asymp e^\lambda\lambda^{-3/2}\) for large \(\lambda\). For \(x=\Re q\), integrate its two-sphere fiber. The x-density is proportional to
\[
 (Z')^{-1}\sqrt{1-x^2}\,e^{\lambda v_0 x}
   \frac{\sinh(\lambda |v_\perp|\sqrt{1-x^2})}
        {\lambda |v_\perp|\sqrt{1-x^2}} .
\]
With x in a fixed interior compact interval, if \(|v_\perp|\) exceeds a sufficiently small fixed constant, the denominator supplies a factor \(C/\lambda\) after bounding \(\sinh t/t\le C e^t/(1+t)\), and \(v_0x+|v_\perp|\sqrt{1-x^2}\le1\). If \(|v_\perp|\) is smaller, that exponent is at most \(1-c_{\rm cut}\) since \(|x|\) stays away from one. Either gives \(O_{\rm cut}(\sqrt\lambda)\), and the coordinate change from x to chord has bounded derivative on the fixed shell. Small \(\lambda\) is absorbed into the constant. Therefore the actual frame selector has a union bound \(C_{\rm cut}H^8\sqrt{1+\lambda}\,h\) on being within h of any active cutoff test for a fixed endpoint patch. The older \(3/2\) factor remains a general bound without an interior margin.

## A positive paired bound for actual frame-changes

Use an independent edgewise coupling of original and replaced central noises with per-edge mismatch probability at most d and the same earlier Q. If every required route chord changes by at most h, a frame-branch switch implies that some original nonconstant check was within h of the cutoff, and there must be at least one actually mismatched edge in the patch. Mark any such mismatch. For that marked edge and that check, choose the **other** singleton edge if the mark happens to be a singleton. Condition on the marked pair and on all other edge pairs except this distinct control edge. Its original marginal density is still available. This yields the same shell bound after conditioning and multiplies it by the marked mismatch probability. Union over \(O(H^4)\) marks and \(O(H^8)\) route checks:
\[
 \Pr(\text{frame switch and all route chord changes}\le h\mid Q)
 \le C_{\rm cut}H^{12}d\sqrt{1+\lambda}\,h.
\]
The displacement condition is an event inclusion, not conditioning further on a variable depending on the control edge. One must separately pay the probability of a large paired route change. Identically trivial checks do not contribute.

This gives a real nonperturbative initial control on one selector discontinuity under arbitrary earlier Q, unlike a quiet-prior concentration estimate. The distribution of axial fallback eligibility inside that branch, the bond-best threshold, joint control of actual large route displacements, and absolute-to-relative source normalization remain open. The argument itself does not suppress coherent Wilson curvature, neutral transmissions or any gapless comparison. Independent internal review checked the native route geometry, marked singleton choice and cutoff scope.

The [embedded route fixture](2026-12-02-native-frame-switch-triangle-fixture.mjs) checked 4,096 coordinate triangles including both forest and paired singleton alternatives.
