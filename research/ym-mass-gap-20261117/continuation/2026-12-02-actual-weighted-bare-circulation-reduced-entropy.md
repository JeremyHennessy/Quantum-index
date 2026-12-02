# Actual weighted bare circulation pays area-weight entropy instead of a whole tile

2026-12-02 UTC. This uses the new joint **bare** energy moment to improve the cost of the transported-rectangle comparison for the first input. It is not a comparison through arbitrary nonlinear refinement.

For nonwrapping fine rectangles of size L by L and fixed orientation at the actual block offsets, let w be the pinned product-roll probability. Its one-coordinate marginal has sup ≤C/(L sqrt J), as in the [weighted predictor estimate](2026-12-02-weighted-block-predictor-joint-endpoint.md) and the established roll convolution count. For each relevant face p let zeta_p be the total weight of the rectangles containing that face. This is the convolution of w with their rectangular area, so
$$
 \sum_p \zeta_p=L^2,\qquad
 \max_p\zeta_p\le C/(L^2 J^2).
$$
For the two active axes, at most L marginal terms are accumulated separately; the other two axes each give one marginal mass. The bound is in lifted geometry without periodic aliasing. Enlarged support when it wraps must be treated separately.

Peeling the unit plaquettes gives the compact chord inequality for the average rectangle chord, bounded by the sum of zeta_p times the fine plaquette chord. The same absolute upper, up to a numerical constant, bounds the norm of a weighted sum of common-root transported principal logs wherever that observable is defined: transported norms are unchanged and the SU(2) principal geodesic angle is bounded by a constant times the chord. This is the noncommutative chord triangle, not a cancellation of independent color directions. Weighted Cauchy then shows for either stated magnitude R
$$
 R^2\le C L^2\sum_p\zeta_p h_p,
 \qquad h_p=1-\operatorname{Re}U_p.
$$
The [old true bare estimate](2026-12-02-bare-periodic-joint-circulation-chessboard.md) compared an unweighted padded whole-tile energy. Instead put B=C/(L²J²), a deterministic upper bound on max zeta, and apply the [joint fractional bare moment](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md) directly to t zeta_p/B at uniformly small positive t. The log moment is ≤C sum zeta/B=C L²/B. Markov's inequality therefore gives
$$
 \Pr_{\rm bare}(R>u)
 \le \min\{1,\exp[C L^4J^2-c\beta J^2u^2]\}.
$$
Compared with an entropy charge of order (J L)^4 log beta for an encompassing padded tile, this charges the effective weighted rectangle footprint of order L^4J², with no extra log beta factor. It applies to the actual bare native periods with the present unwrapped rectangle geometry, rather than requiring them to be divisible by a growing padded tile length. The high threshold is still of order L²/sqrt beta or larger; obtaining a smaller typical controlled flux would require a real signed/nonlinear cancellation. No smallness is asserted at an unqualified physical normalization.

For multiple marked circulations with disjoint weighted face supports, combine their fractional coefficient vectors in the same exponential test. This bounds simultaneous failures by the product of the exponential uppers (one may omit positive/no-gain exponents), without assuming independence of the bare field. If the supports have overlap multiplicity at most m, reduce the coefficients by m to use the uniform per-face range; both the entropy and the action penalties in this version divide by m. Disjoint supports are not required inside each rectangle average, and repeated faces there are counted exactly by zeta.

This sharpens the bare part of the first-block screen. It gives no shifted coarse-input exponential moment, prescribed relative source-weighted rare price, fixed-output arbitrary refinement, or Ward/mass-gap result. Maxwell, coherent curvature accumulation and neutral/hidden low-energy modes remain viable controls. Independent internal derivation and 25 exact roll/area mass and maximum cases passed. No novelty-priority or formal verification claim.
