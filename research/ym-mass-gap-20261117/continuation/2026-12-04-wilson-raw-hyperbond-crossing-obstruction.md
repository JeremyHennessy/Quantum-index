# Exact signed exchange localization but long raw Wilson hyperbond crossings

December 4, 2026 UTC. Track A C/D1. On the unchanged finite periodic SU(2) Wilson law, full two-copy raw-link exchanges give an exact signed connectedness restriction. Their positive connectivity majorant does **not** yield useful decay: specific macroscopic rectangles are crossed with high probability at weak coupling. Contrast the [one-direction common-connector forest](2026-12-04-wilson-growing-forest-swap-bond-screening.md), which conditions to share exterior fields and only pays that restricted covariance term. The present failure is on the original independent periodic copies, without imposing a common exterior. The abstract positive two-copy expansion is standard; see [Gandolfi's hyperbond correlation inequality](https://arxiv.org/abs/1804.04247).

## Exact signed restriction

Use independent full copies U,V with probability Haar link reference and the Wilson density exp(−β Σ h_p) in each. Given the pair at each link, consider exchanges of the two link values. For each face p, let w_p be exp(−β D_p), D_p=h_p(U)+h_p(V), and define m_p as its minimum over all exchanges on the four distinct links of p. Write exactly w_p=m_p+(w_p−m_p) with nonnegative factors. In the augmented paired law a face is vacant with probability m_p/w_p conditional on the pair U,V, independently given those fields. Otherwise an occupied hyperbond connects all four of its link variables. The marginal on U,V is unchanged.

Let F,G be real bounded probes of their respective link supports P,Q. For example these can be signed sums of the exact fixed native stencil on separated supports, with the original physical coefficients at each finite regulator. Then
```
Cov(F,G)= (1/2) E[(F(U)−F(V))(G(U)−G(V)) 1_(P connected to Q)] .
```
Before inserting the indicator this is the standard independent-copy covariance identity. On the complement, exchange every link in every occupied component meeting P (include isolated links). It exchanges the full F difference and fixes every link of Q, so only the former changes sign. Every vacant m_p is invariant under arbitrary exchanges on its face; every occupied factor is unchanged by simultaneous exchange of all its links. The indicator and product Haar reference stay fixed. This proves the signed restriction exactly without dropping retained means or presuming a positive summand. It applies to full original bare polynomials, and does not include extra native history variables unless their own law and weights are checked.

## Actual joint small bound for vacancies

Fix k deterministic vertex-disjoint plaquettes on compatible pages with log(2+β)/N bounded, as in the [original marked action estimate](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times). Use one single-link exchange as a candidate in each minimum. A hybrid face in the candidate contains only one V-link and three U-links. Independently apply a Haar gauge rotation at one endpoint of that V-link in the V-copy for each marked face. Since the plaquettes are vertex-disjoint these rotations make the chosen hybrid loops independent Haar with the original pair held as reference. They leave every original D_p invariant. The other hybrid cost is nonnegative. Each vacancy probability is consequently bounded, after this gauge integration, by
```
∫ min(1, exp(−β[h(q)−D_p])) dq ≤ C (D_p+β⁻¹)^(3/2).
```
Indeed the S³ Haar deficit density is bounded by C√h on [0,2]. Integrate up to D_p and then use √(D_p+s)≤√D_p+√s in the exponential tail. The inequality holds also for D_p≥2 by increasing C. Independent auxiliary vacancy choices conditional on the pair justify multiplying these integrated bounds. The actual plaquette deficits, unlike the separately inserted gauges, are not presumed independent.

The original joint marked moments, applied to both copies, now yield
```
P(all k faces vacant) ≤ (C_B β^(-3/2))^k :
```
factor out β^(-3/2) per face and bound each (1+βD_p)^(3/2) by C_δ exp(δβD_p). For nonnegative separately gauge-invariant W(U,V) in L^q, q>1, the same proof with Hölder gives E[W 1_all vacant]≤||W||_q (C_(B,q) β^(-3/2))^k, with δ reduced by the Hölder conjugate. This does not provide the needed physical normalized source moment. Gauge invariance of W lets it be retained unchanged before the independent auxiliary gauge integrations.

## Planar consequence in the full active hypergraph

Fix one μ-link array and a nonwrapping rectangle in two perpendicular directions. The rectangular grid vertices label actual μ links; each internal nearest-neighbor grid edge corresponds to the original Wilson face containing the two μ links. An occupied face supplies the grid edge, hence an actual hypergraph connection through those link variables. No left-to-right grid crossing requires a top-to-bottom dual path of vacant edges. Choose that path simple. The marked faces along it have uniformly bounded vertex intersection degree, so a deterministic greedy selection leaves at least a fixed fraction 1/D vertex-disjoint. For a specified path of length l, its vacancy event is at most (C_B β^(-3/2))^(l/D) for large β. The number of paths is bounded by C L Δ^l for rectangle width L, with Δ a fixed lattice-degree bound; length is at least proportional to rectangle height H, up to the conventional one-layer boundary. Thus for sufficiently large β,
```
P(no left-to-right crossing) ≤ C L exp(−c H)
```
with uniform constants on the compatible pages. With W as above the same upper carries the factor ||W||_q and q-dependent constants. For comparable diverging width and height this gives raw active paths across a region of fixed physical width during refinement, not their decay. No claim of an infinite-volume Gibbs limit is needed for this finite-page statement.

## Decision

The gauge freedom underlying the previous [raw swap distinguishability](2026-12-02-actual-raw-swap-affinity-collapse-and-seam-chart.md) becomes a true-law obstruction for this **global positive connectivity bound**. Averages of signed connected components may still cancel even on a densely connected raw graph. Neither the statement that some raw rectangle is crossed nor the signed identity implies a covariance lower bound for fixed sources. Gauge quotients or a direct signed inequality remain viable; refining absolute raw path bounds does not address D1. No inference about Maxwell, hidden neutral states, the D1 inverse moment or the mass gap follows.

Independent internal review checked the switch, gauge averaging and planar thinning. [Fixture](verify-wilson-raw-hyperbond-crossing.mjs) checks 256 exact quaternion-group mixed-loop cases, 98,304 component switches and all 4,096 plaquette-subgrid connectivity patterns of the small planar rectangle. The actual Wilson probability bound is analytic, not a finite-group extrapolation.
