# A finite, source-weighted exterior tilt by the retained Wilson counterterm

December 8 UTC · Track A C/D1. In the actual compact Wilson law, keep the [two-stage integrated exterior correction J and its polynomial P](2026-12-07-wilson-second-star-source-counterterm.md). The change of measure here is by a nonnegative weighted **average** of βJ, not by the unweighted log partition correction of a growing region. Prove that a nonvanishing one-sided tilt parameter is allowed, with an error O(β⁻¹) in the exact signed, physically normalized separated pairing. This moves beyond the derivative at zero; no connected spatial decay estimate is assumed or obtained.

## Uniform one-sided exponential control from the true conditional cell

Write M=max(1,√β times the largest fixed-target chord to the pole B3). The original marked-action tail from the linked result gives E exp(c M²)≤C for sufficiently small c>0, uniformly in the compatible volumes/periods. This remains a statement under the original exterior, not under an independent or favorable exterior model. Here and below restrict to the original marked-action/reflection geometry.

The exact comparison law q is a product of two axial Haar tilts reweighted by exp(−βD/6); its axial field sums are the five exterior targets of each remaining link. If M≤δ√β for sufficiently small fixed δ, both field sums have length at least four and the direction of each sum is within C M/√β of B3. Write ν for the normalized product of these two axial Haar tilts, and n_i for their axes. The elementary S³ Laplace bounds c e^s s^(-3/2)≤Z(s)≤C e^s s^(-3/2) for s≥1 show that, under ν, exp(t Σ_i β|B_i−n_i|²) has bounded expectation at a fixed small t>0. Indeed the one-link moment is exp(2tβ)Z(β(|S_i|−2t))/Z(β|S_i|). A cap of radius β^(-1/2) around each n_i has uniformly positive ν probability, by its Haar measure and the same Laplace bounds. On these two caps βD≤C(1+M²). Everywhere βD≤C(M²+Σ_i β|B_i−n_i|²) by chord triangles among the six links. Thus, decreasing t if necessary,
```
E_ν exp(−βD/6) ≥ c exp(−C M²),
log E_q exp(t βD) ≤ C(1+M²).
```
For the latter use exp(−βD/6)≤1 in the numerator. No independence of different cells, exteriors, or test sources is used.

The exact remainder r has a one-sided bound r≤C D globally. Indeed tangent concavity of log Z(β sqrt(a)) at a=36 bounds r by (β/6)(1−Z'(6β)/Z(6β))D, and the axial Laplace expansion bounds its coefficient. If β is sufficiently large for C/(tβ)≤1, Jensen for the concave power applied *inside q* yields
```
β J = β log E_q exp(r) ≤ (C/t) log E_q exp(t βD) ≤ C'(1+M²).
```
On M>δ√β, use D≤30 and the global r bound, which gives βJ≤Cβ≤C' M². Hence sup E exp(c'(βJ)_+)≤C'. The other required bounds come from the linked actual-law expansion: ||βJ−P||_p≤C_p/β and ||P||_p≤C_p. The polynomial P is bounded above even at exceptional exteriors, because v_d≥0 and m_d/24−m_d²/432 has a finite maximum.

## Normalization and the original signed observable

Let B be any weighted sum of these J cells in the allowed side of the orthogonal site reflection; let A be the corresponding weighted sum of P. Weights are deterministic, nonnegative and sum to at most one. They may average arbitrarily many, mutually dependent cells. Convexity, adding zero with any missing weight, gives uniform positive exponential moments for βB and A, without changing the underlying law. Both have bounded L^p norms for each fixed finite p. Take 0≤α≤α0 with α0 small fixed, and denote the exact and approximate weights by `W=exp(αβB)` and `V=exp(αA)`. The real inequality
```
|exp(x)−exp(y)| ≤ |x−y| [exp(x_+)+exp(y_+)]
```
and Hölder give ||W−V||_2≤Cα/β. Their L² norms are bounded, and their means are bounded below by Jensen and the uniform first moments of βB and A. Therefore
```
|| W/EW − V/EV ||_2 ≤ C α/β.
```
In the original [orthogonal reflection geometry](2026-12-02-orthogonal-reflection-source-weighted-cut-tails.md), the two original signed trace marks F and θF occupy the opposite half, with unchanged physical normalization, clearance and thermal period. For any real function G supported in the insertion half, reflection and ordinary Cauchy–Schwarz yield |E[G F θF]|≤||G||_2 sqrt(M4), M4=E[(F θF) π(F θF)]. This uses positivity in the **original** law, not reflection positivity of either tilted law. Taking G to be the difference of the normalized weights shows
```
| E_W[F θF] − E_V[F θF] | ≤ C (α/β) sqrt(M4).
```
The paired insertion survives arbitrary refinement only to the extent that the physical M4 is controlled at the chosen geometry; the bound explicitly retains it. It is a comparison of signed pairings, not a proof of connected covariance decay of either law.

## Falsification and scope

A tilt in the other direction cannot be obtained just by appealing to the same thermal moments: in the commuting Gaussian diagnostic along a fixed nonzero coherent direction, the negative quartic in P makes exp(−αP) defeat Gaussian tails for any positive α. This is a Gaussian control for the proof mechanism, not a claim about exponential divergence in a finite compact page. A finite dense unweighted sum has growing total weight and falls outside the theorem. Nor does this bound let us drop the leading P: its scalar component was computed in the [SO(4) test](2026-12-08-wilson-second-star-rotational-split.md).

The independent fixture passed 2,305 exact assertions. It checks the normalization inequality for correlated finite atomic laws, including highly concentrated weights and a case where using unnormalized differences would reverse the sign of the reported change. The proof of the compact conditional bounds uses the explicit two-link q density, Haar tail and the exact one-link r comparison; no Gaussian upper bound for typical interacting separated fields is asserted. The next decisive question is on the surviving P under the original interacting law, not another Taylor expansion or a higher finite tilt order. No D1 moment, physical gap, external review or originality claim.
