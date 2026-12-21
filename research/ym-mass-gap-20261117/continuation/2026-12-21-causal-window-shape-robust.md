# Bounded causal support cannot remove thermal leakage by retuning the window shape

December 21 UTC · Track A A1/C/D1 · robust falsification, not an interacting estimate. The preceding [fixed-profile calculation](2026-12-21-massive-exact-rest-versus-finite-spatial-window.md) leaves open whether a sequence of sign-changing, shell-dependent shapes can outmaneuver its example. It cannot if the probes remain normalized, supported inside a fixed multiple of the causal radius, and retain a nonvanishing fraction of their momentum weight at the intended resolution.

## Uniform statement

Fix \(B,m,C,K>0\) and \(0<\gamma\le 1\). In the same original-period massive scalar comparator \(\Theta=m^2:\!\phi^2\!:\), let \(g_\eta\in L^2(\mathbb R^3)\) have norm one, support inside \(|x|\le C/\eta\), and
\[
 \int_{|q|\le K\eta}|\widehat g_\eta(q)|^2\,\frac{d^3q}{(2\pi)^3}\ \ge\ \gamma .
\]
Any spatial translation of this support ball is also allowed. The shapes can depend arbitrarily on \(\eta\); no positivity, symmetry or regularity of the window is required. For all sufficiently small \(\eta\) there are constants \(0<c<C'<\infty\), independent of the shape and of \(\eta\), such that
\[
 c\eta\ \le \nu_{g_\eta}([\eta,2\eta])\ \le C'\eta.
\]
The claim is conditional on the window class being nonempty. The original zero-momentum response on these shells is exactly zero. This test compares normalized smeared sources, not an attempt to read \(\widehat g(0)\) alone.

## Proof: compactness defeats arbitrary retuning

Set \(u_\eta(y)=\eta^{-3/2}g_\eta(y/\eta)\). Its support is fixed in \(B_C\), its \(L^2\) norm is one, and \(\int_{|Q|\le K}|\widehat u_\eta|^2d^3Q/(2\pi)^3\ge\gamma\). There is a shape-independent strictly positive lower bound on the Fourier mass in \(3<|Q|<4\). Indeed, if a sequence made that mass tend to zero, pass to an \(L^2(B_C)\)-weakly convergent subsequence. The restricted Fourier map from \(L^2(B_C)\) to \(L^2(D)\) for either bounded momentum region is Hilbert–Schmidt (kernel \(e^{-iQ\cdot y}\) on sets of finite volume). Both restrictions therefore converge strongly. The limit retains at least \(\gamma\) mass on \(|Q|\le K\) and vanishes almost everywhere on the annulus. It has compact support and lies in \(L^1\) by Cauchy–Schwarz; its Fourier transform is continuous and real analytic by differentiating the compactly supported integral, hence identically zero if it vanishes in the open annulus. Contradiction to the retained mass. This argument does not assume that the weak limit retains unit norm.

For the second ingredient use the exact on-shell formula in the preceding report (general context: [Brandt et al., thermal cuts](https://arxiv.org/abs/hep-th/0607196)). In the spacelike region \(q>\omega>0\), its Bose factor simplifies exactly:
\[
(1-e^{-B\omega})\int_{E_-}^\infty n_B(E)(1+n_B(E+\omega))\,dE
=\int_{E_-}^{E_-+\omega} n_B(E)\,dE .
\]
The identity follows by subtracting \(n_B(E+\omega)\) from \(n_B(E)\) pointwise before shifting the integration variable. On \(q=\eta |Q|\), \(3<|Q|<4\), \(\omega=\eta s\), \(1\le s\le2\), and \(\eta\le m/2\), the on-shell threshold obeys \(m\le E_-\) and \(E_-+\omega\le 3m\). Indeed \(E_-+\omega/2=\frac12\sqrt{q^2+4m^2q^2/(q^2-\omega^2)}<2m\). Thus the Bose integral is at least \(\omega n_B(3m)\); the exact scattering density including \(1/q\) is uniformly bounded below by a positive constant on this rectangle. Integrating its full frequency interval and the proved annular mass gives \(c\eta\). On the entire scattering region the density is bounded above by \(m^4 n_B(m)/(4\pi^2)\) since \(\omega/q<1\), and for \(2\eta<2m\) the pair term is absent. Plancherel gives the upper bound. A fixed normalized time smearing continuous at frequency zero does not change either conclusion.

## What the restriction buys, and the pivot

In particular, causal windows cannot be rescued by arbitrary oscillations or signed shapes as long as they keep the specified low-momentum mass. Losing that mass is a different probe, and the theorem does not assume such a probe preserves the intended response. A strictly bandlimited normalized spatial profile supported in \(|q|<\eta\) eliminates this comparator's leakage, but is not compactly supported spatially and does not cancel real timelike many-particle transitions. On dyadic shells the tested replacement spends order \(\eta^{-4}\) in inverse-fifth weight although the exact rest spends zero. This closes the bounded causal-window replacement route, not dynamical localization in the unchanged Gibbs law, signed exact rest evaluation, or an interacting Wilson infrared inequality. Pivot to exact signed source comparisons and neutral dynamics. No statement about a mass gap or manuscript priority follows.

[Replay](verify-causal-window-shape-robust-2026-12-21.mjs): 44,422 exact rational checks of the kinematic region, threshold inequality and inverse-power bookkeeping; Fourier compactness, Bose cancellation and the shell estimate are analytic. The fixture is not independent peer review.
