# Haar moment refresh remains viable for typical-scale bare multiplicities

**2026-11-30. Optimized conditional bound and a count estimate in the positive flat reference, not a bound on the signed Wilson response.**

The [bounded-degree moment calculation](2026-11-30-finite-degree-wilson-haar-moments.md) used a cap of angular width shrinking with the actual conditional tilt. Choosing a fixed larger cap pays degrees of order the bare coupling, not only sublinear degrees. The [flat path reference](2026-11-30-overlapping-seam-exact-loop-weight.md) also gives a direct bound on how often a horizontal seam edge exceeds that multiplicity scale.

## Optimize the cap for \(k\) comparable to the tilt

Use the same notation \(\nu_z,\mathcal V_k\) and \(u=1-t^2\). For any \(0<r<1\) the even density on \(u\le r\) is at least
\[
 (1+z)^{3/2}e^{-z(1-\sqrt{1-r})}/6 .
\]
Repeat the weighted integral estimate for \(P(rv)\) and use the exact Chebyshev extrapolation factor \(T_k(2/r-1)\le\exp(k\operatorname{arcosh}(2/r-1))\). For any nonnegative even polynomial \(F\) of degree at most \(2k\),
\[
 \nu_z(F)\ge \epsilon_{k,z}(r)\,\mathrm{Haar}(F),\qquad
 \epsilon_{k,z}(r)=
 \frac{r^{3/2}(1+z)^{3/2}}{72\pi(k+1)^3}
   \exp[-z(1-\sqrt{1-r})-k\,\operatorname{arcosh}(2/r-1)] .
\]
One can cap the displayed lower bound at 1/2 when forming the exact residual probability. The positivity-to-moment-mixture argument from the previous result applies. This is not a strengthening of the *density* minorant for unbounded degree.

At \(k/z=\rho\in(0,1/2)\) the exponential rate is optimized at \(r=2\rho\). Indeed with \(s=\sqrt{1-r}\), the exponent per unit z is \(1-s+2\rho\operatorname{artanh}s\), whose derivative changes from negative to positive at \(\sqrt{1-2\rho}\). Its value is
\[
 I(\rho)=1-\sqrt{1-2\rho}
   +\rho\log\!\frac{1+\sqrt{1-2\rho}}{1-\sqrt{1-2\rho}} .
\]
For applying this to **all** actual conditional axes and strengths \(0\le z\le6\beta\), fix r, replace z by \(6\beta\) only in the negative exponent, and bound the prefactor \((1+z)^{3/2}\) below by one. If an even link has degree at most \(1.2\beta\), then \(k\le0.6\beta,\ \rho=1/10,\ r=1/5\) suffice, allowing an integer rounding change of only O(1) in the exponent. The pinned bare slope in the [even-link note](2026-11-30-even-link-area-haar-refresh.md) gives the uniform lower moment-Haar floor
\[
 \epsilon\ge a^{\, (22/\pi^2) I(1/10)+o(1)},\qquad
 (22/\pi^2)I(1/10)\approx 0.878921<1 .
\]
Thus even multiplicity comparable to \(\beta\) can be compatible with many auxiliary Haar choices among a length-scale collection of order \(a^{-1}\) independent links. It is still essential that these choices admit a common algebraic surgery on the target term. The numeric comparison is strict: using cutoff \(1.5\beta\) instead produces exponent about 1.032535 with this bound and does not pay that candidate count.

## Count estimates for actual flat reference words

For fixed finite λ values let \(m_e\) be the multiplicity in the positive pairing measure. Its joint moment generating function is exactly a flat partition ratio with \(\lambda_e\mapsto\lambda_e e^{t_e}\); this follows directly from the \(\lambda_e^{m_e}/m_e!\) factors. Since \(\partial_{\lambda_e}\log Z_{\rm flat}=\langle q_x\cdot q_y\rangle_{\rm flat}\le1\),
\[
 \mathbb E_{\rm flat}\exp\!\left[\sum_e t_e m_e\right]
 \le \exp\!\left[\sum_e\lambda_e(e^{t_e}-1)\right],\qquad t_e\ge0 .
\]
This is a joint upper moment bound, not a claim of independence or stochastic domination of each conditional law. For any designated set S of old horizontal fresh-seam edges with \(\lambda_e\le\beta\), the chance every e∈S exceeds \(1.2\beta\) is at most \(e^{-I_P\beta |S|}\) by choosing \(t_e=\log1.2\), \(I_P=1.2\log1.2-0.2>0\). Among m designated edges the probability a fixed fraction \(\eta>0\) exceeds threshold is at most \(2^m e^{-I_P\beta\eta m}\) by a union bound. On an inner tangential link lying in a single face interior, its occurrences in the inner staple words are bounded by the corresponding unique horizontal seam edge multiplicity; reduction can remove pairs, not introduce further uses. An identical argument applies to exterior links only where the same uniqueness of the contributing horizontal edge has been verified.

Parity gives a more limited fact: the original flat multiplicity is even with probability
\[
 \tfrac12[1+Z_{\rm flat}(\lambda_e\mapsto-\lambda_e)/Z_{\rm flat}]\ge\tfrac12.
\]
The sign-flipped action is still real, so its full integral is positive. Backtrack reduction preserves parity. This does not provide concentration of many **actively used** even links (degree zero is included), or an actual marked surgery test. Above all, these are probabilities in the positive reference, not after signed holonomy reweighting.

Taken together, the count bound and optimized cap show that a length-scale surgery is consistent with a substantial, quantitatively natural degree regime for the reference sum. They do not show that the required even nontrivial geometry occurs, survives the singlet reduction, or is negligible relative to the signed calibrated denominator. No stronger physical trace rate or mass gap follows yet.
