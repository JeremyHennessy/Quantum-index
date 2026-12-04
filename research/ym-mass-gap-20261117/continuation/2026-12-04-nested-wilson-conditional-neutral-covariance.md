# Two actual inner Wilson cavities: summable conditional neutral covariance inside a larger chart

December 4, 2026 UTC. Track A C/D1. A complete row of correlations of the true inner exterior means, **after conditioning on one common outer exterior**, is summable and tight in L² over a central expanding lattice window. An exact decomposition isolates the remaining ambient row; the estimate does not extend to it or to fixed physical distances.

## Exact two-cavity localization with no comparison of boundary gauges

Use the actual isotropic periodic compact Wilson law and a nonwrapping outer cube O of side H comparable to β^η for fixed 0<η<1/120, on compatible large periodic pages. Write G_O for the raw outside of its free links. Place two inner free-link sets I_x, I_y wholly inside O. Their free sets are disjoint and no Wilson plaquette factor involves both. Each marked, fixed gauge-invariant scalar stencil is supported on its own cavity and the common complement, never on the other free set. In particular fixed small cubical cavities around separated anchors x,y in the central fraction of O qualify. Let G_xy be the sigma-field of the complement of both free sets and G_x,G_y the respective individual exteriors. Set Z_x=β(F_x−F_x(1)), Z_y=β(F_y−F_y(1)), and let M_x=E[Z_x|G_x], M_y=E[Z_y|G_y].

Conditional on G_xy the compact densities in the two free sets factor exactly: each mixed-into-complement plaquette price can depend on only one free set. Thus M_x,M_y have G_xy-measurable versions, respectively the G_xy-conditional means of Z_x,Z_y. Also E[Z_x Z_y|G_xy]=M_x M_y. The tower and G_O⊂G_xy prove
```
Cov(M_x,M_y | G_O) = Cov(Z_x,Z_y | G_O).
```
This equality uses the raw Wilson law on all exteriors; it does not identify gauges of two independently chosen charts or assume independent inner exterior means.

## The outer chart pays the entire conditional row

Use the [actual exterior-conditioned chart](2026-12-02-actual-periodic-conditioned-wilson-gaussian-chart.md) and the [polynomial moment bridge](2026-12-04-actual-wilson-native-section-polynomial-moment-bridge.md), for fixed scalar stencils with no degree-one term (gauge invariance and adjoint invariance exclude it). On the good outer exteriors write B for the harmonic mean and P_O for the deterministic projected covariance in thermal units. Let A_x,A_y be the symmetric matrices of the stencils' quadratic Taylor forms on their padded face arrays, including colors. A zero quadratic part is permitted. Denote C_xy=(P_O)_{xy} restricted to these arrays and C_yx=C_xy^T. Conditional on the good outer exterior the quadratic Gaussian cross-covariance is exactly
```
2 tr(A_x C_xy A_y C_yx) + 4 B_x^T A_x C_xy A_y B_y .
```
The first term pairs two centered Gaussian contractions; the second pairs the two terms linear in the centered fluctuation; odd moments vanish. On the bad set take B=0, and keep the deterministic first term; its bad-set contribution in L² is exponentially small. The errors in conditional first moments are O(ρ) in L⁴ and in the conditional product moment O(ρ) in L², where ρ=H⁴β^(-1/5)+β^(-3/10)+exponential tails. This follows by the [same relative-density and conditional Jensen argument](2026-12-04-actual-native-common-harmonic-energy-regression.md), now on the fixed product stencil, using higher absolute moments from the polynomial bridge. Conditional expectations of those absolute moment envelopes have uniformly bounded L^p for each needed finite p by Jensen. The product-of-means subtraction therefore costs O(ρ) in L² by Hölder. On bad exteriors Hölder, bounded higher moments and exponential bad probability pay the full covariance. All constants are uniform over the selected central anchor translations.

The [Dirichlet projection estimate](2026-12-02-actual-ambient-wilson-curvature-high-pass-covariance.md#bound-the-actual-dirichlet-gaussian-cross-block) bounds |C_xy|≤C[(1+d)^(-4)+H^(-4)]≤C'(1+d)^(-4), with d the lattice separation. Harmonic mean-value control gives |B_x||B_y|≤Cℰ, ℰ=H^(-4)||B||² on the actual good exteriors and zero otherwise. Consequently for every signed outer-exterior-measurable W∈L², the tested covariance of the actual inner means obeys
```
|E[W Cov(M_x,M_y | G_O)]|
 ≤ C[(1+d)^(-8) E|W| + (1+d)^(-4) E(|W|ℰ) + ρ ||W||₂].
```
In fact for x fixed and R beyond the cavity/stencil exclusion radius, by Minkowski and four-dimensional shell counts,
```
|| sum_{y central, d(x,y)≥R} |Cov(M_x,M_y | G_O)| ||₂
 ≤ C[R^(-4) + (1+log H)||ℰ||₂ + H⁴ρ].
```
One can define each inner M_y using any fixed qualifying translated small cavity, or use varying separated cavity pairs for the individual entries, since the exact right hand side is independent of those choices. From [actual equipartition](2026-12-02-actual-wilson-equipartition-and-harmonic-mean.md) (the box-bracketing background is [Chatterjee](https://arxiv.org/abs/1602.01222)), Eℰ≤C[H^-1+sqrt((log β)/H+β^-1/5)+H⁴β^-1/5+tails]. Uniform higher moments and interpolation imply polynomial decline of ||ℰ||₂ in β when H is comparable to β^η, enough for the logarithm. Also H⁴ρ→0. Thus the limsup of the row tail is ≤CR^-4. No individual error has been multiplied by an unbounded physical normalization.

## The outer row is not paid; a coherent control rules out summing the absolute harmonic error

For the same pair there is the exact original ambient identity
```
Cov(Z_x,Z_y) = E Cov(M_x,M_y|G_O)
             + Cov(E[Z_x|G_O],E[Z_y|G_O]).
```
The last term contains the geometric common harmonic energy of the preceding batch. A local Gaussian comparison with a common random constant harmonic shift B_x=√e ξ b at all sites, fixed unit constant two-form b and Bernoulli ξ of parameter 1/2, preserves the conditional Gaussian covariance and the bound Eℰ=O(e) with uniformly bounded higher moments. For the scalar squared-curvature probe, the outer means have covariance e²/4 independent of separation. With e=H^-1/2 even their unweighted central row grows as H³. Such a constant harmonic field is closed and co-closed in the local comparison chart. This is a coherent-boundary *comparator*, not a typical exterior claim or a periodic Wilson counterexample. In particular summable nested innovations, an equipartition mean budget and local conditional moment control do not imply summable ambient retained covariance. Maxwell and gapless comparators are consistent with all the conditional results.

The outer scale H still shrinks in physical units, and the normalized signed stress moment and any spectral threshold remain open. The next useful step must constrain the interacting distribution of outer means or their native-source weights at physical separations, not iterate the same conditional bound as if it contracted the shared exterior. Independent internal referee checked the Markov, Wick, summation and scope; [3,400 exact algebra and shell checks](verify-nested-wilson-conditional-neutral-covariance.mjs) do not simulate the Gibbs law or furnish the proof.
