# Direct cubic-quotient certificates and a growing low-cutoff theorem

Additive Track B. This is about ten triple-cut ranges alone, not all pair and triple cuts together. The frozen manuscript and readiness B are unchanged.

## Test the quotient, not only its planes

Use the [common presentation](COMMON-QUADRATIC-NODE-PRESENTATION-2026-12-03.md) with parity-adjusted k and b=(n−k)/2. To prove full rank it suffices to give a full-rank evaluation matrix modulo a prime on points of the actual cubic. Any rational relation among the integer input columns, if one existed, could be cleared to a primitive integer coefficient vector. Its polynomial is divisible by F in characteristic zero, hence over the integers: F after x₅=−Σx_i has content 3, so use primitive F/3, Gauss's lemma, and a prime not dividing 3. The primitive relation would then reduce to a nonzero column relation modulo that prime, contradicting full rank. Equivalently the projected coefficient minors can be treated by the same primitive polynomial and reduction.

The [reproduction](verify-segre-quotient-evaluations.mjs) works at prime 1009. In a coordinate transversal to p, set z=−C_p/(3Q_p) and evaluate the whole Segre quotient on those points; each point is checked on F=0. Row selection has a deterministic coordinate sequence; only the achieved full rank matters, not a statistical argument. Full ranks obtained:
```
 k   b                 number of columns   rank
 3   4, 5                        200        200 at both
 5   6, 7                        560        560 at both
 6   8, 9                        840        840 at both
```
An independent internal calculation at k=3 used coefficient reduction directly by the cubic, at prime 101, and also obtained full rank for b=4 and b=5. Its previous plane tests of ranks 194 and 199 were therefore genuine *failures to certify* full rank, not actual relations in the full quotient.

## A proof for growing k when b dominates k by a fixed constant

On the irreducible real Segre cone there is a smooth point at which the ten |Q_p| are pairwise different. Indeed all differences Q_p±Q_q are nonzero degree-two polynomials on H (the polar map from H is injective), so none vanishes on the entire irreducible cubic. A nonempty real smooth patch is Zariski dense in the irreducible complex cone: a polynomial vanishing on it vanishes on a complex analytic chart, hence on the whole hypersurface. Smooth real points exist, e.g. generic matching-plane points avoid the finite set of projective nodes. Therefore one node dominates strictly in absolute value on an open set; by the coordinate-permutation action, every node has such a region. In that region Q_p≠0, so projection away from p solves z=−C_p/(3Q_p) and gives local real coordinates in the four-dimensional affine hyperplane transverse to p.

For each p choose a compact closed ball of positive radius in those transverse coordinates with its lifted patch wholly in the strict dominance region. On the ten chosen patches let 0<r<1 be a common upper bound for |Q_q/Q_p| when q≠p (increase r if a maximum is zero). For g_p∈Sym^k U_p define its norm to be the sup over its own ball. The projections to any other transverse space of the finitely many patches lie in fixed bounded sets. For any polynomial of degree ≤k, restriction to a line through the ball center and the elementary Chebyshev extremal bound imply a value on each of those projected sets of at most C^k times its own-ball norm for some fixed C≥1. For example take the exterior ratio R≥1 of distance to the ball radius, and dominate the Chebyshev factor by (2R+1)^k.

If Σ Q_p^b g_p vanishes on the cubic, evaluate on each p patch and divide by Q_p^b. Taking the largest own-ball norm gives
```
max_p ||g_p|| ≤ 9 r^b C^k max_p ||g_p|| .
```
Strict inequality 9 r^b C^k<1 forces every coefficient to vanish. Thus the ten triple ranges are direct for all b sufficiently large for each k, and uniformly for b greater than a fixed constant times k plus a constant. Equivalently this covers a genuinely growing soft cutoff at a small positive ratio k/n. The constants used here do not establish the quarter ratio. This provides a concrete criterion to tighten or falsify at quarter scale rather than inferring directness from plane equations. No claim of literature priority for the combined estimate, and no physical-energy interpretation.
