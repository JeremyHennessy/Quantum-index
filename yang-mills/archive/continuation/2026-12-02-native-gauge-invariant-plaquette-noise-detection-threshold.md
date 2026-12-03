# A sharp gauge-invariant curvature detection threshold for one native noise step

December 2, 2026 UTC. This separates the previous [gauge-like comparison](2026-12-02-native-linearized-gauge-noise-arbitrary-depth.md) from a genuine change of curvature, for a precisely specified set of visible observables. It uses the **actual native noise law at a given set of conditional predictors**. The threshold is for the gauge-invariant record on a disjoint union of single plaquettes, not the full native field record or the full descendants.

## Which information the restricted graph has

Fix a native tagged history so q_e are given unit centers, then draw V_e=W_e q_e with truly independent central vMF noise at common λ≥1. Consider M vertex-disjoint elementary plaquette cycles, and observe only the gauge-invariant record of that restricted graph. In a single cycle one can set a spanning tree to one using the vertex gauges; the remaining holonomy is determined up to conjugacy by its real part. Since the components are vertex-disjoint, the trace tuple is the complete gauge-invariant record **for this graph**. Gauge-invariant functions involving edges outside those cycles can see more.

Compare two sets of prescribed centers with noiseless loop holonomies respectively equal to one, or of class angle t in each selected component, 0<t≤1. There is no need for the raw center links to be close or globally flat. Such variants are possible center edits tested inside the conditional model, not claims about historically sampled predictor distributions. On each cycle the visible loop has the law ZQ, Q its noiseless product and Z the product of four independent copies of the central noise. Indeed move each noise out of the ordered product by conjugating it with the preceding deterministic centers; inverses preserve the symmetric central law. All these calculations are conditional on the given centers. The visible cycle traces are therefore exactly independent across the disjoint components.

## Upper: conjugacy, not the raw perturbation, controls distinguishability

For the trace distribution, replace a fixed Q with an independent uniform conjugacy direction at angle t. This changes no law of Re(ZQ) by centrality. Before observing that trace, compare the group-valued distributions of WQ (randomized Q) and W at a single vMF step. The chord displacement from center one is δ=(cos t−1)+sin t n with n a uniform imaginary unit. With the [exact two-copy likelihood criterion](2026-12-02-native-noise-two-copy-overlap-frobenius-action.md), the radial mean costs λ r_λ (1−cos t)², and the centered tangent has a valid isotropic sub-Gaussian proxy of size C λ sin²t in three directions by scalar bounded-variable concentration. Thus if λt² is sufficiently small,

    log(1+chi²(law(WQ) || law(W))) ≤ C λ² t⁴.

After this single randomization, apply the same independent product of the three remaining noise factors and take the real part. Convolution and observing a trace are Markov postprocessing and cannot increase chi-square; centrality lets one put Q at any position in that product without changing its law. The inequality therefore applies to the actual four-edge noisy trace. Products of the M independent trace laws multiply their squared-likelihood factors. In particular, for this complete restricted invariant record,

    M λ² t⁴ → 0   implies   TV → 0.

This gain is from observing conjugacy only. Treating the oriented vector shift as visible would generally give a larger (lambda t^2) scale. In a center edit that is exactly a gauge action all the loop conjugacy data and hence the restricted invariant distribution instead agree exactly.

## Lower: the ordinary noisy loop mean separates at the matching scale

Write r_λ=E Re W. Invariance gives E Z=r_λ⁴, hence the expected trace drops by (r_lambda^4(1-cos t)ge c t^2), uniformly at λ≥1. The genuine Wilson noise moment bounds (E|W-1|^2le C/lambda) and (E|W-1|^4le C/lambda^2) follow directly from the vMF Haar radial price. Bi-invariant triangle through the four factors gives the same powers for Z. In particular (E(1-Re Z)^2=E|Z-1|^4/4le C/lambda^2), and (E|Im Z|²le C/lambda). Writing Q=cos t+n sin t, one obtains

    Var(Re(ZQ)) ≤ C (λ^(-2)+t²/λ),

with the same estimate at t=0. The sample mean of the M traces, thresholded halfway between the two exact expectations, therefore has total error bounded by

    C (1+λ t²)/(M λ² t⁴)

by Chebyshev in the two laws. If Mλ²t⁴→∞ this vanishes, including when λt² itself is large (since M≥1). Thus TV→1. This lower is for a genuine gauge-invariant detector, does not require a common fixed color axis in the record, and does not assume anything about connectors across components.

## Effect on B

In a fixed four-dimensional physical footprint one can pack M of order a^(-4) such individual cycles; the threshold is (tasymp a/sqrt{lambda}) in this restricted experiment. A prescribed curvature whose microscopic angle is of order (a^2) is below that threshold at logarithmic λ. A larger non-gauge perturbation at angle of order a is distinguishable. These statements are about **one selected gauge-invariant subrecord**; absence of distinguishability there does not imply absence in records with overlapping loops, in actual nonlinear corrected observables, or after all subsequent scales. In particular a physical field with small microscopic plaquette signal can still accumulate coherent curvature across many faces, and no assertion about a raw Wilson-loop perimeter normalization follows.

This supplies a sharp scale check for any proposed decomposition into gauge-like noise and genuine curvature. It clarifies where local conjugacy readings lose ordinary physical-size motion, rather than providing the required multi-scale interacting comparison. No typical Wilson field decomposition, rare relative-source control, ambient neutral covariance upper, or trace D1 moment follows. The argument can also have commuting controls, and says nothing about a mass gap.

Independent internal review and [finite compact noise checks](2026-12-02-verify-native-plaquette-noise-detection.mjs) justify the exact composition, moments and coherence threshold arithmetic for this restricted test. They do not simulate an actual full Wilson hierarchy.
