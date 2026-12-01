# The exact midpoint channel does not identify single-slice magnetic curvature

Scope: finite-regulator obstruction to an exact or uniformly pointwise identification, including fixed-physical spatial smearing. It is not an actual-law lower bound in the continuum.

The [contact-noise calculation](2026-12-01-neutral-plaquette-gaussian-calibration.md) gives an exact separated covariance for its own paired-slice source. Can a different estimator of the same Gaussian observations use the lattice Bianchi identities and spatial smearing to exactly recover the single-slice magnetic source? Not in this form.

## Exact paired histories with the same full Gaussian data law

Take an even periodic spatial lattice of spacing a, and use temporal gauge for two adjacent slices. Let \(\theta=c/\sqrt{\beta}\), \(c>0\) fixed and \(\theta\) small, and \(u=\exp(i\theta)\) in a common abelian subgroup of SU(2). Let \(Y_e=X_e^{-1}\) on all positively oriented spatial links. Compare the two histories:

1. Flat: every positively oriented \(X_e=u\).
2. Curved: the \(x\)- and \(z\)-directed links remain \(u\); the \(y\)-directed links starting at \(x\)-coordinate \(j\) are \(u^{(-1)^j}\).

Both have \(S_e=(X_e+Y_e)/2=\cos\theta\) for **all** links and the same temporal defects \(1-X_e\cdot Y_e=1-\cos(2\theta)\). Therefore their full Gaussian data \(g_e=2\sqrt\beta S_e+\zeta_e\), including radii and all angular interdependencies, have identical conditional laws. The assertion is made in a common representative; randomizing by common spatial gauge rotations preserves equality. Both examples satisfy the exact lattice Bianchi identities because all plaquettes come from genuine link assignments. All unit-cube plaquettes approach identity at the microscopic weak-curvature scale.

For the flat history every \(X\)- and \(Y\)-spatial plaquette is identity. For the curved history every \(xy\)-plaquette has angle \(\pm2\theta\) on each slice, including across the periodic seam; the \(xz\)- and \(yz\)-plaquettes remain identity. For a nonnegative smooth spatial test f of positive integral on a fixed physical torus, define
\[
F_{a,f}(X)=a^3\sum_{x} f(ax)\,\beta(1-\Re X_{xy}(x)).
\]
Along even regulators \(aL\) fixed, the flat value is zero and the curved value tends to \(2c^2\int f\). The same is true for the average of the two endpoint observations. Spatial smearing does not remove this deterministic discrepancy: although the signed curvature alternates, the action is quadratic. This does not assume a stress normalization or identify the pinned stress source.

For any square-integrable estimator based only on this bank, the larger conditional mean-square error on these two histories is at least \(\tfrac14|F_{\rm flat}-F_{\rm curved}|^2\), by their common data law and the elementary two-target inequality. This also rules out uniformly pointwise asymptotic replacement even before applying a divergent physical normalization.

## Finite-volume support versus a continuum conclusion

With respect to independent Haar pairs each regular link midpoint \(S_e\), with \(0<|S_e|<1\), has positive density on the open annulus. Conditional on it, the difference \(D_e=(X_e-Y_e)/2\) is uniform on the two-sphere of radius \(\sqrt{1-|S_e|^2}\) orthogonal to \(S_e\). This follows from simultaneous Euclidean rotations preserving Haar and the transitive stabilizer of the midpoint; the radial variable has positive density since the pair dot product does on \((-1,1)\). For the actual finite Wilson pair, the strictly positive continuous pair density relative to Haar changes that product of sphere measures by a strictly positive weight. The exact examples lie at an interior common midpoint. Using continuous local sphere coordinates near that midpoint, the curved and flat neighborhoods contain disjoint ranges of \(F_{a,f}\) while both have positive conditional probability on an open set of midpoints. Consequently \(\mathbb E\operatorname{Var}(F_{a,f}\mid S)>0\) at fixed regulators when the weighted \(xy\)-probe is nonzero. For any square-integrable estimator of it from g, its mean-square error under the true joint law is at least this conditional-variance term: conditioning on S and g does not change the law of either history given S. The argument gives **no uniform quantitative lower bound** on that variance. It does not establish a separated covariance obstruction or show that these histories are typical.

## Checks and decision

Integer verification used \(u=(3+4i)/5\) and enumerated both slices, both histories, and all spatial plaquettes on L=4,8,16, including wrap. All 56,064 real-part checks matched: the 9,344 curved \(xy\)-faces had the same numerator \(-175\) over \(625\), and all others numerator \(625\) over \(625\). In each case exact link midpoints and temporal dot products are \(3/5\) and \(-7/25\) independent of orientation sign.

This closes two versions of the midpoint question: no exact single-slice recovery and no deterministic recovery by fixed-physical spatial smearing, even under exact Bianchi. It leaves actual-law cancellation of the unobserved orientation fluctuations at separated times possible. Next: use an explicitly one-sided source insertion in the positive factorization (not a reconstruction from the midpoint bank), and test whether its connection to the physical two-point function survives without reintroducing coincident noise.
