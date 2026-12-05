# Typical whole-history contraction in the filled Wilson strip's Gaussian limit

December 5, 2026 UTC. Track A C/D1. The [thermal-sized forced boundary profiles](2026-12-05-wilson-thermal-sized-coherent-boundary-diameter.md) prevent a uniform-over-boundaries contraction argument, even at arbitrarily small thermal action. The [recurrence exclusion](2026-12-05-wilson-coherent-recurrence-source-tubes.md) charges their narrow neighborhoods but does not measure what survives. Here, under the **actual limiting law of the fully activated compact open Wilson strip**, the maximal correlation of two entire fluctuating rung histories is at most \(3^{-d}\), with \(3^{-2d}\) for gauge-scalar probes. The bound has no time-length factor. The compact limit is first at each fixed finite geometry; this is not yet a physical-scale uniform estimate.

## Obtain the stationary-fluctuation variables from the actual strip

Use \(q\) spatial squares in an open straight strip with \(q+1\) rungs, and time \(0,\ldots,T\) open with invariant boundary functions \(1\), \(T\ge1\). All original admitted temporal and spatial plaquettes have equal \(\beta\) including every magnetic time sheet. Take open temporal gauge, then fix a time-constant spatial tree chosen at \(t=0\) using all rungs and all bottom horizontals. This has \(2q+1\) edges on \(2q+2\) vertices, and leaves the \(q\) initial top links free. Changes preserve the independent Haar factors for free links conditionally on the tree choices; the residual action on a rooted chart is common adjoint rotation. The zero deficit set in this chart is just all links identity.

At fixed \(q,T\), every coordinate's squared distance from the identity is controlled up to a finite constant by the sum of temporal deficits and initial spatial deficits: this follows by following each link through time from its initial value, and using the initially fixed tree to bound the \(q\) initial top values. Away from the identity chart there is an exponential loss. The rescaled chart is dominated by a Gaussian as \(\beta\to\infty\) at this fixed box, and the rescaled Haar Jacobian and the actual action converge by the compact cosine expansion. This proves normalized density convergence in the fixed coordinates, and convergence of moments of fixed polynomials. It does not claim that this comparison is uniform when \(T,q\) grow.

In each color the resulting quadratic action has the true temporal kinetic differences and spatial face curls. For each time path now split off its constant component and diagonalize the open-time Laplacian \(L_T\) in an orthonormal basis. The initial constraints on rungs and bottom horizontals determine their constant components from their nonconstant modes, with a constant Jacobian. The free top-horizontal constants can be traded for the mean spatial face offset on each cell, one independent integration per face. These mean offsets integrate in independent Gaussians and do not change the law of the nonconstant modes. In particular the whole rung history in this rooted chart is equivalent to its nonconstant modes after the initial value is prescribed. No static rung collective degree was discarded by hand.

## Integrating the fully active magnetic cells

For each nonconstant temporal eigenvalue \(\lambda\in(0,4]\) and each color, let \(A_i\) be the rung modes and \(B_i,D_i\) the private bottom and top modes of cell \(i\). The action contribution is
\[
 \frac{\lambda}{2}\sum_i A_i^2+
 \sum_{i=0}^{q-1}\left[
 \frac{\lambda}{2}(B_i^2+D_i^2)
  +\frac12(A_i-A_{i+1}+B_i-D_i)^2\right].
\]
Here the first sum runs over all \(q+1\) rungs. Integrating the two actual Gaussian private modes of every cell yields a stiffness \(\lambda/(\lambda+2)\) for the rung difference. To verify, \(B_i-D_i\) has Gaussian variance \(2/\lambda\) before the cell price, and completing its square directly produces that coefficient. Therefore \(V_i=\sqrt{\lambda}\,A_i\) has spatial Gaussian precision
\[
 I+c_\lambda L_{\rm row},\qquad c_\lambda=\frac1{\lambda+2}\le\frac12 ,
\]
where \(L_{\rm row}\) is the open spatial path Laplacian. All time modes and three colors are now independent. The rescaling is invertible on the actual retained nonconstant variables, so it preserves the source-information question. Crucially \(c_\lambda\) stays bounded even when the smallest nonconstant temporal eigenvalue tends to zero.

## Uniform normalized source contraction

For one such scalar mode with stiffness \(c\), integrate both outside tails around two adjacent sites. Their \(2\times2\) precision has off-diagonal \(-c\) and diagonal entries \(a,b\ge1+c\): before the tails it has those bare terms, and each grounded subtree integration leaves a nonnegative Schur energy on its single anchoring site. The adjacent correlation is \(c/\sqrt{ab}\le c/(1+c)\le1/3\). Since this is an actual Gaussian Markov row, standardized correlations at distance \(d\) are products of the adjacent correlations, by conditional linear regression.

Whiten each of the two rung histories componentwise. The Gaussian pair factors by independent time/color modes. For a mode with correlation \(\rho\), the conditional operator on degree-\(m\) normalized Hermite polynomials has eigenvalue \(\rho^m\), by the [classical Mehler identity](https://dlmf.nist.gov/18.18.E28) or its exponential generating function. Consequently on all centered \(L^2\) functions of the *entire* rung history the maximal correlation between two rungs at distance \(d\) is at most \(3^{-d}\), irrespective of how many modes there are. For a scalar invariant under common adjoint rotation its projection on first chaos is zero, since that chaos is a sum of copies of the spin-one rotation representation with no invariant vectors. Its covariance with another such scalar obeys
\[
 |\operatorname{Cov}(f,g)|\le 3^{-2d}\|f-\mathbb Ef\|_2\|g-\mathbb Eg\|_2 .
\]
This uses no reflection sign assumption on a scalar. For source probes on separate groups of cells, first average their disjoint private Gaussian paths given all rungs; then the spatial Markov property reduces the covariance to the two nearest separated rung projections. These conditional expectations contract \(L^2\) and preserve color invariance, giving the same bound at that separator distance and with the original Gaussian source norms. This pays the surviving exterior covariance for these source probes, not just the conditional innovation. It is distinct from the [previous explicit plaquette propagator](2026-12-05-wilson-strip-neutral-crossed-distance-cancellation.md), which treats a specific local scalar and not whole fluctuating boundary-history functions.

## Limits and next physical-scale question

This **typical limiting-law** contraction coexists with pointwise rows with cross ratios tending to infinity. It says why worst-case row normalization can lose everything, even when weighted scalar information is small. No finite-\(\beta\) dimension-uniform trace or gap has been inferred from Gaussian convergence, no full transverse magnetic geometry is present, and no periodic or physically normalized complete stress trace has been identified. Constants \(3^{-d}\) and \(3^{-2d}\) are uniform in growing row and time lengths **in the limiting Gaussian model only**. The decisive next question is whether one can preserve a source-weighted contraction after restoring the compact nonlinear terms on physically long histories, without a full-volume density comparison or a worst-history assumption. The actual inverse stress moment and mass gap remain open.

Separate internal mathematical review checked the initial tree, the treatment of constant modes, private-link stiffness, Markov Schur bound and Hermite/color improvement. [Fixture](verify-wilson-typical-rung-history-gaussian-contraction.mjs): 40 elimination checks, 6,104 correlations, 5,480 Markov products, and 6,104 centered-square checks. These calculations are not external review.
