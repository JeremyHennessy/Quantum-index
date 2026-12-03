# An actual thermal electric source has a volume- and coupling-uniform short-delay floor

**2026-12-02 | Research-only SU(2) Wilson transfer.** Parent acefc539c5ae6c2468c57a6a2c3ef367ba72cd2b. The source is one genuine local temporal face energy \(\beta h\) in the isotropic Wilson vacuum at finite spatial regulator, not the full signed normalized scalar trace.

In the notation of the [positive covariance identity](2026-12-02-actual-temporal-action-not-contact.md) and [single-face electric-score anti-concentration](2026-12-02-actual-volume-uniform-temporal-source-floor.md), set \(q=QJ\Omega\), \(A=UKU^*\), \(\xi=U\Omega\), \(w=(D-\langle D\rangle_\xi)\xi\), \(D=d_{n_e}\). Choose an edge with a simple incident spatial plaquette. For all sufficiently large \(\beta\), with constants uniform in spatial volume and \(\beta\),
\[
 \|q\|^2=\|A^{1/2}w\|^2\ge c>0.
\]
Consequently, for every fixed lattice delay \(\ell\ge0\) between the temporal insertion steps, the original connected covariance obeys \(\langle q,K^\ell q\rangle\ge c_0 c_1^{\,\ell+1}\), with absolute positive constants and \(c_1<1\). The earlier \(e^{-8\beta}\) loss is not needed. This does not lower bound any fixed *physical* delay.

## A witness with a truly bounded inverse form

On the selected link use the single-link SU(2) heat operator \(P=e^{(\tau/\beta)\Delta_e}\), where the round unit S³ metric has degree eigenvalues \(-n(n+2)\). This central convolution acts only as a test and commutes with \(C\) and the simultaneous gauge projection. No Wilson transition is replaced by a heat kernel. With \(L=C^{1/2}M/\sqrt{\Lambda}=A^{1/2}U\), \(P\xi=L M^{-1}P M\Omega\). Hence the inverse form is exact and \(P\xi\) lies in its domain:
\[
 \|A^{-1/2}P\xi\|^2=\|M^{-1}P M\Omega\|^2.
\]
Write \(S_e(V)=\sum_{p\ni e}h_p(V)\), \(m\le4\) its number of incident spatial Wilson terms. Jensen for the positive probability heat convolution and Haar change \(V=Ug\) on the selected link give
\[
 \|M^{-1}P M\Omega\|^2\le
 \int p_{\tau/\beta}(dg)\int \Omega(V)^2
       e^{\beta(S_e(Vg^{-1})-S_e(V))}\,dV.
\]
Every affected face holonomy moves by chord at most \(|g-1|\), also for reversed orientation. With \(\delta>0\),
\[
 S_e(Vg^{-1})\le (1+\delta)S_e(V)+(1+\delta^{-1})m h(g).
\]
The first factor after bounding the exponential, \(E_{\Omega^2}\exp(\delta\beta S_e)\), is uniformly bounded for fixed small \(\delta\) by the [actual Wilson local action tilt](2026-12-02-actual-low-transfer-band-local-action-tails.md) with no division by an unknown conditional chart probability. Equivalently take fixed finite volume stationary limits of the original marked periodic cap. For the second factor, choose \(\tau>0\) sufficiently small after \(\delta\), so \(E_{p_{\tau/\beta}}\exp[(1+\delta^{-1})m\beta h(g)]\le C\).

For the latter bound directly embed the round sphere in \(\mathbb R^4\). Brownian motion with generator \(\Delta\) satisfies \(dX=\sqrt2(I-XX^\mathsf{T})\,dB-3X\,dt\), and \(h(X)=|X-X_0|^2/2\) when started at identity. The drift displacement is at most \(3t\), and each Euclidean martingale coordinate has quadratic variation at most \(2t\). Exponential martingale bounds and a union over four coordinates give \(P(|M_t|>r)\le8e^{-r^2/(16t)}\). Consequently \(E e^{c h(X_t)/t}\le C\) for small absolute \(c\), uniformly for \(t\le1\). This pays the required factor with \(t=\tau/\beta\). The volume of the surrounding spatial graph enters neither part of the inverse test.

## The inverse test sees the source with one sign

\(\langle w,P\xi\rangle\) is the covariance of \(d_n\) and \(f_\tau(n)=e^{-\tau n(n+2)/\beta}\) in the true one-edge degree law of \(\xi\). In its independent-pair formula all terms are nonpositive since \(d_n\) is increasing and \(f_\tau\) is decreasing. For fixed large \(L_0\), the previous uniform score anti-concentration on \(n\le L_0\sqrt\beta\) gives a fixed positive probability for a pair \(n,m\) in that range with \(|d_n-d_m|\ge\epsilon\), for fixed \(\epsilon>0\): condition on the first thermal degree and use the small-window bound and high tail for the second. In the same range the upper increment estimate \(d_{j+1}-d_j\le C(j+2)/\beta\) gives
\[
 \frac{|n(n+2)-m(m+2)|}{\beta}\ge c\epsilon.
\]
The true heat multiplier difference is then at least \(c_{\tau,L_0}\epsilon\) by the mean value theorem on a bounded interval. Thus \(-\langle w,P\xi\rangle\ge c_*>0\), with no contribution discarded against an unknown opposite sign. Dual Cauchy–Schwarz yields \(\|A^{1/2}w\|\ge c_*/\|A^{-1/2}P\xi\|\). Jensen on the positive spectral measure of \(w\), using the earlier uniform upper \(\|w\|^2\le C\), gives the lattice-delay result.

As a bounded-lattice-energy consequence only, one can choose fixed \(\theta>0\) sufficiently small that the contribution from \(K<\theta\) to \(\|q\|^2=\int\lambda\,d\mu_w(\lambda)\) is at most half the uniform lower bound. A fixed fraction of this local source therefore sits at **dimensionless** energy \(-\log\lambda\le-\log\theta\). That energy window is \(O(a^{-1})\) in physical units. No conclusion is obtained about the order-\(a\) dimensionless window needed at fixed physical energy.

## Scope and controls

The bounded inverse witness is spatial-local and keeps the actual magnetic interaction. This strengthens the static contact objection into a uniform, finite-lattice-delay source floor that survives spatial volume growth and weak coupling. The geometric ingredients and positive-frequency variance are compatible with transverse Maxwell and log-soft gaplessness. The bound decays when the number of steps goes to infinity at fixed physical delay, is not an upper bound, and is not a comparison of the signed fully normalized trace. It does not pay coherent exterior means, rare relative amplification, or hidden low states. The subproblem of a uniformly visible local electric source is closed at fixed lattice delay; do not refine that benchmark instead of resolving physical transfer projection of the full stencil.

Independent internal review checked the polar inverse-domain argument, Haar and action comparison, two-degree covariance and Jensen. The [20,334 arithmetic checks](2026-12-02-verify-thermal-electric-heat-witness.mjs) exercise the compact one-square heat witness, not a simulation of continuum correlations or a novelty claim.
