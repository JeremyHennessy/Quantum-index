# A shared Gaussian field can pass the joint circulation-and-chart test

2026-12-02 UTC. Exact noncompact Maxwell comparator in four lattice dimensions. It tests the same weighted circulation and chart scales as the [calm-prior Wilson endpoint](2026-12-02-intrinsic-calm-chart-circulation.md), without pretending that the compact interacting law has this Gaussian bound.

## Quotient Gaussian and disjoint area supports

On a periodic four-dimensional lattice let d be the oriented edge-to-plaquette coboundary, with the real counting inner products. Take A on \((\ker d)^\perp\) with density proportional to \(\exp(-\beta\|dA\|_2^2/2)\), and three independent copies for the tangent colors. Gauge gradients and harmonic links are thus removed, not assigned spurious inverse eigenvalues. The curvature \(F=dA\) is Gaussian and
\[
 \operatorname{Cov}(F)=\beta^{-1}d(d^*d)^{-1}d^*
          =\beta^{-1}P_{\operatorname{im}d}
\]
in each color. This is an orthogonal projection, so every simultaneous finite family of curvature linear forms obeys the Gaussian norm bound in its own support Gram. It does not assert that disjoint patches of F are independent.

Let \(\zeta_p=w*\mathbf1_{\text{oriented }L\times L\text{ area}_p}\) be the smeared fine area 2-chain and \(C_p=\langle\zeta_p,F\rangle\) its three-color circulation. The exact discrete Stokes identity gives \(C_p=\langle d^*\zeta_p,A\rangle\), with \(d^*\zeta_p=w*I_L\), the actual flat predictor current. With \(a=u_L^{*J}\) as in [the pinned weight calculation](2026-12-02-flat-weighted-predictor-noise-cancellation.md), unaliased support gives
\[
 \|\zeta_p\|_2^2=\|a*b_L\|_2^4\|a\|_2^4\asymp J^{-2}.
\]
The individual Gaussian variance is of matching order \(1/(\beta J^2)\) if the torus resolves the relevant low momenta. In Fourier space the projection fraction for a (1,2) area at nonzero k is
\((|e^{ik_1}-1|^2+|e^{ik_2}-1|^2)/\sum_i |e^{ik_i}-1|^2\).
It is bounded below on a thick rectangular frequency band with all coordinates comparable to \(1/(L\sqrt J)\). The product Fourier weight there is bounded below by a constant times \(L^4\), and if \(n\ge C L\sqrt J\) the normalized number of band modes has order \(1/(L^4J^2)\). This checks a genuinely different noise scale from independent link tangents.

For M disjoint padded footprints, the area supports are disjoint, so a linear combination \(\sum_p g_p\zeta_p\) has squared norm at most \(C J^{-2}\sum_p |g_p|^2\). Shared F causes off-diagonal covariance, but the complete \(3M\)-dimensional circulation covariance still has operator norm \(\le v=C/(\beta J^2)\). The Gaussian squared-norm generating function at \(1/(4v)\) is at most \(2^{3M/2}\), even with singular covariance. Therefore
\[
 \Pr(\|C_p\|\ge u\ \text{for every }p)\le
 2^{3M/2}\exp[-M u^2/(4v)] .
\]

## Joint chart failures, mixed with circulation failures

On the noncompact comparator define a chart noise warning in a footprint to be \(\max_{q}\|F_q\|>\epsilon\), with q ranging over its \(O((H+1)^4)\) fine plaquettes. This is an additive curvature test, not itself a compact link logarithm. For each warning choose one such plaquette and one of the six signed color components above \(\epsilon/\sqrt3\). For each circulation failure instead choose one of six components above \(u/\sqrt3\). This gives one scalar linear probe per box, all on disjoint supports in the comparison. If the chosen 2-form probe r has norm at most \(B_r\) and exceeds \(t_r\), the joint Chernoff inequality follows by applying the projection bound to a weighted sum with weights \(\beta t_r/B_r^2\):
\[
 \Pr(\text{every chosen probe exceeds }t_r)
 \le \exp[-(\beta/2)\sum_r t_r^2/B_r^2].
\]
Use \(B_r=1\) for the chosen unit plaquette and \(B_r^2\le C/J^2\) for the area. Union over the type, location and component choices gives the same product estimate one would want under the common nonlinear prior:
\[
 \Pr(\text{chart warning or circulation failure in every box})
 \le \left[C(H+1)^4 e^{-c\beta\epsilon^2}
                  +6e^{-c\beta J^2u^2}\right]^M .
\]
Taking \(u\) comparable to \(\theta_m\), \(\epsilon\) a small multiple of \(\sqrt{\theta_m}/H_m^2\), and comparator \(\beta\) comparable to \(\widehat\beta_m\), the [actual clock inequalities](2026-12-02-actual-clock-flat-predictor-control.md) make this base tend to zero: \(\beta\epsilon^2\gtrsim \sqrt{\widehat\beta_m}\,\mathrm{monitor}(m)/H^4\) dominates \(\log(H+1)\), and \(\beta J^2u^2\gtrsim J^2\mathrm{monitor}(m)^2\).

## What a rigorous transfer would require

The Gaussian quotient comparison does not establish either probability in the constructed compact Wilson prior. One precise sufficient analogue would be small per-probe means and a tilted covariance bound of the form \(\operatorname{Var}_t(\sum g_r X_r)\le C\beta^{-1}\sum g_r^2B_r^2\) on actual disjoint chosen probes, uniformly up to the Chernoff tilt, plus controlled exceptional chart mass. For globally uniformly convex real densities on the same quotient, \(\nabla^2 V\ge c\beta d^*d\) would supply that centered bound by the [Brascamp–Lieb variance inequality](https://www.sciencedirect.com/science/article/pii/0022123676900045) applied after a linear tilt; integrating the log-partition second derivative gives the needed exponential moments. No such convexity is claimed for the compact, signed forced-sector description. A local relative probability/partition comparison with a loss at most exponential in the number of marked boxes could also preserve the bound; a per-volume normalization bound would not.

The [periodic flux fixture](2026-12-02-gaussian-shared-flux-fixture.mjs) checks four Fourier volumes and the covariance operator inequality for two disjoint translated areas, retaining the off-diagonal covariance. Internal independent review checked the quotient, scaling, and Gaussian bound. This massless quadratic comparator itself passes the flag/circulation screen, so even success transferring that screen would not independently prove a mass gap. Still needed: identify an actual positive normalized comparison for the marked probes, then link it to connected stopped trace and forced-cover control. No Wilson joint rate is established.
