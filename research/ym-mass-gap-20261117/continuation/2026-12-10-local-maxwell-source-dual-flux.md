# A priced boundary flux for the whole local massless curvature source

December 10, 2026 UTC · Track A C/D1 · base 00c0b8eb6be3ced4c2382a7de4e732d17f7bde53. The [interacting cut form](2026-12-10-native-wilson-cut-form.md) reduces a possible decay argument to finding an independently priced solution of a cut-marginal weighted divergence equation. The [one-mode Maxwell test](2026-12-10-native-cut-covariance-ellipsoid.md) obstructs a universal slow-mode inverse bound. This calculation makes a materially different test: retain the **entire normalized local quadratic curvature source**, not a single Fourier witness. It has a cheap source-specific flux on a fixed physical scale despite the gapless marginal, and its exact optimal large-distance price grows linearly in separation, ruling out obtaining a mass-independent exponential rate from this sort of bounded physical-scale price. This is a solved free comparator, not a compact Wilson transfer theorem.

## 1. An exact solution for the original complete two-cut Gaussian posterior

Use one noncompact Maxwell color, isotropic mesh \(a\), a transverse three-torus initially finite, either the original finite normal period \(P=Na\) or the vacuum comparison \(P=\infty\), and cuts at \(\pm r\) normal lattice steps from the marked plaquette at the origin; \(R=ar>0\) and \(2r<N\) if periodic. The zero transverse momentum contributes zero to the marked spatial curl, and pure gauge directions are removed. Real transverse Fourier coordinates give the same norm formulas as Fourier sums with Parseval; do not count a conjugate mode twice. Use unit norm coordinates on each cut. The gauge-invariant marked spatial curl is \(C=D_1q_2-D_2q_1\), with nonzero-transverse multiplier norm squared \(\widehat k_\parallel^2=4\sin^2(k_1/2)+4\sin^2(k_2/2)\). Its normalized source is
\[
 F=(\beta a^{-4}/2)(C^2-E C^2).
\]
This is the local curvature-square component used in the [earlier Maxwell Schur benchmark](PHYSICAL-NORMALIZED-MASSLESS-SCHUR-BENCHMARK-20261130.md), not the classically vanishing full Maxwell stress trace or the physically selected interacting Wilson stress packet.

Condition on the complete exterior of the central slab. In the relevant transverse sector the exact original Gaussian Markov bridge has the same conditional mean as conditioning on both full cuts. At transverse momentum \(k\), put \(\omega=2\operatorname{arsinh}(\sqrt{\sum_j4\sin^2(k_j/2)}/2)\). The mean of each centered transverse mode at zero is the sum of the two endpoint modes divided by \(2\cosh(r\omega)\). Thus the projected linear curvature \(\xi=E[C\mid\mathrm{cut}]\) uses only the symmetric endpoint modes, whose variances in normalized cut coordinates are \(G_+(k)=g_0(k)+g_{2r}(k)\), with the original cyclic or vacuum Green function. Its conditional residual covariance does not depend on the cut. Consequently the **actual** retained source is
\[
 h=\frac{\beta a^{-4}}2(\xi^2-E\xi^2)
\]
with no artificial removal of its low-momentum part.

Write \(\xi=\sum_i b_i Z_i\) in independent standard normals \(Z_i\) of the full symmetric transverse cut coordinates; set \(w_i=b_i^2\ge0\) and \(A=\beta a^{-4}\). In the underlying unit cut metric, the positive weighted Gaussian operator \(\mathcal L=-\operatorname{div}_\rho\nabla\) has quadratic Hermite eigenvalues \(\lambda_i+\lambda_j\), with \(\lambda_i=1/G_{+,i}\) on the contributing coordinate. This follows by applying the ordinary anisotropic Gaussian diffusion operator directly to \(Z_iZ_j-\delta_{ij}\); compare the standard Hermite setup in [Bourguin, Campese, Leonenko and Taqqu, Gaussian example](https://orca.cardiff.ac.uk/id/eprint/111434/1/pearson_fmt_03_20_18_revision.pdf#page=16). These are cut-update eigenvalues, not physical Hamiltonian energies. The quadratic solution \(u=\mathcal L^{-1}h\) gives \(W=\nabla u\) exactly satisfying \(-\operatorname{div}_\rho W=h\). For any other solution, its difference with \(W\) has zero weighted divergence and is orthogonal to \(\nabla u\) by integration by parts; hence the displayed \(W\) minimizes \(\|W\|_2^2\). Exact Wick contraction and differentiation give
\[
 B=\|h\|_2^2=\frac{A^2}{2}\Big(\sum_i w_i\Big)^2,\qquad
 T=\min\|W\|_2^2=
 \frac{A^2}{2}\sum_{i,j}\frac{w_iw_j}{\lambda_i+\lambda_j},
\]
\[
 \|\nabla W\|_2^2
 = A^2\sum_{i,j}\frac{w_iw_j\lambda_i\lambda_j}{(\lambda_i+\lambda_j)^2}
 \ \le\ B/2.
\]
The last inequality is a true derivative-cost bound, not an extrapolation of a local Poincaré inequality. Product and diagonal Hermite terms are both retained. The constant is independent of the size of the cut.

## 2. Fixed physical separation and exact scaling of the flux price

First take the transverse torus to infinite volume at each regulator, then \(a\to0\) at fixed physical \(R>0\) and finite \(P>2R\) (or on the vacuum line). Let \(\rho=P/R\) in the following dimensionless formula only. At physical momentum \(p=k/a\),
\[
 (\beta a)G_+(ap)\longrightarrow G(P,R,p)
 =\frac{\cosh(P|p|/2)+\cosh((P/2-2R)|p|)}
        {2|p|\sinh(P|p|/2)}.
\]
In the vacuum case \(G=(1+e^{-2R|p|})/(2|p|)\). The symmetric bridge factor is \(1/(2\cosh^2(R|p|))\) in the variance. Therefore \(A\sum w_i\) tends to the integral of
\[
 \frac{p_1^2+p_2^2}{2\cosh^2(R|p|)}\,G(P,R,p)
\]
against \(d^3p/(2\pi)^3\). For \(T\), the same two variance measures are multiplied by \(1/(\Lambda_p+\Lambda_q)\) after multiplying \(T\) by \(\beta a\), with \(\Lambda=1/G\). Justification: the lattice symbol satisfies \(\omega(ap)/a\asymp|p|\) uniformly in the rescaled Brillouin zone. For fixed \(R\) in the qualifying geometry, the cut covariance divided into thermal and vacuum factors satisfies \((\beta a)G_+(ap)\le C(|p|^{-1}+1/(P|p|^2))\). The bridge coefficient gives exponential suppression at high momentum. Hence the scaled variance density is bounded by \(C(|p|+1/P)e^{-cR|p|}\); the two-mode inverse multiplier is at most the one-mode cutoff covariance \((\beta a)G_+(ap)\), locally integrable in the three transverse directions. The same envelopes justify the transverse Riemann sums away from the removed zero mode and dominated convergence at fixed physical separation. No ultraviolet coincident source norm is used.

With \(x=R|p|\), and angular integrations canceled from the quotient, put
\[
 g_\rho(x)=\frac{\cosh(\rho x/2)+\cosh((\rho/2-2)x)}{2x\sinh(\rho x/2)},
 \qquad \vartheta_\rho(x)=\frac{x^4g_\rho(x)}{2\cosh^2 x}.
\]
The exact comparison cost is
\[
 \lim_{a\to0}\frac{\beta a T}{B}=R\,c(\rho),\quad
 c(\rho)=
 \frac{\int_0^\infty\int_0^\infty
        \vartheta_\rho(x)\vartheta_\rho(y)
        [g_\rho(x)^{-1}+g_\rho(y)^{-1}]^{-1}\,dx\,dy}
      {(\int_0^\infty\vartheta_\rho(x)\,dx)^2}.
\]
At \(\rho=\infty\), \(\vartheta_\infty(x)=x^3/(e^{2x}+1)\). For any \(\rho\ge2\) the positive denominator is bounded below by the contribution of \(1\le x\le2\), uniformly in \(\rho\). On the same square \(g_\rho\) and its inverse are bounded above and below uniformly, giving a positive lower bound on \(c\). The upper estimate above gives a finite uniform upper bound; alternatively use \(g_\rho\lesssim x^{-1}+x^{-2}\), \(\vartheta_\rho\lesssim(x^3+x^2)e^{-c x}\) directly. This proves two-sided order \(R\), uniformly over \(P/R\ge2\) in the limiting comparison; it makes no assertion of uniform finite-regulator error over every simultaneous limit. The least full cost with a nonnegative derivative term and a coefficient of order \(\beta\) on the vector-field norm has order \(B R/a\): the optimal L² lower bound and the trial derivative bound squeeze its leading scale. In vacuum \(B\) itself is exactly a positive constant times \(R^{-8}\) after the continuum limit. A physically priced flux therefore exists for the **local** source on any fixed physical collar, even though a universal cut-gap inequality fails and even though the actual decay is polynomial.

## 3. What the certificate can and cannot pay

The result tests the real obstruction to the [Wilson form route](2026-12-10-native-wilson-cut-form.md): a source-dependent flux price of order \(B/a\) *at a fixed distance* can be established without a cut gap. The missing interacting advantage would have to improve the large-distance \(R\) factor or exploit actual signed dynamics. One must not infer a common mass gap from Fredholm solvability, finiteness of the source-weighted inverse cut form, or any rate shared by the gapless comparison. Neither the complete Wilson source nor its physical inverse-5/2 moment was evaluated here. The exact cut-update rate and the physical spectral rate remain different operators. Next test a source-specific interacting mechanism that prices the low transverse/neutral inverse weight at **growing** physical separation; a Gaussian continuation without such a new input is excluded by this result.

**Verification.** [Fixture](verify-local-maxwell-source-dual-flux.mjs) checks 7,560 divergence coefficients, 252 flux duality identities and 252 independent Wick fourth moments exactly over a prime field. It separately computes 18 midpoint quadratures; the finest gives \(c(\infty)\approx0.14513\) and \(c(4)\approx0.16671\). The convergence and positivity are proved analytically; these decimals are sanity checks, not certified interval bounds or external review.
