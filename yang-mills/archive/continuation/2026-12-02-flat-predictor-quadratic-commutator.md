# The quadratic term of the actual SU(2) predictor does not vanish

2026-12-02 UTC. The pinned best-branch predictor has an exact second-order expansion on a fixed flat-background patch. It explains which part survives the first-order cancellation and bounds the isolated Gaussian quadratic coefficient. This is not a uniform nonlinear error for the selected Wilson family.

## Anchored frame response and weighted quaternion log

Use the same [actual flat patch](2026-12-02-flat-weighted-predictor-noise-cancellation.md) with an embedded, unwrapped fine support of side H. Its input links are \(\exp(tX_i)\). At t=0 the anchor-pinned frame score has a unique minimum at all identities: its residuals at zero must vanish for every ordered pair. On the tangent space of frames with center anchored, its Hessian is a positive multiple of \(\sum_{ij}|a_i-a_j|^2\), strictly positive except at zero. The equations in the compact chart are analytic. The local implicit critical point is the minimizing branch for sufficiently small t at a fixed patch, because the [uniform frame bound](2026-12-02-actual-block-predictor-fine-witness.md) confines every global minimizer near the same identity. No geometrically uniform IFT radius is asserted.

Let \(D_{ij}\) be the Lie-algebra first derivative of the route transport i→j, averaged over all route orders in the actual complete patch score. Reversing the order and orientation gives \(D_{ji}=-D_{ij}\). The first frame log derivative at point i is \(a_i=\overline D_0-\overline D_i\), with \(\overline D_i=n^{-1}\sum_j D_{ij}\) and 0 the anchored center. Indeed minimizing the quadratic objective \(\sum|a_i+D_{ij}-a_j|^2\) gives \(a_i-\bar a=-\bar D_i\), including at i=0 by the sum of the stationarity equations, and anchoring gives \(\bar a=\bar D_0\).

For each of the four consecutively oriented raw connector arrays, write its log as \(t c_e(x)+t^2 d_e(x)+O(t^3)\) at offset x, using inverse connectors on reversed sides. An overbar denotes the pinned weight average in x. In an SU(2) quaternion, \(\exp(tc+t^2d)=1+tc+t^2(d-|c|^2/2)+O(t^3)\). Normalizing the weighted Euclidean mean modifies only the real second-order coefficient, so the log of the actual admitted bond prediction has coefficients \(\bar c_e,\bar d_e\). Quaternion inversion (conjugation) commutes with taking and normalizing that weighted mean, so the assertion holds for all orientations.

## Exact second-order correction from averaging before multiplying

Let \(S(x)\) and \(B_{\rm fine}(x)\) be the fine \(L\times L\) loop's first and second logarithmic coefficients at the common offset x. The four raw connectors there telescope to its conjugate by the base-site frame. Its second coefficient is \(B_{\rm fine}(x)+[a_{\rm base}(x),S(x)]\). In contrast, the actual predictor uses four separately averaged logs before multiplying. Baker–Campbell–Hausdorff through order two gives the exact second coefficient of the coarse predicted loop:
\[
 B=\overline{B_{\rm fine}(x)+[a_{\rm base}(x),S(x)]}
   -\frac12\sum_{e<f}
       \overline{[c_e(x)-\bar c_e,\ c_f(x)-\bar c_f]}.
\]
The pair order is the oriented boundary order. This subtracts the difference between the common-offset commutator average and the commutator of the means. No second derivative of the frame appears: those endpoint terms were canceled in the common-offset product, and the remaining difference involves only the first derivatives. The displayed sign and scope were independently checked.

For an explicit nonvanishing mode set all fine X links to A along the first plaquette direction and B₀ along the second, with \([A,B_0]\ne0\), and zero in other directions, throughout the footprint. All four site frames use translation-identical input data and therefore the same minimizing frame in patch coordinates. The four first raw connector tangents are \(LA,LB_0,-LA,-LB_0\), independent of x. Thus \(S(x)=0\) and the averaged cross-offset correction vanishes. But \(B_{\rm fine}(x)=L^2[A,B_0]\) for each x, so the predicted loop retains exactly that quadratic coefficient for **every J**. This is actual non-Abelian curvature, not evidence of a typical noise contribution of that amplitude. It specifically rules out blanket cancellation of all quadratic terms by frame choice or offset averaging.

## Independent tangent noise: exact second-chaos size and a geometric upper

The formula writes \(B(X)=\sum_{i<j}b_{ij}[X_i,X_j]\) for deterministic real coefficients (brackets with duplicate link variables vanish). If all \(X_i\) are independent standard imaginary-quaternion Gaussians, different unordered pairs have zero cross inner product in expectation by centering a singleton Gaussian. Since \([X_i,X_j]=2X_i\times X_j\), \(E|[X_i,X_j]|^2=24\). Therefore
\[
 E|B(X)|^2=24\sum_{i<j}|b_{ij}|^2.
\]
The constant-direction mode implies \(\sum b_{ij}^2\ge L^4/(n_1n_2)\), where \(n_1,n_2\) count the fine links in the support in the two directions: the sum of signed cross-direction coefficients is \(L^2\), so use Cauchy–Schwarz. This ensures a real quadratic Gaussian component for each patch without asserting that it dominates.

For an upper, the coefficient vector of the tangent of any one simple ordered route has Euclidean norm \(O(\sqrt H)\) (it has \(O(H)\) distinct unit entries). Averaging over routes and endpoints keeps that bound for the anchored frame derivative, first connector tangents, and \(S(x)\). The coefficient norm of an antisymmetrized product of two linear forms is at most twice the product of their Euclidean coefficient norms, and the BCH coefficient list of a simple fine rectangle has \(O(L^2)\) squared entries of size at most one. The displayed formula and triangle inequality therefore give \(\|b\|_2\le C H\), or \(E|B|^2\le C H^2\). This improves the crude maximum-angle estimate at the isolated quadratic order. In the flat Gaussian noise comparison with t=\(\lambda^{-1/2}\), \(\lambda\gg H^2 L^2J^3\) would make that quadratic upper smaller than the linear mean-square scale, but says nothing about cubic and higher terms, the actual accepted stage sizes, or nonflat input. In particular the total order-\(\lambda^{-2}\) term of a nonlinear squared norm also contains the linear–cubic cross term; it is not the variance of B alone.

The [homogeneous-mode fixture](2026-12-02-flat-predictor-quadratic-fixture.mjs) checks 27 quaternion expansions with permitted first-frame tangents and independently varied common quadratic frame terms. It is an arithmetic cross-check, not an optimizer on a full patch or a stochastic simulation. The algebraic derivation and sector scopes were checked independently. Next useful work is an actual structure-based improvement to the quadratic coefficient norm or a genuinely uniform remainder on near-flat patches, then comparison with the pinned clock and typical nonflat background. No forced ratio, trace decay, or mass gap follows.
