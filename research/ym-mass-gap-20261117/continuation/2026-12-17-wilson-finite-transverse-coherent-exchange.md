# Finite transverse exchange survives checkerboard elimination in the compact Wilson action

Track A, C. Base 07a3cd0544b3dcd62f289c87bf1cbecbf01f2ae8. This upgrades the [coherent exterior Hessian calculation](2026-12-17-wilson-retained-transverse-stiffness.md) to a relative finite-amplitude estimate, including antipodal stars, and to a signed-source identity for the original compact conditional law. The fields considered are coherent along the integrated wrapping lines. Nothing here asserts that those exterior fields are typical or that their curvature Hessian is a physical Hamiltonian.

## 1. Uniform relative estimate for the exact radial star

Keep the exact same wrapping-line construction. With L the line length and r=|sum of four retained adjacent quaternion values| in [0,4], its log factor is
    F(r)=log integral exp[beta sum_i x_i dot x_(i+1) + beta r sum_i x_i^0] prod_i dx_i.
Define m(r)=F'(r)/(beta L). The slope is positive for r>0 by global sign averaging, zero at r=0, at most one, and equals the mean axial component of a site by periodic translation. We prove, uniformly over L>=6 and beta sufficiently large,
    0 <= 1 - [F(4)-F(r)]/[beta L(4-r)]
       <= C/beta + C log(beta)/(beta L),        0<=r<4.
When 3<=r<4, the final length term is not needed. At r=4 the same relative statement holds by taking the one-sided derivative. In particular the error is O(1/beta) in this relative normalization along the physical logarithmic path where L dominates log(beta).

For 3<=r<=4 the exact single-site field is c_i = r e_0 + x_(i-1) + x_(i+1), with |c_i|>=1 and angle(c_i,e_0)<=arcsin(2/3)<pi/3, uniformly over both neighboring spins. The usual Haar polar density on S^3 is proportional to sin²(theta); it gives E(|x_i-c_hat_i|² | others)<=C/beta. To see it directly, the denominator after removing its maximum is bounded below by c (beta|c_i|)^(-3/2) using a cap of radius (beta|c_i|)^(-1/2); the numerator with an extra 2(1-cos(theta)) is bounded above by C (beta|c_i|)^(-5/2), by Gaussian comparison on [0,pi/2] and an exponential bound on its complement. This is the standard compact angular integral (compare [DLMF 10.32.2](https://dlmf.nist.gov/10.32.E2)), not a distributional approximation. Likewise the uniform gap between arcsin(2/3) and pi/3 gives Pr(angle(x_i,e_0)>pi/3 | others)<=C beta^(3/2) exp(-c beta). In the second bound the event lies outside a fixed positive angle about c_hat_i. Both statements apply to every site and all periodic lengths.

On the event that both neighbors lie in their pi/3 caps, c_i^0>=r+1>=4. Thus
    |c_hat_i-e_0| <= |(c_i)_perp|/c_i^0
                   <= (|x_(i-1)-e_0|+|x_(i+1)-e_0|)/4.
Off that event use the deterministic chord bound 2 and the sum of the two single-site bad probabilities; no independence assumption. Minkowski's inequality for the L² triangle and translation (or taking the maximum over sites) gives Q<=C beta^(-1/2) + Q/2 + C beta^(3/4)exp(-c beta/2), Q=||x_i-e_0||_2. Therefore 1-m(r)=Q²/2<=C/beta uniformly for 3<=r<=4. Integrating this slope pays the arbitrarily small denominator 4-r; simply subtracting two rough log-partition bounds would not.

For r<=3 the deficit 4-r is at least one and the following endpoint bound is enough. Restricting every site at field 4 to the beta^(-1/2) cap gives
    F(4) >= 5 beta L - (3/2)L log(beta) - C L.
For the upper bound F(r)<=r beta L+F(0), drop the closing bond at field zero by its bound exp(beta). Integrating the remaining open chain successively gives F(0)<= beta+(L-1) log(z_beta), z_beta=integral exp(beta q(g)) dg<=C exp(beta) beta^(-3/2), by the same Haar angular estimate. Thus F(4)-F(r)>=beta L(4-r)-C L -(3/2)log(beta), while F'<=beta L gives the upper bound. This pays even r=0 where there is no unique preferred direction. There is no mesh-scale clipping, small-angle assumption, or discarded rare star in this coherent calculation.

As an exact geometric corollary, set E_star=sum_{a<b}|s_a-s_b|². Unit quaternion algebra gives (4-r)(4+r)=E_star, so E_star/8<=4-r<=E_star/4. The relative radial estimate makes the entire nonlinear reduced energy comparable to this retained transverse Dirichlet cost with an order-beta coefficient. It is a comparison on the coherent submanifold, not a marginal domination inequality after integrating fluctuations around it.

## 2. Finite neighboring-column mixed log-odds with a relative lower bound

Pick two odd sites across the same even site along one transverse axis at separation two, all others fixed at the north pole in the declared coherent plane. For L>=6 the sites share exactly that one even star. Rotate both neighbors through the same angle t, with 0<=t<=pi/2; each rotation acts coherently along its full line. All other stars depend on at most one angle and cancel exactly from the mixed four-corner log odds. Put c=cos(t/2). The star radii are 4 at the base, r10=r01=2 sqrt(1+3c²) when one rotates, and r11=4c when both rotate. One has
    delta_r = 4 + r11 - 2 r10
            = 8c(1-c)/(1+c+sqrt(1+3c²)).
For c>=1/sqrt(2), delta_r>=sqrt(2)(1-c). Each of 4-r10 and 4-r11 is <=4(1-c). Applying the relative estimate to the three terms gives
    F(4)+F(r11)-2F(r10)
       = beta L delta_r [1+O(beta^(-1)+log(beta)/(beta L))]
uniformly for all 0<t<=pi/2; the t=0 identity is exactly zero. In particular for large beta the four-corner response is positive and comparable to beta L t², including a shrinking amplitude. The result is not a replacement of the unchanged transverse propagation by a signed derivative comparison. It specifically precludes a weak finite-transverse-coupling premise in this geometry. The preceding longitudinal log-odds estimate applies to distant changes along a line and does not contradict this extensive across-line statement.

## 3. Original signed magnetic readout without a Taylor truncation

Separate the two opposite pairs of staples into sums S_3 and S_4. The actual compact conditional mean of each wrapping-line spin is m(r)(S_3+S_4)/r for r>0, by invariance fixing the pole. For the signed pair-even mark beta[(D_3+ +D_3-)-(D_4+ +D_4-)], the exact mean is
    beta m(r) (|S_4|²-|S_3|²)/r.
At h=0 it is zero directly by the sign symmetry. Thus a common large field does not by itself erase an anisotropic difference of pair coherences. For the separate example s_3± = exp(± i t), s_4±=1, 0<=t<=pi/3, one obtains r=2+2 cos(t)>=3 and the exact mean 2 beta m(r)(1-cos(t)), with relative error O(1/beta) against 2 beta (1-cos(t)). This keeps the original sign and physical prefactor symbolic; it is not the complete kinetic-plus-magnetic scalar stress. Comparing two actual nearby coherent fields does not yet give their integrated connected response.

## 4. Decision

Coherent transverse stiffness is now a genuinely nonlinear finite-response obstruction to weak-coupling decimation of this form, not an isolated Taylor coefficient. It remains compatible with a massless neutral sector and with hidden low-energy weight. No statement is made that rare coherent exteriors dominate the ambient measure or that close full-volume distributions have close relative source weights. Further refinements of the same coherent radial approximation should stop here: the unpaid issue is nonlinear **ambient** transverse transmission (or genuine signed physical magnetic dynamics), where the conditional distribution of retained departure from coherence is needed. The complete normalized stress inverse-5/2 moment, common threshold and continuum theory are untouched.

[Fixture](verify-wilson-finite-transverse-coherent-exchange-2026-12-17.mjs) independently verifies 26,047 quaternion stars, 1,024 finite four-corner distance identities, and 682 finite signed cases. As a separate compact-integral numerical check, direct nested Haar polar quadrature for a two-spin periodic chain (two occurrences of the bond, not the transverse theorem's lattice volume) computes F and its slope for beta 4 through 128; the mixed/radial ratio rises from about .92937 to .99779. The uniform theorem is analytic, not inferred from this small comparator or externally refereed.
