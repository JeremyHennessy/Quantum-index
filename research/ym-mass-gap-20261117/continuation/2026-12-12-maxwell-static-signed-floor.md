# A signed static Maxwell floor that survives the original thermal average

December 12, 2026 UTC · Track A C/D1 negative control · exact base 0f503b68a4e7b2e3144cb4880ed59c40e58d2ac0. This is a free comparator, not a claim about the actual compact non-Abelian Gibbs law.

**Result.** For a precise massless transverse Maxwell comparator, the connected, undifferenced **static** covariance of a real linear combination of the Wick-ordered squared electric and magnetic curvatures has a positive \(B^{-2}d^{-6}\) term at any finite period B. No nonzero choice of opposing signs in those two rotational scalar squares cancels it. For the opposite-sign combination the entire thermal series is explicit, and cooling the susceptibility \(B\) times the averaged covariance gives \(2/(\pi^3d^7)\). Thus bounded short-clock changes or the signed cancellation of high-frequency terms cannot by themselves close the original static obligation. This is a quantitative test for the Wilson strategy, not another reformulation of its desired inverse moment.

## 1. Exact curvature comparison, original time period

Use unit-speed, unit-amplitude Euclidean free Maxwell on \(\mathbb R^3\times S_B^1\), with the harmless constant gauge modes omitted. Equivalently start with independent free photon potentials in a covariant Gaussian gauge and take only gauge-invariant curls. For \(\nu_n=2\pi n/B\), \(m_n=|\nu_n|\), the scalar noncoincident spatial kernel at that mode is \(g_n(d)=e^{-m_nd}/(4\pi d)\), by inversion of \(-\Delta+m_n^2\) on \(\mathbb R^3\). The original correlation expands with factor \(1/B\) per kernel. Pure longitudinal gauge terms cancel from \(F_{\mu\nu}\) before any contraction.

Let \(E_i=F_{0i}\), \(B_i=\frac12\epsilon_{ijk}F_{jk}\), and
\[
 S_{\alpha,\beta}=\alpha\sum_i :E_i^2: +\beta\sum_i:B_i^2: ,
 \qquad
 W_{\alpha,\beta}(d)=
  \operatorname{Cov}\left(B^{-1}\int_0^B S_{\alpha,\beta}(0,\tau)\,d\tau,\,
                          B^{-1}\int_0^B S_{\alpha,\beta}(d\mathbf e_3,\tau)\,d\tau\right).
\]
We only use the separated covariance, defined through the Wick cross contractions or equivalently by smoothing, taking \(d>0\) fixed, and removing coincident self terms. No claim of existence of unsmeared individual random Wick squares as finite-variance random variables at a point is required. The signs refer to the two Euclidean square conventions as written. This is not the conformal stress trace of Maxwell, which vanishes in flat spacetime, and not a substitution for the frozen non-Abelian trace.

## 2. Both signs and the full zero-time harmonic

At separation \(d\mathbf e_3\), set \(x=m_n d\). The electric block is \(m_n^2 g_n I-\operatorname{Hess} g_n\). The magnetic block equals its negative at \(d>0\), by the Yukawa equation, with the spatial contact term excluded by the fixed separation. The mixed block is the antisymmetric curl matrix of \(i\nu_n\nabla g_n\), up to an irrelevant overall sign. Dividing by \(g_n/d^2\), the electric block has eigenvalues \(x^2+x+1,x^2+x+1,-2(x+1)\). Consequently the squared Frobenius norms in these units are
\[
 D(x)=2(x^2+x+1)^2+4(x+1)^2,\qquad
 M(x)=2x^2(x+1)^2
\]
for either pure block and either mixed block respectively. Since the fields are real, the paired frequency in the temporal average is \(-n\); mixed blocks contribute their **absolute squared** coefficients, with the sign \(2\alpha\beta\) from the observable, not from an unpaired imaginary field coefficient. Wick's two cross pairings and the true double time averaging therefore give
\[
 W_{\alpha,\beta}(d)
 =\frac{2}{B^2}\sum_{n\in\mathbb Z}\frac{g_n(d)^2}{d^4}
   \big[(\alpha^2+\beta^2)D(x)+2\alpha\beta M(x)\big].
 \tag{1}
\]
At nonzero d all sums converge absolutely. \(D(x)-M(x)=8x^2+12x+6>0\), so each bracket is nonnegative and strictly positive for any nonzero pair. In particular at n=0, the static electric and magnetic mixed block vanishes while both pure gradients remain. Thus
\[
 W_{\alpha,\beta}(d)\ge \frac{3(\alpha^2+\beta^2)}{4\pi^2 B^2 d^6}.
 \tag{2}
\]
This lower term is exact; no local real sign rotation of the two squares at fixed \(\alpha^2+\beta^2\) makes it vanish. For the opposing signs \((\alpha,\beta)=(-1,1)\) the leading quartic and cubic powers of the *nonzero-mode* tensor cancel, but their cancellation does not touch (2).

## 3. Explicit fixed-period to cooling crossover

For \(S_{-1,1}\), (1) becomes
\[
 W_{-1,1}(d)=
 \frac1{\pi^2 B^2d^6}\sum_{n\in\mathbb Z}(2x_n^2+3x_n+3/2)e^{-2x_n},
 \qquad x_n=2\pi |n|d/B .
\]
If \(s=2\pi d/B\), the sum is \(3/2+O((1+s)^2e^{-2s})\) for \(s\ge1\). At fixed B large spatial separation therefore has a strictly positive leading power \(3/(2\pi^2 B^2 d^6)\) even though the nonzero individual modes are exponentially screened. Conversely for \(B\to\infty\) at fixed d, \(\int_0^\infty(2x^2+3x+3/2)e^{-2x}dx=2\), and the Riemann sum gives \(B\, W_{-1,1}(d)\to2/(\pi^3 d^7)\). These orders of observation are different; a length proportional to B or a prefactor vanishing with B is not a vacuum mass scale.

This comparison is deliberately undifferenced: the actual [spatial Wilson dipole theorem](2026-12-12-wilson-static-spatial-dipole.md) pays only a difference, and the [exact short-clock invariance](2026-12-12-wilson-static-short-clock.md) explains why another unit-mass local time shaping cannot change the far static result. A physically substantive Wilson mechanism must rule out this kind of nonzero collective contribution in its own actual source, or give a genuinely stronger bound stable in the original order of cooling and refinement. The comparator neither proves the same power law in Wilson nor states that no Wilson mass gap exists.

[Structural fixtures](verify-maxwell-static-signed-floor.mjs): 77 signed tensor polynomial checks, 11 finite-period geometric-series comparisons and three independent cooling-scale checks. Internal comparator only, no novelty or external review claim.
