# Two compact Wilson squares: no single spatial–temporal balance cancels both even poles

December 7 UTC · Track A C/D1. In the actual homogeneous, vacuum-normalized two-square Wilson strip, the literal spatial minus temporal action on one bond **retains** the slow even mode previously detected by endogenous sign agreement. Its weak-coupling matrix element is \(3/5\) of the pure spatial bond matrix element. An exact coupling-dependent coefficient can cancel the first pole at fixed β, but then it necessarily retains the next even pole. This comparison concerns these two specified actual bond marks, not a prescribed four-dimensional stress tensor.

## Compact source definitions

Use the same open graph of two shared-edge squares and the homogeneous compact \(T=MKM\), here divided by its largest eigenvalue. Let \(H=\beta(2-\operatorname{Re}U-\operatorname{Re}V)\) be the spatial slice action. Its time-reflection-symmetric bond insertion is \(S=(HT+TH)/2\) (one-half of the total mark on the two slices). Write \(D\) for the insertion into the same bond of the total **unscaled-in-time**, dimensionless temporal deficit \(\beta\sum_{j=1}^{7}(1-\operatorname{Re}G_j)\), where \(G_j\) are the seven link increments in the compact kinetic integral. Keep both spatial half-weights and the same scalar transfer normalization. The seven increments integrate through the same two three-link paths and one common link. Equivalently D is the negative common temporal-price derivative times β, with any derivative of the scalar kinetic or vacuum normalization a multiple of T and therefore irrelevant to vacuum-to-excited matrix elements. Both S and D are symmetric operators even under exchange of the two squares. Covariance with the bounded sign-agreement block is computed by the ordinary transfer with these bond insertions; subtracting the vacuum product removes the vacuum term.

## Two ratios in the weighted compact limit

For the normal coordinates of the fixed-graph limit let \(\zeta=3,5\), and let \(\rho=(2+\zeta-\sqrt{\zeta(\zeta+4)})/2\) be the one-coordinate Mehler ratio. Let \(v\) be the corresponding stationary ground variance before rescaling the coordinate to variance one. Given the two endpoint field increments, the seven Gaussian link increments in a single color are standard normals conditioned by the two path sums. Their minimum squared norm is the endpoint displacement cost \( |\Delta X|^2/3+|\Delta Y|^2/5\) in the normal coordinate basis (the path Gram matrix has eigenvalues 3 and 5); the orthogonal complement is independent of the constraints. With all three colors this gives a constant plus \( |\Delta X|^2/(2\cdot3)+|\Delta Y|^2/(2\cdot5)\) for the conditional temporal action. The constant has no off-diagonal contribution. In the actual compact marked kernel the same weighted chart comparison applies to the sum of the seven exact deficits: after cutting off logarithms this mark grows at most quadratically in the cutoff, and away from it every marked link is controlled by its own Gaussian tail times a polynomial. For a dependent last link the deficit is bounded by a constant times the squares of the endpoint and free log coordinates on the chart, and the outside is bounded by \(14\beta\) times the superpolynomial fixed-graph tail. This is a fixed-geometry weighted Hilbert–Schmidt comparison of actual kernels, not a comparison of auxiliary kinetic energies with physical energy.

The color-singlet quadratic excitation in one normal mode has ground-law representative \((|Z|^2-3v)/(\sqrt6\,v)\). The stationary two-slice joint law has \(\operatorname{Cov}(Z,Z')=\rho v I\). Pairing S or D with this excitation at one end and vacuum at the other, the other independent mode drops out after centering. Wick contraction gives
\[
 s_\zeta=\frac{\sqrt6\,v}{4}(1+\rho^2),\qquad
 d_\zeta=\frac{\sqrt6\,v}{2\zeta}(1-\rho)^2 .
\]
Indeed the covariance of the centered \(Z\) square with \(Z'\) square has a factor \(\rho^2\); with the squared displacement the factor is \((1-\rho)^2\). The spatial mark carries the two half weights, while the temporal mark ranges over the whole bond. Since \((1-\rho)^2=\zeta\rho\), their ratio is
\[
 d_\zeta/s_\zeta=\frac{2\rho}{1+\rho^2}=\frac{2}{2+\zeta}.
\]

## No common cancellation, and an exact one-mode tuning control

On this invariant space the first two centered **even** eigenvectors are the two quadratic contractions, with compact eigenvalues tending to \(\rho_x^2\approx0.04356076\), \(\rho_y^2\approx0.02128624\), both simple and isolated. Indeed the only other color-singlet quadratic contraction is odd, and degree at least 3 costs no more than \(\rho_x^3<\rho_y^2\). Let \(s_x(\beta),d_x(\beta),s_y(\beta),d_y(\beta)\) be their actual compact matrix elements, with phase selected by the limits. Weighted convergence implies their nonzero limits above. In the weak-coupling limit:
- \(S-D\) retains \(3/5\) of the first spatial coefficient and \(5/7\) of the second.
- Exact first-pole tuning \(S-c_\beta D\), with \(c_\beta=s_x(\beta)/d_x(\beta)\to 5/2\), leaves the second coefficient tending to \(2s_y/7>0\).
- The two rows have nonzero determinant because \(2/5\ne2/7\); hence for sufficiently large β no nonzero linear combination of these two bond marks can cancel both. The fixed coefficient \(5/2\) cancels only at the limiting first-mode matrix element, not necessarily at finite β or at growing separation.

The [endogenous sign agreement](2026-12-07-native-two-square-sign-agreement-even-mode.md) has a nonzero overlap with the first pole. The same strict radial monotonicity proof, exchanging roles of \(X,Y\), proves nonzero overlap with the second: both coordinate persistences are positive. Therefore, in a connected covariance with sign agreement, \(S-D\) has the actual first even exponential, and \(S-c_\beta D\) has the actual second even exponential with uniform relative geometric error for large β. The exact spacing is measured in the number of unmarked transfer factors between the two disjoint marked bonds. This result is not an inferred equality from comparison of bare link-update modes.

## Scope and checks

The independent checker differentiates the explicit two-slice Gaussian precision with each tilted mark, checks exact integer cross-products for the general ratio, and verifies both residues (3,403 checks). The Wick and compact norm arguments carry the result, not the numerical derivative. Both modes and their distinct balance ratios can occur in Gaussian controls; this result prevents assuming a universal spatial–temporal cancellation, not a proof of dynamical mass generation. Four-dimensional geometry, the full normalized signed scalar source, growing spatial supports, and the first inverse spectral moment remain open. Further fixed-width coefficient tuning is not a physical bridge; the next decisive step must test an actual wider spatial separator or move to a distinct physical estimate.

[Verification fixture](verify-two-square-spatial-temporal-two-pole-balance.mjs).
