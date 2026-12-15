# A finite-deformation certificate for an original-period Wilson spectral shell

December 15, 2026 UTC · Track A D1/C · parent f26c3d7032412e9fc820fb97bf3bb05981dd951e. Pivot from hot classical crossing bounds to the genuine quantum transfer. This proves a finite-parameter upper certificate with an explicit nonlinear and thermal error. **It does not prove the certificate is small in the infrared.** In particular it does not identify the normalized continuum stress with a bare Hamiltonian cell.

## 1. Actual transfer, admissible source, and filter

Work on the same physical Gauss space as the [original-period rest-shell result](2026-12-14-wilson-volume-uniform-rest-shell.md), at finite spatial regulator after the ordered time limit, or for a positive injective vacuum-normalized lattice transfer with its actual self-adjoint log. Assume \(Z=\operatorname{Tr}e^{-BH}<\infty\) at the original period \(B>0\). Let \(A=A^*\) be a bounded operator on this space, \(a=\|A\|\), and put \(t=B/2\). A full original Wilson application is \(H=K+gW\), \(A=W/\sqrt{|\Lambda|}\), varying the true magnetic coupling by \(\pm\lambda/\sqrt{|\Lambda|}\) for \(g-|\lambda|/\sqrt{|\Lambda|}>0\). Rest nonzero-frequency signed-cell entries are exactly \(-2g A_{ij}\), not a one-sided replacement of the electric–magnetic mark. Further normalization is multiplicative and must be charged. At finite time mesh the log deformation below is an operator statement, not a claim that it equals editing individual Wilson faces. A separate implementation is needed there.

Use the Hilbert–Schmidt space of two physical endpoints and \(\mathcal L=L_H-R_H\), acting by the actual \(\omega=E_i-E_j\). Define \(q_\lambda=e^{-t(H+\lambda A)}/\sqrt Z\) with one **fixed unperturbed** denominator, and \(G_\lambda=(q_\lambda-q_{-\lambda})/(2\lambda)\). For \(T=\eta^{-1}\), \(M\ge1\) an integer and center \(\kappa\ge0\), set
\[
 \mathcal F_{\eta,\kappa,M}
       =F(T(\mathcal L-\kappa))^M,\qquad
 F(x)=\operatorname{sinc}^2 x-\operatorname{sinc}^2(2x)
       =\frac{\sin^4 x}{x^2},\quad F(0)=0.
\]
Each squared sinc is the Fourier transform of the convolution of two normalized interval measures. Thus this bounded filter is a finite weak integral of the **original** conjugations by \(e^{iuH}\), with a scalar demodulation \(e^{-iu\kappa}\), using only \(|u|\le4MT\). It is an operator norm contraction on the two-endpoint Hilbert space, not on an ill-conditioned inverse heat factor. It has \(F(x)\ge c_0=\sin^4(1)/4>0\) on \([1,2]\), and \(0\le F(x)\le\min(|x|^2,|x|^{-2})\) elsewhere (with the continuous zero convention). Regularity of the compactly supported time average introduces no assumption that it sees only the requested shell.

For actual positive-frequency pairs define \(\mu_A(I)=\sum_{\omega\in I} p_j |A_{ij}|^2\) with \(p_j=e^{-BE_j}/Z\), the **lower-energy endpoint** for every measured pair. For \(I_{\kappa,\eta}=[\kappa+\eta,\kappa+2\eta]\) and \(m_*=(1-e^{-t(\kappa+2\eta)})/(\kappa+2\eta)\), the finite-deformation bound is
\[
 \boxed{\quad
  \mu_A(I_{\kappa,\eta})^{1/2}
 \le \frac{c_0^{-M}}{m_*}
       \left(\|\mathcal F_{\eta,\kappa,M}G_\lambda\|_2
                    +\frac{(ta)^3|\lambda|^2 e^{ta|\lambda|}}{6}\right).
 \quad}
\]
Any orthogonal physical momentum-channel restriction commuting with \(\mathcal L\) may be imposed on both sides. Actual joint channels on a fixed momentum annulus can use \(\kappa=|\mathbf k|\) per channel (orthogonal direct sum). This transfers the statement to the bounded near-null strip \(s=\omega^2-|\mathbf k|^2\) up to annulus-dependent comparability of positive dyadic widths. It only applies to the part of the specified Wilson source that is an admitted bounded Hamiltonian deformation. A moving complete signed stress includes the electric cell; do not drop it or assert it is supplied by a magnetic variation.

## 2. Full Gibbs normalization and remainder proof

For an ordered simplex of \(n\) source insertions with spacings \(s_j\ge0\), \(\sum s_j=t\), noncommutative Hölder gives
\[
 \left\|e^{-s_0H}A\,e^{-s_1H}\cdots A\,e^{-s_nH}\right\|_2
       \le a^n \prod_{s_j>0}\|e^{-s_j H}\|_{B/s_j}
       =a^n\sqrt Z .
\]
At zero allocations use operator norm for the identity. This proof stays valid after adding any common hot spectrum; it uses the actual heat at exactly \(B\), not a trace bound relative to a vacuum approximation or any earlier temperature. The bounded-perturbation Duhamel series, ordered-simplex volume \(t^n/n!\), and this estimate give the absolute HS norm Taylor bound \(\|q^{[n]}\|_2\le(ta)^n/n!\) on the coefficient of \(\lambda^n\). One may justify the series by the semigroup Duhamel expansion first in operator norm for a bounded perturbation of a semibounded self-adjoint generator, and sum the same terms in HS using the displayed absolute bound. Symmetric subtraction cancels every even power. It therefore gives \(\|G_\lambda-q'_0\|_2\le (ta)^3|\lambda|^2 e^{ta|\lambda|}/6\); no bound on \(\|H\|\) or on the dimension is necessary.

In true transfer eigenstates, differentiation yields
\[
 (q'_0)_{ij}=-\sqrt{p_j}\,A_{ij}\,
               \frac{1-e^{-t(E_i-E_j)}}{E_i-E_j}\quad(E_i\ne E_j).
\]
Equal-energy pairs use the continuous value \(t\). In particular the factor at small positive rest frequency tends to \(t\), not zero. For positive \(\omega\), it equals \(\int_0^t e^{-u\omega}\,du\), decreasing in \(\omega\); it is at least \(m_*\) on the specified shell. Combine this with the filter lower bound and the HS Taylor error. This is a finite-action-perturbation certificate for the genuine oriented weight, not a norm inequality comparing arbitrary absolutely close Wilson heat matrices. The familiar infinitesimal Gibbs-amplitude geometry is not a novelty claim: compare the square-root treatment in [Gibilisco–Isola](https://arxiv.org/abs/math-ph/0303059) and the distinct Bures metric's static/quantum decomposition in [Zanardi–Campos Venuti–Giorda](https://arxiv.org/abs/0707.2772). The certificate above uses a declared bandpass on the exact Liouvillian and prices finite centered changes without a hot-state truncation.

## 3. What the certificate can and cannot buy

On a bounded annulus near the positive cone (\(\kappa=|\mathbf k|\)), pay the original amplitude normalization and compute the measured finite differences for a sequence of fixed positive shell widths \(\eta_j=2^{-j}\) **before** sending a regulator through its limits. If a uniform bound on the measured term, divided by \(m_*\), is \(O(\eta_j^{5/4+\xi})\) for some \(\xi>0\), then the **bounded admissible source** has a summable inverse-5/2 shell contribution in the prescribed limit order. One may already choose the step to make its squared inverse-weighted error summable, without smallness of the observable response: take \(ta|\lambda_j|\le1\) and \((ta)^3|\lambda_j|^2/m_*\le\eta_j^4\). This explicitly prices extensive \(a\) and variable \(B\); it is not uniform numerical precision at fixed step. If either response norm or perturbation error is quoted after normalizing by another partition, the comparison must be re-established. Likewise finite Fourier quadrature would need a separate time/frequency error certificate on all thermal pairs; it is not assumed here.

At rest an exactly conserved source is killed by the filter even before the perturbation step if it commutes with \(H\). An arbitrarily small **positive** line, however, survives at its own \(T=\eta^{-1}\); fixing \(T\) would suppress it quadratically and cannot establish infrared decay. Near a nonzero \(\kappa\), equal-energy terms are off the shell but are not mathematically deleted by the filter: their extra multiplier is at most \((\eta/\kappa)^{2M}\), times the actual tangent norm. Gapless Maxwell and logarithmically soft examples still require their actual shell weights to be paid; the certificate has not made them gapped. Large unobserved exterior means, oscillatory coherent fields, rare-source amplification and hidden positive near-null states are not bounded by the finite-difference error. No generally small right-hand side, continuum stress normalization, null exclusion or dense common gap has been established.

[Checks](verify-wilson-half-heat-shell-certificate-2026-12-15.mjs): two-level formula at various common energies, centered difference against the exact exponential, both filter tails and exact summable step exponents. The decisive next test is a genuine upper on the finite-time bandpassed **unchanged** response at growing \(T\), or a sourced obstruction to such an upper on the complete original-period trace. Do not call the explicit perturbation/thermal error a bound on the stress spectrum itself.
