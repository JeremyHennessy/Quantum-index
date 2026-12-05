# Neutral scalar covariance has a crossed-distance cancellation on the interacting Wilson strip

December 5, 2026 UTC. Track A, C/D1. This extends the [actual interacting open Wilson strip](2026-12-05-wilson-interacting-open-strip-neutral-covariance.md) beyond its equal-time lower bound. It shows why even an explicit nonzero neutral transmission channel cannot be replaced by the same unsigned lower envelope in spatial and temporal directions. This is a restricted weak-coupling test, not an ambient physical-scale conclusion.

## Exact transfer and scalar limit on the stated strip

Take the actual compact SU(2) strip of \(m\) edge-sharing spatial squares, with equal retained Wilson couplings and the vacuum period. First take the compact weak-coupling limit at fixed finite \(m\) and fixed integer time lag \(n\). In the resulting Gaussian transfer, the face-edge incidence matrix gives \(C=4I-J\), where \(J\) is open path adjacency. Its one-color time covariance is \(L_n=v(C)\rho(C)^n\), with \(v(c)=\sqrt{c/(c+4)}\) and \(\rho(c)=2/(c+2+\sqrt{c(c+4)})\). These follow from the limiting Mehler kernel; see the [original proof](2026-12-05-wilson-interacting-open-strip-neutral-covariance.md) and [classical Mehler formula](https://dlmf.nist.gov/18.18.E28). The actual dimensionless thermal curvature mark \(\beta h(U_p)\) has centered covariance tending to \(3[L_n]_{ij}^2/2\); the three is the number of colors and the formula uses the vacuum comparison, not the unrestricted thermal trace.

Put \(t(\omega)=2-2\cos\omega\). The scalar Green recurrence of the one-dimensional time chain gives the exact Fourier representation
\[
 v(c)\rho(c)^n=\int_{-\pi}^{\pi}\frac{c}{c+t(\omega)}
                  \cos(n\omega)\,\frac{d\omega}{2\pi}.
\]
On distinct sites the identity term in \(C(C+t)^{-1}=I-t(C+t)^{-1}\) drops out. With \(d=j-i>0\), define \(\ell(t)=\operatorname{arcosh}(2+t/2)\) and \(r=e^{-\ell}\). The infinite path resolvent entry is \(G_d(t)=r^d/\sqrt{(4+t)^2-4}\), obtained by its exponential recurrence and the unit source jump. Thus the infinite-row crossed entry is the negative of the cosine transform of \(tG_d(t)\), not of \(G_d(t)\). In an open row the finite Green formula, from the two Dirichlet solutions \(\sinh(i\ell)\) and \(\sinh((m+1-j)\ell)\), multiplies \(G_d(t)\) by
\[
 R(t)=\frac{(1-r^{2i})(1-r^{2(m+1-j)})}{1-r^{2(m+1)}}.
\]
In particular \(0\le 1-R(t)\le r^{2i}+r^{2(m+1-j)}\): this follows also by bounding the positive homogeneous boundary correction by the sum of the two decaying solutions. Set \(b=\min(i,m+1-j)\).

## Signed leading term and a discrete cancellation sequence

Let \(\ell_0=\operatorname{arcosh}2\), \(\alpha=1/\sqrt{12}=\ell'(0)\), and \(u=n/\sqrt d\). Taking large \(d\) **after** the fixed-strip weak-coupling calculation yields
\[
 e^{d\ell_0}d^{3/2}[L_n]_{ij}
 =-\frac{(1-u^2/(2\alpha))e^{-u^2/(4\alpha)}}{4\sqrt{\pi\alpha}}
   +O(d^{-1}+e^{-2\ell_0 b}).
\]
The error is absolute and the bound can be uniform over integer \(n\), not relative to the leading term at high time lags. To check it, write \(y=\sqrt d\,\omega\), expand \(t=y^2/d+O(y^4/d^2)\) and \(\ell-\ell_0=\alpha t+O(t^2)\), and keep the bounded factor \(\cos(uy)\) exact. On compact angle neighborhoods \(\ell(t(\omega))-\ell_0\ge c\omega^2\). The error after scaling is integrable against a polynomial times \(e^{-c y^2}\), costs \(O(d^{-1})\), and the rest of the compact angle interval has exponential error. The transform of \(y^2 e^{-\alpha y^2}\) is the second derivative of the Gaussian Fourier transform. The finite boundary estimate is paid by the absolute integral of \(t G_d(t)e^{-2\ell_0 b}\) and therefore has the same leading normalization.

For \(b\to\infty\), scaled times on opposite sides of \(u_c=\sqrt{2\alpha}\) have opposite **signed one-color** leading terms. The gauge-invariant scalar covariance is the square and stays nonnegative. If \(n\) is the closest integer to \(u_c\sqrt d\) and \(b\ge(\log d)/(4\ell_0)\), the scalar covariance in the limiting family is \(O(e^{-2d\ell_0}d^{-4})\), as compared with order \(e^{-2d\ell_0}d^{-3}\) at a fixed scaled time away from the root. A sharper discrete subsequence takes \(n\) integer and \(d\) the closest integer to \(n^2/(2\alpha)\). Then \(|n/\sqrt d-u_c|=O(d^{-1})\); with \(b\ge(\log d)/(2\ell_0)\) this gives \(O(e^{-2d\ell_0}d^{-5})\). No exact finite-integer zero is claimed. The signs also cannot be extrapolated to all time scales from an absolute asymptotic error bound.

## What transfers and what does not

This is a checked cancellation in a scalar covariance limit of the actual isolated, interacting compact strip. It rules out inferring a uniform crossed-distance lower envelope of the generic power from the static lower bound. It does not pay neutral propagation through the actual four-dimensional periodic exterior, compare the complete signed and physically normalized stress trace, or give uniform-in-strip-length errors at finite \(\beta\). In particular, periodizing a Gaussian vacuum answer without checking the physical Gauss projection in the trace would add a new assumption. Both gapped and gapless comparators can have direction-dependent form factors, and a zero of one leading coefficient is not evidence of an energy threshold. The correct next test must address the actual retained exterior rather than collecting more strip exponents.

Separate internal referee checked the recurrence, normalization, uniform error and nearest-integer cancellation. [Fixture](verify-wilson-strip-neutral-crossed-distance.mjs): 4,543 exact integer tridiagonal cofactor checks and 284 numerical comparisons of the sine-mode and cosine formulas, leading error, and quieter subsequence. These do not simulate the compact Wilson dynamics or count as external peer review.
