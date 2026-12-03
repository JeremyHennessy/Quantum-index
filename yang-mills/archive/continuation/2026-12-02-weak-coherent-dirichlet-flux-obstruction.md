# Weak coherent Wilson flux can be forced by a fixed exterior

2026-12-02 UTC. An actual compact SU(2) conditional-law obstruction, not a claim about typical Wilson boundaries. It marks the limit of extending [local repairs of near-center defects](2026-12-02-compact-two-negative-plaquette-repair.md) to all sparse, moderately curved exteriors.

## Fixed box, exact gauge slice, and the actual minimizer

Take a fixed open box of vertices [0,n]^4, n≥2, embedded off the complete balanced cuts. Active links have at least one strict interior endpoint; both endpoints are in the box. All six plaquettes touching such a link stay in the box: the coordinates transverse to the link are strict interior coordinates. All other links are inactive. Fix the exterior near the box to the commuting small-field configuration

    U_1^ε(x)=exp(i ε x_2),        U_2^ε=U_3^ε=U_4^ε=1.                  (1)

It need only be specified on an embedded collar, not as an unquantized global torus field. This gives a true Wilson conditional law under any balanced-cut source tilt because the tilt is measurable in the inactive links. Boundary plaquettes wholly inactive contribute only constants.

Gauge transformations at strictly interior vertices leave this exterior fixed. Fix the axis-2 forest that takes every interior vertex downward to x₂=0 at its fixed other coordinates, one forest edge per interior vertex. All the links of (1) in this forest are already identity. Conditioning on old forest variables, the gauge transformation making forest links identity acts on other active variables by Haar translations; integrating the old forest variables leaves product Haar on the free slots. This is a boundary-fixed gauge, not a gauge condition on a variable exterior.

Write H_ε for the conditional energy (sum of the ordinary nonnegative plaquette prices). At ε=0 the unique zero-energy configuration in this gauge is flat identity: any fully flat field on a contractible cubical box is pure gauge by transport along paths, and all inactive edges within its connected boundary are identity. The interior forest then fixes the relative gauge completely. In particular no other minimizer is hidden outside the log chart. At the flat state the Hessian in the imaginary log coordinates of the free links is the sum of squared norms of the discrete curl, with all forest and boundary variations zero. If the curl vanishes, the variation is exact on the box, its potential is constant on the connected boundary, and the forest forces it to be constant at every interior vertex. Thus the Hessian on the finite set of free slots is positive definite.

For any ε, the field (1) is critical exactly, not just to first order. At a link parallel to either, the two affected oriented staples relative to the link are exp(±iε) and the other four equal 1, so S_e=(4+2cos ε)U_e. At the other links all relative staples are 1. The projected first derivative of every Wilson single-link energy therefore vanishes. The two active-axis star directions have full staple cost `6−s_e=2(1−cos ε)` and radial misfit zero.

Finite-dimensional smoothness gives positive Hessian bounded above and below in one sufficiently small convex logarithm chart around the flat state, uniformly for small ε, with constants depending on n. Uniform convergence of the continuous action on the compact gauge-fixed space excludes minimizers outside that chart for sufficiently small ε: the identity was the unique flat minimizer and (1) has energy approaching the flat minimum. Inside the chart (1) is the unique critical point by strict convexity, hence it is the **global** gauge-fixed conditional minimizer. Any other active update of the exact field, even non-Abelian and not infinitesimal, cannot lower its action with this exterior fixed. This fixed-box result does not assert stability for boxes growing with field wavelength or cutoff. For relevant boundary precedents see [Lüscher's Dirichlet lattice perturbation setup](https://luscher.web.cern.ch/luscher/lectures/LesHouches88.pdf#page=35); large-volume constant-background instabilities studied [by Cea and Cosmai](https://arxiv.org/abs/hep-lat/9607028) are not excluded.

## Actual conditional concentration and sparse exterior costs

Let ξ_ε be the gauge-fixed coordinates of (1), and D the finite real dimension of the free slots. For small ε and δ, log-chart coercivity, bounded Haar density, and the positive exterior-of-chart energy gap yield

    Pr_ε,β(dist to ξ_ε > δ)
      ≤ C_n exp(−c_n βδ²) + C_n β^(D/2) exp(−c'_n β).                  (2)

The denominator, after subtracting the minimum energy, is at least c_n β^(−D/2) by integrating a ball of radius proportional to β^(−1/2) and the local Hessian upper bound. Inside the chart the Gaussian upper integral over the complement of the δ-ball is at most C_n β^(−D/2) exp(−c_n βδ²). The exterior is compact with a uniform lower energy gap from the minimum. These arguments bound the normalized probability, not an unnormalized volume comparison.

Take ε=β^(−1/4), δ=β^(−3/8). The probability of lying inside this ball tends to 1 for the fixed box. There each target link's staple center and its own link differ by O_n(δ), since the normalized staple sum is smooth with strength bounded away from zero. Meanwhile the two opposite staples differ by a chord of order ε, since their values at (1) differ by 2sin ε and each changes by O_n(δ)=o(ε). Using the [exact exterior/radial split](2026-12-02-actual-source-tilted-radial-and-dense-box-energy.md), it follows simultaneously on any designated finite path of parallel 1-links in the strict interior running in direction 2 that

    Y_e = β(6−s_e) ≍_n β ε² → ∞,
    X_e = β s_e(1−U_e·n_e) ≤ C_n β δ² = o(β ε²).

Thus an arbitrarily long **prescribed finite** path of strong scaled exterior disorder with negligible radial cost can have conditional probability approaching one in the original interacting Gibbs specification, despite absolute plaquette angles tending to zero. For any path length choose the fixed box first, then choose β large enough. No constants in (2) are uniform as n grows. For each such fixed β strict inequalities persist on a small open exterior neighborhood: restrict to an interior ball on which the indicators have strict margin and use continuity of its compact Gibbs integral in the exterior links. Place the collar disjoint from C. Any such open exterior neighborhood has positive bare probability conditional on each cut, because the finite Wilson density is strictly positive, hence it also has positive tilted probability for every nonzero source weighting. This is **not** a useful lower bound on its probability as β or n increases; it rules out an almost-everywhere uniform-over-exterior bound, not an averaged path estimate.

## What to change in the approach

Radial and dense-box bounds remain valid, and fixed collective repairs price specified near-center motifs. This example shows why one cannot extend them by asserting an arbitrary-exterior energy-decreasing repair or uniform sparse-path tail for general noncentral fields. The missing input must control how often the actual **source-weighted** exterior supplies coherent flux, or show that its signed contribution cancels in the complete normalized response. In particular it cannot be replaced by a blanket exclusion of coherent modes, a single-link clip, or a local angle bound. The comparator is commuting and preserves coherent curvature; accordingly it supplies no non-Abelian mass mechanism, trace inverse moment, exclusion of hidden/neutral modes, or correction of rare and perimeter amplification.

Independent internal review checked the gauge forest, minimizer and conditional concentration. The [fixed-box fixture](2026-12-02-weak-dirichlet-flux-fixture.mjs) verified every active staple's phase and full relative-curl rank on three boxes (7, 80 and 351 free link slots per Lie coordinate). No Gibbs simulation, external review, or novelty claim.
