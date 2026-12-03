# The centered noise-only quadratic coefficient has a uniform terminal-depth bound

2026-12-02 UTC. This bounds all quadratic insertions, including the frame and path terms, for **flat bare input and independent injected noises in the stage-centered law coupling**. It is not a uniform nonlinear expansion about the actual nonflat Wilson input.

Use the [stage-centered recursion](2026-12-02-stage-centered-quadratic-noise-recursion.md) from level j+1 to j with bare linear and quadratic fields zero at N, and use \(\widehat\beta_j\) for the numerical clock. Then
\[
 X_j=A_jX_{j+1}+Z_j,\qquad
 Y_j=A_jY_{j+1}+F_j,\qquad
 F_j=B_j(X_{j+1})+\tfrac12[Z_j,A_jX_{j+1}].
\]
Here \(Z_j\) are the independent central principal log arrays at each stage, with rate at least \(c\widehat\beta_j\); the coupling is exact on gauge-invariant laws for each sufficiently small parameter t at fixed finite geometry. These coefficient fields are finite polynomials in independent input noises, not approximations of the true t=1 output.

## Local fourth and second moments

For every fixed positive link at level j+1, \(X_{j+1}\) is the direct \(Z_{j+1}\), if present, plus propagated deeper layers. The squared counting norm for the composed straight-link response from deeper level i is at most \(C/(D_{j+1,i}^2 J(i)^2)\), \(D_{j+1,i}=\prod_{\ell=j+1}^{i-1}L_\ell\ge3^{i-j-1}\). For a sum of independent centered scalar logs with per-variable fourth moment bounded by \(C/\lambda^2\), expansion of the fourth power gives a bound \(C(\sum c_e^2/\lambda_e)^2\): the only surviving index patterns are four copies of one or two copies of two variables. Apply this per color and use the principal-log Gaussian tail for these fourth moments. Summing the squared coefficients over the deeper layers proves
\[
 \sup_e\|X_{j+1,e}\|_{L^4} \le C/\sqrt{\widehat\beta_j}.
\]
This includes uniformity in all admissible finite N,p with the necessary support embedding, not convergence of the shooting rates.

A path tangent sum over \(O(H_j)\) links has \(L^4\) norm \(\le C H_j/\sqrt{\widehat\beta_j}\) by Minkowski, where \(H_j=(2(J(j+1)+3)+1)L_j\). The first frame derivative is a difference of averaged such path sums, so obeys the same bound. Each path BCH contains \(O(H_j^2)\) terms, bounded by the individual link fourth moments and Hölder; every bracket involving a first frame derivative and a path sum satisfies the same combined bound. The mean over offsets is a probability average. The final noise bracket is controlled in the same way. Consequently
\[
 \sup_e\|F_{j,e}\|_{L^2}\le C H_j^2/\widehat\beta_j.
\]
Each vector \(F_{j,e}\) is centered: the independent central laws and equivariant quadratic maps make its expectation invariant under all common color rotations. This is not an assertion of independence between stages.

## A finite-range coefficient field at each source level

Let \(a_i/a_j=(\prod_{\ell=j}^{i-1}L_\ell)^{-1}\). Put the predictor cone in unwrapped boxes, or choose compatible periods large enough for the following supports. Within any level-i array the ancestral footprint of one link of \(X_{j+1}\), measured in common physical coordinates, is contained within
\[
 C\sum_{r=j+1}^{i} a_r(J(r+1)+5)
 \le C'a_{j+1}(J(j+2)+5)
\]
of its anchor. The last inequality uses \(L_r\ge3\) and \(J(r+1)\le J(j+2)+(r-j-1)\). It is uniform in i and N. Add the local \(O(H_j)\) stencil of \(F_j\), measured in units \(a_{j+1}\). Since \(a_{j+1}L_j=a_j\), the support radius for \(F_j\) is at most \(R_j=C(J(j+1)+5)\) in level-j lattice units for every underlying array. Thus \(F_{j,e},F_{j,e'}\) at centers more than \(2R_j+O(1)\) apart use disjoint variables at every stage and are independent. Use cyclic distance on an embedded-tile torus. There are \(O(R_j^4)\) possible nonzero covariance neighbors per link, including its finite choice of directions. Centering and Cauchy–Schwarz for them give, for any deterministic coefficient current c,
\[
 \left\|\sum_e c_e F_{j,e}\right\|_{L^2}
   \le C R_j^2\|c\|_{\ell^2}\sup_e\|F_{j,e}\|_{L^2}.
\]
For example, bound the covariance sum by \(\sum_{e,e':\,{\rm near}}|c_ec_{e'}|\) times the supremum variance and use \(2|c_ec_{e'}|\le c_e^2+c_{e'}^2\). This uses independence of deterministic noise ancestry only. True nonlinear Wilson fields need not have this finite dependence.

## Sum the propagated coefficients, not their worst-case point values

At output plaquette p the quadratic log is the perimeter contraction of \(Y_m\) plus the local ordered perimeter BCH of \(X_m\). The latter has \(L^2\) norm at most \(C/\widehat\beta_m\), by the same linear fourth-moment argument including the direct layer. The perimeter pullback through the linear A maps to stage j is exactly the [composed current](2026-12-02-flat-inherited-noise-uniform-tail.md), since the stage-centered first coefficient uses just A. For \(j>m\) it has norm \(\le C/(D_{m,j}J(j)^{3/2})\); for \(j=m\) the current is the ordinary four-edge one. Therefore the stage-j insertion contributes at most
\[
 \frac{C R_j^2 H_j^2}{\widehat\beta_j D_{m,j}J(j)^{3/2}}
 \quad(j>m)
\]
to the final \(L^2\) norm; the direct j=m insertion is bounded by \(CH_m^2/\widehat\beta_m\). Sum by Minkowski, without assuming cross-level independence of these insertions.

For the [selected clock](2026-12-02-actual-clock-flat-predictor-control.md), \(L_j\le\log\widehat\beta_j\) and the adjacent hatted identity give \(\log\widehat\beta_j\le\log\widehat\beta_m+C(j-m)\), for sufficiently deep m. Also \(J(j+1)\le J(m+1)+j-m\). Dropping \(J(j)^{3/2}\ge1\) and using \(D_{m,j}\ge3^{j-m}\), the series is bounded explicitly:
\[
 \|Q_p^{(2)}\|_{L^2}
   \le \frac{C}{\widehat\beta_m}
      [1+(\log\widehat\beta_m+1)^2(J(m+1)+5)^4].
\]
The same weighted geometric series restricted to \(j\ge m+s\) bounds the *late insertions*, uniformly over terminal depth and compatible periods. This tail is not the contribution of all terms containing at least one late input variable. Late inputs may also enter earlier insertions. Because \(J(m+1)^2\lesssim\log\log\widehat\beta_m\), the displayed full coefficient is \(o(\widehat\beta_m^{-1/2})\) as m grows; the output linear noise itself has that latter scale from the direct four edges. The result controls the whole quadratic polynomial in this centered coupling, not the polynomial in every parameterization of the based vector.

This does not replace the unbounded-depth estimates for finite noise at t=1. The open step is a uniform remainder or a nonperturbative replacement, as well as the actual nonflat bare field and a calibrated separated physical observable. No rate stabilization, physical trace contraction, signed-sector estimate, or mass gap follows.

Independent internal review checked the moment bound, ancestry radius, and summability. The [exact covariance fixture](2026-12-02-noise-ancestry-overlap-fixture.mjs) passed 192 local polynomial overlap checks; this checks the row argument, not the nonlinear Wilson law.
