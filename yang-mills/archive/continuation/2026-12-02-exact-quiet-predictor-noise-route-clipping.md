# Actual full-strength route noise admits a one-step curved clipping comparison

2026-12-02 UTC. This bounds two actual compact one-block outputs, conditional on a specified earlier nonflat predictor that has quiet coordinate routes. It does not need a simultaneous cap on each inherited noise. The unknown frequency of that prior condition and the accumulation at fixed physical output are not bounded.

## A route word sees a quaternion product, not a sum of worst-case link errors

Condition on a predicted link configuration Q at level j+1. The actual field at that level has \(U_e=W_eQ_e\) on positive links, with independent central \(W_e\) at rate \(\lambda=b_{\rm kernel}\beta(N,p,j+2)\), for \(N\ge j+2\). On a simple embedded route of K distinct links with either sign, the relative word \(U_\gamma Q_\gamma^{-1}\) is exactly an ordered product of K noises conjugated by deterministic prefixes of Q (on negative links use the inverse noise and transport it to the left of the inverse prediction). The conditional law is therefore the product of K independent copies of the central noise, independent of the predicted route values. The same fact holds for the clipped independent variables \(W^u_e=W_e\) below chord u and 1 otherwise.

Let \(P_k=W_1\cdots W_k\) in either of these product laws, and let \(r=E W\) denote its real scalar mean. Then \(0<r\le1\) for large \(\lambda\), \(1-r\le C/\lambda\), and \(M_k=r^{-k}P_k\) is a quaternion martingale. Its increments are \(r^{-k}P_{k-1}(W_k-r)\). Every real unit-direction projection of \(W_k-r\) is sub-Gaussian with moment-generating bound \(\exp(Ct^2/\lambda)\), from the [actual chord tail](2026-12-02-stopped-wilson-noise-and-flag-density.md). Indeed Jensen symmetrizes with an independent copy; the difference has a symmetric Gaussian-form tail by the triangle inequality to identity, and integrating its even moments and summing the cosh series gives the bound. Clipping to identity makes the distance-to-identity tail no larger. Multiplication by the prior unit \(P_{k-1}\) is an orthogonal transformation. For \(K\le c_0\lambda\), \(r^{-k}\) is uniformly bounded, so iterating the conditional moment-generating bound gives a Gaussian tail with variance proxy \(CK/\lambda\) in each coordinate of \(M_K-1\). Taking all four coordinates and both signs, and using \(|1-r^K|\le CK/\lambda\), gives
\[
 \Pr(\mathrm{chord}(P_K)>\rho)\le 8\exp[-c\lambda\rho^2/K]
\quad\text{if }CK/\lambda\le\rho/2
\]
after adjusting constants. The length-one and deterministic trivial route cases follow directly. This estimate uses concentration of the product itself, without asking that every link in it lie within a hard cap.

## Conditional relative bound for actual predictors at full noise strength

Place the target coarse face at stage j in its padded footprint of side \(H\asymp L(J+3)\). Suppose Q admits one fine gauge in which each required ordinary route, including the straight connectors, is within \(\delta/2\) of identity, for a fixed margin \(\delta\) chosen as in the [nonflat relative lemma](2026-12-02-nonflat-best-branch-relative-influence.md). All these paths are embedded coordinate routes, length at most \(CH\), numbering at most \(CH^8\) for the finitely many endpoint patches. Apply the preceding tail in the same gauge to U and \(U^u=W^uQ\). By a union bound, the event that both coupled inputs satisfy the \(\delta\) quiet-route chart has failure probability at most \(CH^8 e^{-c\lambda\delta^2/H}\) if \(CH/\lambda\) is sufficiently small compared to \(\delta\). Routes may share noises; no independence between route events is used.

For each fine edge, \( |U_e-U^u_e|=\mathrm{chord}(W_e){\bf1}_{\{\mathrm{chord}(W_e)>u\}}\). Its conditional \(L^2\) norm is at most \(C\lambda^{-1/2}e^{-c\lambda u^2}\) by the compact tail. Hence the sum of these distances over the footprint has \(L^2\) norm at most \(CH^4\lambda^{-1/2}e^{-c\lambda u^2}\). On the good event the relative estimate applies, and the immediate output noises (the next array, separate from W) can be coupled in the two centered gauges preserving their exact laws. Off the event, couple those kernels arbitrarily and use the uniform output trace/chord cap. This proves for either one output plaquette chord or normalized fundamental trace F,
\[
 \|F(U_{\rm out})-F(U^u_{\rm out})\|_{L^2\mid Q}
 \le
 C\frac{H^4}{L^{3/2}\sqrt{J\lambda}}e^{-c\lambda u^2}
 +C H^4 e^{-c\lambda\delta^2/H}.
\]
Both sides concern total-strength compact predictors. For U the conditional chain is exactly the actual one; for \(U^u\) only this one inherited noise law is changed. The bound is absolute on a four-link local observable, not relative on a physically normalized source. At the selected clock \(\lambda\ge c\widehat\beta_j\), \(H\) is polylogarithmic in \(\widehat\beta_j\), so the conditional bound tends to zero as j grows. This is a conditional nonlinear comparison on curved Q, not merely Taylor clipping or a whole-ancestry cap.

If Q is instead genuinely random, the identical calculation adds at most \(C\Pr(Q\text{ is outside the stated quiet chart})^{1/2}\) in unconditional \(L^2\), with the same tested coupling. The latter probability is **not bounded here** for the actual blocked prior. Moreover the one-step error can be too large after amplification over arbitrary ancestors or relative to a small normalized signal. The previous physical-perimeter counterexample remains binding; Maxwell, coherent non-Abelian curvature, gapless spectra, neutral transmission and hidden low states still provide no route from this local stability estimate to generation of a mass gap. The next needed advance is a weighted estimate on the actual exceptional curved input and on its propagation.

An independent internal review checked the conditional compact product martingale, paired branch-escape estimate and domain. The [route factor fixture](2026-12-02-conditional-route-noise-factor-fixture.mjs) passed 192 quaternion factorizations of both signs through length 24, with maximum residual below 2×10⁻¹⁴.
