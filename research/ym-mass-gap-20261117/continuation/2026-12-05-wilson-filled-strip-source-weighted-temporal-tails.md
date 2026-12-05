# Source-weighted temporal tails in the fully activated Wilson strip

December 5, 2026 UTC. Track A C/D1. The [filled-time counterexample](2026-12-05-wilson-filled-time-boundary-diameter.md) shows that rare prescribed exterior histories can defeat any boundary-uniform contraction. Here an actual source-weighted estimate charges precisely those histories. On a fully activated one-cell-wide **spatial ring with open time**, a joint temporal-action tail is uniform in strip width, with no \(\log\beta\) loss in its exponent. A separate shorter argument gives an arbitrary-position bound on genuine **periodic-time** pages. Neither result bounds propagation through the retained histories.

## The fully filled spatial ring with open time

Take \(q\ge3\) cells in a nonaliased spatial ring and \(T\ge1\) open time steps, with invariant vacuum-reference boundary functions \(1\). The two horizontal rows have \(q\) links each and there are \(q\) vertical rungs. Use all temporal and spatial Wilson factors of the strip, at common \(\beta\ge1\), each written \(e^{-\beta(1-W)}\) with \(W\) the normalized real SU(2) trace. On rung path \(X\) let
\[
 H(X)=\sum_{t=1}^T[1-W(X_t X_{t-1}^{-1})]
\]
in open temporal gauge; these are actual temporal plaquette deficits. For any set \(J\) of distinct rung paths, \(0\le\delta\le1/2\),
\[
 \log\mathbb E \exp\!\left(\delta\beta\sum_{j\in J}H(X_j)\right)
 \le C\delta |J|(T+1).
\]
Constants are independent of \(q,\beta,T,J\). This is not a conditional bound on an arbitrary future message.

**Positive spatial path transfer.** Keep original temporal factors of vertical paths in a reference measure \(\nu\). The spatial cell kernel \(K(X,Y)\) integrates the private horizontal paths \(B,D\) and their true plaquettes. At each time write \(B=b_Lb_R^{-1},D=d_Ld_R^{-1}\) with independent Haar variables; their pushforward to the original paths is exactly product Haar, before inserting action weights. The real part of \(XB Y^{-1}D^{-1}\) pairs \(d_L^{-1}Xb_L\) with \(d_R^{-1}Yb_R\) by quaternion dot product. A temporal factor on \(B\) likewise pairs \(b_{L,t-1}^{-1}b_{L,t}\) with \(b_{R,t-1}^{-1}b_{R,t}\), and the same holds for \(D\). Each tensor exponential is a Gram by its nonnegative power-series coefficients, and the integrations on both halves are identical. Thus \(K=A^*A\) on \(L^2(\nu)\); the bounded square-integrable feature at each finite regulator makes \(K\) trace class. This is the fully activated law's spatial transfer, not the sign-indefinite difference of two kernels.

**Spread the mark without changing the denominator.** Put \(D_*(X)=e^{\delta\beta H(X)}\). The partition with a subset of marks is \(\operatorname{Tr}\prod_{j=1}^q B_j\), with \(B_j=K^{1/2}D_*K^{1/2}\) on \(J\) and \(K\) otherwise; the unmarked partition is \(Z=\operatorname{Tr}K^q\). Cyclic Schatten Hölder bounds the original-normalized moment by \((Z_{\rm all}/Z)^{|J|/q}\), where \(Z_{\rm all}=\operatorname{Tr}(K^{1/2}D_*K^{1/2})^q\). It is the true partition with every rung's temporal coupling weakened by \(\delta\beta\) and all other action unchanged. A position-dependent mark needs no extra division by a conditional normalization.

**Match powers of \(\beta\) in the partition comparison.** For the upper bound on \(Z_{\rm all}\), drop all magnetic sheets except the initial sheet. Open temporal gauge makes each subsequent temporal increment an independent Haar integration given the previous link; each costs at most \(C\beta^{-3/2}\) because its coupling is at least \(\beta/2\). In the initial sheet each cell contains its own top horizontal edge. Haar integration of those \(q\) distinct edges gives an exact factor \(Z_{\rm def}(\beta)^q\), \(Z_{\rm def}(b)=\int e^{-b(1-W)}dU\), independent of the rung values and of the bottom row's wrap. Thus
\[
 Z_{\rm all}\le(C\beta^{-3/2})^{3qT+q}.
\]
For a lower bound on \(Z\), additionally fix a time-constant spatial spanning tree at the initial slice: all \(q\) rungs and \(q-1\) bottom horizontals. Its gauge change leaves independent Haar for the unpinned link coordinates; later time slices are rotated Haar conditionally on the initial tree choices. Allow the bottom wrap holonomy \(H_0\) to range over **all** Haar, not just a cap. The reference flat connection uses the same \(H_0\) for both row wraps, all other horizontals and rungs identity, constant in time. Every reference plaquette is exactly identity, including at the wrap. Cap the \(q\) free top links initially and all \(3qT\) later link values to bi-invariant radius \(c/\sqrt{\beta}\) around this reference. Uniform Haar cap volumes and multiplication's bi-invariance bound the original total action by \(Cq(T+1)\), independently of \(H_0\). Hence
\[
 Z\ge e^{-Cq(T+1)}(c'\beta^{-3/2})^{3qT+q}.
\]
Both estimates use precisely \(3qT+q\) powers, avoiding an artificial per-column \(\log\beta\) penalty. Fix \(\delta=1/2\) first, then use convexity of the log moment between zero and \(1/2\) to obtain the displayed \(\delta\)-dependent bound.

Consequently the event that each of \(k\) selected columns has \(H(X_j)\ge hT\), for fixed \(h>0\), costs at most \(e^{-c_h\beta Tk}\) for large enough \(\beta\); no independence between columns is assumed. This includes neighborhoods where successive increments stay near \(-I\), as in the alternating-history obstruction. If \(F,G\) are actual signed normalized marks with polynomially growing \(L^4\) norms, replacing each by its truncation outside such a bad event costs at most \(C\|F\|_4\|G\|_4\Pr(\mathrm{bad})^{1/2}\) in their covariance, by Hölder and the same comparison on each mean. This uses the original distribution, not conditioning on the good event. Union bounds handle polynomially many columns at physical \(T\asymp a^{-1}\), \(\beta\asymp\log(1/a)\). No estimate of the retained typical covariance follows.

## Separate exact shortcut on genuine periodic-time Wilson pages

For this argument time is periodic and the spatial graph can be the full compatible periodic Wilson lattice; no spatial row or tree gauges are used. For any arbitrary finite collection \(\mathcal F\) of distinct temporal plaquettes, give each \(e\) a weight \(0\le\delta_e<1\). On a single transfer step, weakening its marked temporal factors changes only the central kinetic coefficients. The [established original-link multiplier](2026-12-05-wilson-repeated-temporal-mark-multipliers.md) gives \(0<c_n((1-\delta_e)\beta)/c_n(\beta)\le(1-\delta_e)^{-3/2}\) at every character label. The tensor link comparison, identical magnetic conjugation and identical Gauss projection give the Loewner bound \(0\le T_{\rm soft}\le (\prod_e(1-\delta_e)^{-3/2})T\) on that step. Schatten Hölder with exponent the **original** time period \(N\), and eigenvalue monotonicity for positive operators, then give
\[
 \mathbb E\exp\!\left(\beta\sum_{e\in\mathcal F}\delta_e h_e\right)
 \le \prod_{e\in\mathcal F}(1-\delta_e)^{-3/2}.
\]
These are arbitrary temporal positions, at the original period and denominator; no tiling, regular separators, or parity argument is required. If the same plaquette is marked repeatedly combine its tilts first. This norm argument does not assert that products of the noncommuting step inequalities preserve Loewner order or that the open-time argument is just a periodic replacement.

For \(m=|\mathcal F|\), Chebyshev's exponential bound optimized at \(\delta=1-\alpha/s\) with \(\alpha=3m/2\) yields \(\Pr(\beta\sum_{\mathcal F}h_e\ge s)\le e^{-s+\alpha}(s/\alpha)^\alpha\) for \(s>\alpha>0\). This is an upper envelope only, not a Gamma distribution assertion. It is enough to pay high temporal-deficit exceptional sets in normalized signed source tests with the corresponding Hölder budgets, but cannot pay smaller coherent effects on typical configurations.

## Verification and remaining obligation

Separate internal review checked both transfer arguments, the cyclic denominator, original gauges, the free wrap correction, and source trimming. [Fixture](verify-wilson-filled-strip-source-weighted-temporal-tails.mjs) passed 32,000 exact quaternion split identities, 5,304 flat wrap checks, and 525 finite cyclic trace comparisons. These controls do not replace the compact analytic proof. The next Track A step is an estimate inside the typical set rather than another rare-path bound; the complete physical trace and its inverse moment remain open. No claim about manuscript readiness changes.
