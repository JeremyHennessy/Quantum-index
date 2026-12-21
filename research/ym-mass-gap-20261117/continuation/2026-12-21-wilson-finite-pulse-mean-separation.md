# A finite Wilson coupling pulse splits into an exact mean shift and a frequency-filtered remainder

December 21 UTC · Track A A1/A3/C/D1 · original compact, gauge-projected continuous-time spatial Hamiltonian. Extend the [balanced-temporal comparison](2026-12-21-wilson-balanced-temporal-edits.md) to a pulse with a nonzero mean, then test whether its cancellation estimate can control the low positive stress response. No new gap claim.

## 1. Nonzero mean: keep the exact original-period pressure

Let \(H_\gamma=-\Delta/(2I)+\gamma U\), \(U=\sum_p h_p\), original period \(B\), \(t_*=\sqrt{I/\gamma}\), and \(K=1+\log(\sqrt{I\gamma})/L\) in the regime of the balanced comparison. Consider a bounded time profile \(f\) used uniformly over all faces, with perturbation exponent \(z\gamma\int_0^B f(t)U(t)dt\). Let \(\bar f=B^{-1}\int f\) and \(\gamma_z=\gamma(1-z\bar f)\). Assume \(\gamma_z\) stays in a fixed band \([\gamma/2,3\gamma/2]\) within the actual comparison regime, including its lower bound on \(B\) and large bare parameter. Write \(g\) for the **zero-average periodic primitive** of \(f-\bar f\). Then
\[
 \log\mathbb E_{\gamma,B}\exp\!\left(z\gamma\int f U\right)
  = \log(Z_B(\gamma_z)/Z_B(\gamma))+\mathcal R(z),\qquad
 0\le\mathcal R(z)\le
 C z^2\,\frac{K}{t_*^3}\,(3V)\int_0^B g(t)^2 dt.
\]
Constants are uniform over the fixed comparison band; the hard primitive guard in the prior estimate is imposed with effective coefficients \((\gamma/\gamma_z)(f-\bar f)\). The first equality uses the **actual** Feynman–Kac density of the homogeneous shift against the original Gibbs loop, with the same kinetic inertia and closure. In the shifted loop the residual tilt has zero mean by stationarity, so its log expectation is nonnegative. Neither the original partition nor that exact static pressure is replaced by a contribution from a hotter ensemble. If interpreting the pulse itself as positive coupling at every time, keep the existing corresponding pointwise guard. This does not justify an inhomogeneous spatial mean shift.

For the centered primitive, the earlier nonautonomous conjugation is normalized at the initial point: with \(\Phi(t)=\gamma g(t)U\), use \(C(t)=e^{-z\Phi(t)}U_z(t)e^{z\Phi(0)}\), so \(C(0)=I\) and \(C(B)\) is similar to \(U_z(B)\) by a bounded multiplication at that fixed regulator. Their traces coincide. The differential generator and all real-form and exterior-power bounds are as before, using \(\Phi(t)\) rather than a primitive constrained to vanish at the origin. This is why subtracting an arbitrary constant does not introduce an endpoint trace cost; the time-mean zero choice minimizes \(\int g^2\) and does not increase the supremum relative to the oscillation of the primitive. The guard is applied to the chosen primitive itself. The static factor survives no matter how small the remainder.

For the normalized pulsed law \(\nu\) and the corresponding homogeneous \(\mu_{\gamma_z}\), at fixed \(z\) retain the guard for up to twice the residual tilt. If \(L(s)=\log\mathbb E_{\gamma_z}e^{s z\gamma\int(f-\bar f)U}\), the above estimate gives \(0\le L(s)\le s^2D\) for \(|s|\le2\), where \(D\) is the displayed bound. Since \(L'(0)=0\), the two relative entropies are \(D_{\rm KL}(\mu_{\gamma_z}\|\nu)=L(1)\le D\) and \(D_{\rm KL}(\nu\|\mu_{\gamma_z})=L'(1)-L(1)\le L(2)-2L(1)\le4D\). All expectations are on the exact fixed-period path; neither conditional exterior means nor rare fields are dropped.

## 2. The sharp spectral conclusion of the quadratic timing remainder

Work now at the unchanged \(\gamma\) and \(B\), use \(F=\gamma U/\sqrt V\) and a real zero-average \(f\). This normalization of \(F\) gives the original normalized signed rest representative up to a factor of two at every nonzero frequency: the leftover multiple of \(H_\gamma/\sqrt V\) is exactly stationary. No positive near-degenerate transition is removed. Write \(\mu_F\) for the exact positive dissipative measure \(\sum_{E_j>E_i}(p_i-p_j)|F_{ij}|^2\delta_{E_j-E_i}\) and \(\nu_n=2\pi n/B\). The complete original KMS pair, as in the [Wilson Matsubara note](2026-12-12-wilson-nonzero-matsubara-screen.md), and Parseval give
\[
 \frac{\operatorname{Var}(\int_0^B f(t)F(t)\,dt)}{\int_0^B g(t)^2 dt}
 =
 \frac{\displaystyle\sum_{n\ne0}\frac{|f_n|^2}{\nu_n^2}
     \int_{(0,\infty)}\frac{2\omega\nu_n^2}{\omega^2+\nu_n^2}\,\mu_F(d\omega)}
 {\displaystyle\sum_{n\ne0}\frac{|f_n|^2}{\nu_n^2}} .
\]
The time integral here is that of the Euclidean path insertion; replacing the matrix element with real-time noise would give a different kernel. With nonzero \(\bar f\) the stationary part is not erased: its contribution is exactly the second derivative of the mean-pressure term, with zero mixed derivative between the constant and zero-average parts by stationarity.

Taking the supremum over real bounded smooth zero-average \(f\not\equiv0\) gives **exactly**
\[
 2\int_{(0,\infty)}\omega\,\mu_F(d\omega)
 =\langle[F,[H_\gamma,F]]\rangle_{\gamma,B}.
\]
For the upper bound the fraction \(\nu_n^2/(\omega^2+\nu_n^2)\le1\). For the reverse take a single real cosine at arbitrarily high \(n\) and use monotone convergence. Such a test has primitive norm tending to zero, so the hard small-primitive guard does not interfere with this infinitesimal calculation. The known [native collective f-sum](2026-12-12-wilson-collective-magnetic-fsum.md) is precisely this first moment in its specified normalization; it is not new here. The equality shows that the sharp **uniform quadratic coefficient** of the primitive norm, even when every spatially homogeneous timing schedule at a fixed period is allowed, contains no stronger spectral input than this f-sum. This claim is limited to the second variation and its single uniform upper coefficient, not to exact full-mode values or higher nonlinear response. Indeed componentwise exact infinite Fourier data contain more information than the supremum.

The [positive gapped Euclidean control](2026-12-21-stress-matsubara-inverse-moment-instability.md) preserves the f-sum and destroys the inverse-fifth conclusion. It can therefore satisfy the identical sharp uniform quadratic coefficient while disagreeing on the target, without a null atom or a changed Hamiltonian. The order of limits is fixed spatial regulator, continuous time so arbitrarily high Matsubara cosines are allowed, then controlled spatial scaling; there is no such unrestricted high-\(n\) argument on an isotropic discrete-time Nyquist grid.

## Decision

Finite pulses with nonzero mean now have an actual nonlinear same-period comparison to the right shifted background, with a sharp account of where the static term resides. At the original coupling, this rules out making the missing inverse moment follow merely from a better all-shape quadratic primitive constant. A next use would need source-bearing information beyond that timing norm, or a genuinely Wilson-specific low-frequency inequality. No progress is inferred on the complete physical spectral threshold.

[Internal replay](verify-wilson-finite-pulse-mean-separation-2026-12-21.mjs): 204,220 exact integer primitive-shift, multiplier order and limiting-budget assertions. The analytic trace and thermodynamic identities are separate.
