# Route averaging improves the actual flat quadratic predictor bound

2026-12-02 UTC. This is a bound on the second-order coefficient of the pinned best-branch SU(2) predictor, not on the full nonlinear predictor in the selected Wilson ensemble.

## Setting and a weighted tensor estimate

Use the [exact quadratic formula](2026-12-02-flat-predictor-quadratic-commutator.md) at an embedded unwrapped patch, with fine side length L, J rolls, and footprint side \(H\asymp JL\). Every log tangent is a linear functional of the imaginary-quaternion fine links; its real coefficient vector is indexed by *oriented-coordinate* links in a fixed orientation convention. In the quadratic term, write the coefficients of \([X_i,X_j]\) for unordered distinct pairs after choosing a fixed ordering. Bounds below also hold in the ordered tensor convention up to a constant, since taking the antisymmetric part is bounded on the tensor Hilbert space.

The pinned weight w is the product in four coordinates of \(a=u_L^{*J}\), and [the flat linear analysis](2026-12-02-flat-weighted-predictor-noise-cancellation.md) gives \(\|w\|_2^2\le C/(L^4J^2)\). The same characteristic-function bounds with exponent J instead of 2J give \(\|a\|_\infty\le C/(L\sqrt J)\) by Fourier inversion.

For families of real coefficient vectors \(v_x,z_x\), an elementary bound repeatedly used below is
\[
 \left\|\sum_x w_x\,v_x\otimes z_x\right\|_2^2
 \le \sup_x\|v_x\|_2^2\,\left\|\sum_x w_x |z_x|\right\|_2^2.
\]
Indeed, expand the squared norm as a sum of products of inner products and use \(|\langle z_x,z_y\rangle|\le\langle |z_x|,|z_y|\rangle\). The absolute-value envelope is coordinatewise. This argument does not assume independent offsets.

## Bare fine BCH and conjugation

For the average fine rectangle BCH part, group each ordered pair of unit boundary links by the two edge orientations and their relative fine displacement \(\Delta\). A common offset translates the first link but leaves this displacement unchanged. For parallel side pairs, there are \(O(L)\) relative displacements and at most L pairs for each, so their sum of squared multiplicities is \(O(L^3)\). For perpendicular sides, the displacement fixes both longitudinal positions and there are at most \(O(L^2)\) occupied displacements, each with bounded multiplicity. There are only four sides. After grouping, the coefficient for each relative displacement is a convolution with w of a sequence whose \(\ell^1\) norm is at most a constant times the multiplicity. Young's bound and summing squared over the displacement groups give squared BCH norm at most \(CL^3\|w\|_2^2\le C/(LJ^2)\). Thus a bare average of fine commutators is controlled much more strongly than an average of their pointwise norms.

For the conjugating term \(\overline{[a_{\rm base}(x),S(x)]}\), the frame tangent has pointwise coefficient norm squared at most \(CH\) by the simple-route bound. The perimeter tangent \(S(x)\) is a translate; the averaged absolute envelope weighs at most \(\|w\|_2\) times its \(\ell^1\) perimeter \(4L\). The tensor inequality bounds the squared conjugation coefficient by \(CH/(L^2J^2)\). This estimate retains positional averaging even though the frame and the perimeter can reuse the same fine links.

## Offset mismatch: propagate a route's coefficient envelope

The first frame tangent at x in one patch is \(\overline D_0-\overline D_x\) from the previous calculation. The first term is independent of x and disappears when subtracting the weighted offset mean of a given connector tangent. Here \(\overline D_x\) averages the signed tangent of ordered routes from x to a **uniform destination y in the entire patch box** \([-(J+3)L,(J+3)L]^4\), over all coordinate orders, by the literal [Patch.score](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Patch.lean#L99-L115). The destination is not instead sampled from the smaller roll box. The centered weight x and the averaging y are independent product measures; this represents the deterministic two averages, not independence of Wilson fields.

Consider a particular unit link in direction k. For each fixed route order, while the k-th leg is traversed the three transverse coordinates of the path are fixed: each equals either its initial coordinate \(x_j\) or its destination coordinate \(y_j\), depending on whether that axis has already been traversed. To hit the given link all three must match. Because x and y are independent product variables and both transverse marginal point masses are at most \(C/(L\sqrt J)\), this matching has probability at most \(C/(L^3J^{3/2})\). Ignore the additional longitudinal requirement. Signed route coefficients in absolute value are bounded by this unsigned incidence envelope. Its \(\ell^1\) mass is at most \(CH\) by route length. Therefore the squared \(\ell^2\) norm of the x-averaged absolute envelope of \(\overline D_x\) is at most \(CH/(L^3J^{3/2})\). The same holds in each translated corner patch. Subtracting a weighted mean costs at most twice the envelope in norm. The straight connector tangent is a translated L-link path, with squared envelope at most \(L^2\|w\|_2^2\). Putting the two endpoint route bounds and the straight path together gives the bound \(CH/(L^3J^{3/2})\) for the squared envelope of every centered connector tangent \(c_e(x)-\bar c_e\).

Since each of those centered tangents also has pointwise squared coefficient norm at most \(CH\), apply the tensor inequality to the commutator covariance terms. Their total squared coefficient norm is at most \(CH^2/(L^3J^{3/2})\). This controls the part omitted by the bare rectangle estimate; no statistical independence of the four connectors is used.

## Outcome for the isolated quadratic term

Combining the three bounds gives
\[
 \sum_{i<j}|b_{ij}|^2
 \le C\left(\frac1{LJ^2}+\frac{H}{L^2J^2}
                +\frac{H^2}{L^3J^{3/2}}\right)
 \le C\frac{\sqrt J}{L}\qquad(H\asymp JL).
\]
For standard independent imaginary Gaussian tangents the quadratic coefficient has squared expectation \(24\sum|b_{ij}|^2\). Compared with the actual flat linear scale \(1/(\lambda L^2J^3)\), the isolated quadratic upper at \(t=\lambda^{-1/2}\) is smaller if \(\lambda\gg L J^{7/2}\). This is a considerably weaker sufficient scale separation than the former \(H^2L^2J^3\) condition on this one component. It is not asserted necessary, and does not control the linear–cubic cross term, higher derivatives, exit from the minimizing branch, or the typical nonflat prior. No evidence identifies the selected clock as in this regime.

The [route-envelope diagnostic](2026-12-02-flat-quadratic-route-fixture.mjs) enumerates the exact transverse order subsets and the longitudinal crossing probability for 25 \((L,J)\) pairs. It checks the relevant scale but does not simulate the nonlinear Wilson field; internal independent review checked the product endpoint law and the algebraic inequalities. To use this result for actual flagged coarse predictors still requires a qualified typical-background estimate and nonlinear remainder. Nothing here gives a signed cover ratio, trace decay or mass gap.
