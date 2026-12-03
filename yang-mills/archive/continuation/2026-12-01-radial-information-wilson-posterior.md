# Radial information is small per link in the actual Gaussian Wilson factorization

**2026-12-01. A quantitative separation of auxiliary radial information from the unresolved angular mixing.**

The [stationary chessboard bound](2026-12-01-vacuum-chessboard-latent-failures.md) now gives actual higher moments of the temporal misalignment in the Gaussian factorization. It can pay a radial information bound, not just certify that the auxiliary radii usually avoid zero.

Write \(g_e=R_e n_e\), \(R_e>0\), \(|n_e|=1\), and let \(\mathcal U=(n_e)_e\) denote all directions. Under the true stationary adjacent joint law and Gaussian augmentation, conditional on \(X,Y,\mathcal U\), the radii are independent with density
\[
 q_{m_e}(r)\propto r^3 e^{-r^2/2+m_e r},\quad r>0,\qquad
 m_e=\sqrt\beta\,n_e\cdot(X_e+Y_e).
\]
Use the fixed reference \(q_{2\sqrt\beta}\), not a law fitted to the configuration. For every real \(m\), \(\operatorname{Var}_{q_m} R\le1\): the derivative of the potential \(V'(r)=r-m-3/r\) has slope at least one, and integration by parts gives \(\operatorname{Cov}(R,V'(R))=1\). For two independent radii, monotonicity bounds that covariance below by \(\operatorname{Var}R\). Therefore the log normalization of the exponential family has second derivative at most one, yielding
\[
 D_{\rm KL}(q_m\|q_{2\sqrt\beta})\le\tfrac12(m-2\sqrt\beta)^2 .
\]

## Fourth alignment moment pays the entropy

The true stationary chessboard estimate yields \(\mathbb E|X_e-Y_e|^4\le C\beta^{-2}\), uniformly in the spatial size (integrate the single temporal plaquette tail; the remainder beyond a fixed small threshold is exponentially small). In the Gaussian augmentation \(v_e=g_e/(2\sqrt\beta)=(X_e+Y_e)/2+\zeta_e/(2\sqrt\beta)\), so \(\mathbb E|v_e-X_e|^4\le C\beta^{-2}\), and likewise for \(Y_e\). For \(v_e\ne0\) and unit \(X_e\),
\[
 |n_e-X_e|\le2|v_e-X_e|,\qquad
 1-n_e\cdot X_e=|n_e-X_e|^2/2.
\]
Consequently \(\mathbb E(2\sqrt\beta-m_e)^2\le C/\beta\). This is an angular estimate that remains true after normalizing by the random radius, including rare small radii.

For any predetermined block \(B\) of spatial links denote by \(R_B\) their radii and by \(R_{B^c}\) all other radii. The exact conditional product law still holds conditional on \(X,Y,\mathcal U,R_{B^c}\). Relative entropy with respect to \(q_{2\sqrt\beta}^{\otimes B}\) therefore adds at the conditional level. Its expected value is at most \(C|B|/\beta\). The conditional entropy chain rule gives the bound
\[
 I(X;R_B\mid\mathcal U,R_{B^c})
 \le I((X,Y);R_B\mid\mathcal U,R_{B^c})\le C|B|/\beta.
\]
Indeed the expected relative entropy to the reference splits into the second conditional mutual information and the nonnegative entropy of the conditional radial marginal relative to the reference. No conditional independence in the \((X,Y)\)-marginal is assumed.

For every bounded test \(f(X)\), conditional Pinsker now yields
\[
 \mathbb E\big|\mathbb E[f\mid g]-\mathbb E[f\mid\mathcal U,R_{B^c}]\big|^2
     \le C\|f\|_\infty^2|B|/\beta .
\]
Thus dropping the radii in any predetermined \(o(\beta)\)-link block has vanishing averaged effect on a uniformly bounded posterior probe, even while retaining the entire angular field. It is an averaged comparison, not a uniform bound over posterior conditioning. It does not permit dropping all the radii in a growing physical slice or handling normalized stress packets with diverging supremum.

## A complementary pointwise-curvature diagnostic

In polar variables the radial Hessian of the negative latent log density in a block is
\[
 \operatorname{diag}(1+3/R_e^2)-2\beta\,\operatorname{Cov}_{\xi_g}(n_e\cdot X_e,\ n_f\cdot X_f)_{e,f\in B}.
\]
The expectation of the covariance trace is at most \(C|B|/\beta^2\) by the same fourth moment; the positive matrix has norm at most its trace. Thus the block Hessian is at least \(I/2\) at a random sample with probability at least \(1-C|B|/\beta\). This does not establish uniform convexity along a conditional radial fibre, or any convexity for angles. Seven single-variable quadratures checked the exact conditional variance bound across negative and positive tilts, with variance below one. The estimates above are analytical and under the genuine stationary law.

The unknown collective low-energy channel now lies beyond these local radial estimates: the correlated angular directions (and large radial blocks), the physical calibration, and the weighted collective inequality remain uncontrolled. No mass-gap or continuum-construction claim follows.
