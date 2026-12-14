# Original-period Wilson scalar improvement: a sharp near-null debit

December 14, 2026 UTC · Track A D1/C · exact base ab82995026ed429272f43f27bfae2866bca46d66. No action change, continuum identification or mass-gap claim.

**Result.** On the actual finite-regulator positive compact Wilson transfer, a centered local scalar improvement of fixed radius \(M\) has the physical multiplier \(s=\omega^2-|k|^2\) up to \(O(a^{2M})\) on bounded bands, with all common hot states retained. The exact same-law inverse-\(5/2\) price of that substitution is controlled if the improvement scalar has cumulative shell weight \(O(\eta^\alpha)\), \(\alpha>1/2\). With \(1/2<\alpha<5/2\), the crossover is \(\eta\asymp a^{4M/(5/2-\alpha)}\). This can arbitrarily reduce a clock-comparison error **after** paying the scalar-shell hypothesis; no order erases a true null form factor, nor removes the fixed-mesh obstruction. A conserved, vacuum-gapped exact control shows why.

## 1. A multiplier for the actual source, not a free frequency model

Use the strictly positive actual compact Wilson transfer on the gauge-invariant physical space, with its own \(H=-a_0^{-1}\log(T/\lambda_0)\), spatial momenta and normalized Gibbs weights at the original period \(B\). Use any admissible centered local scalar operator \(A\) on the same transfer and with whatever normalization the proposed improvement needs; coefficients of \(A\) may not be thrown away in its estimates. Positive spectral tests use the positive-kernel endpoint (or the same midpoint) weights for **both** sources. Write \(\omega=E_j-E_i>0\) for the actual transition difference. Work on a bounded physical \((\omega,k)\) band with \(0<k_0\le|k|\le k_1\), so \(s\) is a well-conditioned coordinate on its timelike strip. No particle, electric, quasienergy or lower-state cutoff is made.

For the Euclidean centered second difference \(\mathcal D_\mu\) of the actual translated mark, use time translations of the same source within the original period with the chosen contact clearance increased by the finite stencil radius. Precisely, one may define the translated matrix elements on bounded Bohr bands first; a separated-time correlation represents these when both enlarged source collars are disjoint. The time multiplier of \(a_0^2\mathcal D_0\) is \(z_0=2\cosh(a_0\omega)-2\); the spatial \(a_i^2\mathcal D_i\) multipliers are \(z_i=2\cos(a_i k_i)-2\). These are literal translations, so they act on each actual physical pair without changing spectral weights or energies. In particular this is not a change to an improved lattice **action**, for which reflection positivity would require a separate proof.

Let
\[
 p_M(z)=\sum_{j=1}^M \frac{2(-1)^{j-1} z^j}{j^2\binom{2j}{j}},\qquad
 D_{a,M}=\sum_{\mu=0}^3 a_\mu^{-2}p_M(a_\mu^2\mathcal D_\mu).
\]
The coefficients follow by expanding \(4\operatorname{asinh}^2(\sqrt z/2)\) at zero; equivalently solve the coefficient recurrence \(c_1=1,\ c_{j+1}=-j^2c_j/[(2j+2)(2j+1)]\), obtained by differentiating the corresponding squared arcsine. The analytic function is single-valued through \(z=0\) and on the small real negative interval as the negative of the corresponding squared arcsine. Its exact values at the four symbols are \((a_0\omega)^2,-(a_i k_i)^2\) for sufficiently fine mesh in the given band. Taylor's remainder on a fixed disc strictly inside \(|z|<4\) gives
\[
 \widetilde s_{a,M}:=\sum_\mu a_\mu^{-2}p_M(z_\mu)
 =s+e_{a,M},\qquad \sup|e_{a,M}|\le C_{M,\mathrm{band}}a^{2M},
 \quad a=\max_\mu a_\mu.
\]
Thus even full hot Wick or non-Wick weights see the same stated multiplier. Locality is a finite radius \(M\) in steps, independent of box/period; volumetric and thermal uniformity of the proposed \(A\) is a separate requirement. The original transfer is the input furnished by [Lüscher's transfer construction](https://bib-pubdb1.desy.de/record/396349); only the source is differenced.

## 2. What this comparison costs, including at a moving lower cutoff

Use the positive joint actual transfer measure of \(A\), \(\mu_A\), integrated over the fixed annulus with the prescribed common nonnegative momentum/clearance weighting. Push it to \(s\) on the positive side. Suppose
\[
       \mu_A(0<s\le u)\le C_A u^\alpha \quad(0<u\le s_0)
\]
uniformly in the regulators/order one intends. This is an explicit hypothesis on the normalized operator \(A\) at the **original** Gibbs law, not on the stress mark or a Ward bound; it includes both common energies. An atom at \(s=0\) is not included or bounded. For \(\eta\le s\le s_0\), regard the pair amplitudes weighted by \(s^{-5/2}\) as one Hilbert norm \(N_\eta\). For \(1/2<\alpha<5/2\), exact multiplication and dyadic summation give
\[
 N_\eta(D_{a,M}A)^2
 \le C C_A\left(\frac{s_0^{\alpha-1/2}}{1-2^{-(\alpha-1/2)}}
 +C_{M,\mathrm{band}}^2\,\frac{a^{4M}\eta^{\alpha-5/2}}{1-2^{-(5/2-\alpha)}}\right).
\]
For the first term use the \(s^2\) factor, then descending dyadic shells; for the second sum ascending shells from \(\eta\) bounded by \(s^{-5/2}\). On a shell adjoining \(s_0\) simply cap the cumulative estimate at \(s_0\). Cross terms require no sign guess: triangle inequality for the *amplitudes* proves \(|N_\eta(S+D_{a,M}A)-N_\eta(S)|\le N_\eta(D_{a,M}A)\) even when \(S\) and \(A\) are fully correlated. At continuum the condition suffices for a finite improvement norm, so a divergence of the actual absolute norm cannot be cured by this class of correction. At finite mesh the error norm tends to zero along \(\eta/a^{4M/(5/2-\alpha)}\to\infty\), or by refining first at fixed \(\eta\). At \(\alpha=1/2\) the exact positive density proportional to \(s^{-1/2}\) already makes the continuum improvement logarithmically divergent. A total thermal norm bound, absolute clipping error or UV regularity is not the claimed cumulative condition.

## 3. Sharp adverse tests and what can actually change a null trace

For equal mesh, expansion at fixed physical \(k\ne0,\ \omega=|k|\) gives the leading discrepancy
\[
 -c_{M+1}a^{2M}\left(|k|^{2M+2}+(-1)^{M+1}\sum_{i=1}^3 k_i^{2M+2}\right).
\]
On a compact patch with at least two components bounded away from zero the bracket is nonzero for either parity of \(M\); the time and space shifts do not miraculously cancel. It remains comparable at \(0<s\ll a^{2M}\). Apply this finite-difference readout to the actual finite-period mixed scalar \(A=:\phi_1\phi_2:\) of the [distinct-mass gapped-vacuum control](2026-12-13-conserved-stress-timelike-thermal-shell.md). Its light-in/heavy-out form factor is a nonzero constant with the ordinary \(1/\sqrt{2E}\) factors assigned to measure. The same coarea and complete Bose weights in that control give a continuous strictly positive \(ds\,d^3k\) density down to \(s=0^+\) at each fixed \(B\). Hence the added improvement alone has weighted mass \(\gtrsim_B a^{4M}\eta^{-3/2}\) on \([\eta,2\eta]\) when \(\eta\ll a^{2M}\). This establishes the stated crossover for a real \(\alpha=1\) observable, not just a loose triangle bound. At \(M=1\) its scaling agrees with, but is a different mechanism from, the previously observed Maxwell curvature-square floor. The test retains the original time clock and all common thermal states, with a vacuum gap; it is not evidence of a positive timelike floor in interacting Wilson at native coupling.

There is also an exact obstruction independent of the clock artifact. For two distinct massive scalar one-particle legs \(p,p'\), use \(q=p'-p,\ P=p'+p,\ \Delta=m_2^2-m_1^2\), \(q^2=s\), \(q\cdot P=\Delta\). A regular local polynomial Lorentz-covariant symmetric conserved matrix element can be written as a linear combination of \(PP,\ Pq+qP,\ qq,\ \eta\). Current conservation imposes \(A_0\Delta+B_0s=0\), \(B_0\Delta+C_0s+D_0=0\) on the four scalar coefficients. Therefore its exact polynomial normal form is
\[
 t(s)\big[sPP-\Delta(Pq+qP)+\Delta^2\eta\big] +
 u(s)\big[qq-s\eta\big].
\]
Its trace at \(s=0\) is \(2\Delta^2 t(0)\). A regular scalar Callan–Coleman–Jackiw-type improvement [original paper](https://doi.org/10.1016/0003-4916(70)90394-5) changes \(u\), not \(t(0)\), and cannot remove an existing nonzero null trace. The previous conserved tensor improvement has a nonzero coefficient of the first tensor, consistent with its exact nonzero null vertex. With finite positive thermal coarea density, a regular polynomial trace has finite inverse-\(5/2\) weight in this channel **iff** its constant term vanishes: then its square is \(O(s^2)\). There is no assumption that all admissible stress improvements are scalar, or that Wilson interacting form factors are polynomial. Contact and plateau subtraction still cannot change positive nonstatic transitions in the tube.

**Decision.** The higher-order stencil is useful only to pay a **comparison** or already paid scalar improvement, separately from the absolute interacting marked source. No comparison of this form makes the unchanged normalized Wilson stress small or resolves correlated exterior means. A finite inverse moment would still not establish a threshold. The controlled next step is to resolve the complete non-improvement trace form factor/neutral weight in the same original law (or obtain an actual finite-period shell budget that justifies a desired subtraction), rather than further tuning clock order or interpreting unweighted source convergence as the missing moment. Both the gapless Maxwell and gapped extensive hot controls survive; source-specific estimates are necessary.

[Independent arithmetic and clock controls](verify-wilson-scalar-improvement-infrared-debit-2026-12-14.mjs) check 24 exact modular coefficient recurrences, 96 physical clock and 96 asymptotic defect checks, 288 independent translate sums, and 75 diagonal-cutoff identities. Internal checks do not establish the hypothesis or continuum mass gap.
