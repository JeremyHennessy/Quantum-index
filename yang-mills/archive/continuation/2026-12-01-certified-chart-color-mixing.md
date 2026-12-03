# A dimension-free color-update gap within a certified Wilson bridge chart

This combines the [certified local chart](2026-12-01-bridge-chart-thermal-covariance.md) and the [finite-range resampling](2026-12-01-wilson-local-resampling-low-energy-stability.md). It is a bound on **auxiliary spatial updates with banks and exterior fixed**. It is not a gap for time evolution.

Freeze both banks and the exterior of a finite link region D. On a certified product of geodesic balls use its normalized Wilson bridge law \(\pi_{\rm ch}\), with exact potential V and \(2\beta I\le\mathrm{Hess}\,V\le21\beta I\). Partition the links of D into the same six colors (empty blocks are permitted). Let \(L_C=\Delta_C-\nabla_C V\cdot\nabla_C\) act only in block C, with Neumann faces; \(L=\sum_C L_C\). Write \(\Pi_C^{\rm ch}\) for the exact chart conditional mean given that block's exterior. The following is a variance estimate in the spirit of [random-scan Gibbs bounds under log-concavity](https://arxiv.org/abs/2410.00858), proved directly here on the product of spherical balls rather than applying a Euclidean entropy theorem.

## Block variance factorization

For \(-Lu=f-\pi_{\rm ch} f\), block integration by parts gives \(\Pi_C^{\rm ch} L_Cu=0\). Thus
\[
\operatorname{Var}_{\rm ch}(f)=
 \sum_C\langle f-\Pi_C^{\rm ch}f,-L_Cu\rangle
\le \left(\sum_C\|f-\Pi_C^{\rm ch}f\|_2^2\right)^{1/2}
 \left(\sum_C\|L_Cu\|_2^2\right)^{1/2}.
\]
Apply the integrated Neumann Bochner identity to each block with the other links frozen; then integrate the frozen links. The sum of block squared Hessians of u counts only diagonal-by-color blocks of its full Hessian. The Ricci terms and convex-face terms sum to exactly their full counterparts, since the geometry is a product. The block potential Hessians contribute at most \(21\beta\|\nabla u\|^2\), while the full coefficient is at least \(2\beta\|\nabla u\|^2\). All other full terms are nonnegative. Hence
\[
\sum_C\|L_Cu\|_2^2\le (21/2)\|Lu\|_2^2.
\]
The product boundary does not require corner regularity: as in the earlier [weighted Poisson argument](2026-12-01-bridge-chart-thermal-covariance.md), apply the identities to finite sums from the tensor Neumann core and pass in \(H^2\); each block operator converges in \(L^2\) and the face terms have ordinary \(H^1\) traces. Solve initially at fixed finite regulators by the variational Neumann inverse, then extend from smooth f by \(L^2\) density. Therefore
\[
\operatorname{Var}_{\rm ch}(f)
 \le (21/2)\sum_C\mathbb E_{\rm ch}\operatorname{Var}(f\mid X_{C^c}).
\]
The positive random-color projection average \(R_{\rm ch}=\tfrac16\sum_C\Pi_C^{\rm ch}\) contracts mean-zero norm by at most \(62/63\) per update, uniformly in chart size. No off-diagonal diagonal-dominance hypothesis on the Hessian is used.

## Comparison with the untruncated local auxiliary path

Let \(R_D\) be the same color update on D using its **original**, untruncated conditional law \(\pi_D\), and let \(m_D(f)=\mathbb E[f\mid G_-,G_+,X_{D^c}]\). Take a real bounded f with bound M. On passing certificates, couple a stationary \(\pi_D\) trajectory with a chart trajectory using the same color, and make their first states agree when the original starts inside the chart. The latter is stationary under the chart law if on failed coupling of the starting points it starts from an independent chart sample. From agreeing points inside the chart, the chart update is the original conditional update restricted to its active chart coordinates; couple identically whenever the original draw lies there. Thus disagreement up to step n is bounded by the original path visiting the discarded set at one of the n+1 times. The original local chain is stationary **conditionally** on the fixed banks and exterior, so this cost is at most \((n+1)\pi_D(\mathrm{discard})\); no independence between steps is used. Treat failed certificates as full discards.

More explicitly, on chart starts the conditional difference of the two n-step predictions is at most \(2M\) times the original exit probability. Its squared norm averaged under \(\pi_D\) is bounded by \(4M^2(n+1)\pi_D(\mathrm{discard})\) by Jensen and the union bound. Outside starts or failed certificates cost at most \(2M\) in the comparison with the original conditional mean. Finally \(|\pi_{\rm ch} f-\pi_D f|\le2M\pi_D(\mathrm{discard})\) on passing certificates. Using the [true-law discard bound](2026-12-01-bridge-chart-thermal-covariance.md) gives, in the actual augmented slice norm,
\[
\|R_D^n f-m_D(f)\|_2
 \le C M\left[(62/63)^n+\sqrt{(n+1)|D|e^{-c\beta}}\right].
\]
No all-good macroscopic event is used. When D contains the backwards dependency neighborhood of the mark for n color steps, the full-bank-fixed spatial update \(R^n f\) equals \(R_D^n f\) as an augmented observable. For fixed microscopic support, D can be a ball of radius n and volume \(O((1+n)^3)\). Taking n of order \(\beta\) gives a genuinely vanishing error (a polynomial in \(\beta\) times an exponential) by logarithmic tuning. The currently available small c need not pay any prescribed physical normalization.

This comparison controls conditional **interior** equilibration with the exterior frozen. The limit \(m_D(f)\) can still depend on that exterior and on both banks. It remains to bound the variation across exteriors conditioned on the same banks. The local gap of a chart does not supply a gap for the physical Wilson transfer.
