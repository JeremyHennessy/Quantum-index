# An actual Wilson obstruction to uniform pointwise ground-state curvature

Track A C/D1 · exact base `3924b60c9103d5887a1d78ba1eaa8e893ed6fa91` · December 17 UTC. In the original compact SU(2) model at weak coupling, the ground-state-transformed diffusion has a strictly negative Bakry–Émery curvature direction at an explicit extensive center-flux background. This rules out a positive **pointwise product-space** curvature proof for that diffusion, not an interacting mass gap, a gauge-quotient criterion, or a source-weighted bound under the ground law.

## 1. The unchanged Wilson vacuum and its diffusion

Use the [preceding actual weak Wilson normalization](2026-12-17-wilson-weak-rest-fsum.md) on a three-dimensional periodic finite lattice with V sites, each side at least three, and even side length in coordinate 2. Use one unit three-sphere SU(2) metric per positive oriented edge; product manifold dimension is 9V and Ric=2g. Set Hκ=−Δ/(2κ)+κW, W=∑p(1−Re Tr U_p/2). The compact elliptic positive heat kernel yields the unique strictly positive smooth ground function ψκ upstairs. Gauge invariance of H and uniqueness of the positive normalized ground state make ψκ the original Gauss vacuum. The same trial bound as in the [weak first-moment argument](2026-12-17-wilson-weak-rest-fsum.md#2-a-bounded-local-cost-replaces-the-naive-source-norm) gives E0≤C V for κ≥1 with a fixed C independent of the torus and κ.

Conjugating Hκ−E0 by ψκ gives the diffusion generator
\[
 L_\kappa=(2\kappa)^{-1}(\Delta+2\nabla\log\psi_\kappa\cdot\nabla)
\]
with invariant probability ψκ² dHaar. It agrees with the physical ground-state evolution on the invariant subspace. The [Bakry–Émery local Bochner formula](https://journals.sns.it/index.php/annaliscienze/article/download/389/379/608) identifies the tensor for the **unscaled** operator Δ+2∇logψκ·∇ as Ric−2 Hess logψκ; the corresponding curvature constant for Lκ is divided by 2κ. No assumption on the ground-state gap is used.

## 2. Exact center background with negative curvature

Take the center-valued links
\[
 U_{x,1}=(-1)^{x_2}{\bf 1},\qquad U_{x,2}=U_{x,3}={\bf 1}.
\]
Periodicity with the even 2-side is essential. Every elementary (1,2) plaquette is −1 and each other elementary plaquette is +1. Hence W=2V exactly. There is no claim that this field is a vacuum or a typical thermal configuration.

Simultaneous global conjugation fixes this configuration and acts on the tangent at every link by the adjoint SU(2) rotation. Since ψκ is gauge invariant, the gradient of logψκ at this fixed configuration is an invariant vector in a direct sum of adjoint copies, hence zero. This includes the full product gradient, not only derivatives along a selected curve. The eigenfunction equation there is
\[
 \Delta\log\psi_\kappa=2\kappa(2\kappa V-E_0).
\]
Thus the trace of the unscaled weighted Ricci tensor at the background is \(18V-8\kappa^2 V+4\kappa E_0\). Taking a minimum eigenvalue bounded above by its average yields
\[
 \lambda_{\min}\le 2-\tfrac89\kappa^2+\tfrac49\kappa E_0/V
       \le 2-\tfrac49\kappa^2
       \quad(\kappa\ge\max(1,C)).
\]
With Lκ normalization the upper bound is \(1/\kappa-2\kappa/9\). In the full product calculus one can prescribe a gradient in the adverse eigendirection and zero Hessian at that point in a smooth local test function. The Bochner formula then rules out even nonnegative pointwise curvature on the full product at sufficiently large κ, independently of volume. Smoothness also makes negativity hold somewhere off the exact central configuration in its neighborhood, but gives no uniform neighborhood measure or scale in κ.

## 3. What can and cannot be inferred

* The sign is forced by the *actual positive ground state's equation* and a concrete nonzero Wilson flux, not by the Hessian of an assumed Gaussian, by auxiliary electric occupation or by the classical Wilson measure. The center point has a stabilizer; gauge-invariant test functions themselves have zero gradient there by the same simultaneous-conjugation argument. The full-product test above is not a test of a Bakry–Émery tensor for the regular orbit quotient or its singular geometry. The normalized stress mark also has zero gradient at the center point. Neither the physical invariant semigroup nor the stress-specific channel is proved gapless or unable to satisfy a weighted inequality.
* The ground-weighted ordinary trace even has the opposite coarse sign: \(\int(\Delta \log\psi_\kappa)\psi_\kappa^2=-2\int|\nabla\log\psi_\kappa|^2\psi_\kappa^2\) by compact integration by parts. So the integrated Ricci trace is at least 18V; it cannot replace a tensor bound, nor a bound weighted by the actual source/eigenfunction derivatives. The elementary energy budget gives \(\Pr_{\psi_\kappa^2}(W/V\ge\tau)\le C/(\kappa\tau)\), which does not quantify the effect of negative curvature on the modes of concern and cannot justify simply deleting rare fields. In particular the negative point alone says nothing about typical-field weight.
* Passing this negative control is not sufficient for mass generation: even a bound proved only after projecting away the coherent or hidden excitations would not pay the complete scalar response. The earlier [first-moment budget](2026-12-17-wilson-weak-rest-fsum.md) remains true but does not estimate the slow spectrum. A viable diffusion route needs an actual ground-law, source-relevant integrated curvature/Poisson estimate or a quotient-specific argument, not a pointwise lower bound upstairs. The inverse-fifth moment, physical normalization and common threshold remain open.

[Exact fixture](verify-wilson-ground-curvature-flux-2026-12-17.mjs) checks 423,360 plaquette signs over 315 finite even-side tori, the adjoint fixed-vector control and 6,474 trace-budget assertions. The ground-state equation, Bochner formula and tensor implication are analytical.
