# Native two-square Wilson law: the covariance carried by endogenous signs

December 7 UTC · Track A C/D1. In the actual homogeneous compact two-square Wilson strip, two naturally sampled local signs capture a fixed nonzero fraction of the connected odd-source signal, but do not create a slower mode or a plateau. In the weak-coupling and long-distance limit the exterior-mean contribution accounts for about 78.875% of the signal, and the average residual conditional covariance accounts for about 21.125%. Conditioning on those signs and reporting only the remainder would materially understate the full signal. In contrast to the [prescribed shared-sign comparator](2026-12-07-two-square-interior-seam-parity.md), the two signs here are integrated under the unmodified Wilson law.

## The actual measure and exact binary split

Keep the [homogeneous shared-edge two-square transfer](2026-12-07-two-square-boundary-parity-leak.md) at equal positive temporal and spatial prices β. Work in the simultaneous-conjugation invariant space; all observables and retained signs are invariant under simultaneous conjugation. The vacuum normalization gives the actual stationary infinite-time strip: let \(T\) be the positive transfer divided by its largest eigenvalue, let \(\psi_0>0\) be the normalized ground vector, let \(\mu=|\psi_0|^2\,dU\,dV\), and use the reversible Markov operator \(Qf=\psi_0^{-1}T(\psi_0 f)\). This is the interior limit of the open homogeneous strip by ground projection with the same vacuum normalization, not a replaced Gaussian law. The full kernel may be realized before projecting observables; the spectral use below is on the invariant space.

Let the odd observable \(F=\beta[(1-\operatorname{Re}U)-(1-\operatorname{Re}V)]\). Take the source at times \(-m,\ell+m\). Retain only the endogenous signs \(\chi=\mathrm{sgn}\, F\) at times \(0,\ell\) (the zero set is null under the compact law). For fixed slices at those times the outsides are independent. For the signs alone they need not be. With \(f=Q^mF\), set
\[
a=\langle f,\chi\rangle,\quad b=\langle f,Q^\ell\chi\rangle,\quad
k=\langle\chi,Q^\ell\chi\rangle,\quad C=\langle f,Q^\ell f\rangle.
\]
Global swapping of U,V flips both signs and both observations and leaves the law invariant. The probability of signs \(s,t\in\{-1,1\}\) is \((1+st k)/4\). Expand the two indicators \((1+s\chi)/2\) and \((1+t\chi)/2\). The constant and product terms vanish against either odd observation. The left and right conditional means are exactly \((sa+tb)/(1+st k)\) and \((sb+ta)/(1+st k)\), with zero ambient means. The sign-retained contribution and the residual are thus
\[
C_{\rm retain}=\frac{2ab-(a^2+b^2)k}{1-k^2},\qquad
\mathbb E[\operatorname{Cov}(F_-,F_+\mid s,t)]=C-C_{\rm retain}.
\]
The denominator is nonzero for \(\ell\ge1\) by strict positivity or odd contraction. In particular the two one-bit observations are not interchangeable with conditioning on the complete pair of boundary slices.

## Quantitative source-relative estimate

Let \(\varphi_o=\psi_o/\psi_0\) be the simple largest odd physical eigenfunction, with actual eigenvalue \(r=r_{o,\beta}\) and unit \(\mu\) norm. Set \(\alpha=\langle\varphi_o,F\rangle\), \(u=\langle\varphi_o,\chi\rangle\). The fixed-graph weighted convergence and spectral separation give, uniformly for sufficiently large β, \(r\) bounded strictly between zero and one, the remaining odd spectrum bounded by \(\theta r\) with \(\theta<1\), \(\|F\|_{L^2(\mu)}\) bounded, and \(|\alpha|\) bounded away from zero. Consequently
\[
\begin{aligned}
a &= r^m(\alpha u+O(\theta^m)),\\
b &= r^{m+\ell}(\alpha u+O(\theta^{m+\ell})),\\
k &= r^\ell(u^2+O(\theta^\ell)),\\
C &= r^{2m+\ell}(\alpha^2+O(\theta^{2m+\ell})).
\end{aligned}
\]
Substitution, retaining the \(a^2 k\) term at the *same order* as \(2ab\), gives uniformly for large \(m,\ell\)
\[
\frac{C_{\rm retain}}{C}=2u^2-u^4+O(\theta^m+\theta^\ell+r^{2\ell}),\qquad
\frac{C-C_{\rm retain}}{C}=(1-u^2)^2+O(\theta^m+\theta^\ell+r^{2\ell}).
\]
Omitting the normalization term \(-a^2k\) would predict a leading retained fraction greater than one at the Gaussian value below. Both parts are strictly positive sufficiently far out in this benchmark; the proof does not assert positivity for arbitrary coarse graining or conditioning.

The compact ground chart shows \(\alpha\to\sqrt{E[(X\cdot Y)^2]}\) and \(u\to E|X\cdot Y|/\sqrt{E[(X\cdot Y)^2]}\). For the latter, multiply the chart representatives of \(\psi_o,\psi_0\), which converge in \(L^2\), and use bounded signs converging off the Gaussian null set \(X\cdot Y=0\). In the normalized Gaussian ground law X,Y are independent three-dimensional isotropic normals; their variances cancel in the ratio. For unit variances \(E[(X\cdot Y)^2]=3\), and conditioning on X gives \(E|X\cdot Y|=E|X|\sqrt{2/\pi}=4/\pi\) by the radial integral. Thus \(u^2\to16/(3\pi^2)\), giving the two fractions stated above. Ratios and errors use the exact compact \(r\), not a substitution at arbitrary separation.

## Adversarial checks and scope

The independent fixture enumerates an actual joint distribution on a reversible four-state model, computes conditional means directly, and compares with the formula and leading fraction. Independent radial quadrature checks the Gaussian sign overlap; 7,722 checks total. The stationary Markov separator uses the entire prescribed spatial strip at the two slices, not an uncontrolled spatial exterior of four-dimensional boxes. The two signs have their own decaying correlation: replacing them with one pinned common sign would violate the measured law. This is a quantitative native fixed-strip bound, not an inverse moment, \(\mathbb R^4\) decay, or mass-gap evidence. The algebra also holds for symmetric Gaussian Markov comparators. The crucial missing estimate for physical refinement is a source-weighted projection bound for the many retained exterior modes, with uniform physical units and no pre-assumed odd spectral isolation. Do not rely on this favorable small-strip isolation as a proof for the ambient neutral sector.

[Reproducible check](verify-native-two-square-exterior-sign-budget.mjs).
