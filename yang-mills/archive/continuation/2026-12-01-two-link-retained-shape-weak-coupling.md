# The retained Wilson shared-face shape has a nondegenerate local law

The [interacting layer test](2026-12-01-interacting-layer-average-haar-bound.md) documented loss of the common rotation in a long normalized product. Here test the **relative curvature** that the rotation never touches, in the actual isotropic SU(2) Wilson law. This provides a nonzero local benchmark, not a physical-scale limit or a nonzero separated covariance.

Select two adjacent parallel positively oriented longitudinal links. They share exactly one spatial or spacetime plaquette on the stated ordinary four-dimensional geometry. Freeze all other links. Use the two tree frames from the shared face to make transported unit quaternions \(Q_1,Q_2\); the common face then has normalized trace \(Q_1\cdot Q_2\). Let \(A_i\) be the sum of the five other unit staples after this fixed frame change. Relative to product Haar the **exact** conditional density is proportional to
\[
\exp\{\beta[A_1\cdot Q_1+A_2\cdot Q_2+Q_1\cdot Q_2]\}.
\]
The scalar shape mark is \(F=\beta(1-Q_1\cdot Q_2)\). With \(Q_1=V,Q_2=Vw\), integrating out V gives the exact distribution on the retained relative quaternion w, whose density relative to Haar is proportional to
\[
e^{\beta\Re w}\,Z_{S^3}\!\left(\beta|A_1+A_2 w^{-1}|\right),\qquad
Z_{S^3}(l)=\int e^{l\Re V}\,dV .
\]
This is not a two-independent-link approximation; the shared Wilson face and the collective tilt remain. The norm formula uses the transposed real orthogonal right-multiplication map.

## True weak-field exteriors and their uniform local limit

Put \(\alpha_i=|A_i|\), \(n_i=A_i/\alpha_i\). If the actual 11 incident faces all have chord at most \(K/\sqrt\beta\), each staple direction lies close to its sampled \(Q_i\) and \(Q_1,Q_2\) are close. In particular \(5-C K^2/\beta\le\alpha_i\le5\) by the dot product with \(Q_i\), and \(|n_1-n_2|\le C K/\sqrt\beta\). The [actual stationary weak-field tail](2026-12-01-vacuum-chessboard-latent-failures.md) and a finite union bound show that this exterior-defined good condition has probability at least \(1-C'e^{-cK^2}\) for sufficiently large \(\beta\) and fixed K, uniformly in the dyadic volume. No conditioning on the plaquettes of a whole large region is needed.

On any such exterior rotate \(n_1\) to 1 and write \(n_2=\exp(d/\sqrt\beta)\) with d a bounded real imaginary quaternion. Use principal exponential coordinates \(Q_i=\exp(z_i/\sqrt\beta)\) after the common rotation (the antipodal set is null). Taylor expansion of the exact conditional density gives the Gaussian reference
\[
\exp\!\left\{-\tfrac12[\alpha_1|z_1|^2+
              \alpha_2|z_2-d|^2+|z_1-z_2|^2]\right\}.
\]
This is uniform on compacts of the z variables and parameters \(4\le\alpha_i\le5,\ |d|\le C K\). It also gives uniform convergence of all fixed polynomial moments needed for F. To justify the tails, subtract the constant \(\beta(\alpha_1+\alpha_2+1)\) from the exponent. The shared-face term is then nonpositive. Each radial linear tilt suppresses squared geodesic distance from its center with a uniform constant; for the shifted center use \(\operatorname{dist}(Q_2,n_2)^2\ge \tfrac12\operatorname{dist}(Q_2,1)^2-\operatorname{dist}(n_2,1)^2\). In the scaled coordinates the resulting envelope is \(C_K e^{-c(|z_1|^2+|z_2|^2)}\), with the scaled Haar Jacobian bounded above and a fixed-size neighborhood giving a uniform positive normalization lower bound. Also \(F\le C(|z_1|+|z_2|)^2\). These bounds justify the uniform moment limit by a compact truncation argument.

Under the reference, \(z_1-z_2\) has isotropic variance per component \(v=(\alpha_1+\alpha_2)/D\), mean \(\mu=-\alpha_1\alpha_2 d/D\), where \(D=\alpha_1\alpha_2+\alpha_1+\alpha_2\). Hence the conditional mean and variance of F differ by \(o(1)\) from
\[
\tfrac32 v+\tfrac12|\mu|^2,\qquad \tfrac32 v^2+v|\mu|^2
\]
respectively, since the limiting mark is \(|z_1-z_2|^2/2\). In particular \(v\ge2/7\) on the stated range and the true conditional variance is at least \(3/49\) for all sufficiently large \(\beta\) on these exteriors. The variance is not merely a random gauge frame variance; the mark was invariant under the common rotation throughout. Conversely this does **not** mean the conditional mean has nonzero long-distance variation. Its \(|\mu|^2/2\) term is the scaled exterior mismatch, and its correlations are not determined here.

Independent quadrature of the exact one-variable shape density for the aligned exterior \(A_1=A_2=5\) gave mean 0.42826365, variance 0.12215115 at \(\beta=128\), approaching \(3/7\) and \(6/49\). These check the local distribution; the lower bound on true good exteriors follows from the analytic uniform estimate.

**Next test.** The common-rotation erase map leaves genuine local curvature, but most or all of this conditional variance may be contact noise. Track the exterior-dependent part of this mark under blocking or in separated covariances, with its physical scaling stated. Do not promote the nondegenerate local distribution to a physical rate or a mass-gap claim.
