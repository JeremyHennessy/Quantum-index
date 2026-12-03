# The selected Wilson clock is sufficient for the growing flat-predictor control

2026-12-02 UTC. Actual pinned numerical schedule inequalities close the nonlinear error in the *conditional flat-prior noise control*, even as its patch grows. This does not show that the actual prior is typically flat or that the renormalized trace decays.

## The decisive bound is already bought by the actual Run

Work on the specific Run selected by [ConstructionRun](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Independent/ConstructionRun.lean#L12-L32), not a newly delayed witness. Although the generic EventuallyPaid parameter is taken to be True there, the same theorem attaches the actual [native component recipe](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Integration/ActualRunNativeComponentRecipe.lean#L56-L79). In particular it retains StagePaid for [NativeComponentRecipe.post](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Integration/NativeComponentRecipe.lean#L67-L79) at the actual already selected lengths. StagePaid means \(F(J(m+1))\le\widehat\beta_m\) at every step, by [its definition](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Integration/NativePostLengthPayment.lean#L18-L34).

Set \(L_m=\mathrm{block}(m)\) and \(J_m^+=J(m+1)\). The post amount is at least Yamen.shade. The actual patch itself witnesses the non-default branch of shade, since factor at \(J_m^+\) equals \(L_m\). [Yamen.hatch and stamped](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG08/Yamen/Penny.lean#L14-L29) give, using [the exact actual-patch read](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG08/Yamen/Penny.lean#L48-L64),
\[
  L_m\le \mathrm{stamp}(\mathrm{stone}(m))\le \log\widehat\beta_m .
\]
It is enough to use the length field of Posts; no estimate of the other native bills is required. The bound is far stronger than \(L_m\le\widehat\beta_m\).

Also [Calendar.Fits.logCost](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/History.lean#L97-L118) gives \(\log L_m\ge c(J_m^+)^2\) with an absolute c>0: the relevant log numerator is at least \(\log2\), since columns≥1, all other summands are nonnegative, and the stage width is positive. In particular \(L_m\to\infty\) and \(J_m^+=O(\sqrt{\log L_m})\). Thus \(H_m=(2(J_m^++3)+1)L_m\) grows at most polynomially in L. The native fitsPatch margin leaves enough room to embed this box without aliasing. The [actual band](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/History.lean#L213-L227) and monotonicity of the hatted coupling give, for earlier-block noise feeding this patch,
\[
   \lambda=b\beta(N,p,m+2)\ \ge \tfrac b2\widehat\beta_{m+2}
      \ \ge \tfrac b2\widehat\beta_m \ \ge \tfrac b2e^{L_m},
   \qquad N\ge m+2.
\]
This dominates every fixed power of H, L and J as m grows, uniformly in the still-finer cutoff and period. The positive b is fixed as the kernel penalty, not confused with the reference coupling. These consequences hold on the already selected schedule, without modifying any code.

## Growing-patch conditional flat limit, including the nonlinear remainder

Fix the earlier predicted fine field to a flat field gauge-equivalent to identity throughout the embedded padded box. This is a conditional kernel benchmark; no positive probability of an exactly flat random predictor is presumed. There are \(n\le C(H+1)^4\) independent actual SU(2) noises in the box. Write \(W_e=\exp\eta_e\) with the principal imaginary log (the exceptional antipode has noise measure zero), and \(M=\max_e|\eta_e|\). From price \(1-\cos|\eta|\), compact Haar, and \(Z(\lambda)\asymp(1+\lambda)^{-3/2}\), uniformly for λ≥1,
\[
 \Pr(|\eta_e|>u)\le C e^{-c\lambda u^2},
 \qquad E M^4\le C\lambda^{-2}\log^2(2+n).
\]
The second follows by integrating the union-tail bound split at \(u^2\asymp\log(2+n)/\lambda\). The first follows, e.g., by splitting the exponential at λ/2, and \(1-\cos u\ge 2u^2/\pi^2\) for \(0\le u\le\pi\).

On \(HM\le\delta_*\) for a small **fixed** \(\delta_*>0\), positive kernel cuts and the deterministic [frame bound](2026-12-02-actual-block-predictor-fine-witness.md) admit both minimizing branches. The uniform algebra from [the flat linear proof](2026-12-02-flat-weighted-predictor-noise-cancellation.md) then gives
\[
 \big|\mathrm{chord}(Q_p)-|Y|\big|\le C H^2 M^2,\qquad
 Y=\sum_e c_e\eta_e,\quad c=w*I_L .
\]
This follows from the logarithmic estimate and the chord's cubic error at identity. Its constant is a product-expansion constant, not the fixed-patch implicit-function radius. On the complement bound the difference by \(2+4\pi L\), using \(\|c\|_1\le4L\), and its probability by \(Cn e^{-c\lambda/H^2}\). Consequently, uniformly,
\[
 \|\mathrm{chord}(Q_p)-|Y|\|_2
 \le C H^2\log(2+n)/\lambda
      +C(1+L)\sqrt n\, e^{-c\lambda/H^2}.
\]
The independent noises have isotropic centered logarithms, with one-coordinate variance \(v_\lambda\) satisfying \(\lambda v_\lambda\to1\) by the single-link Laplace limit. Hence \(E|Y|^2=3v_\lambda\|c\|_2^2\) with \(\|c\|_2^2\asymp 1/(L^2J^3)\). Dividing the error by this linear RMS, the first relative term is \(O(H^2 L J^{3/2}\log(2+n)/\sqrt\lambda)\), and both relative terms tend to zero on the **actual schedule** above. Thus the joint growing-patch limit is rigorously
\[
 \frac{\lambda\,E_{\rm earlier\ flat}[\mathrm{chord}(Q_p)^2]}
      {\|w*I_L\|_2^2}\ \longrightarrow\ 3.
\]
This is stronger than the previous fixed-L,J limit. It controls the full predicted chord in this conditional experiment, not merely its isolated quadratic coefficient.

As a direct consequence the conditional probability that the predictor exceeds \(\theta_m\) (or a fixed positive fraction of it) is
\(O([bL_m^2 (J_m^+)^3 \mathrm{monitor}(m)^2]^{-1})\) by Markov, since \(\theta_m^2=\mathrm{monitor}(m)^2/\widehat\beta_m\). This is prior to the additive output noise of the next step. It is not a Wilson coarse-flag probability averaged over its true nonflat earlier field.

## What remains

The actual clock is no longer the unresolved issue for this *particular flat benchmark*. This check used the pinned construction source and independently verified analytic estimates, not a Lean rebuild. The genuinely missing input is a typical nonflat prior control strong enough to compare its normalized predictor to this flat-noise behavior, including long neutral sheets and forced-cover ratios. Increasing m in this benchmark is a UV stage limit, not an expanding physical-separation limit. Neither normalized trace decay nor a mass gap follows.
