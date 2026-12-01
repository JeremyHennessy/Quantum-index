# A bounded balanced-force representative of the signed Wilson action

The [spacetime color filter](2026-12-01-spacetime-color-chebyshev-contact-filter.md) leaves a near-one auxiliary source projection. This identifies a concrete part of a signed Wilson source that can be removed exactly at separated supports, with an explicit near-one penalty. It does not control the surviving gauge-even part.

For a link U of the full spacetime Wilson law, let \(q_p\) be its six unit staples, \(S=\sum_p q_p\), \(\sigma=|S|\), and take real exterior-independent balanced weights \(\sum_p w_p=0\). For example use \(+1,+1,-1/2,-1/2,-1/2,-1/2\) from the [signed orientation source](2026-12-01-signed-wilson-staple-source-checkerboard.md). Set \(J=\sum_p w_p q_p\) and let \(F=\beta\sum_p w_p(1-U\cdot q_p)=-\beta U\cdot J\). Conditional on the exterior, \(\pi_e(dU)\propto e^{\beta S\cdot U}dU\).

On the round \(S^3\), the weighted heat-bath generator applied to \(U\cdot J\) is
\[
L_e(U\cdot J)=-3 U\cdot J+\beta[S\cdot J-(U\cdot S)(U\cdot J)].
\]
This is the actual link integration-by-parts identity. For \(\sigma>0\), put \(n=S/\sigma,\ u=U\cdot n,\ Z=U-un\). The square-bracket term decomposes as
\(\sigma[(n\cdot J)(1-u^2)-u\,Z\cdot J_\perp]\).
The tangential term has zero conditional mean, because the conditional sphere azimuth is uniform at fixed u. Applying the same generator to u gives \(\beta\sigma\,\mathbb E_e(1-u^2)=3\mathbb E_e u\). Hence the balanced radial force representative
\[
F_{\rm rad}=-\frac{\beta^2}{3}\sigma(n\cdot J)(1-u^2)
\]
has **exactly** the same conditional mean as F. Set it to zero at \(\sigma=0\); there the heat bath is Haar and F also has mean zero. Eleven independent spherical quadratures of the radial moment identity over strengths 0.01 through 100 agreed to \(5.2\cdot10^{-14}\).

## No growing weak-coupling norm cost for the residual

Write \(D=\sum_p(1-U\cdot q_p)=6-U\cdot S\). For \(\sigma\ge3\) the chord triangle inequality through U gives \(|1-n\cdot q_p|\le C D\). For \(\sigma<3\) the same holds since \(D\ge3\); choose any n at zero. Consequently \(|n\cdot J|\le C\|w\|_{\ell^1}D\) by balance. Also \(\sigma(1-u^2)\le2\sigma(1-u)\le2D\). Thus pointwise \(|F_{\rm rad}|\le C\|w\|_{\ell^1}\beta^2 D^2\). The [true Wilson plaquette tails](2026-12-01-vacuum-chessboard-latent-failures.md) imply uniform fixed moments of \(\beta D\), so both F and \(F_{\rm rad}\) have \(L^2\) norm at most \(C\|w\|_{\ell^1}\). Keeping the full unprojected generator force instead would retain a tangential fluctuation not covered by this estimate. This is an equality of conditional means, not an equality of the raw local sources.

For any independent active color C, add such stars with coefficients \(c_e\), \(e\in C\), in finite supports, with uniformly bounded star weights. The error
\[
H_C=\sum_{e\in C}c_e(F_e-F_{{\rm rad},e})
\]
is a centered conditional innovation with \(\Pi_C H_C=0\). Given the exterior, each summand depends only on its own active link, because all six staples are exterior to C. Therefore the summands are conditionally orthogonal and \(\|H_C\|_2\le C(\sum|c_e|^2)^{1/2}\). There is no volume factor beyond the coefficient norm. Such an error has exactly zero covariance with a distant mark: conditional on color exterior, the other mark does not use any of the active links appearing in the error.

For \(R=\tfrac18\sum_C\Pi_C\) in spacetime and \(E_\delta=\mathbf1_{(1-\delta,1]}(R)\), the positivity of all \(1-\Pi_C\) gives \(\|(1-\Pi_C)E_\delta\|\le\sqrt{8\delta}\). Taking the adjoint and using \(\Pi_C H_C=0\) proves
\[
\|E_\delta H_C\|\le C\sqrt{\delta}\left(\sum|c_e|^2\right)^{1/2}.
\]
A finite sum over colors has the corresponding sum of the bounds. This quantifies precisely the part of the bare signed source that is irrelevant at separated support and weak in the low-update projection. The square root is in **auxiliary** spectrum, not physical transfer energy. If a four-dimensional fixed-physical smear requires \(O(1)\) weights on \(O(a^{-4})\) sites, then this estimate alone costs \(a^{-2}\sqrt{\delta}\), which does not vanish at the Chebyshev scale \(\delta\sim a^2\log^2(1/a)\).

The surviving exterior conditional mean \(-\beta\,\mathbb E_e(u)\,n\cdot J\) is still a signed staple-curvature source; it is not shown to be an innovation. To advance temporal decay, address its actual transverse near-one projection (or derive a higher-order local divergence with normalization that pays for that scale). No physical mass-gap conclusion follows.
