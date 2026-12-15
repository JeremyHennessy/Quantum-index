# Dense planar cubic Wilson detuning networks cost nearly one width per strip

December 15, 2026 UTC · Track A C/D1 · base 412f7529e2d762d9ea1587b73caf6466390de4f7. The actual compact SU(2) hot Gibbs law and actual interacting flow, original-period time-then-hot order, \(4\mid L,\ L\ge8\). This estimate is for parallel three-plaquette strip characters on any one spatial coordinate plane, including wrapping and densely overlapping strips. It is not the previous [separated one-face packing](2026-12-15-wilson-hot-resonance-cluster-tail.md), and not a bound on the entire physical source.

**Result.** For \(m\) distinct parallel strip anchors in that plane let \(A_i(h)\) mean that some assignment of signs on the eight outline links has absolute free detuning at most \(h\). Put \(r=m-\lfloor m(3/L-2/L^2)\rfloor\). For \(C h\le1\),
\[
 \pi_z\big(\bigcap_{i=1}^m A_i(h)\big)\ \le (C h)^r,
\]
uniformly in the torus, anchor pattern and bounded \(0\le z\le z_*\). For a nonwrapping arrangement needing no marks removed, the exponent is exactly \(m\) in this upper. Overlapping strips need not be independent. The roots of link-connected simultaneous clusters have a corresponding exponential size upper, with an explicit time factor. No link-length or auxiliary-radius small-field assumption is made.

## 1. Cut the sheet only where required; retain adjacent witnesses

Write the strip as three elementary squares along \(x\), in an \(xy\) plane. Pick its leftmost lower \(x\)-edge as pivot. Choose translated cyclic \(x,y\) coordinate cuts, discarding starts in the last two \(x\) columns and last \(y\) row. Uniform averaging over the cuts loses only \(m[1-(1-2/L)(1-1/L)]\) starts in expectation, so some cut keeps at least \(r\). This is an upper on the intersection (require only the kept marks). No spatial mixing inference is made. On the cut sheet order the chosen pivots by \(y\), then \(x\). The only *other* pivot edges in a strip's eight-edge boundary are later in this order: same lower row at larger \(x\), or the upper row at \(y+1\). A terminal vertical boundary reaching the \(x\) cut is a \(y\)-edge, never a pivot.

Through each pivot use both actual Gauss auxiliary plaquettes in the perpendicular \(xz\) plane, one on each side of the measured plane. Each witness loop has exactly one pivot edge; its opposite \(x\)-edge is private to the loop, even for adjacent pivots. The loops can share vertical \(z\) links with a neighbor; no underlying Gaussian independence is assigned to these overlapping supports. Their fixed-\(U\) unit horizontal currents \(q_i^\pm\) are the exact transports of half their based holonomy axes, as in the [two-cycle construction](2026-12-14-wilson-hot-two-cycle-resonance.md). Each contributes norm \(1/2\) on its private opposite edge; each graph edge belongs to at most two witness loops. For the full linear map \(Q\) from \(2k\) raw coordinates (\(k\) kept pivots) to the horizontal space, this gives
\[
 \tfrac14 I\le Q^*Q\le2 I .
\]
The lower bound uses only the private edges; the upper is pointwise Cauchy–Schwarz followed by the unit norms. It remains valid even when the projected two directions on a pivot become nearly parallel.

## 2. Gaussian domination and the triangular annulus debit

Given \(U\) and the orthogonal complement \(p^\perp\) of \(\operatorname{Ran}Q\), write the actual horizontal Gaussian \(p=p^\perp+Qt\). The conditional density of \(t\) is proportional to \(\sqrt{\det(Q^*Q)}\exp(-t^T Q^*Q t)\). It is at most \(C^k\exp[-\tfrac14\sum_i|t_i|^2]\) on \(\mathbb R^{2k}\); this is a **density bound**, not a replacement of the covariance. On pivot \(i\) the only varying vector is \(p^\perp_{e_i}+(n_i^+t_i^++n_i^-t_i^-)/2\). On a nonpivot measured edge the momentum is fixed.

For fixed signs and fixed later pivot coordinates, the \(i\)-th detuning restricts the moving length to an interval of width \(C h\) at a nonnegative center \(c_i\), or the event is empty. One may take \(c_i\) to be the absolute value of the signed sum of the other seven lengths for an upper. Its two-dimensional annulus area on the affine projected plane is bounded by \(C h(1+c_i)\), also when that plane misses the origin. The pullback divides by the area Jacobian \(|\sin\theta_i|/4\) of the two axes, ignoring the zero conditional Haar set where it vanishes.

The centers depend on later pivot coordinates, so it is not valid to integrate them as independent random factors. Instead use the deterministic domination
\[
 \prod_i(1+c_i)
 \le C_a^k \exp\Big(a\sum_i|t_i|^2+a\sum_{e\in E}|p_e^\perp|^2\Big)
\]
for arbitrarily small fixed \(a>0\), where \(E\) is the union of measured edges. Indeed each measured edge belongs to at most six strip boundaries (three below and three above for an \(x\)-edge), \(|Qt|_e\le C|t_i|\) on a pivot, and a polynomial in a norm is bounded by a constant times any positive quadratic exponential. Insert the center factors in denominator and numerator, absorb the numerator using \(a<1/8\), and integrate in pivot order with integrands \(\mathbf1_{A_i}\exp(-|t_i|^2/8)/(1+c_i)\). All later factors are independent of the pivot currently being integrated. Each integral is at most \(C h/|\sin\theta_i|\) by the annulus estimate. Sum over sign choices at cost at most \(2^{8k}\). The residual quadratic exponential in \(p^\perp|_E\) has expectation \(\le C_a^k\) by the actual Gaussian covariance contraction and \(|E|\le8k\), even though its components are correlated. Thus the small-width power is \(k\), not a disjoint-lattice packing exponent.

## 3. Exact angular integration with shared auxiliary endpoints

Condition the auxiliary-vector marginal link law on all auxiliaries and on all links except the \(2k\) private opposite links. No witness uses another witness's private link, so each based holonomy is a left/right Haar translate or inverse of its own varying link; all other factors in its word are fixed. Relative to this product Haar comparison, the normalized axial tilts have maxima bounded by the product of \(1+\text{radius}\) at their endpoints, and the magnetic tilt costs at most \(e^{C z_* k}\) from the finitely many plaquettes per varying link. Unlike the separated-face argument, these opposite links have vertices in common: in either displaced plane an endpoint meets at most two varying \(x\)-links. Their radial weight is therefore at exponent at most 2 on each distinct site. The original [joint radial chessboard estimate](2026-12-14-wilson-radial-chessboard.md), with \(p_x\le2<4\), bounds its expectation by \(C^k\), using the underlying [Osterwalder–Seiler positive-character mechanism](https://www.sciencedirect.com/science/article/pii/0003491678900398). Under the reference Haar the based axes are independent and uniform, so each inverse sine integrates to \(\pi/2\). Shared endpoints neither force the axes to agree nor justify making the true tilts independent. Combining with the conditional Gaussian result proves the asserted bound.

## 4. Time, rooted size and exact scope

Parallel strip anchors adjacent by a shared outline link have graph degree at most 20: relative \(x\) starting position differs by at most three and \(y\) by at most one. Rooted connected sets of size \(m\) are encoded by a spanning-tree traversing walk of length \(2(m-1)\). Each bare detuning is uniformly \(Cz\)-Lipschitz along the true flow, since it uses eight lengths, the kinetic flow fixes lengths, and the force on each edge is bounded. Over \([-T,T]\) a simultaneously marked cluster of size \(m\) is detected at threshold \(2h\) on a deterministic grid with at most \(C_0(1+zT/h)\) times. Stationarity, with no independent-time assumption, gives
\[
 \Pr(\exists t\in[-T,T]: \text{root in a marked cluster of size}\ge m)
 \le \min\{1,\ C_0(1+zT/h)20^{2(m-1)}(2Ch)^{m-\lfloor m(3/L-2/L^2)\rfloor}\}.
\]
At \(h\) proportional to \(z^{3/2}\), \(T\) proportional to \(z^{-3/2}\), the time factor is \(O(1+z^{-2})\), explicitly **not** uniform in \(z\). It does not erase the large-size exponential rarity. A local \(L^q\) mark, \(q>2\), pays the ordinary \(1-2/q\) Hölder power, not an unproved relative source budget.

This pays *bare* cubic detuning networks on one directed plane, not the union of all composed normal-form resonances. The detunings in transformed variables can differ by \(O(z)\), larger than the cubic width \(z^{3/2}\); changing variables in a statement about rare events needs an actual pushed-forward Gaussian/Gibbs comparison or a separate corrected-density estimate. It also does not pay asynchronous migration through small components, intersecting orientations, or the ambient physical low-energy source. Maxwell and log-soft controls can remain gapless without such clusters, and hidden weights, coherent curvature, and source-normalization failures are still possible. This is not a continuum statement, inverse-moment bound or mass-gap mechanism. Next decisive test is a local Gibbs comparison for the corrected detunings or a signed estimate that does not discard their \(O(z)\) displacement.

[Exact geometry fixture](verify-wilson-hot-cubic-sheet-tail-2026-12-15.mjs): 125,312 triangular edge checks, 235,382 shared incidences, 180 cut-selection checks and four wrapped graph checks. The Gaussian and angular proof uses the actual law, not simulated Wilson samples. No external referee or priority claim.
