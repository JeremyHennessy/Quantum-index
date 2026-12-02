# Nested native replica cuts give an exact signed product and a relative overlap test

2026-12-02 UTC. This replaces a necessary activation event by an exact finite signed formula on cut-flip orbits of the real positive Wilson posterior. It does not bound the actual source-weighted overlap or the full continuum covariance.

Use the same [spaced nested cuts](2026-12-02-native-exterior-parity-and-buffered-cut-test.md) in the actual positive factor graph: they are strict with a nonempty innermost variable set and nonempty annuli, and each factor crosses at most one cut. Then the commuting interior flips tau_j are linearly independent as sign flips. Use them as generators of one finite orientation group. Condition on the two reference values for each variable and on the **orbit** of the orientation under that group. This fixes the exterior coordinates, but does not expose the interior shape beyond this orbit. Relative to a representative, the underlying uniform reference on the orbit is a product of fair flip bits before using the physical weights.

At this fixed orbit the product of physical paired factors depends on a cut bit only through the factors crossing that cut; every other flip on a given factor acts on all of its support or acts trivially there. Hence the true conditional bit law **factorizes on the orbit after reweighting**, with a distinct pair of weights W_j^+,W_j^- given by the products of actual crossing factors evaluated in the two choices. Its signed mean is t_j=(W_j^+−W_j^-)/(W_j^++W_j^-)=tanh K_j, K_j half the log contrast. Both weights are strictly positive in the [native permutation representation](2026-12-02-positive-posterior-without-hard-tag-factors.md). No bare independence of physical fields, or of orbit shapes, is implied.

If X is a true two-replica difference of a source supported entirely inside all these cuts, X equals its representative value X_0 times the product of all cut signs. Thus
$$
 E[X\mid\mathrm{orbit,reference}]=X_0\prod_j t_j.
$$
Since exterior signs are fixed by the orbit and X² is invariant, the exterior conditional mean has squared norm bounded by
$$
 E[(E[X\mid\mathrm{reference,exterior}])^2]
     \le E[X^2\prod_j t_j^2].
$$
One may also retain a fixed common stopped V in both conditioning sigmas. This is the squared-norm contraction of an orthogonal projection and introduces no inverse cavity normalization. It does not identify the exterior means obtained by additionally exposing all within-slab shapes. For two actual differences whose supports each lie entirely on one side of every cut, their product is represented by X_0Y_0 times the product of t_j over cuts **separating** the two supports; flips containing both cancel from the product. This gives an exact finite source contrast formula for fixed-V conditional covariance, or the full finite covariance when V is not fixed. For signed translated sums, apply to each placement, retaining the actual signs. No support-straddling or automatic cancellation of stopped terms is assumed.

Grouping all crossing factors ensures their signed log contrasts add before absolute values. The orbit-averaged grouped cut activation would be |t_j|; the above squared exterior norm retains t_j². This is stronger than charging the separate-factor cut union: min(product A,product B)≥product min(A,B). It does not prove small transmission, since conditional cut shapes may have a large combined log contrast, including the previous [transverse spectator obstruction](2026-12-02-actual-replica-slab-seam-ring.md).

## A genuine source-weighted swap comparison

For a single cut normalize the actual paired law M weighted by X² to P (assuming total mass positive), and let Q be its cut-swapped law. The weight X² is invariant under this swap. The orbit masses of P and Q agree; within an orbit the two probabilities (1±t)/2 are reversed. Thus total variation is E_P |t|, and their Hellinger affinity A and relative entropy satisfy
$$
 A=E_P\sqrt{1-t^2},quad
 A^2\le1-E_P t^2\le A,\qquad
 D(P\|Q)=E_P[2K\tanh K]\ge 2E_P t^2 .
$$
The inequalities are Cauchy–Schwarz, 0≤sqrt(1−t²)≤1, and |tanh K|≤|K|. The common normalized final-output density cancels in the cut likelihood ratio when V is held fixed; no relative signed gas is used. A pure gauge flip preserving all factors gives zero contrast, but the actual nontrivial cut need not do so. This is a comparison **of source-weighted physical laws**, not a guarantee from a small unweighted event. Marginal cut affinities also cannot be multiplied as independent physical shape variables.

A remaining quantitative target is a real lower overlap on these source-weighted physical orbits or a signed cancellation in X_0Y_0 before taking absolute values. The [stable native mixed seam estimate](2026-12-02-native-mixed-seam-contrast-in-stable-charts.md) controls one factor where a chart is admitted, not this transverse aggregate. No new continuum inverse moment, long-distance rate, or mass gap, and no elimination of coherent, neutral, Maxwell, or hidden low energies. Independent internal checks and 128 finite systems, 4,096 orientation orbits with weighted affinity/entropy comparisons, passed. No prior-art priority or formal verification claim.
