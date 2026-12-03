# Even active seam multiplicities are abundant in the positive flat reference

**2026-11-30. A probability estimate on the actual positive pairing reference, not on its signed Wilson reweighting.**

The [optimized moment bound](2026-11-30-linear-degree-haar-cap-and-flat-occupancy.md) pays even occurrences of degree at most \(1.2\beta\). A one-edge parity formula is not enough to show that these candidates occur across a wide face. A sign-twisted partition estimate does give that concentration in the positive reference.

## A plane of independent witness squares

Use the full fresh incidence graph of the embedded cube, with \(N=8n^3\) vertices and common positive seam strength \(\lambda\to\infty\). Choose m horizontal bonds strictly inside a single tangential face on a coordinate subgrid of spacing four, and pair each with a tangential elementary square containing it. Take the chosen bonds in the same direction, each as the same side of its witness square. The witnesses are edge-disjoint, each contains exactly one distinguished bond, and \(m\asymp N\) when the patch occupies a fixed positive fraction of that face. The corresponding **inner** tangential Wilson links do not share action plaquettes and can be chosen outside any fixed mark stencil well inside the box. Four finite cubic counts checked the witness geometry including n=12,28,64,120. No assignment of the actual Wilson holonomies to this flat reference is being inferred.

For a subset S of these distinguished bonds, multiply the flat bond transport by −I on S. In the corresponding signed-coupling spin action every witness belonging to S has transport −I around its boundary. For unit spin quaternions, the squared mismatch around such a closed transport is 4. Telescoping the four transported bond differences and applying Cauchy–Schwarz shows that the sum of squared differences on that square is at least one. Bond energy is \(1-\frac12\|\operatorname{difference}\|^2\), so the maximal twisted total action is at most \(|E|-|S|/2\) by edge-disjointness. The all-flat action has maximum \(|E|=3N\); the [product cap partition lower bound](2026-11-30-projected-seam-score-ground-frustration.md) gives
\[
 Z_{\rm flat}\ge \exp[\lambda|E|-N(C_0+\tfrac32\log\lambda)]
 \quad(\lambda\ge1).
\]
By the exact multiplicity generating identity in the [full paired-loop reference](2026-11-30-overlapping-seam-exact-loop-weight.md), writing \(X_e=(-1)^{m_e}\),
\[
 0<\mathbb E_{\rm flat}\prod_{e\in S}X_e
 =\frac{Z_{\rm flip}(S)}{Z_{\rm flat}}
 \le\min\{1,\exp[-\lambda|S|/2+N(C_0+\tfrac32\log\lambda)]\}.
\]
Positivity of the numerator is positivity of a real spin integral, not coefficient-wise positivity of the twist expansion. The bound suppresses Fourier coefficients for macroscopic S, not individual two-point parity correlations.

## Symmetric concentration and active degrees

For real t expand \(\exp(t\sum_e X_e)\) through \(\cosh t(1+X_e\tanh t)\) on the m distinguished bonds; for t<0 take absolute values of the summands. Write \(K_\lambda=(N/m)(C_0+\tfrac32\log\lambda)\), \(\delta_\lambda=4K_\lambda/\lambda\). Above \(|S|\ge \delta_\lambda m\), the coefficient is bounded by \(\exp[-\lambda|S|/4]\). Below that threshold, bound all coefficients by one and use the binary-entropy bound on the number of subsets. At sufficiently large λ, \(\delta_\lambda<1/2\), and
\[
 \mathbb E_{\rm flat}\exp(t\textstyle\sum_e X_e)
 \le(\cosh t)^m\left(e^{m\,\mathcal H(\delta_\lambda)}
                      + e^{m e^{-\lambda/4}}\right),
\]
with natural-log entropy \(\mathcal H\). As \(\lambda,m\to\infty\) along \(m\asymp N\), the logarithm of the bracket is \(o(m)\). Applying Chernoff to both signs and \(\log\cosh t\le t^2/2\) gives, for each fixed \(\eta>0\), probability at most \(2\exp[-m(\eta^2/2-o(1))]\) for \(|\sum_e X_e|\ge\eta m\). Thus the even fraction tends to one half under these conditions, without any assumption of independence of the flat reference counts.

Zeros do not use up a positive fraction of that even pool. The probability that a designated subset S has all multiplicities zero is the flat partition with those couplings deleted divided by the full flat partition. The first is at most \(\exp[\lambda(|E|-|S|)]\), so the ratio is at most \(\exp[-\lambda|S|+N(C_0+\tfrac32\log\lambda)]\). A union bound shows the chance of any fixed positive fraction zero is at most \(2^m\exp[-\lambda\eta m+N(C_0+\tfrac32\log\lambda)]\). Similarly the [positive joint count bound](2026-11-30-linear-degree-haar-cap-and-flat-occupancy.md) shows that the fraction above \(1.2\beta\) tends to zero when \(\lambda\le\beta\) and \(\beta\to\infty\). Consequently \((1/2+o_{\rm prob}(1))m\) distinguished bonds have **positive even multiplicity at most \(1.2\beta\)** in the positive flat reference at the full-strength choice \(\lambda=\beta\), or any qualifying \(\lambda\to\infty\).

A distinguished horizontal bond's interior-face inner link has exactly this occurrence count **before** reductions in the projected inner words. Cancelling immediate backtracks can lower it to zero while preserving parity. The result proves abundant bounded-even candidates in the unreduced representation, not that a useful link remains actively used or that the chosen Haar surgeries all have a common residual. Also, small error under the positive reference is not small relative to a signed calibration just by absolute domination. The new theorem provides one missing geometry-probability input; the projected neutral response and denominator remain open. No Wilson period rate or mass gap is claimed.
