# A source-weighted covariant spectral floor on typical nonflat Wilson seams

December 3, 2026. On the actual full isotropic Wilson measure, locally noncommuting holonomies are present with high density in sufficiently large mesoscopic transverse blocks. Their local commutator cost and a block Poincaré argument give a lower eigenvalue c/beta for the **adjoint covariant graph Laplacian** on a fixed physical-size seam, except for a native signed-source small event. This is a typical-boundary result, beyond excluding only a near-flat neighbourhood. It is not a physical transfer gap: the scale of this floor matches the thermal relative-gradient cost, rather than furnishing a vanishing angular error.

## A heat-bath anti-concentration test uniform over the true exterior

Work on the same compatible even periodic original Wilson regulators, with a chosen normal transfer and a transverse spatial endpoint graph. A single link conditional on the rest has normalized density proportional to exp(b Re(c^*U)) with b<=6 beta and a unit quaternion c (irrelevant at b=0). Its density is bounded by C(1+b)^(3/2) by the Haar radial normalization. Furthermore its mass outside a chord cap of radius R/sqrt(1+b) about c is <=C exp(-c'R²) for large fixed R, or zero if that cap covers S³. This follows by the same radial integral and Gaussian upper cap tails; constants are independent of the conditional centre.

For any fixed imaginary unit axis n, write each quaternion near the associated Cartan circle using x in the transverse two-plane and angle θ in the complementary real/axis two-plane:
```
U = (sqrt(1−|x|²) cos θ, sqrt(1−|x|²) sin θ, x_1, x_2).
```
In these coordinates Haar measure is constant times d²x dθ. On |x|<=ε/sqrt(beta) with ε small, the other two coordinates have length bounded below. Intersecting with a chord cap of radius r restricts the possible θ to arc length <=C min(1,r): if the intersection is nonempty, compare the normalized two-plane projections of its points to that of any fixed point in the intersection. The Haar tube within the cap is therefore <=C (ε²/beta) min(1,r). Take r=R/sqrt(1+b). By the density bound its conditional probability is <=C_R ε²(1+b)/beta, at most C'_R ε². Choosing R first and then ε small gives, say,
```
Pr(|Proj_(n^perp) Im U| <= ε/sqrt(beta) | exterior) <= 1/16
```
uniformly for beta>=1 and all conditional centres. A fixed left/right translation or inversion of the pivot produces another density of the same form, so the estimate also holds for its based plaquette holonomy.

## Actual noncommuting anchor pairs and signed rarity of bad blocks

In each fixed small patch select two distinct short spatial plaquettes and base them at a common root by short frozen connecting paths. Choose pivots at separated locations so no full action plaquette contains both, and no path or other face uses either pivot. For example two translated xy faces several lattice steps apart can be joined by an x-path along their non-pivot anchors, taking y pivots. Tile separated copies of a sufficiently large fixed patch throughout a block, with no two selected pivots in a common action plaquette. Given the complement the pivots are independent single-link Wilson conditionals: each full action term sees at most one pivot. Each based holonomy depends on its own pivot by fixed translations or inversion. The conditional centre can be arbitrary.

If v_1,v_2 are the two imaginary holonomy vectors, the perpendicular estimate applies to each conditional on the other's direction. The probability of a zero imaginary vector is zero for these conditional densities. With conditional probability at least 7/8 both perpendicular lengths are >=ε/sqrt(beta). For the curvature matrix M=Σ_{i=1,2}(|v_i|²I−v_i v_i^T), its smallest eigenvalue is >=|v_1×v_2|²/(|v_1|²+|v_2|²). This is >=one half of the smaller perpendicular length squared, as is seen by taking the reciprocals. Hence a good anchor satisfies M>=c/beta, uniformly conditional on the full neighbourhood outside its pivots.

In every transverse box of side lengths between J and 2J pack m>=c J³ such anchors. Conditional product bounds and the binomial Chernoff bound give probability <=exp(-cJ³) that fewer than half are good. This uses no distribution of conditional staple centres. Let D_bad be the gauge-invariant endpoint site indicator for failure in one specified transverse box. Repeat its true site sandwich A^(1/2) D_bad A^(1/2) around the original even normal period as in the [aligned-seam rarity proof](2026-12-03-actual-native-rarity-of-near-aligned-seams.md). Retain the event only at alternating slices, so no temporal-normal plaquette contains two selected pivots. Conditional independence and the preceding bound then give
```
||A^(1/2) D_bad A^(1/2)||_(S_N)/Z_N^(1/N) <= exp(-c' J³).
```
The repeated cyclic trace is the true all-site event; no position positivity of A^(1/2) is needed. Partition the transverse torus into boxes with those lengths, using long enough sides to absorb remainders and avoid wrapped patch self-identification. Summing the positive site masks and the Schatten triangle bounds the union of bad boxes by number of boxes times exp(-c'J³). Any compatible two original signed source packets pay this insertion by their unchanged normalized S_4 budgets with the required genuine blank half-step allocations. Thus taking J=C_K [log(1/a)]^(1/3) makes the bad contribution smaller than any prescribed mesh power on a fixed physical-size seam with polynomial volume. This is a signed insertion bound, not an interpretation of signed amplitudes as probabilities.

## Global adjoint covariant floor on the good endpoint fields

For an arbitrary adjoint vector field x_s on the transverse endpoint graph let
```
E_U(x)=Σ_(s,t) ||x_s−Ad(U_st)x_t||² .
```
At a good root, the short-loop certificate from the [continuous seam comparison](2026-12-03-actual-continuous-seam-covariant-gradient.md) gives |x_root|²<=C beta times the covariant-gradient energy on the patch paths. Summing all packed root constraints costs C beta E_U(x) by bounded loop/path lengths and bounded overlap. The function f_s=||x_s|| is real and satisfies |f_s−f_t|<=||x_s−Ad(U_st)x_t||. On a rectangular J-box, scalar nearest-neighbour Poincaré gives Σ (f_s−mean f)^2<=C J² Σ_{inside edges}(f_s−f_t)^2. Good roots have positive density among vertices of that box. Bounding the box mean via its value on this dense set gives
```
Σ_box f_s² <= C Σ_(good roots in box) f_root²
              + C J² Σ_(inside edges) (f_s−f_t)² .
```
For example average (mean f)^2<=(2f_root²+2(f_root−mean f)²) over the good anchors and use |box|/|anchors|<=C. Sum the boxes. For every x, not just a preselected trial,
```
E_U(x) >= c/(beta+J²) · Σ_s ||x_s||² .
```
At logarithmic Wilson running with the above J, J²=o(beta). Thus a covariant floor of order 1/beta holds through the physical-size seam subject to the exact exceptional insertion bound. It is a spectrum of a **static adjoint connection operator on the retained endpoint configuration**; it is not the physical transfer Hamiltonian or its spectral mass.

## Physical interpretation and boundary of the result

The typical Wilson endpoint is not forced to look like the perfectly aligned O(4) comparator. The above controls nonflat geometric curvature in a genuine signed trace and prevents an exactly parallel nonzero adjoint section there. However the earlier actual relative-seam gradient budget is also of order volume/beta, so dividing by this new floor can still leave a relative imaginary field of order one. No continuum angular contraction, net neutral-source overlap bound, missing stress-trace moment, or mass-gap conclusion follows. A new mechanism must use how actual low-energy or normalized source-weighted states sample the twist, rather than improving constants in this thermal-scale floor. The independent referee checked uniform tube volume, two-pivot geometry, original-period rarity and the dense-anchor Poincaré argument. [24,800 finite checks](verify-typical-wilson-covariant-floor.mjs) target the finite geometry and identities. Connection-Laplacian tools and conditional heat-bath measures are established; scientific priority is unresolved.
