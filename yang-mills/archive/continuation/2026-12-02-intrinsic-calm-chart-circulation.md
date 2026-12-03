# Gauge-invariant transported circulation controls the predictor on a calm chart

2026-12-02 UTC. The exact Wilson predictor can be compared to a vector, rather than separate scalar roughness scores, on a sizeable local chart. This isolates the actual random quantity still requiring a joint bound. It is not a claim about how often the selected prior lies on the chart.

## Direct deterministic comparison at the actual monitor

Use one embedded padded fine box of side \(H\asymp JL\) containing the patches and connector paths for a coarse plaquette p. Let \(\epsilon\) be the largest fine plaquette chord inside the box. In a common corner axial gauge the [elementary-swap argument](2026-12-02-actual-block-predictor-fine-witness.md) puts every fine link within \(3H\epsilon\) of 1. Its principal imaginary log \(A_e\) then satisfies \(\|A\|_\infty\le C H\epsilon\). For \(H^2\epsilon\le\delta_*\) with a small fixed constant chosen from both pinned open cuts, the actual best branches hold. The [actual flat-neighborhood expansion](2026-12-02-flat-weighted-predictor-noise-cancellation.md) is a deterministic statement about *all* inputs in that chart: using the actual logs as its variation gives
\[
 \log Q_p=\mathcal C(A)+O(H^4\epsilon^2),\qquad
 \mathcal C(A)=\sum_e (w*I_L)(e)A_e .
\]
Each sum in \(\mathcal C\) is signed around the offset fine rectangle. No independent approximation of the four bonds is used.

An intrinsic comparator can be used without exposing the choice of minimizing frame. Fix the same corner root and, for each weighted offset x, an ordered fine path \(P_x\) from that root to the base of its fine rectangle \(W_p(x)\). Define the common-root transported log vector
\[
 \mathcal F(U)=\sum_x w(x)\operatorname{Ad}(P_x(U))\log W_p(x;U).
\]
The operation uses oriented group products and a principal log on the chart. Under a gauge change \(P_x\) gains the root gauge on the left and the inverse base gauge on the right, so \(\mathcal F\) changes by conjugation at the single common root. Its norm is gauge-invariant. This is a local functional for the same embedded footprint. In the corner axial gauge the chosen corner routes may be the tree routes and hence identically one; for any chosen paths of length O(H) the following estimate also holds.

For a simple length-\(4L\) rectangle on \(\|A\|_\infty\le CH\epsilon\), product expansion gives \(\log W=\sum_{\partial W}\pm A_e+O(L^2\|A\|_\infty^2)\). A separate transport of length O(H) changes the first-order sum by \(O(HL\|A\|_\infty^2)\), because \(\operatorname{Ad} P_x-I=O(H\|A\|_\infty)\). As \(L\le H\), it follows that \(\|\mathcal F-\mathcal C(A)\|\le CH^4\epsilon^2\). The physical coarse chord and the norm of its small log differ by a cubic error, bounded by the same quadratic error here. Therefore the deterministic comparison is
\[
 \left|\mathrm{chord}(Q_p)-\|\mathcal F(U)\|\right|\le CH^4\epsilon^2.
\]
For the [actual selected clock](2026-12-02-actual-clock-flat-predictor-control.md), the margin \(H^4\theta_m\to0\), and the [neighboring thresholds](2026-12-02-coherent-fine-flux-crosses-coarse-monitor.md) have ratio tending to one. In particular even the full fine monitor \(\epsilon\le\theta_{m+1}\) ensures an \(o(\theta_m)\) comparison, rather than excluding coarse flags; coherent subthreshold fine flux then has a concrete way to be seen. More generally a fixed fractional error margin at target \(u\in(0,1]\) only requires \(\epsilon\le c\sqrt{u}/H^2\) for small enough c, a much larger chart allowance than \(\theta_{m+1}\) at \(u=\theta_m\) along this clock.

## Robust conditional noise on a nonflat prior in this chart

Now let U be a **specified earlier fine predictor**, not necessarily flat, with the same chart bound \(\epsilon\le c\sqrt u/H^2\). The actual input to the next step is its linkwise multiplication by the earlier independent central noise. In the axial gauge its principal logs are \(A_e+\eta_e+O(M\|A\|_\infty)\) with \(M=\max|\eta_e|\), on the small neighborhood. Gauge conjugation of the independent \(\eta_e\)'s preserves their common distribution. Conditional on this predecessor U, the linear noisy fluctuation is \(Y=\sum_e c_e\eta_e\), with \(c=w*I_L\) and \(\|c\|_1\le4L,\ \|c\|_2^2\asymp1/(L^2J^3)\).

The uniform deterministic expansion bounds the difference between the noisy predicted chord and \(\|\mathcal F(U)+Y\|\) by
\(C[H^4\epsilon^2+H^2M^2]\) on \(H^2\epsilon+HM\le c_0\). Indeed the extra log error times \(\|c\|_1\) is \(O(LMH\epsilon)\), absorbed by the displayed bound. Choose the chart constant and max-noise cutoff small enough for a prescribed fixed relative threshold margin. The [conditional sub-Gaussian linear tail and max-noise tail](2026-12-02-coherent-fine-flux-crosses-coarse-monitor.md) now give the quantitative two-sided test: if \(\|\mathcal F(U)\|\le (1-\nu)u\) or \(\|\mathcal F(U)\|\ge(1+\nu)u\), with \(\nu\in(0,1)\) fixed and the above chart bound with a sufficiently small \(c(\nu)\), the probability of a noisy prediction on the wrong side satisfies
\[
 \tau_m(u)\le C_\nu e^{-c_\nu\lambda u^2/\|c\|_2^2}
       +C_\nu(H+1)^4 e^{-c_\nu\lambda u/H^2}.
\]
This is a nonflat conditional statement, not a perturbation requiring the fine field to have vanishing circulation.

For finitely many disjoint padded fine boxes (so their noise edge sets are disjoint), let \(B_p(U)\) denote failure of the prior's chart or its upper circulation margin. A coarse-predictor all-bad event at u is bounded by
\[
  E_{\rm earlier\ predictor}\prod_p
      \big[{\bf1}_{B_p(U)}+\tau_m(u)\,{\bf1}_{B_p(U)^c}\big].
\]
Indeed on each good prior box, a bad prediction must trigger the explicitly local independent noise threshold event. This does not factor the expectation in the common earlier predictor, and it does not include the next output noise unless that term is added separately. It provides a particular gauge-invariant joint target at a chart size where the monitor is not doing the work. The source-only [Flat.Quorum](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG08/Flat/Entrance.lean#L11-L25) gives bounds and convergence of its linear kernels; it cannot simply be used as the joint law of these transported logs.

The transport convention, norm comparison, and conditional noise split were separately checked. The actual prior probability of the chart/circulation failures, their joint decay and the signed cover ratio remain unproved. No continuum decay or mass gap is claimed.
