# A finite-cell action tail uniform in the clamped boundary datum

Use the four-dimensional open side-b Wilson cell, b≥2, with only the included plaquettes of the [clamp model](LOCAL-OPEN-CUBE-CLAMP-AND-NULLSPACE.md). Fix arbitrary tangential link data h and integrate the N remaining free links in the included action, with product Haar measure. Let S be the dimensionless included Wilson action, m(h)=min_U S(U) at that datum, and μ_(β,h) the conditional measure proportional to exp(−β S) with β>0. Then for β≥1/(12N) and u≥0,
```text
μ_(β,h)( S ≥ m(h)+u )
 ≤ min{1, e (3π³/8)^N (12βN)^(3N/2) exp(−βu)}.
```
This is uniform in h for the fixed cell. It is not uniform in N, does not require or establish uniqueness or a Hessian lower bound, and is not a macroscopic weak-bare-coupling theorem.

## Uniform lower partition-function estimate

Take any minimizing completion U_0, which exists by compactness. In a product geodesic chart write U_e(s)=U_(0,e) exp(s X_e), keeping the prescribed links fixed (X_e=0 there), with |X_e| in the unit-quaternion metric. Along this path the first derivative of S at zero vanishes by minimality on the smooth product of free rotors. The magnitude of the second derivative of one plaquette term is bounded by `(Σ_(e in p) |X_e|)² ≤ 4 Σ_(e in p) |X_e|²`: differentiate its four factors using two Leibniz derivatives, and use unitary operator norm one for the undifferentiated factors and normalized trace. The same bound holds when a link occurs inverted. Each free link is in at most six elementary plaquettes, so the total second derivative is bounded in absolute value by 24 Σ_e |X_e|². Consequently `S(U(1))≤m(h)+12Nr²` whenever each |X_e|≤r. This is an upper Taylor bound, not an assertion that the chosen minimum is nondegenerate.

The unit-quaternion Haar measure of a geodesic ball of radius 0<r≤1 is (2/π)∫_0^r sin² θ dθ ≥8r³/(3π³), using sin θ≥2θ/π for 0≤θ≤π/2. With r=(12βN)^(-1/2) the product ball thus gives a partition contribution at least `e^(−βm(h)−1) [8/(3π³)]^N (12βN)^(−3N/2)`. The numerator of the tail is at most `e^(−β(m(h)+u))` by mass-one product Haar. Their ratio proves the result. Integrating any entirely invisible free factors would simply multiply numerator and denominator by one, so they need not be counted in N.

## Consequence for simultaneous gauge smallness on the visible complex

The [nonlinear active-trace path argument](LOCAL-OPEN-CELL-NONLINEAR-UNIFORM-GAUGE.md) in fact applies to every **visible** edge in the same common gauge: an active edge uses at most one seam plaquette, and a visible edge whose transverse coordinates are all interior uses no seam plaquette. In the latter case only its longitudinal coordinate can move at a boundary endpoint, and those path steps cancel directly. Core axial swaps are unchanged. Therefore for any completion the joint maximum visible-link chordal distance up to gauge, denoted D_vis(U), satisfies `D_vis(U)²≤2(3b−5) S(U)`. With the probability bound above this yields the tail for exceeding `sqrt(2(3b−5)(m(h)+u))` in that norm. It does not constrain the inactive (omitted) links.

There is also a boundary-only sufficient condition for small m(h). Take an active-boundary gauge attaining the maximum-link infimum D_inf(h), extend it to the cell, and in that gauge take every free link to be the identity. The prescribed inactive links never enter an included plaquette. Every active edge appears in exactly one included plaquette: its boundary-normal axis must be the second varying axis and the plaquette must extend inward. An included plaquette has at most two active edges, since an interval of unit length can meet at most one of the two boundaries in each varying direction at b≥2. The triangle inequality bounds its chordal holonomy squared by its number of active edges times the sum of their squared distances. Since S uses half this square, summing yields
```text
m(h) ≤ E_A D_inf(h)²,   E_A = 24 b (b−1)².
```
This connects gauge-close boundary backgrounds to concentration of the visible field as β→∞ at fixed b. The explicit factors grow with b; it does not imply uniform distributional control, large-field estimates on a growing sequence of cells at asymptotically free coupling, or the continuum Yang–Mills mass gap.
