# A native-step Wilson shell certificate, with a sharp alias debit

December 15, 2026 UTC · Track A D1 · exact parent adb62a21721bff8bb0c9d71a1729a4dd841fba88.

The [half-heat certificate](2026-12-15-wilson-half-heat-shell-certificate.md) used deformation of the Hamiltonian itself and a continuous real-time filter. Neither is automatically a deformation or filter at native time spacing. Here a real symmetric **Wilson slice** perturbation gives the heat-amplitude difference before the ordered time limit. A finite sum of integer-step real-time conjugations preserves the positive-shell lower multiplier; an explicit error then controls contamination from *all* wrapped energy differences. There is an order-h obstruction to removing the latter error by finer frequency localization on the same clock.

## 1. Native deformation at the original period

On the physical Gauss space let S be the actual positive injective Wilson transfer at time spacing h, with H=-log(S)/h and original even period B=2mh, m a positive integer. Any scalar vacuum shift is held fixed when changing the source. Let A be a bounded self-adjoint gauge-invariant magnetic slice multiplication operator and a=||A||. We use the same native site magnetic congruence as in the [original-period magnetic-clock analysis](2026-12-11-native-wilson-original-period-magnetic-moments.md), now on the half-period heat amplitude itself:
\[
 S_\lambda=e^{-h\lambda A/2}S e^{-h\lambda A/2},\quad
 q_\lambda^h=S_\lambda^m/\sqrt{\operatorname{Tr}S^{2m}},\qquad
 G_\lambda^h=(q_\lambda^h-q_{-\lambda}^h)/(2\lambda).
\]
This changes the physical site-action coefficient by hλ times the specified mark; boundary factors are half weights, not extra action. No re-normalization by the perturbed vacuum or partition function is permitted. With t=mh, the product has one exponential of total length h at each of the m−1 interior sites and two of length h/2 at its ends. For each Taylor word, Schatten Hölder assigns the m factors S to S_(2m), and uses operator norm for all inserted multipliers. The product of heat norms is exactly the original denominator. Summing all exponential multinomial coefficients gives
\[
 \|(q^h)^{[n]}\|_2\le (ta)^n/n!,\qquad
 \|G_\lambda^h-(q^h)'_0\|_2\le R_\lambda=(ta)^3|\lambda|^2e^{ta|\lambda|}/6.
\]
This treats all energies before any spectral comparison. It does not require a trace at a different temperature, the source to commute with the transfer, or a finite-dimensional approximation. Standard physical transfer positivity is as in [Lüscher](https://bib-pubdb1.desy.de/record/396349).

In the actual H eigenbasis and positive orientation ω=E_i−E_j≥0 the exact derivative is \(-\sqrt{p_j} A_{ij}m_h(\omega)\), \(p_j=e^{-BE_j}/\operatorname{Tr}e^{-BH}\), where
\[
 m_h(w)=h\sum_{\ell=0}^{m}{}' e^{-\ell hw}
       ={h\over2}(1-e^{-tw})\coth(hw/2),\quad m_h(0)=t .
\]
The prime halves the two endpoints, directly from the product derivative. Negative orientation uses |ω| and the lower-energy endpoint i instead. Convexity gives \(m_h(w)\ge m_0(w)=\int_0^t e^{-uw}\,du\); comparison with left/right sums gives \(m_h(w)-m_0(w)\le h(1-e^{-tw})/2\). In particular \(m_h(w)\le\min(t,w^{-1}+h/2)\). Orienting **each** ordered pair with the lower endpoint costs at most \(2a^2\) in squared norm (sum each of the two orientation half-planes against the full same-period trace, using row/column sums). Thus the tangent is bounded by \(\sqrt2 ta\), and replacing it by the continuous half-heat tangent for the very same H costs at most \(ha/\sqrt2\). No comparison between different physical Hamiltonians is claimed.

## 2. An exactly finite real-time filter and its alias charge

Write \(\phi(x)=(\sin^4(x)/x^2)^M\), with zero at x=0 and integer M≥1. Put η>0, κ≥0, set \(\Phi(w)=\phi((w-\kappa)/\eta)\) and \(L=2\pi/h\). Periodize and subtract the center:
\[
 P_h(y)=\sum_{\ell\in\mathbb Z}\phi((y+\ell L)/\eta),\qquad R_h(w)=P_h(w-\kappa)-P_h(0).
\]
Do not confuse \(R_h\) with the finite-step error \(R_\lambda\). The sum is uniformly convergent on a period by the inverse-square tail. The coefficient of \(e^{inhy}\) is \(\eta h\,k_M(nh\eta)\), where \(k_M\) is the M-fold convolution of the two signed triangle densities (with Fourier convention \(\phi(x)=\int k_M(u)e^{iux}du\)). It is continuous and supported on [−4M,4M], so the Fourier series is **exactly finite**. This follows by integrating the periodization termwise over the fundamental interval, not by dropping its wrapped terms (cf. [Fourier periodization, Poisson formula](https://math.mit.edu/~dyatlov/18.155/155-notes.pdf#page=134)). Thus \(R_h(\mathcal L)G_\lambda^h\), \(\mathcal L=L_H-R_H\), is a finite sum of actual \(S^{-in}G_\lambda^h S^{in}\) with known scalar coefficients and a scalar subtraction. These are unitary real-time conjugations of the native transfer, **not** Euclidean transfer powers or a numerical reconstruction from Euclidean correlation values.

For |y|≤L/2, every nonprincipal term satisfies \(|y+\ell L|\ge \pi|\ell|/h\); summing both sides and using \(\zeta(2M)\le2\) gives \(0\le P_h(y)-\phi(y/\eta)\le D=4(\eta h/\pi)^{2M}\). This includes \(0\le P_h(0)\le D\). Hence the principal-band error is bounded by D, not by the full alias peak, and globally \(\|R_h\|_\infty\le 1+D\) (periodicity and \(0\le\phi\le1\)). At rest the center subtraction kills stationary pairs **exactly**. If hκ≤π/2, on the complementary region \(|w-\kappa|>\pi/h\) one has \(|w|>\pi/(2h)\), and the full tangent prefactor there is at most \(h(2/\pi+1/2)\). Because the unwrapped filter is in [0,1] and \(R_h\) is in [−D,1+D], all hot aliases are bounded:
\[
 \|(R_h-\Phi)(\mathcal L)(q^h)'_0\|_2
 \le \sqrt2\, a\{tD+(1+D)h(2/\pi+1/2)\}.
\]
Together with the finite-step error this compares the finite native observable to the corresponding exact tangent without suppressing or discarding any high-common states. To compare with the continuous Hamiltonian tangent for this same H, add \(ha/\sqrt2\). All bounds are stated before any continuum or volume limit.

## 3. Certificate, sharp countercheck, and actual next dependency

When \(2\eta\le\pi/h\), \(D<c_0^M\) and \(c_0=\sin^4(1)/4\), the shell [κ+η,κ+2η] retains the positive multiplier \(c_0^M-D\). With \(m_*=m_0(\kappa+2\eta)>0\) and \(\mu_A\) the lower-endpoint thermal spectral measure of the positive pairs as previously,
\[
 \mu_A([\kappa+\eta,\kappa+2\eta])^{1/2}
 \le
 { \|R_h(\mathcal L)G_\lambda^h\|_2+(1+D)R_\lambda
   \over (c_0^M-D)m_*}.
\]
The upper is direct and does not need the separate alias approximation. The latter matters when trying to bound the actual measured term rather than accept a false low-frequency feature. For example, a two-level Hamiltonian with only gap \(\Delta_h=\kappa+1.3\eta+2\pi/h\) and off-diagonal unit source has **zero** weight on the target shell as h→0. Periodicity nevertheless puts its positive oriented native tangent on the high-response part of the sampled filter. For fixed t, η, κ and h=t/m→0 the tangent there divided by h tends to \(\tfrac12\coth(\pi)\), and the sampled multiplier tends to \(\phi(1.3)>0\). The unwrapped filter is \(O((\eta h)^{2M})\) there. This disproves a generic o(h) amplitude estimate, even after exact stationary subtraction and even for a comparator with a gapped vacuum. It is not a lower bound for the actual Wilson source.

The bounds are at a declared regulator; no assumption lets one absorb \(ha\) uniformly while spatial volume and stress normalization change. The error can be made small at each fixed shell in the ordered time limit at a fixed spatial regulator, and need not be extrapolated from fixed h to arbitrarily small η. The native source on the right is the magnetic slice mark. Its connection to the off-diagonal signed stress in the ordered rest Hamiltonian limit is the previously established rest identity, not an identity equating the full finite-mesh moving electric-plus-magnetic mark with a magnetic slice deformation. No decay has been proved for the actual unchanged source, no exterior covariance paid, and no gain on Maxwell, gapless logarithmic controls or hidden low neutral lines follows from this measurement. Coherent curvature, rare normalized costs, perimeter attenuation and magnetic sign cancellation are untouched. The inverse-5/2 target and the common gap remain open. The next scientific test must bound the genuinely low part of the Wilson response, preferably with the actual signed marked body, not improve the same alias bounds again.

[Executable verification](verify-wilson-native-step-shell-2026-12-15.mjs): 392 sampled/filter-periodization checks using independently assembled box splines, 144 quadrature checks with signed/native conventions checked analytically, 216 centered checks by noncommuting two-level matrix multiplication, and four sharply aliased controls. These are internal checks, not an external referee or novelty claim.
