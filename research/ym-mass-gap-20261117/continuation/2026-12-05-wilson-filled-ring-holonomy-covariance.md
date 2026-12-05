# Retained holonomy in the fully activated spatial Wilson ring

December 5, 2026 UTC · Track A / C and D1. Closing the [filled open strip](2026-12-05-wilson-typical-rung-history-gaussian-contraction.md) into a ring leaves an actual flat spatial holonomy. In the fixed-box weak-coupling limit we compute its law and bound both terms of the ambient covariance of local rung-history marks. The common holonomy does transmit a nonzero quadratic signal, but at a rate set by winding around the spatial ring. In particular this is not a result obtained by pinning that degree of freedom.

## Actual ring limit

Use the [fully activated compact spatial ring](2026-12-05-wilson-filled-strip-source-weighted-temporal-tails.md) of q≥3 cells with open time 0,…,T and original boundary functions 1. Both rows wrap, with all temporal and spatial faces active at the same coupling. Work in open temporal gauge; then use time-constant vertex gauges to fix q initial rungs and q−1 initial bottom links. Keep the last initial bottom link H. Before the action this coordinate has Haar measure. At each H all minima in the remaining chart consist of identity rungs and non-wrap links, and two equal wraps H, constant in time.

With respect to this flat representative, the sum of squared distances of free links to their respective representatives is bounded by a fixed-box constant times the total action deficit, uniformly in H. At the initial slice each private top link is determined up to its face deficit by the fixed initial tree and H. At later times follow each link back to its initial value by temporal increments, using bi-invariance and the triangle inequality. This gives Gaussian domination of the scaled charts, negligible tails away from the flat family and normalized convergence, jointly in H and the fluctuation coordinates, at each fixed q,T. Haar Jacobians have the same leading factors for charts translated by H as for identity charts. Common residual conjugation is retained, not separately divided out.

As in the open strip, split the real time Laplacian into constant and nonconstant modes. For rungs and tree-fixed bottom links, the initial constraints determine their constants from the nonconstant modes. The initial bottom wrap is the coordinate H and its fluctuation has fixed zero initial value. The completely free top constants can be traded one-for-one for the q mean face curls, also at the seam, because each contains its own top constant with identity or orthogonal coefficient. This integration gives an H-independent factor. In the nonconstant time mode of eigenvalue λ, after selecting consistent frames, the two cell-private paths have independent quadratic kinetic coefficient λ. Their difference supplies covariance 2/λ before the face term. At the seam the rung difference is A_i−R A_{i+1} with R=Ad H (inverting H is equivalent). Completing the squares and using V=√λ A gives the q-block precision
\[
 Q=I+c(2I-S-S^\ast),\qquad c=(\lambda+2)^{-1},\qquad S^q=R,
\]
where S is the orthogonal shift with this seam. The private-mode integrations add only H-independent constants. These marks are functions of the whitenable rung data in the rooted chart, not arbitrary quantities with explicit spatial winding dependence.

## Exact free-energy tilt and local marginal

Put k=(1+4c)^−1/2, r=2c/(1+2c+√(1+4c))≤r_*:=2−√3, and x=r^q. The factorization Q=(c/r)(I−rS)(I−rS*) gives det Q=(c/r)^{3q}det(I−xR)^2 by cyclic elimination; the last determinant is strictly positive. Hence
\[
 d\mu(H)\ \propto\ \prod_{\lambda>0}\det(I-r_\lambda^q\operatorname{Ad}H)^{-1}\,dH .
\]
Using the three unit-modulus eigenvalues and x≤r_*³, the log density oscillation relative to Haar is bounded by C T r_*^q. This is a weak tilt if q dominates log T, not suppression of H itself. For instance at each fixed T and q→∞ the measure converges to Haar, so the full-holonomy adjoint character retains variance tending to 1.

The inverse is the infinite-line Green function k r^|d| summed over twisted images: at sites with oriented displacement d its block in compatible frames is
\[
 k\sum_{n\in\mathbb Z}r^{|d+nq|}R^n
\]
up to the inverse twist convention. Applying Q gives the unit source. At the same site its covariance divided by k has eigenvalues in [(1−x)/(1+x),(1+x)/(1−x)], obtained by summing each unit-circle eigenvalue δ of R to give (1−x²)/|1−xδ|². Between distinct sites the operator norm is at most k(r^d+r^{q−d})/(1−x). Whiten on both sides and apply singular-value diagonalization and the [Gaussian Hermite identity](https://dlmf.nist.gov/18.18.E28) across all time and color modes: the conditional maximal correlation is at most C(r_*^d+r_*^{q−d}). In particular for arbitrary marks f,g having finite actual second moments the conditional covariance term after integrating H is bounded by this factor times the square roots of the averaged conditional variances. That normalization uses the true conditional variances, not the reference variances below.

## The newly retained holonomy contributes to ambient covariance

Let ν be the H-independent product law of centered N(0,k_λ I_3) for a single rung in the scaled modes. For each H, its actual conditional single-site law ν_H has relative covariance eigenvalues e with |e−1|≤2x/(1−x)<1. Direct integration of the squared Gaussian density ratio gives
\[
 1+\chi^2(\nu_H\Vert\nu)=\prod_e[e(2-e)]^{-1/2}
 \ \le\ \exp\!\left(C\sum_{\lambda>0}r_\lambda^{2q}\right).
\]
For f in L²(ν), subtract ν(f) and apply Cauchy–Schwarz to the density ratio minus one. Thus |ν_H(f)−ν(f)|≤√χ² · ||f−ν(f)||_{L²(ν)}. Apply this to both local marks and use covariance Cauchy–Schwarz over the *actual* H law (subtracting any fixed constants can only increase the estimates of the variances). The resulting bound for the covariance of the two conditional means is
\[
  \left(e^{C\sum_\lambda r_\lambda^{2q}}-1\right)
  \|f-\nu(f)\|_{L^2(\nu)}\,\|g-\nu(g)\|_{L^2(\nu)}.
\]
The two-term ambient estimate applies when both respective sets of norms are finite. No density comparison on the full ring is needed. In the range T r_*^{2q}≤1 the coefficient is O(T r_*^{2q}); the estimate remains a (possibly large) upper bound outside that range.

**Nonzero control and sharp power.** Take the same single-mode norm-square at each site. Its conditional mean is k[3+2x Tr R+O(x²)], uniformly in H, and is nonconstant for every finite q and λ, as seen by comparing R=I with a rotation by π. The two conditional means are identical by the diagonal Green function, so the ambient contribution is their strictly positive variance. At fixed T and q→∞ it is asymptotic to 4k²r^{2q}: the H law tends uniformly to Haar, for which the adjoint character has mean zero and variance one by orthogonality. Removing or fixing the holonomy would incorrectly return zero for this term.

## Scope, negative controls and verification

This is the fully interacting compact action's **fixed-box Gaussian limit**, not an estimate uniform at finite β. Its winding suppression comes from a grounded spatial Gaussian row and can also occur in an appropriate Gaussian comparator. A direct winding observable is not suppressed even here. No conclusion follows for typical nonlinear increments in an expanding box, collective contractible modes in full transverse geometry, arbitrary physical stress normalization, or the original-period full scalar spectral measure. Neither the missing inverse moment nor any mass threshold is established. A nonlinear comparison would need to control source-weighted winding response and contractible neutral covariance without a full-volume density ratio; the present calculation provides a benchmark for distinguishing them.

Separate internal review checked gauge charts, Haar tilt, temporal constants, the covariance split, exact χ² and the nonzero asymptotic. The [diagnostic fixture](verify-wilson-filled-ring-holonomy-covariance.mjs) independently compares image sums and determinants with twisted Fourier diagonals: 2,550 determinant comparisons, 38,250 Green-block comparisons, 35,700 canonical-correlation caps, and 2,550 χ² scalar checks. Floating-point fixtures are not the proof or external peer review.
