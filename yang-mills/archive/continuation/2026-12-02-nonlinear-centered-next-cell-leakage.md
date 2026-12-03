# The nonlinear centered predictor remainder also has a next-cell fluctuation bound

2026-12-02 UTC. A one-step compact result for matched independent noise replacements on a specified earlier curved predictor. It separates systematic coherent leakage from fluctuations rather than multiplying all absolute route errors.

Fix the full earlier predictor Q and a common quiet gauge chosen before drawing inherited noises. Use independent edgewise maximal pairs of the [moment-matched central laws](2026-12-02-quiet-analytic-predictor-growing-moment-match.md), mismatch probability \(d\), and common independent local site/bond tag seeds. For the two fields U and \(\widetilde U\), use their actual output predictors in their separate weighted frame gauges, denoted \(Q'_b,\widetilde Q'_b\); if a weighted frame mean vanishes off-chart choose the identity representative of that vertex gauge. This convention is measurable and local. Both resulting predictors are unit and identical whenever the full local coupled inputs and seeds are identical. This is a paired coordinate convention, not a gauge-invariant observable asserted to be unchanged by arbitrary re-gauging.

Let \(\Delta_e=U_e-\widetilde U_e\) and use the direct straight incidence A of the [physical-step estimate](2026-12-02-next-cell-direct-coherent-leakage.md). For a positive coarse bond set
\[
 R_b=Q'_b-\widetilde Q'_b-\operatorname{Im}(A\Delta)_b.
\]
At quiet common inputs within radius \(\delta\), the weighted frame and direct transport inequalities, together with the derivative of quaternion normalization at 1, give
\[
 |R_b|\le C\delta\sum_e c_{b,e}|\Delta_e|,\qquad
 \sum_e c_{b,e}^2\le C/(L^2\sqrt J),\quad
 \sum_e c_{b,e}\le CH .
\]
Here one may take the sum of the deterministic route congestion and direct-incidence weights in the [individual-edge bound](2026-12-02-nonlinear-quiet-weighted-edge-influence.md). The normalization-error estimate uses the near-identity derivative, not an expansion in the full noise strength. The constants are uniform on the specified quiet charts.

Let S be paired escape of either inherited field from these charts and C the event of at least one actual mismatch in that bond's deterministic footprint. Off the quiet pair, \(|R_b|\le C L\,{\bf1}_C\), because the quaternion predictor difference is at most two, A has row sum L, and both terms vanish if all coupled local data match. Conditional on Q, independent pairs and \(|\Delta_e|\le2{\bf1}_{\text{edge mismatch}}\) yield
\[
 E[|R_b|^2\mid Q]
 \le C\delta^2\big[d/(L^2\sqrt J)+d^2 H^2\big]
              +C L^2\Pr(S\cap C\mid Q).
\]
The [paired chart estimate](2026-12-02-matched-compact-conditional-mean-weighted-remainder.md) prices the last probability by \(CH^4e^{-c\lambda\delta^2}+CH^{12}d\,e^{-c\lambda\delta^2/H}\) when Q has the required strict quiet margin. The good-pair upper uses unconditional moments only, not false conditional independence after restricting to the quiet pair.

## Centered nonlinear leakage is suppressed by spatial averaging

Given Q, each \(R_b\), including off-chart choices, is determined by its own actual paired fine-link and local tag seeds within \(O(J+5)\) coarse units. Two sufficiently distant such footprints use disjoint independent seeds. Thus the conditional centered covariance of \(R_b\) with other bonds has at most \(C(J+5)^4\) potential nonzero entries per row. For the next-cell position projection \(P_M\) on complete aligned \(M^4\) coarse cells and each direction,
\[
 E\|P_M(R-E[R\mid Q])\|_{\ell^2}^2
 \le C\min\{1,(J+5)^4/M^4\}\sum_b E[|R_b-E[R_b\mid Q]|^2\mid Q].
\]
All expectations on this display are conditional on Q. To see it, the matrix entries of \(P_M\) are \(M^{-4}\) inside a cell, and the sum of the remaining covariance magnitudes is bounded using Cauchy–Schwarz and bounded row degree. Projection contraction gives the alternative factor one. Multiplying by the physical coarse area factor in the squared link norm preserves this improvement. It is the **nonlinear predictor remainder**, not only direct path transport, whose centered leakage is suppressed on this coupled input.

The coherent conditional mean must be budgeted separately. Fundamental moment matching gives \(E\operatorname{Im}(A\Delta)=0\). The weighted-centered quaternion bond is analytic componentwise on the fixed quiet chart (weighted recentering adds only a nonvanishing normalized mean), bounded everywhere in the local convention, and identical on matched inputs. The same growing-moment polynomial and paired exception argument used for a scalar trace therefore bounds \(|E[R_b\mid Q]|\) by \(CH^{12}d e^{-cK}+CH^4 e^{-c'\lambda\delta^2}\), with \(K\le c_*\lambda/H\) and the earlier moment limit. This systematic term can be coherent across the entire cell; it does not get \(M^{-4}\).

These are joint actual one-step estimates conditioned on a specified curved Q. After earlier blocking the paired differences can be correlated, the gauge can adapt to the same noise, and the moment-match cancellation and covariance row estimate no longer follow automatically. The physical normalized stress, masked/forced sources and long-distance spatial bound remain open. The variance suppression is also compatible with a massless or neutral surviving channel. Independent internal review checked the fixed-gauge locality, paired escape, diagonal mismatch moments and coherent-mean distinction.

The [fixture](2026-12-02-transfer-commutator-and-coherent-range-fixture.mjs) also checks centered finite-range cell projection in a finite local analogue. Together the independent fixtures passed 153 exact checks.
