# Thermal Gauss spin networks can make all bare cube magnetic prices small together

2026-12-02 UTC. The [actual negative magnetic-generator loop](2026-12-02-actual-cube-thermal-gauss-magnetic-sign-cycle.md) does not imply a local magnetic price floor. In the same compact six-face cube and one common phase convention, this constructs collective Gauss-singlet wavefunctions around thermal electric labels with simultaneously vanishing **unscaled** bare magnetic prices. The construction is local and variational, not evidence of light actual Wilson transfer states.

## A common signed magnetic symbol

Use the previous bit-numbered cube, edge ordering and orientation. At every trivalent vertex choose the normalized Bargmann polynomial invariant with all three incident slots in sorted order. For each face p use the four changes s∈{−1,+1}^4 to its own edge tuple, extended by zeros on the others. All s preserve Gauss parity. For labels n=q+u with q large even and max|u|≤R=o(q), every incident trivalent triangle remains strictly admitted on the full one-step halo.

In these **same phases for all faces**, the limiting coefficient c_p(s) is 1/32 times a product over the four vertices. For sorted incident face pair (i,j) the local factor is √3 for equal signs, −1 for (+,−), +1 for (−,+). If the spectator is the **middle** slot in sorted order, reverse the sign of the equal-sign factor. Indeed odd permutation of the trivalent polynomial brackets gives (−1)^J; old and new exponents J differ by (s_i+s_j)/2, so the combined permutation reverses exactly equal steps. The common normalization +2 of the half-trace in terms of the four local unit two-leg singlets follows by contracting at the identity for each face; the four bipartite oriented edges and normalized tensor phases give the same positive value for all six marks. No independent rephasing of each face matrix has been made.

The supplied enumeration counts the sixteen changes on **each** cube face: two positive terms of magnitude 9/32, eight positive and four negative terms of magnitude 3/32, and two positive terms of magnitude 1/32. Thus the signed row sum is exactly 1 while its absolute row sum is 7/4. These are coefficients of the asymptotic magnetic multiplication operator on the admissible offset lattice; they are not nonnegative probabilities.

The exact local coefficients from the prior proof vary uniformly by O((R+1)/q) from these limits. One way to see the derivative scales is to use midpoint dimensions d_e=(n_e+n'_e)/2+1, d_e=n_e+1 on the spectator. Put a=(d_1+d_2−d_3)/2, b=(d_2+d_3−d_1)/2, c=(d_3+d_1−d_2)/2 and J=(d_1+d_2+d_3)/2 here. The normalized numerator at a vertex is aJ for equal steps and bc for unequal steps, under the square root convention of the original note. The combined edge denominator after squaring is proportional to ∏_(changed edges)(d_e²−1/4). These expressions are smooth in d/q with first derivatives O(1/q) and second derivatives O(1/q²) on the chosen halo. This midpoint rewrite changes no sign.

## Constructing a true collective singlet witness

Let L={u∈Z^12: sum of incident u entries is even at every vertex}. It is a fixed full-rank lattice (contains 2Z^12), and all face shifts belong to it. Take any nonzero even smooth bump f on [−1,1]^12, positive on a smaller neighborhood, and choose normalized state coefficients ψ_q(q+u)=f(u/R)/[Σ_(w∈L)|f(w/R)|²]^(1/2), zero otherwise. This is a finite linear combination of actual gauge-invariant trivalent spin networks, with no raw gauge-charged arms. The normalizer is comparable to R^6 and any of the finitely many face translations changes the vector in ℓ² by O(R^−1), by the smooth Lipschitz bound and bounded-support lattice count.

On the packet and halo the matrix difference from its limiting convolution has O((R+1)/q) entrywise cost and bounded row/column degree, hence the same order in operator norm on this packet. The common signed row sums then give

    ||(1−W_p)ψ_q|| ≤ C(R/q + 1/R)

for **all six** physical plaquette multipliers simultaneously. The construction would fail if one simply replaced the signed coefficients by absolute values.

For the expectation one may also expand in midpoint dimensions about q+1. The dimension corrections −1/4 in the edge denominator are O(q^−2) relative to the homogeneous leading term. For each shift s, the product f(u/R)f((u+s)/R) is invariant under u↦−u−s, while its displacement vector u+s/2 about q+1 changes sign. Thus the linear Taylor terms cancel pairwise. The error in the expectation is O((R/q)^2+q^−2); for the limiting convolution its expectation differs from 1 by O(R^−2), since the inner product with each translation equals 1−||τ_sψ−ψ||²/2. In particular

    0 ≤ ⟨ψ_q,(1−W_p)ψ_q⟩ ≤ C[(R/q)^2+R^−2+q^−2].

At R≈√q and even q≈c√β, each **unscaled** unnormalized Wilson price has norm O(q^−1/2) and expectation O(q^−1). This lies in a fixed-width-relative thermal degree band, not a subthermal deletion. The proof gives at best a growing bound on β times these prices; it does not transfer to the normalized physical scalar source, physical gaps, typical Wilson field weight or a uniform lower/upper mass bound.

[Fixture](2026-12-02-verify-cube-thermal-spin-coherent-magnetic-witness.mjs) verifies 96 compact face entries and all six common-phase signed/absolute row sums, and an independent internal check verifies geometry, phases and the coherent norm estimate. This rules out deriving a uniform bare magnetic price floor solely from the thermal-label negative cycle. It is compatible with both low and high physical transfer energies and with all existing continuum no-go controls. No missing trace moment is obtained.
