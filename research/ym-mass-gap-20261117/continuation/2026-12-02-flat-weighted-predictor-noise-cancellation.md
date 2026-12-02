# The pinned predictor cancels inherited noise to first order near a flat input

2026-12-02 UTC. This gives a sharp linearized cancellation for the actual SU(2) predictor of one chosen patch, and an exact weak-noise limit with the earlier prediction fixed flat. It is not an estimate of the probability of flat input or a joint nonlinear Wilson bound.

## Actual branch and derivative

Use [the pinned patch's roles and weights](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Patch.lean#L50-L111): one offset is the sum of J independent uniform rolls on the centered four-dimensional L-box. Thus its weight \(w\) is the product over four coordinates of \(a=u_L^{*J}\), where \(u_L\) is uniform on a centered length-L integer interval. These are J rolls in one patch, **not J RG stages**. Work on the embedded box with no aliasing. For a fixed coarse plaquette p put the fine links \(U_e=\exp(tX_e)\) for imaginary quaternions \(X_e\); let \(H\) bound the side of the padded footprint and \(M=\max |X_e|\).

Every ordered route has chord \(O(tHM)\) from identity. For sufficiently small \(tHM\) depending on the positive frame and bond cuts, both minimizing branches are admitted: the center axial comparison in usesMin consists of three near-identity routes, the actual minimizing frames have chord \(O(tHM)\) by [the uniform frame result](2026-12-02-actual-block-predictor-fine-witness.md), and the bond cost of the identity trial is \(O(t^2H^2M^2)\). Site and bond tags consequently do not affect the chosen predictors in this neighborhood. The predictor is the normalized weighted mean of its raw connectors, by the exact quaternion formula from the [weighted block result](2026-12-02-weighted-block-predictor-joint-endpoint.md).

Write the frame at endpoint x and offset z as \(1+A_x(z)+O(t^2H^2M^2)\), with \(A_x(z)\) its imaginary part, bounded by \(C tHM\). This use of unit quaternions needs no differentiability of an individual frame selection. For a coarse link e=(x,y), the imaginary first-order terms of its raw connector are \(A_x(z)-A_y(z)+t\sum_{\mathrm{fine\ path}(e,z)}X\), with oriented signs. Taking the weighted mean and normalizing changes only the quadratic error: the real part of each unit connector differs from 1 by a squared chord. Multiply the four predicted links around p, inverting the required orientations. The weighted endpoint frame terms telescope to zero since each bond uses the same weight w. Consequently, in the Lie algebra,
\[
 \log Q_p(t) =
 t\sum_e (w*I_L)(e)\,X_e + O(t^2H^2M^2).
\]
Here \(I_L\) is the signed oriented fine length-L square boundary current; \(w*I_L\) is understood with a consistent choice of translation/reflection of the centered weight. The law and norm stated below are independent of a common translation. This is the actual best-branch plaquette derivative at the flat field, not a derivative of a raw single-offset rectangle. In particular the noise floor for raw rectangles does not force the true normalized mean predictor to inherit the same first-order noise.

## Sharp strength of the actual averaging current

Let \(b_L\) be the indicator of \(\{0,\ldots,L-1\}\) and let \(\tau_L\) translate by L. Along one square direction the current factorizes as \(a*b_L\) in that direction, \(a-\tau_L a\) in the other square direction, and a in each perpendicular direction. The two oriented directions have disjoint edge coordinates. Thus
\[
 \|w*I_L\|_2^2
   =2\,\|a*b_L\|_2^2\,\|a-\tau_La\|_2^2\,\|a\|_2^4
   \asymp \frac1{L^2J^3}.
\]
For completeness, the characteristic function \(\phi_L\) of a single centered roll obeys
\(|\phi_L(\xi)|\le e^{-c(L\xi)^2}\) on \(|\xi|\le2\pi/L\): write \(1-|\phi|^2=E(1-\cos(\xi(U-U')))\) and restrict to \(|U-U'|\le L/2\), where the restricted second moment is at least \(cL^2\) and the phase at most π. On \(2\pi/L\le|\xi|\le\pi\) the sine quotient gives \(|\phi_L(\xi)|\le\pi/(L|\xi|)\le1/2\). Integrating these bounds to the power \(2J\), with the additional factor \(\min(4,L^2|\xi|^2)\) for the shifted difference, gives
\(\|a\|_2^2\le C/(L\sqrt J)\), \(\|a-\tau_La\|_2^2\le C/(LJ^{3/2})\), and \(\|a*b_L\|_2^2\le CL/\sqrt J\) (the last also by Young's inequality). On an annulus with \(|\xi|\) between two small multiples of \(1/(L\sqrt J)\), \(|\phi_L|^{2J}\) is bounded below, \(|\widehat b_L|\ge cL\), and \(|1-e^{-iL\xi}|\ge c L|\xi|\). This gives matching lower bounds. All constants are independent of L≥3 and J≥4 in the unwrapped case. No independent-offset approximation was used; the convolution norm counts edge reuse exactly.

## Fixed patch, prior flat prediction, actual SU(2) noise

To test a clean control, take the earlier predicted fine links to be identity on this footprint (or a pure gauge and transform them to identity). Conditional on that specified earlier predictor, the [actual independent central noise](2026-12-02-weighted-rectangle-inherited-noise-floor.md) has rate λ and \(\sqrt\lambda\log W_e\) tends in every fixed finite moment to a standard three-dimensional Gaussian, since the price of \(\exp X\) is \(1-\cos|X|\). This is a statement about the parameterized noise kernel at fixed patch \(L,J\), not a claim that the selected Wilson clock runs \(\lambda\to\infty\) at the same stage. The small-field branch contains a fixed identity neighborhood; at fixed patch the complement has exponentially small probability. The quadratic pointwise bound above and the Gaussian moments then give
\[
 \lim_{\lambda\to\infty}\lambda\,E_{\text{noise with flat prior}}
      [\mathrm{chord}(Q_p)^2] = 3\,\|w*I_L\|_2^2.
\]
This quantity is of order \(1/(L^2J^3)\), whereas the corresponding scaled raw fine rectangle has squared-chord noise of order L (its perimeter current has 4L unit coefficients). This cancellation concerns the actual predictor near a pure gauge, including actual endpoint frames, and not the next added output noise.

The [perimeter fixture](2026-12-02-flat-weighted-perimeter-fixture.mjs) verifies the factorization against explicit deposition in four dimensions and checks 25 L,J pairs. An internal independent check confirmed the cancellation, two-sided Fourier scale and fixed-geometry weak-noise limit. The unresolved step is a *uniform nonlinear* estimate at actual parameters on nonflat prior inputs, with exterior patches and rare branch exits controlled. In particular the pointwise remainder scales with H² and can overwhelm the small averaged derivative; the estimates here cannot be inserted into a growing-scale or long-distance trace proof without new work. No forced-gas ratio, actual trace decay, or mass gap is established.
