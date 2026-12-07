# Planar Wilson strip: optimal scalar action balance leaves a quantified band-edge tail

December 7 UTC · Track A C/D1. On the actual spatial strip of consecutive squares (each interior face shares edges with its two neighbors), a single scalar coefficient between the global spatial and temporal action cannot remove the slow band after widening. In the ordered compact weak-coupling limit, even a coefficient chosen separately for every separation can only improve the long-distance covariance from an \(L^{-1/2}\) edge prefactor to \(L^{-5/2}\) times the same lattice exponential. This is a statement about the full quadratic vacuum response of these specified marks, not selected residues alone.

## Actual fixed-width Wilson transfer and limit

Take \(n\) squares in a \(1\times n\) open planar row with common orientation on faces. Temporal links and spatial plaquettes all have price β. Choose a spatial tree of all \(n+1\) upright edges and the \(n\) bottom horizontal edges. The \(n\) top edges are the remaining chord coordinates, giving face holonomies, product Haar and simultaneous conjugation. In temporal gauge apply the independent Wilson motions on the \(3n+1\) edges and restore the spatial tree at the second slice. For fixed tree increments and initial faces, each top increment maps to one final face by left/right translations (inversions may be absorbed in the central even density), preserving its Haar Jacobian. This provides a joint transition density integrated over the \(2n+1\) tree increments. A Taylor chart gives the ordinary oriented face-edge operator \(B\) as the differential of these increments; its Gram matrix \(BB^\mathsf{T}\) has diagonal 4 and first off-diagonals −1. The magnetic potential has limiting Hessian identity in face coordinates. Thus the normal variances for independent three-color Mehler kernels are
\[
\zeta_j=4-2\cos(\pi j/(n+1)),\quad
\rho_j=2/(2+\zeta_j+\sqrt{\zeta_j(\zeta_j+4)}),\qquad 1\le j\le n .
\]
The chart argument for each **fixed** n is the same weighted density comparison as for [two squares](2026-12-06-isotropic-two-square-soft-cluster-parity.md): the conditional product of the rescaled chord densities is uniformly bounded by a constant depending on n; the magnetic envelopes control both endpoint tails and the independent tree increments have normalized Gaussian log tails. In a cutoff of radius \(O_n(\sqrt{\log\beta})\), the restored group products have their curl linearization with polynomial-log times \(O_n(\beta^{-1/2})\) error. The exact marked temporal deficits cost polynomial log weights in this chart; a chord deficit outside it is bounded by \(2\beta\), paid by the endpoint/tree tails. This gives weighted Hilbert–Schmidt convergence at every fixed n, including insertion of the total temporal mark. Constants are not claimed uniform in n. Ground projection gives the corresponding stationary vacuum correlations. No assumption of diagonal finite-β excitation energies across growing n is used.

## Complete fixed-width quadratic covariance

Recap the [time-symmetric spatial bond and full temporal bond conventions](2026-12-07-two-square-spatial-temporal-two-pole-balance.md), acting on all n faces and all \(3n+1\) links, and divide each mark by \(\sqrt{n+1}\). Let S and D be their bond insertions. Subtract the scalar vacuum component for connected comparisons. Given the final and initial Gaussian curl increments, the conditional link squared norm is a constant plus the quadratic cost with inverse Gram matrix; this follows by orthogonal projection onto the row space of B. The constant again pairs only with vacuum. In the normal basis both marked vacuum vectors are sums of the three-color singlet quadratic excitation in each individual mode. No off-diagonal or higher Hermite components occur, because the conditional deficit and magnetic matrices are diagonal quadratics in these modes. Put
\[
v(\zeta)=\frac{\zeta\rho}{1-\rho^2},\quad
s(\zeta)=\frac{\sqrt6\,v(\zeta)(1+\rho^2)}4,\quad
f(\zeta)=\frac{2}{2+\zeta},\quad \lambda(\zeta)=\rho^2.
\]
For \(L\) ordinary transfer factors between disjoint marked bonds, the entire weak-coupling vacuum covariance of \(S-cD\) is exactly
\[
I_{n,L}(c)=\frac1{n+1}\sum_{j=1}^n
 s(\zeta_j)^2\lambda(\zeta_j)^L(1-c f(\zeta_j))^2 .
\]
The Mehler ratios here are only used after the fixed-n compact limit. This geometry differs from the [adjacent-path chain with acoustic modes](2026-12-07-balanced-score-thermal-width-log.md): the planar row with four-edge faces has a positive lower edge at \(\zeta=2\) and this is a vacuum, not fixed-period Bohr budget.

## Optimal edge scale, including lag-dependent tuning

Let \(\lambda_*=(2-\sqrt3)^2\), \(\kappa=1/\sqrt3\), \(A=s(2)^2/(2\sqrt{\pi\kappa})\). Take \(L,n\to\infty\) with \((n+1)/\sqrt L\to\infty\), after the compact limit. At the edge \(\theta=0\),
\(\zeta=2+\theta^2+O(\theta^4)\),
\(\log(\lambda(\zeta)/\lambda_*)=-\kappa\theta^2+O(\theta^4)\), and
\(1-2f(\zeta)=\theta^2/4+O(\theta^4)\).
After scaling \(t=\sqrt L\,\theta\), the tilted Riemann sums concentrate on the half-line with density proportional to \(e^{-\kappa t^2}\). Gaussian domination is uniform: smooth strict monotonicity of \(-\log\lambda(\zeta(\theta))\) gives a lower quadratic cost on \(0\le\theta\le\pi\), and the rescaled grid spacing tends to zero. This pays the integrals with any fixed polynomial factors needed below.

For any fixed \(c\ne2\), \(I_{n,L}(c)\sim A(1-c/2)^2\lambda_*^L L^{-1/2}\). For fixed \(c=2\) the leading coefficient is \(3A/(64\kappa^2)\) times \(\lambda_*^L L^{-5/2}\). One might choose a different \(c\) at every n and L. The exact minimizer of the finite sum is \(\sum w_j f_j/\sum w_j f_j^2\), where \(w_j=s(\zeta_j)^2\lambda(\zeta_j)^L\). Equivalently,
\[
c_{\rm opt}-2=\frac{\sum w_j f_j(1-2f_j)}{\sum w_j f_j^2}
 =\frac{1+o(1)}{4\kappa L}.
\]
At the rescaled edge the optimized residual is \((t^2-E[t^2])/(4L)\), and \(\operatorname{Var}(t^2)=1/(2\kappa^2)>0\) under that half-Gaussian law. Therefore
\[
\inf_{c\in\mathbb R} I_{n,L}(c)
\ \sim\ \frac{A}{32\kappa^2}\lambda_*^L L^{-5/2}.
\]
The coefficient improvement is only the factor \(2/3\) over the fixed edge balance. The infimum includes unrestricted lag-dependent coefficients. Finite-width single-pole tuning does not predict the wide-strip answer because there are order \((n+1)/\sqrt L\) contributing modes near the edge.

## Independent checks and limits

The fixture checks the tridiagonal stencil on explicit eigenvectors, independently evaluates scaled continuum quadrature and several discrete wide-strip variances, and checks both prefactors (116,801 checks). The coefficient formulas and lower bound use the proof above, not fitted numerical slopes. This result follows in the ordered compact limit and in a strip with a gapped lattice rate; it does not control simultaneous compact refinement, the continuum vacuum, the natural ambient exterior in four dimensions, or the full normalized trace. The obstruction is shared with Gaussian comparators and is not evidence of mass generation. The relevant next step is a joint compact/source-relative estimate when the scale itself grows, or a geometry whose lower band is physically soft, rather than further scalar fitting of the same ordered strip.

[Independent fixture](verify-planar-wilson-strip-optimized-balance-edge.mjs).
