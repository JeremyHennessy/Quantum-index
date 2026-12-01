# Exact soft time directions in the two-bank effective action at an aligned stationary field

This tests whether the positive local curvature of the [bridge](2026-12-01-bridge-chart-thermal-covariance.md) could give a simple uniformly convex **bank** chain. The answer for that strategy is negative, even near an aligned stationary field. It is not evidence of a physical massless state.

Let \(N\) be the number of spatial links. On a periodic time string of length \(M\ge3\) use the ordinary unprojected transfer trace (this suffices as a finite-window action diagnostic; it is not the gauge-compressed finite thermal trace). Integrating all spatial slices after the exact Gaussian factorization gives bank action, up to constants,
\[
\mathcal V(g)=\tfrac12\sum_j |g_j|^2-\sum_j\log I(g_{j-1}+g_j),
\quad
I(s)=\int W(x)\exp(\sqrt\beta\,s\cdot x)\,dH(x).
\]
The finite open stationary law has the same interior action and additional endpoint vacuum factors. The function \(I(s)\) is exactly invariant under spatial site gauges acting on all its link quaternions. This symmetry of each sum does not mean that one may transform each bank independently in the action.

## Existence of an aligned stationary radius

At \(g_j=t\,\mathbf1\), where \(\mathbf1\) puts the real quaternion 1 at every link, the expectation of each link in the field entering \(I(2t\mathbf1)\) is the same real number \(m(t)\). Spatial symmetries give equality across links, and global conjugation eliminates imaginary components. The stationarity condition is \(t=2\sqrt\beta\,m(t)\).

For \(t\in[\sqrt\beta,2\sqrt\beta]\), the pin coefficient \(s_0=2t\sqrt\beta\) lies in \([2\beta,4\beta]\). Write the one-slice normalization with shifted action as \(Z(s_0)=\int e^{-\beta\sum_p (1-\Re U_p)-s_0\sum_e(1-\Re x_e)}dH\). Restricting every link to a ball of radius \(1/\sqrt\beta\) gives \(Z(s_0)\ge(c\beta^{-3/2})^N\), since each plaquette distance is then \(\le4/\sqrt\beta\) and the number of spatial plaquettes is proportional to N. Dropping the nonnegative plaquette action at \(s_0/2\) and integrating each pinned Haar factor gives \(Z(s_0/2)\le(C\beta^{-3/2})^N\) by the SU(2) radial volume element. Jensen on the ratio gives \(1-m(t)\le C'/\beta\), uniformly in spatial volume. Therefore \(2\sqrt\beta\,m(t)-t>0\) at the lower endpoint for sufficiently large \(\beta\), and it is strictly negative at the upper endpoint by full support at finite coupling. Continuity gives a stationary radius \(t_*\) in the interval with \(t_*/(2\sqrt\beta)=1-O(\beta^{-1})\). No uniqueness or typicality is asserted.

## Exact time-gradient stiffness on vertical directions

At \(s_*=2t_*\mathbf1\), set \(C=\mathrm{Hess}\log I(s_*)\) and \(v_e=t_*(\alpha_u-\alpha_v)\) for any fixed imaginary quaternion field \(\alpha\) on the spatial sites. The action on \(s_*\) by \(\exp(\epsilon\alpha)\) has tangent \(2v\). Since the site action is orthogonal and \(I\) invariant, the gradient of \(\log I\) transforms equivariantly. Its value at \(s_*\) is \(\sqrt\beta\,m(t_*)\mathbf1=(t_*/2)\mathbf1\). Differentiating equivariance gives the vector identity \(C(2v)=v/2\), hence \(Cv=v/4\). This is exact at finite coupling, not the Gaussian small-angle covariance.

Consequently for the bank perturbation \(\delta g_j=\eta_j v\) the quadratic second variation is
\[
\|v\|^2\left[\sum_j\eta_j^2-\tfrac14\sum_j(\eta_j+\eta_{j-1})^2\right]
=\tfrac14\|v\|^2\sum_j(\eta_j-\eta_{j-1})^2.
\]
The Hessian even preserves this temporal block, since the spatial covariance has v as an eigenvector. Quotienting by the **simultaneous** spatial gauge orbit removes the constant temporal pattern. The nonconstant Fourier eigenvalues remain \(\sin^2(\pi k/M)\). For fixed physical period \(Ma\) the lowest nonconstant one is \(O(a^2)\) in the Euclidean bank Hessian metric. Thus even an all-aligned neighborhood cannot furnish a uniform-in-period lower Hessian bound by discarding just the common gauge orbit. For open histories the same quadratic form applies to perturbations supported strictly inside, with no derivative of the endpoint vacuum factor.

This is not a physical spectral assertion. For a single-slice gauge-invariant mark, its bridge expectation is exactly gauge invariant as a function of the sum \(g_{j-1}+g_j\). At this aligned field its first derivative therefore annihilates every \((\eta_j+\eta_{j-1})v\) in the sector just described. The low Hessian stiffness cannot by itself predict the correlation of a neutral mark. Its higher-order and disorder-mediated coupling still needs to be estimated, and the Hessian at one point does not determine a distributional spectral gap.

The time-block quadratic and its Fourier eigenvalue were checked for all nonconstant cosine modes on periods 3 through 48 (1,127 cases; maximum floating discrepancy \(2.14\times10^{-14}\)). The Ward identity does not depend on these checks.

**Next test.** Decompose the neutral bridge derivatives into relative-time gauge changes and genuinely transverse changes at non-flat typical fields. See whether the exact first-order cancellation can be promoted to derivative structure controlling the source-weighted response rather than a global bank Hessian norm.
