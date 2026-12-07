# Joint compact open-cube comparison at the local source scale

December 7 UTC · Track A C/D1. This supplies one quantitative joint limit for the actual unpinned open SU(2) Wilson benchmark of the [free endpoint calculation](2026-12-07-cube-free-wilson-endpoint-moments.md). The coupling required by this argument is much too large for the intended logarithmic refinement; the exponent is a sufficient bound, not a physical threshold or a target for incremental optimization.

**Claim.** Take the filled spatial h-cube, L=2b+t+1 open temporal steps, b≥h, f h≤t≤A h, and the same two separated local signed action scores, with coupling β included in each score. Write R=max(h,L,2) and impose β≥R⁴⁰. Relative to the ordered Gaussian vacuum covariance of that very score, the actual free-ended compact covariance differs by at most

    C_(f,A) [ exp(−c b/h) + h⁸ R^(23/2) (log β)^(3/2) β^(−1/2) + h⁸ β^(−3) ].

The covariance comparison uses connected means of each law separately. In particular, b/h→∞ sufficiently slowly and β≥R⁴⁰ gives a joint comparison. No periodic or physical trace statement is made.

## Global chart with a one-edge strip bound

Use a rooted tree in the entire open four-dimensional rectangle. Its path to x first follows coordinate 1, then 2, then 3, then 4. Removing the last step of any such path gives the same prescription to the predecessor; hence the collection is one spanning tree. Change to root-path frames. For every gauge-invariant observable the remaining cotree links have product Haar before weighting by the Wilson factors: this follows by successively integrating the original tree link coordinates using Haar invariance. The root is only a global residual symmetry. Endpoint spatial half-weights in the action are retained.

For a positively oriented edge in direction a, append it to the root path to x. Move that final step left across the later-axis steps until the resulting word is the root path to x+e_a. Each elementary swap replaces two sides of a plaquette by the other two. The path difference is a product of conjugates of at most Σ_(d>a)x_d≤3R **distinct** plaquette holonomies (orientation reversals allowed). Gauge fixing turns this path difference into the single cotree link or its inverse. Bi-invariance of SU(2) geodesic distance and Cauchy–Schwarz give

    |log U_e|² ≤ C R Σ_(p on strip) (1−Re U_p) ≤ C R S(U)

for every cotree edge, where S is the full weighted action and the norm is the principal geodesic length. SU(2) gives 1−cos θ≥2θ²/π² on [0,π]. Notice that a union bound over coordinates of a maximum is not needed for the compact tail: if any edge exceeds the threshold, that one strip enforces the action penalty. Linearizing the word identity gives x_e as a signed sum of the corresponding curls. It shows both that the cotree Gaussian quadratic is strictly positive and that a single Gaussian edge component has variance O(R): for Q=(1/2)||B x||²_w the random vector sqrt(w) Bx has covariance the orthogonal projection onto its range. The strip linear functional has squared norm O(R). No gauge-dependent bound on a physical energy is inferred from this chart.

## Tail and source-weighted local comparison

The number of links, plaquettes, and real chart coordinates are O(R⁴). Take δ=D R^(5/2) sqrt(log β/β), with a fixed sufficiently large D, and keep |log U_e|≤δ on every cotree link. For large R under β≥R⁴⁰ this is within a fixed smooth chart. A product ball of radius c/√β for every link has Haar measure at least exp(−C R⁴ log β), and within it βS≤C R⁴. Thus the compact partition function is at least exp(−C' R⁴ log β). The strip inequality yields βS≥c D² R⁴ log β outside the chart event. Each bounded-support β-scaled score and its two-score product is everywhere bounded by C(1+β²); this controls the compact discarded contributions by O(β⁻³) after choosing D.

For the rescaled Gaussian variables x=√β log U, the same event has complement of probability ≤C R⁴ exp(−c D² R⁴ log β) using the single-edge variance bound and a Gaussian union estimate. A local linear plaquette coordinate has Gaussian variance ≤2, by the projection argument and the weight floor of one half; hence any fixed product of local quadratic marks has uniformly bounded second moment. Cauchy–Schwarz makes the Gaussian weighted tail O(β⁻³) as well. This is the part needed for relative source accuracy; a bare normalized tail estimate alone would not suffice.

On the common good chart, smooth SU(2) multiplication and the price Taylor expansion give

    βS = (1/2)||Bx||²_w + O(β R⁴ δ³).
    log(Haar Jacobian / flat Jacobian) = O(R⁴ δ²).

The constants are local per plaquette or per link. Since β≥R⁴⁰, both errors tend uniformly to zero, with sum bounded by η=C R^(23/2)(log β)^(3/2)/√β. This is a pointwise comparison of unnormalized integrands up to the common log-chart volume constant, which cancels on normalization. On the chart each actual signed local β-scaled source differs from its Gaussian quadratic by O(βδ³)≤C η. Use the uniformly bounded Gaussian moments of the local quadratics to compare the two means and product; no multiplication by the full-domain maximum β² is needed on the good chart. Good-chart Gaussian expectations are bounded since its Gaussian probability tends to one. Restoring both weighted tails gives an absolute connected covariance difference O(η+β⁻³).

The full-box Gaussian agrees with the mode law used in the preceding open result: quotienting linear edge coordinates by gradients, one can change from the cotree chart to spatial transverse coordinates and integrate independent temporal gradients, a fixed linear change of variables for each given rectangle. The plaquette insertion is the same linear curl squared and the same signed local mark. The known vacuum lower line c_A h⁻⁸ then gives the stated relative comparison. At the assumed polynomial coupling floor the second term is O(R^(−1/2)(log R)^(3/2)) since h≤R and the function in β decreases for large β.

## What cannot follow

This is an actual joint compact estimate, but only at extraordinarily weak coupling. Along the required β proportional to log(1/a) with a width h proportional to 1/a, the proof has no small-error region. It also chooses the free-time open state and a bare anisotropy source. The transverse Maxwell comparator satisfies the same benchmark without a physical gap; rare endpoint fields and perimeter errors cannot be discarded by this result outside its controlled regime. The calculation neither bounds the original positive-period inverse spectrum nor identifies the normalized invariant stress measure. Partition-function entropy and uniform replacement of the whole quartic/noncommutative action are precisely where this mechanism loses physical refinement. Do not follow it by shaving the polynomial exponent: pivot to a locally coupled relative/source argument, or a different exact interacting observable restriction.

**Verification.** The group-word swap is an exact transport identity; a separate oriented additive chain calculation checks the linear projection identity and all distinct-strip claims on 390,623 combinatorial checks across five rectangles. Tail and degree estimates are analytical, not inferences from tested lattice sizes.
