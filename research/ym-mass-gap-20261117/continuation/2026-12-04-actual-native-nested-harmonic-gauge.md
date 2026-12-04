# Actual Wilson harmonic curvature has summable same-center jumps through nested charts

December 4, 2026 UTC. Track A C/D1. This uses the original isotropic compact law at its native bare coupling, not a tilt average. Over the ranges where the actual Dirichlet chart is valid, it quantifies directly how much the retained harmonic curvature can change when the conditioning boundary moves. The estimate retains the common outer component; it does not prove that component has small connected covariance at physical separation.

## Frames and projections

Use the [actual Wilson Dirichlet chart](2026-12-02-actual-periodic-conditioned-wilson-gaussian-chart.md) on nested nonwrapping lattice boxes I⊂O of respective sides h≤H≤β^η, 0<η<1/120, with common anchor x in a fixed central fraction of both. Good boundaries are those of the original chart. For each box write B for the scaled harmonic conditional-Gaussian mean, and b for the vector of orientation-wise means over the four staggered plaquette centers about the anchor, as in the [local scalar mean regression](2026-12-04-actual-native-common-harmonic-energy-regression.md). On that box's bad boundary put b=0. Both boxes use their own boundary gauges. The length |b| is gauge-invariant: two uses of the same anchored boundary tree after an ambient gauge transformation can differ only by simultaneous conjugation at their inner root. The entire linear chart including harmonic projection is equivariant under this constant rotation.

Use one face-coordinate Hilbert space for O, with P_O the free-curl projector. The I free link variations in the Euclidean cochain sense are extended by zero on all remaining links of O; their curls are supported on the full closed-box face halo of I. This gives P_I≤P_O≤P_∞ (on the full lattice where necessary), with no comparison of the nonlinear conditioning sigma-fields. Here P_I is extended by zero on other faces. For any linear outer-coordinate curvature Y, the harmonic curvature inferred from its *raw inner boundary logs in this common frame* is the restriction of (1−P_I)Y to I. Indeed all intervening free potentials contribute curls in its projected-out range.

On the Gaussian outer chart Y=B_O+Z with Z centered covariance P_O and B_O⊥ran P_O. Thus the inner linear harmonic estimate in this common frame equals the restriction of
```
B_O + (P_O−P_I) Z .
```
The second term is Gaussian with covariance P_O−P_I. The [lattice cutoff estimate for central faces](2026-12-02-actual-ambient-wilson-curvature-high-pass-covariance.md#bound-the-actual-dirichlet-gaussian-cross-block) bounds its diagonal, hence the covariance of each finite local evaluation at x, by C h^-4. This is a nested-projection statement about explicit Wilson chart coordinates, not a comparison between a stochastic update and a physical Hamiltonian. In disjoint I,J with disjoint face halos inside the same O, the Gaussian innovation cross block before evaluation is (1−P_I)P_O(1−P_J)=P_O−P_I−P_J; between I-supported and J-supported coordinates it is exactly the original Gaussian cross block. Nesting therefore does not set these correlations to zero.

## Comparison with the actual inner gauge and quantitative jump

On the outer log cap all the outer-frame link logs are O(r), r=β^(-2/5). Each path to an inner boundary vertex in the documented chart tree has O(h) edges: boundedly many ordered bottom directions, one lateral vertical segment, and at most one top direction segment. Fix that boundary tree directly in outer-gauge coordinates, choosing the root unchanged. Its rotations g_v have |G_v|=|log g_v|≤C h r. The new inner boundary edge logs satisfy
```
a'_e = a_e + G_tail − G_head + O(h² r²),
```
with signs for the convention g_tail U_e g_head^(-1). The linear boundary correction makes no contribution to the inner harmonic mean. To see this, extend G arbitrarily to interior vertices, take its full gradient, and subtract its free-link part; the full-gradient curl vanishes and the remaining free curl is killed by 1−P_I. This argument uses the actual full set of free links; tree-fixed coordinates have the same curl range. The nonlinear boundary edge error has curl norm at most C h⁴ r² (a conservative estimate using O(h⁴) faces). Its projection to the harmonic field is closed and co-closed on the inner core because it is a curl orthogonal to free curls. The [discrete harmonic interior mean estimate](https://math.uchicago.edu/~lawler/srwbook10.pdf#page=131) gives C h^-2 from the full L² spatial norm to a fixed central value. Thus, in thermal units, the discrepancy between the actual inner projection in its calibrated frame and the raw linear inner projection is at most C h² β^(-3/10). Calibrating the tree in outer coordinates rather than original link coordinates does not change the exact inner norm |b_I|.

Use the relative **upper** chart density on good outer exteriors: on the joint good cap the nonnegative p-th power of the Gaussian innovation tested at x has expectation bounded by exp(C H⁴β^(-1/5)) times its chart Gaussian moment, uniformly in the exterior. Here there is no standalone absolute density error added to the small moment. The reverse triangle inequality for norms and the deterministic BCH error yield, for fixed finite p≥1, the annealed native-law estimate
```
|| |b_I|−|b_O| ||_p ≤ C_p [h^-2 + h²β^(-3/10) + exp-small tails] ≤ C_p h^-2.
```
The actual bad-inner, bad-outer, or outer off-cap portions cost exponentially small terms after the deterministic polynomial bounds for chart-good b and the original thermal face-tail estimates; each bad boundary refers to its own invariant plaquette criterion. No uniform assertion about conditional bad-inner probabilities on arbitrary outer exteriors is necessary. The final inequality uses h≤β^η and the established η range. Uniform local moments of b from the earlier actual harmonic estimates and Hölder also give || |b_I|²−|b_O|² ||_p≤C_p h^-2.

On any same-anchor chain with geometrically increasing sides within the chart regime, pairwise jumps sum along the chain to O(h_min^-2) in L^p, independently of the number of dyadic levels. This is consistency of the **retained value**, not approximate independence of its repeated versions. It eliminates a scale-accumulation problem only within the current microscopic window.

## What still survives

A common constant harmonic shift survives all same-center projections identically: it is a closed, co-closed form on these local charts, orthogonal to compactly supported free curls. A random such shift gives common harmonic energy even though every projected jump may be zero. The jump estimate therefore does not control the actual outer common mean. The maximal allowed chart still shrinks in physical units; no result for the complete signed, physically normalized stress response, D1 inverse moment, or gap follows. Maxwell, coherent curvature and low-energy hidden-weight controls are respected.

Internal referee checked compatible face halos, nested projections, boundary gauge removal, and the annealed moment argument. [3,719 exact finite-complex checks](verify-native-nested-harmonic-gauge.mjs) test nested and disjoint projections and the boundary-gradient cancellation on a lower-dimensional cochain fixture, not the original four-dimensional Wilson law.
