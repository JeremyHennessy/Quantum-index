# The retained curvature on a growing Wilson layer has a pinned Gaussian comparator

This extends the [two-link retained shape law](2026-12-01-two-link-retained-shape-weak-coupling.md) to an overlapping \(w\times w\) layer of the actual long-link Wilson geometry. It gives a quantitative conditional comparison when w grows slowly. Only the layer interior is averaged; the frozen exterior parameters keep their true Wilson distribution. It does not approximate the full spacetime measure by a Gaussian theory.

Use the transverse comb frames of the [growing-width layer test](2026-12-01-growing-width-wilson-layer-haar-bound.md), select all parallel longitudinal links in one layer, and let G be the transverse square-grid graph. Freeze all other links. Each vertex i has \(6-\deg_G(i)\ge2\) external unit staples with sum \(A_i\), and each graph edge \(e=(i,j)\) has one joint face \(\Re[Q_i\bar b_e Q_j^{-1}\bar a_e^{-1}]\). On tree edges both barred connectors are 1; on each non-tree edge each is the corresponding conjugated transverse rectangle holonomy. Let \(\beta\ge2\) and \(\rho=K\sqrt{\log\beta/\beta}\).

On a true sample where all faces incident to the selected links and the two transverse end sections have chord at most \(\rho\), all external staples at vertex i align with the sampled \(Q_i\) to that accuracy; along the comb tree the \(Q_i\)'s differ by at most \(Cw\rho\) from a common direction. Thus on an **exterior-defined** good event implied by this sample condition one has:
- \(1\le\alpha_i=|A_i|\le6\), in fact \(\alpha_i=6-\deg_G i+O(\rho^2)\);
- rotate all \(Q_i\)'s by left multiplication so the root external direction is 1, and write \(A_i/\alpha_i=\exp(d_i/\sqrt\beta)\), with \(\|d_i\|\le D_0=C_K w\sqrt{\log\beta}\);
- the framed \(\bar a_e,\bar b_e\) have principal logarithms of size at most \(D_0/\sqrt\beta\), by rectangular filling. A common left rotation conjugates \(\bar a_e\) and does not change \(\bar b_e\) in the face convention.

These are checks just on the actual frozen fields. The [true-law local tails](2026-12-01-vacuum-chessboard-latent-failures.md) and a union over \(O(w^2)\) incident and transverse faces give their failure probability \(\le C w^2\beta^{-cK^2}\), without postulating all-good macroscopic exterior fields. Here K is fixed. The estimate is used with \(w\le\beta^{1/40}\) and large \(\beta\), well within the scale on which the principal coordinate definitions are valid.

## Comparator and its source response

Write \(Q_i=\exp(z_i/\sqrt\beta)\) in the rotated frame. Let \(\nabla_G z\) have component \(z_i-z_j\) on each chosen graph orientation, and let \(\kappa_e=\sqrt\beta(\log\bar b_e-\log\bar a_e)\) in the matched framed coordinates. The quadratic comparison law of the z variables has density proportional to
\[
e^{-V_0(z)},\qquad
V_0(z)=\tfrac12\sum_i\alpha_i|z_i-d_i|^2+
       \tfrac12\|\nabla_G z+\kappa\|^2.
\]
It follows by expanding the actual one-link and two-link face angles; the first-order Lie argument on a face is \(z_i-z_j+\kappa_e\), not \(z_i-z_j\) on closing edges. Put \(L=\operatorname{diag}(\alpha)+\nabla_G^*\nabla_G\) on vertices. The three components are independent centered Gaussian fluctuations around mean \(\bar z=L^{-1}(\operatorname{diag}(\alpha)d-\nabla_G^*\kappa)\), with covariance \(L^{-1}\) each. For face e define \(r_e=(\nabla_G L^{-1}\nabla_G^*)_{ee}\) and \(m_e=(\nabla_G\bar z+\kappa)_e\). The comparison mean of its \(\beta\)-scaled Wilson action is precisely
\[
\tfrac32 r_e+\tfrac12|m_e|^2 .
\]
For two faces e,f the comparative connected covariance is \(\tfrac32 r_{ef}^2+r_{ef}m_e\cdot m_f\), with \(r_{ef}\) the corresponding edge covariance entry. This follows by Wick contraction of the three independent coordinates. The deterministic response depends on the exterior mismatch through this pinned graph resolvent; it is not a law for the random mismatch.

At fixed exterior, \(L^{-1}\) has a transverse width-independent entry decay: write \(L=D-A_G\) with \(D_{ii}=\alpha_i+\deg_G i\). The rows of \(D^{-1}A_G\) sum to at most \(4/5\) since \(\alpha_i\ge1\), so Neumann series give \(|L^{-1}_{ij}|\le C(4/5)^{d_G(i,j)}\). This applies to the comparator's coefficients, not the quenched correlation length of the actual full field. An independent finite resolvent check used 1,152 entries in grids of widths 2 through 10 at the leading pin \(\alpha_i=6-\deg_G i\), where the row bound improves to \(2/3\).

## Explicit growing-width comparison error

Here is a deliberately conservative uniform comparison, not a formal fixed-dimensional Taylor limit. In the scaled exponential variables the product Haar Jacobian, after canceling constant scale factors, is bounded above. Subtract \(\beta(\sum_i\alpha_i+|E(G)|)\) from the exponent. Its negative is a sum of nonnegative angular defects. The one-link pins alone bound it from below by \(c\sum_i|z_i|^2-CmD_0^2\) on the principal balls; use the triangle inequality to compare angular distances to each shifted pin. The quadratic law has the same type of bound. On the product region \(|z_i|\le1\), each normalization is at least \(c^m e^{-C m(1+D_0^2)}\) since every relative face angle there is \(O((1+D_0)/\sqrt\beta)\). These upper and lower estimates show that for \(R^2=C_0[m(1+D_0^2)+\log\beta]\) with sufficiently large constant \(C_0\), the probability that some \(|z_i|>R\) under either law is \(O(\beta^{-A})\) for any fixed prescribed A. Choose \(C_0\) accordingly. The same applies to any fixed-degree moments of one or two local Gaussian face marks by bounding polynomial tails against the Gaussian envelope; the corresponding actual face mark is at most \(2\beta\).

On the common region \(\max_i|z_i|\le R\) the two log densities (before normalization, including the Haar Jacobian) differ by at most \(C m R^3/\sqrt\beta\): each product-angle defect has cubic Taylor remainder at scaled arguments at most \(O(R)\), there are \(O(m)\) terms, and the Jacobian logarithm is \(O(m R^2/\beta)\). Constants depend on K and the chosen tail target, not w. In particular \(R=O_K(w^2\sqrt{\log\beta})\). Thus the chart density ratio after normalization differs from 1 by \(O(mR^3/\sqrt\beta+\beta^{-A})\) whenever this quantity is small. Each local face mark differs from its quadratic comparator on the chart by \(O(R^3/\sqrt\beta)\); either mark is \(O(R^2)\) there. Applying the same two estimates to products of two marks, and using the tails as above, bounds the absolute error in their means and covariances by
\[
C\frac{m R^7}{\sqrt\beta}+O(\beta^{-A'})
   = O_K\!\left(\frac{w^{16}(\log\beta)^{7/2}}{\sqrt\beta}\right)+O(\beta^{-A'}),
\]
where the tail target A was chosen sufficiently large for any fixed intended \(A'\). In particular the error tends to zero uniformly on passed exteriors at \(w\le\beta^{1/40}\). This is a growing number of **lattice** scales; it does not reach a transverse physical width.

**Next test.** The genuine layer averaging separates a controlled deterministic resolvent from a random exterior mismatch \(d,\kappa\). To advance plan B, one must estimate the latter's signed separated response under the original law, or pay the physical source normalization in a multiscale recursion. The conditional Gaussian approximation here neither propagates the exterior law through another blocking step nor supplies a usable physical mass estimate.
