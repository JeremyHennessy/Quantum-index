# Exact Gaussian latent factorization of the physical Wilson transfer

**2026-12-01. A collective variance reformulation for the ordinary isotropic discrete-time transfer. No verified collective inequality yet.**

The [one-link variance price](2026-12-01-ordinary-wilson-transfer-single-link-price.md) excludes low-energy vectors concentrated in one discarded-link sector, but does not add over links. A positive auxiliary representation treats all links at once and identifies an explicit weighted collective inequality that would close this step. It is a factorization of the same **physical** transfer, not a replacement by a lattice update algorithm.

## A two-copy posterior of the actual vacuum

Use the two-slice stationary law of that note and let \(\xi(dX)\propto\psi(X)W(X)^{1/2}dX\) be the probability measure before the temporal coupling. Regard each SU(2) link as a unit quaternion with Euclidean dot product. With \(g=(g_e)\in\mathbb R^{4E}\) and standard Gaussian measure \(\gamma\),
\[
 \exp\!\left(\beta\sum_e X_e\cdot Y_e\right)
   =e^{-\beta E}\int
       \exp\!\left(\sqrt\beta\sum_e g_e\cdot(X_e+Y_e)\right)\gamma(dg).
\]
This is just the Gaussian moment identity and \(|X_e|=|Y_e|=1\). Put
\[
 Z(g)=\int e^{\sqrt\beta\,g\cdot X}\xi(dX),\quad
 \mu(dg)\propto Z(g)^2\gamma(dg),\quad
 \xi_g(dX)=Z(g)^{-1}e^{\sqrt\beta\,g\cdot X}\xi(dX).
\]
The exact adjacent physical-slice coupling is the mixture obtained by taking \(g\sim\mu\) and then \(X,Y\) independently from \(\xi_g\). Each marginal of \(X,Y\) is the true \(\pi=\psi^2dX\). Writing \(Kf(g)=\mathbb E_{\xi_g}f\), one has
\[
 P=K^*K,\quad \langle f,(1-P)f\rangle_\pi
   =\mathbb E_\mu\operatorname{Var}_{\xi_g}f,\quad
 \operatorname{Var}_\pi f
   =\mathbb E_\mu\operatorname{Var}_{\xi_g}f+\operatorname{Var}_\mu(Kf).
\]
Simultaneous gauge actions on the site variables extend as orthogonal left-right quaternion rotations on \(g\). \(K\) respects the invariant subspaces. In particular a nonzero physical eigenvalue of \(P\) is also a nonzero eigenvalue of \(KK^*\) on the corresponding invariant latent space; applying \(K\) to the eigenvector proves this, and the reverse uses \(K^*\). This is not a statement of spectral comparison to any independent Gaussian product: the factor \(Z(g)^2\) contains the actual vacuum and all spatial coupling.

## An exact collective coefficient and a convexity obstruction

Write \(C(g)=\operatorname{Cov}_{\xi_g}(X,X)\) for the full real link-coordinate covariance matrix. Differentiation gives
\(\nabla Kf=\sqrt\beta\,\operatorname{Cov}_{\xi_g}(X,f)\). The positive block covariance matrix of \((X,f)\) yields
\[
 (\nabla Kf)^\top[\beta C(g)]^{-1}\nabla Kf
     \le\operatorname{Var}_{\xi_g}f .
\]
There is no singularity at finite \(g\) on the full product manifold with its strictly positive density: a nonzero real linear functional of the array \(X\) is nonconstant there. One may first state the inequality on smooth bounded functions and then use the closed-form version on the required range. It follows that if the **actual** latent measure obeys
\[
 \operatorname{Var}_\mu h\le A_a
     \int(\nabla h)^\top[\beta C(g)]^{-1}\nabla h\,d\mu(g)
\]
on physical functions \(h=Kf\), the physical lattice-step gap of \(1-P\) is at least \(1/(1+A_a)\). To pay physical spacing \(a\) uniformly one would need \(A_a=O(1/a)\) or better on that physical range, with the correct volume control. It suffices to use the exact weighted form; the largest pointwise eigenvalue of a volume-sized covariance is not the necessary coefficient.

A simplistic global strict-convexity proof in the unquotiented \(g\) coordinates fails already at the origin. The negative log density has Hessian \(I-2\beta C(g)\) by the same differentiation. At \(g=0\), \(\xi\) is gauge invariant. Each single link is Haar by independent endpoint rotations. Distinct edges of a section without parallel-edge identification have zero coordinate cross-covariance by the center gauge flip at an endpoint belonging to only one of the edges. Therefore \(C(0)=I/4\) and the Hessian of the latent potential at zero is \((1-\beta/2)I\). It is strictly negative at weak Wilson coupling \(\beta>2\), independent of box size. This only obstructs the direct everywhere-convex criterion in these coordinates; it does not obstruct a weighted Poincaré estimate, a typical-field argument or a gauge-quotient analysis.

Four independent Gaussian quadratures with binary base spins checked the factorization's nonconstant eigenvalue \(\tanh\beta\) against the direct pair transfer. The Wilson factorization and weighted covariance inequality are analytic. The actual weighted collective estimate and the low-energy overlap of the physical density packet remain open; no continuum construction, finite periodic stress bound or mass gap follows.
