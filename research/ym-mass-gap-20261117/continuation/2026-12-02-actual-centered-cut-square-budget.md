# Centered dense cut deformations accumulate by a square budget on the normalized smoothed trace

**2026-12-02 | Research only | Parent 8ad2bb789e41568ccb711ee0bd2d06ea77b68f34.** This strengthens the [finite adaptive deformation estimate](2026-12-02-actual-adaptive-cut-finite-deformation.md) from first to second order in the parameter. It is a source-normalized estimate on the true Wilson cut, allowing any number of centered deformations with a controlled total budget. It does not identify these deformations with the actual native blocking kernel.

Keep the conjugated unitary flow \(U_t\), actual balanced source \(h\), \(g=Q^{1/2}h=PG\), and active cut generator \(X\) with coefficients depending on its inactive cut links only. Write \(V=\sup\sum_e|A_e|^2\) and \(\mathsf b=C\beta V\), with \(C\) absolute. Then its skew generator \(\mathcal D\) obeys
\[
   \|\mathcal D^2 g\|\le C\mathsf b\|h\| .
\]
In particular the positivity-preserving contraction \(S_t=(U_t+U_{-t})/2\) satisfies \(\|S_tg-g\|\le C t^2\beta V\|h\|\). For any finite number \(m\) of fixed admissible cut flows, with their own active subsets and frozen-coordinate dependence,
\[
   \|S_{t_m}^{(m)}\cdots S_{t_1}^{(1)}g-g\|
    \le C\beta\sum_{j=1}^m t_j^2 V_j\,\|h\|.
\]
The directions need not commute. The same applies to a fixed sequence of centered random parameters (finite expected square), or to flows randomized using fixed seeds with pointwise conditional mean-zero directions given common inactive variables and an integrable uniform square budget per seed. For the latter, the first derivative is linear in the flow direction and averages to zero. This does not include arbitrarily history-selected operators biased by the previous coin outcomes.

## Actual weighted moments and the two operators

Split the full log weight as \(W=W_L+W_R+W_B\); put \(q_L=X(W_L+W_B/2)\), \(q_R\) its reflected counterpart. Given \(B\) they are iid, and \(Y=q_L+q_R=X W\). Write \(m_B=E[q_L|B]\), \(v_B=\operatorname{Var}(q_L|B)\). With \(\alpha=E[Xq_L|B]\),
\[
 X m_B=\alpha+v_B,\quad |Xq_L|,|\alpha|,|XY|\le \mathsf b,\quad
 \mathcal D=X+m_B .
\]
The bounds on second derivatives follow from the actual Wilson face incidence and the coefficient being fixed along the adaptive Haar flow. No regularity of curvature or rest of the exterior is needed. Since \(XG=0\), exact Haar integration by parts gives for integers \(k\ge1\)
\[
 E[|G|^2 Y^{2k}]
   =(2k-1)E[|G|^2 Y^{2k-2} XY]
   \le(2k-1)\mathsf b E[|G|^2Y^{2k-2}].
\]
Only \(k=1,2\) are used here.

Set \(T=X+2m_B\). Conditional differentiation of the left law uses relative score \(q_L-m_B\); consequently
\[
 Tg=E[G(q_L+m_B)\mid B],\qquad
 T^2g=E[G((q_L+m_B)^2+Xq_L+Xm_B)\mid B].
\]
For every fixed pair \(B,L\), \(E[Y\mid B,L]=q_L+m_B\) and \(\operatorname{Var}(Y\mid B,L)=v_B\). Thus each of \((q_L+m_B)^4,\ v_B^2,\ (q_L+m_B)^2 v_B\) is bounded above by \(E[Y^4|B,L]\). Conditional Jensen in the true left law and the preceding weighted moments give, with absolute constants,
\[
\begin{aligned}
 \|Tg\|&\le C\sqrt{\mathsf b}\|G\|,\qquad
 \|T^2g\|+\|(Xm_B)g\|\le C\mathsf b\|G\|,\\
 E[|Tg|^2 |Xm_B|]&\le C\mathsf b^2\|G\|^2 .
\end{aligned}
\]
For the final inequality use the mixed bound with \(v_B\) and the bound on \(\alpha\) with the first line. The weight \(|G|^2\) remains in the true strict left distribution; no two-point or coincident envelope for the unsmoothed normalized bare source is inserted.

## Recovering the square of the finite-deformation generator

Since \(\mathcal D\) is skew-adjoint in the cut probability space, the exact identity for \(T=\mathcal D+m_B\) is
\[
   \|T f\|^2=\|\mathcal D f\|^2+\|m_B f\|^2-E[|f|^2 X m_B].
\]
Apply with \(f=Tg\) and the above bounds to get \(\|m_B Tg\|\le C\mathsf b\|G\|\). Apply next to \(f=m_Bg\), observing \(T(m_Bg)=m_B Tg+(Xm_B)g\). The last term in the identity is bounded in absolute value by \(\|m_B^2g\|\|(Xm_B)g\|\). Hence \(x=\|m_B^2g\|\) satisfies \(x^2\le C\mathsf b^2\|G\|^2+C\mathsf b\|G\|x\), giving the same bound on \(x\). The equality
\[
   \mathcal D^2g=T^2g-2m_B Tg+(m_B^2-Xm_B)g
\]
proves the second-order claim. All computations can first be done for bounded \(G\); at each finite regulator the conditional formulas are smooth along active fibers, and extension to \(L^2\) follows by the displayed graph-norm bounds and closedness. Gauge equivariance may be imposed on the flows to keep the physical cut space invariant.

Unitarity makes the integral Taylor remainder at most \(t^2\|\mathcal D^2g\|/2\) in norm; the symmetric mean cancels the linear term. The product estimate telescopes with unmodified \(g\) at the right of each individual difference and contractions to the left. It therefore does not ask for uniform regularity of the repeatedly deformed cut function. For random seeds the same estimate follows by averaging, provided the directions for each step are frozen on its active-flow fibers and the declared means vanish as vector fields. Positive covariance or total-variation comparison of whole changed laws is not being asserted; the compensation is the same exact square-root Wilson marginal as before.

## Effect and remaining gap

A cut with order \(a^{-3}\) simultaneously rotated links of size \(O(a^2)\) has \(V=O(a)\). On the logarithmic clock, centered bounded flows at such scales can accumulate as long as the sum of their squared budgets, multiplied by \(\beta\), tends to zero. This is a quantitative no-count-loss result for a fixed physical cut deformation problem, retaining the complete separated native-source norm. It proves neither that the actual native perturbations admit this decomposition nor that the original source stays in the smoothed class. For the unsmoothed source an additional loss of at most \(2\langle h,(1-Q)h\rangle^{1/2}\) must still be paid to use this approximation. The correlated neutral conditional means and the direct positive physical-difference trace term are open, so neither fixed-distance decay, the first missing moment, nor a mass gap follows. The comparison is compatible with Maxwell and full-volume precision countercontrols because it uses specific conditional scores and physical source norms rather than global law proximity.

Independent internal review checked the fourth moments, conditional weighted products, skew identity, and accumulated contraction including the restriction on adaptive operator selection. [175 compact-model checks](2026-12-02-verify-centered-cut-square-budget.mjs) exercise the second generator and centered shifts, not actual continuum simulations.
