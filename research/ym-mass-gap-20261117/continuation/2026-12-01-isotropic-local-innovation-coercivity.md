# Local innovation coercivity in the actual isotropic Wilson transfer

This returns to the unaltered isotropic law. It rules out certain purely local candidate low-energy vectors and quantifies simultaneous link innovations. It does not bound the full physical gap.

Let \(X=X_j\) in the actual stationary temporal-gauge history, with physical Doob operator \(P=K^*K\) from the [Gaussian bank factorization](2026-12-01-two-bank-neutral-source-transfer.md). Write \(\mathcal D(f)=\langle f,(I-P)f\rangle\). Since \(Kf=\mathbb E[f(X)\mid G_j]\), \(\mathcal D(f)=\mathbb E\operatorname{Var}(f(X)\mid G_j)\).

## A simultaneous bound on independent colors

Condition further on both adjacent banks and frozen exterior to a set D of links, no two of which belong to the same spatial plaquette. Then the actual bridge on D is a product of one-link tilted Haar laws: the Wilson action on the remaining variables is additive after conditioning. By total variance
\[
\mathbb E\operatorname{Var}(f\mid G_{j-1},G_j,X_{D^c})\le\mathcal D(f).
\]
In this random product fiber write \(f=\sum_{S\subset D}f_S\) using products of the single-coordinate mean projections and residual projections. At fixed banks and exterior the components are orthogonal; the nonempty ones sum in squared norm to the conditional variance. Further freezing all active variables except e leaves a variance whose average on that fiber is \(\sum_{S\ni e}\|f_S\|^2\). Thus summing these one-link variances weights each component by \(|S|\), and cannot be bounded by the block variance for arbitrary f without a degree factor. If f is a sum of functions each using at most d active links, only \(|S|\le d\) occur, so the sum is bounded by \(d\) times the block variance.

On a dyadic spatial torus of side at least four use six colors: a link's orientation and the parity of its transverse coordinates. No same-color pair shares a spatial plaquette. Consequently for f of active degree at most d in each color,
\[
\sum_e \mathbb E\operatorname{Var}(f\mid G_{j-1},G_j,X_{\hat e})
\le 6 d\,\mathcal D(f).
\]
There is no volume factor. Conditional variance here is expressly measured after including both banks; this is not an unconditional spatial Poincaré inequality. Simple parity geometry was verified on 4,752 oriented-face sides in three even tori; the subset weights were checked by exact arithmetic in 16 seven-coordinate product examples.

## A volume-uniform estimate for fixed-stencil polynomials

There is also a polynomial, rather than exponential, weak-coupling lower bound for an observable f supported on m specified links and polynomial of fixed total degree d in their quaternion coordinates, regardless of whether its links share plaquettes. We use **physical** neighboring slices \(X_{j-1},X_{j+1}\) instead of Gaussians here. Positivity of P gives \(\langle f,(I-P^2)f\rangle\le 2\mathcal D(f)\), and its left side is \(\mathbb E\operatorname{Var}(f\mid X_{j+1})\). Conditioning further on the other neighbor and on the exterior of the stencil can only reduce this average.

The actual two-neighbor slice bridge has density proportional to \(W(x)\exp[\beta(X_{j-1}+X_{j+1})\cdot x]\); the ground factors cancel by the ordinary Markov transfer just as in the bank bridge. With only the m stencil links active and all other links frozen, the log density relative to its product Haar has Hessian operator norm at most \(C_m\beta\) everywhere: each plaquette contributes a bounded mixed or pure quaternion derivative, each link has four incident spatial faces, and the pin has norm at most \(2\beta\) per link. At a global density maximizer on the compact product its gradient is zero. Thus on a product ball of radius \(\beta^{-1/2}\) in each factor its value is at least \(e^{-C'_m}\) times the maximum, uniformly over the conditioning. Since the normalization is at most the maximum (Haar has mass one), the **normalized** density is at least \(e^{-C'_m}\) on that ball.

For completeness a crude uniform small-ball norm estimate suffices. Rotate each ball center to 1 on \(S^3\), and parameterize by \(u(z)=(1-|z|^2,2z)/(1+|z|^2)\) on \(\mathbb R^3\). For \(f-c\), multiplication by \(\prod_{i=1}^m(1+|z_i|^2)^d\) gives a polynomial of total degree at most \(2dm\) in the product coordinates. On a fixed-radius ball the denominator and Haar Jacobian are bounded above and below. At radius r, scaling \(z\mapsto rz\) multiplies a numerator coefficient of degree k by \(r^k\). Norm equivalence on fixed-degree polynomials for the unit product chart and injectivity of restriction from the original finite-dimensional function class yield a lower bound \(c_{m,d}r^{3m+4dm}\|f-c\|_{L^2(\mathrm{Haar})}^2\) for the restricted norm squared. The rotations preserve the polynomial class and the Haar norm, so this is uniform over centers. Replace r by a constant times \(\beta^{-1/2}\) and take the infimum over constants c. The conditional variance in that bridge is at least \(c_{m,d}\beta^{-3m/2-2dm}\operatorname{Var}_{\mathrm{Haar}}(f)\). Since the supremum norm of \(f-\mathbb E_{\mathrm{Haar}}f\) on that stencil is bounded by a fixed-class constant times its Haar \(L^2\) norm, the actual stationary variance is at most a fixed-class constant times the Haar variance. Combining gives, for \(\beta\ge1\),
\[
\mathcal D(f)\ \ge\ c_{m,d}\,\beta^{-3m/2-2dm}\operatorname{Var}_{\rm vac}(f).
\]

Under logarithmic tuning the ratio of that bound to a diverges, so such a strictly local fixed-degree polynomial cannot **itself** be a bounded-physical-energy vector with nonzero variance. This is a Rayleigh quotient statement, not a statement that the spectral measure of a local polynomial has no low-energy component. A substantial high-energy/contact fraction is compatible with arbitrarily slow low-energy components, and constants here deteriorate with growing stencils or degrees. In particular it is not a mass-gap statement for a physically smeared source. The missing comparison is between collective exterior dependence and summed innovations; the independent colors do not supply it.
