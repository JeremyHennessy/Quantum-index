# A large finite spatial window does not approximate exact rest uniformly in the infrared

December 21 UTC · Track A A1/C/D1 · gapped continuum comparator, not a Wilson upper bound. The original-period quadratic massive scalar trace has **no** positive subthreshold response at exactly zero spatial momentum. A finite-volume-normalized spatial window with a radius comparable to the real-time causal radius instead has low-frequency shell weight of order \(\eta\), not the summable weight required by the inverse fifth. This is a noncommuting localization/resolution limit, not the already known two-particle exact-rest thermal floor of the quartic source.

## Original trace and normalized window

Use the literal improved scalar trace \(\Theta=m^2:\!\phi^2\!:\) in three spatial dimensions, \(m>0\), period \(B>0\) fixed. The [earlier trace derivation and primary attribution](2026-12-09-massive-stress-thermal-clock-threshold.md) fixes conventions; thermal cuts generally are prior, e.g. [Brandt et al.](https://arxiv.org/abs/hep-th/0607196). Take the thermodynamic limit before testing frequency shells. The free vacuum has gap \(m\) and the vacuum threshold of this trace is \(2m\). Additive constants and precisely stationary parts contribute no positive-frequency commutator weight.

Let \(f\) be real, smooth, compactly supported and nonzero, with \(\int f^2=1\), and \(f_R(x)=R^{-3/2} f(x/R)\). This is variance/volume normalization, not area averaging to force the source to vanish. Write \(\hat f(Q)=\int e^{-iQx}f(x)\,dx\). The smeared measure integrates the actual momentumwise positive measure with \(|\hat f_R(q)|^2=R^3|\hat f(Rq)|^2\) against \(d^3q/(2\pi)^3\). At exact rest the quadratic scattering term is proportional to occupation numbers and is killed by the positive-frequency test; the pair term is supported above \(2m\). At nonzero momentum \(q\) and \(0<\omega<2m\) the exact scattering density is
\[
 \frac{m^4}{4\pi^2 |q|}\ \mathbf 1_{|q|>\omega}
 (1-e^{-B\omega})\int_{E_-(\omega,|q|)}^\infty n_B(E)(1+n_B(E+\omega))\,dE,\quad
 E_-=\frac{|q|\sqrt{1+4m^2/(|q|^2-\omega^2)}-\omega}{2}.
\]
Here \(n_B(E)=(e^{BE}-1)^{-1}\). This is the explicit on-shell angle integral from the preceding trace calculation. It retains all common energies and the original thermal weights. Since it is a sum of squared physical matrix elements with the Gibbs difference, there is no sign assumption about spatial correlations. The timelike two-to-two term of the quartic control is deliberately absent here.

## Sharp joint profile at a fixed original period

Write \(\nu_R\) for the smeared dissipative spectral measure. For \(z>0\), \(R\to\infty\) and \(\eta R\to z\),
\[
 R\,\nu_R([\eta,2\eta])\longrightarrow
 \Phi_B(z):=\frac{m^4}{4\pi^2}\int_z^{2z} s\,ds
 \int_{|Q|>s}\frac{d^3Q}{(2\pi)^3}\frac{|\hat f(Q)|^2}{|Q|}
 n_B\!\left(\frac{m}{\sqrt{1-(s/|Q|)^2}}\right).
\]
Indeed use \(s=R\omega\) and \(Q=Rq\). The exact threshold tends to \(m/\sqrt{1-(s/|Q|)^2}\) off the null boundary \(|Q|=s\). The energy integral at vanishing \(\omega\) is \(n_B(E_-)/B\), by differentiating the Bose function, while \(R(1-e^{-B s/R})\to Bs\). For domination, thresholds in the exact allowed scattering region are at least \(m\); the energy integral is therefore bounded by \(n_B(m)/B\) for all allowed \(\omega\), and the resulting rescaled integrand is bounded by \(s n_B(m)|\hat f(Q)|^2/|Q|\) on bounded \(s\) ranges. This is integrable at zero in three dimensions and at infinity. Strict positivity for all finite \(z>0\) follows because a nonzero compactly supported spatial function has an analytic Fourier transform and cannot vanish on the whole open region \(|Q|>2z\). The same proof applies to a fixed normalized time smearing whose Fourier multiplier is continuous and equals one at \(\omega=0\); it leaves the leading profile unchanged.

If \(\eta R\to0\) and \(R\to\infty\), set \(\omega=\eta t\) instead, with \(1\le t\le 2\), and repeat the dominated comparison. This gives
\[
 \nu_R([\eta,2\eta])\sim C_{B,f,m}\,R\eta^2,\quad
 C_{B,f,m}=\frac{3m^4}{8\pi^2} n_B(m)
  \int\frac{d^3Q}{(2\pi)^3}\frac{|\hat f(Q)|^2}{|Q|}>0.
\]
At each fixed finite \(R>0\) the same low-shell exponent \(\eta^2\) holds, with a strictly positive constant integrating \(n_B(\sqrt{m^2+|q|^2/4})R^3|\hat f(Rq)|^2/|q|\). Thus the inverse fifth actually diverges for each such window at finite \(B\), even though it has no rest subthreshold contribution at all. The coefficient behaves like \(R C_{B,f,m}\) at large \(R\); these limits are deliberately not interchanged.

For large \(\eta R\), Schwartz decay and the condition \(|Q|>\eta R\) give, for every fixed integer \(k\ge0\), a constant with
\[
 \nu_R([\eta,2\eta])\le C_{k,B,f,m}\,R\eta^2(1+\eta R)^{-k}\quad (2\eta<2m).
\]
This upper estimate has no shape-independent matching lower bound at large \(\eta R\). In particular \(R=\eta^{-p}\) with fixed \(p>1\) beats every prescribed finite power of \(\eta\) by choosing \(k\), whereas a fixed multiple of \(\eta^{-1}\) gives \(\nu_R\asymp\eta\). The latter rule yields inverse-fifth shell cost \(\asymp\eta^{-4}\) for this gapped comparator, although setting exact rest first makes the low shell identically zero. For a fixed shell the large window limit does agree with zero; it is uniformity down to zero frequency that fails.

## Consequence for the Wilson proof route

A positive **spatially windowed source** at a standard causal-scale block radius cannot stand in for the exact signed homogeneous rest source in an inverse-frequency argument that is meant to apply to gapped theories. This rules out an approximation by this window and order of limits, not the previously verified localization of the **dynamics** under the original global Gibbs state. Keep the complete signed spatial summation, use a justified spacelike-response subtraction, or prove a bound uniform in both the window and the frequency before taking a limit. This does not cancel a true exact-rest many-particle component such as the known quartic control. No interacting Wilson inequality, finite normalized inverse moment, common threshold, or continuum mass gap follows.

[Replay](verify-massive-exact-rest-versus-finite-spatial-window-2026-12-21.mjs): 62,307 exact cleared-denominator checks and 2,759 explicitly numerical on-shell/profile smoke checks. The fixed-period profile, thermodynamic interpretation and proof limitation are analytic. The Gaussian quadrature is a standalone smoke check, not a proof of compact-support or of the continuum gap.
