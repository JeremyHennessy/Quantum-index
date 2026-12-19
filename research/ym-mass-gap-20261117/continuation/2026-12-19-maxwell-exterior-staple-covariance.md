# Independent link colors leave a sharp Maxwell exterior correlation
December 19 UTC · Track A C/D1 · exact massless quadratic comparator to the original Wilson squared contrast, with all stencil signs retained

The exterior conditional mean isolated by the [original Wilson staple-contrast estimate](2026-12-19-wilson-staple-mismatch-conditional-noise.md) has a Gaussian Maxwell counterpart with a strictly positive leading long-range coefficient in **every** direction. Its continuum spatially integrated rest correlation is exactly proportional to \(t^{-5}\), so the inverse fifth diverges. The method that pays innovations independently on each color does not control this term. This is not an estimate of non-Abelian Wilson decay.

## 1. Free conditional mean with the same oriented contrast

Take the noncompact Maxwell action \(S(A)=\frac12\sum_p F_p^2\), \(F=dA\), in four Euclidean dimensions at unit coupling. Write the six incident oriented curvatures with coefficient \(+1\) of \(A_e\) as \(F_i=A_e+\xi_i\). For the scalar squared-action contrast \(w_i=\frac12F_i^2\) the original one-link conditional coordinate is \(A_e=-\bar\xi+Z,\ Z\sim N(0,1/6)\). This conditional calculation is on a spanning-tree gauge whose tree does not include the active link, with harmonic periods fixed on cycles not using it; for two separated links the lattice remains connected after deleting both, and on sufficiently large tori choose the tree and the four periods off both. The removed gauge and harmonic directions have constant Jacobian and change no curvatures. Equivalently the calculation is a scalar Gaussian completion along the \(A_e\) coordinate after fixing the exterior. The gauge-invariant statements below do not depend on the selected tree or period values. For distant links the two one-link fluctuations are independent conditional on the exterior of both.

The centred difference \(w_i-w_j-\mathbb E[w_i-w_j\mid\mathcal H]\) is exactly \(Z(\xi_i-\xi_j)\), because the midpoint \(Z^2\) term cancels. Consequently the actual exterior conditional mean for the squared contrast is
\[
 V_e^{\rm M}=\tfrac16 \sum_{i<j}(F_i-F_j)^2
            =\sum_i F_i^2-\tfrac16(\sum_i F_i)^2.
\]
In particular there is **no** stochastic variance surrogate in place of the exterior observable. The single-link innovation is genuinely paid, yet at nonincident links the full squared-contrast covariance is exactly the covariance of these exterior means, by the same orthogonality used for Wilson.

## 2. Complete orientation form and spatial decay in the free control

For a direction-1 link the signed continuum face list is \((F_{12},-F_{12},F_{13},-F_{13},F_{14},-F_{14})\): the two neighboring faces of each orientation share the link with opposite incidence. Thus the continuum quadratic mark after subtracting its mean by Wick ordering is \(M=2\sum_{j=2}^4:F_{1j}^{\,2}:\). This follows as the leading tensor of the lattice stencil, not by guessing the signs of the adjacent squares. In the infinite-volume continuum with unit normalization the scalar fundamental solution is \(G(x)=1/(4\pi^2 |x|^2)\) and the gauge-invariant curvature covariance is
\[
 C_{jk}(x)=-\delta_{jk}\partial_1^2G-\partial_j\partial_kG
 =\frac{(1-2n_1^2)\delta_{jk}-2n_jn_k}{\pi^2|x|^4},\quad n=x/|x|,\quad j,k=2,3,4.
\]
It can be computed in a diagonal Gaussian potential representation; adding a pure-gradient covariance does not change \(F\). The angular matrix has eigenvalues \(-1,1-2n_1^2,1-2n_1^2\), with the same squared-norm formula when the transverse projection of \(n\) vanishes. Wick's identity gives the full connected kernel
\[
 \operatorname{Cov}(M(0),M(x))
   =\frac{8}{\pi^4|x|^8}\big[1+2(1-2n_1^2)^2\big].
\]
For clarity, the coefficient is \(8\): the mark coefficient \(2\) squares to \(4\), and each connected Wick square contributes \(2\,C_{jk}^2\).

This also describes the leading term of the actual lattice comparator at large separation. In lattice Fourier variables the curvature covariance symbol is the product of first differences and the reciprocal of \(\sum_j 4\sin^2(k_j/2)\), with bounded stencil phases. Its leading homogeneous term is the continuum one above. After a smooth cutoff at the origin the remainder satisfies \(|\partial^\alpha R(k)|\le C_\alpha |k|^{1-|\alpha|}\): expand the explicit first-difference, phase and denominator factors. On a dyadic annulus of radius \(u\) repeated integration by parts bounds its Fourier coefficient by \(C_M u^5(1+u|x|)^{-M}\); summing low annuli for \(M>5\) and integrating the smooth complementary symbol gives \(O(|x|^{-5})\). The same argument identifies the leading homogeneous term via the infinite-space fundamental solution; a fixed cutoff changes it only by terms decaying faster than any power away from the origin (high-frequency derivatives of order \(>4\) are integrable). Constant shifts from the face centers are already in the phases and hence only alter the remainder. Squaring in the finite Gram formula gives an \(O(|x|^{-9})\) remainder for the lattice exterior covariance. This is a bound in the free comparator, not a Gaussian approximation to the interacting Wilson law.

## 3. Rest threshold and the failed inference

Take direction 1 spatial and write \(x=(\mathbf x,t)\), \(t>0\). Integrating the connected kernel uses, at \(t=1\),
\[
 \int_{\mathbb R^3}\frac{1}{(1+|\mathbf x|^2)^4}\,d^3x=\frac{\pi^2}8,\ 
 \int_{\mathbb R^3}\frac{x_1^2}{(1+|\mathbf x|^2)^5}\,d^3x=\frac{\pi^2}{64},\
 \int_{\mathbb R^3}\frac{x_1^4}{(1+|\mathbf x|^2)^6}\,d^3x=\frac{3\pi^2}{640}.
\]
They follow by integrating Gaussian monomials in the gamma representation of the denominator. Scaling in \(t\), the exact continuum rest kernel and its positive Laplace density are
\[
 C_{\mathrm{rest}}(t)=\frac{23}{10\pi^2}t^{-5},\qquad
 \rho(d\omega)=\frac{23}{240\pi^2}\omega^4\,d\omega .
\]
Here the three integrals occur as \(3I_0-8I_1+8I_2=23\pi^2/80\); Laplace normalization uses \(\Gamma(5)=24\). Thus the actual softened exterior signal alone has \(\Theta(\eta^5)\) rest shell weight and logarithmically divergent inverse fifth. This does not identify \(M\) with the complete signed stress trace or provide an interacting bound. It shows an exact positive remote signal that remains even when **every** link-color conditional innovation is controlled. Do not add local innovation estimates as if they bound the exterior means. Move to a Wilson-specific cancellation/transfer mechanism for those means or for the original signed observable.

[Exact fixture](verify-maxwell-exterior-staple-covariance-2026-12-19.mjs) checks the stencil reduction, squared-norm angular identity, quadratic conditional contrast and rest integral arithmetic.
