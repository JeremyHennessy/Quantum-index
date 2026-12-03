# Bounded SU(2) heat-bath compensation isolates pure staple mismatch

**2026-12-01. Exact actual-law local calculation. It constructs a new observable, not an identity replacing the pinned density.**

The [squared-defect contact subtraction](2026-12-01-contact-subtraction-staple-alignment.md) leaves lower-order mixing in the conditional mean. For a fixed-degree polynomial one can cancel that mixing without dividing by small Bessel coefficients. This gives explicitly controlled comparison probes for any future test of the separated alignment channel.

## A uniformly bounded scaled inverse

Use the exterior one-link heat bath \(U\sim e^{\lambda n\cdot U}dU\) on \(S^3\), \(\lambda=\beta|\sum_p q_p|\) where \(q_p\) are its incident unit staples. Let \(h_p=U\cdot q_p,\ c_p=n\cdot q_p\), and \(r_j(\lambda)=I_{j+1}(\lambda)/I_1(\lambda)\), \(r_0=1\). The exact heat-bath identity on a character is \(\mathbb E[\chi_j(h_p)\mid\mathrm{ext}]=r_j\chi_j(c_p)\). The same factor acts on each matrix coefficient of that spin, evaluated at \(n\), by convolution. The ratios are ordered \(1=r_0>r_1>\cdots>0\) for positive finite \(\lambda\): each adjacent Bessel ratio is below one by the differential equation in the [cube calculation](2026-12-01-wilson-cube-balanced-signed-response.md) and its zero endpoint behavior.

For \(P(h)=(1-h)^q=\sum_{j=0}^q b_j\chi_j(h)\) define the exterior-adapted probe
\[
 \widetilde P_\lambda(h)
   =\sum_{j=0}^q b_j\,\frac{r_q(\lambda)}{r_j(\lambda)}\,\chi_j(h).
\]
Every ratio is between zero and one. At zero take the limiting ratios (zero for \(j<q\), one for \(j=q\)); the uniform Haar average of the resulting nonconstant character is zero. The probe is uniformly bounded by \(\sum |b_j|(j+1)\) independently of the exterior and of \(\beta\). Its top coefficient equals the original polynomial's, and its conditional expectation is exactly
\[
 \mathbb E[\widetilde P_\lambda(h_p)\mid\mathrm{ext}]
   = r_q(\lambda)(1-c_p)^q .
\]
At \(\lambda=0\) interpret the product as zero without choosing \(n\). The conditional formula is genuinely local and gauge invariant; \(\lambda\) is an exterior scalar and \(c_p\) an exterior relative angle.

For \(q=2\), explicitly,
\[
 \widetilde P_\lambda(h)
   =h^2-2(r_2/r_1)h+(5r_2-1)/4 .
\]
Its conditional mean is \(r_2(1-c_p)^2\), with none of the constant or linear alignment terms in the uncorrected squared defect. More generally, for any fixed polynomial in that link with harmonic degree at most \(q\), decompose into one-link Peter–Weyl components instead of characters and use the same scaled inverse. This yields \(r_q\) times evaluation of the entire original polynomial at the staple direction, with no uncontrolled division by \(r_q\) near a vanishing staple. For finitely many conditionally independent links it can be applied tensorwise; constants depend on the finite local degrees and do not grow with a distant separation.

## True weak-coupling size of the conditional mean

The exterior mismatch \(d_p=1-c_p\) obeys an actual-law moment bound. Put \(\sigma=|\sum q_p|\), \(S_e=\sum_p(1-U\cdot q_p)=6-U\cdot\sum_p q_p\). For \(\sigma\ge3\),
\(1-U\cdot n=[S_e-(6-\sigma)]/\sigma\le S_e/3\).
The triangle inequality in chord distance between \(n,U,q_p\) then gives \(d_p\le C S_e\). For \(\sigma<3\), \(S_e\ge3\), so the same bound follows from \(d_p\le2\) (choose any direction when \(\sigma=0\)). The [periodic Wilson plaquette tail](2026-11-30-partition-ratio-and-mask-saturation.md) thus gives \(\|d_p\|_{L^r}\le C_r/\beta\) at each fixed \(r\) on the stated dyadic family. Consequently the projected pure \(q\)-mismatch has \(L^r\) norm \(O_{q,r}(\beta^{-q})\), without assuming a good staple exterior at every selected link.

Separated covariances of the corrected source can be replaced by corrections evaluated conditionally as in the [exact contact identity](2026-12-01-contact-subtraction-staple-alignment.md). This does not make the original squared defect or the actual pinned stress equal to the corrected field. Their lower components are exterior-dependent and may contribute to separated response. Nor does a fixed power of \(1/\beta\) pay inverse exponential-in-\(\beta\) mesh powers in the continuum normalization. The result constructs a bounded pure-alignment diagnostic, not a mass estimate. Forty independent spherical quadratures verified the quadratic formula to \(9\times10^{-16}\) across eight positive tilts and five directions.
