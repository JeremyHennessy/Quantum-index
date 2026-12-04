# The entire Wilson loop probe has conditional physical-time screening

December 4, 2026 UTC • Track A C/D1 • base `665033e28531326aa7ec6086c5cd89ebd79249f3`. The [full-strength temporal score bound](2026-12-04-full-strength-wilson-temporal-score-innovation.md) integrated one trajectory, leaving other loop edges fixed. The [positive probe certificate](2026-12-04-wilson-exterior-loop-resolvent-spectral-certificate.md) needs the complete nonlinear loop functions. Here all **12 links of their exact spatial support** fluctuate jointly at every time in the original Wilson action. Conditional covariance is exponentially small in their temporal separation, uniformly across all probe parameters and without a small coefficient in the action. The ambient covariance of the retained exterior means is not computed.

## 1. A genuine column whose fluctuating layer contains all six loops

On a nonaliasing homogeneous periodic four-dimensional compact SU(2) Wilson lattice choose the central directed x link from o to o+x. For i∈{+y,−y,+z,−z} its spatial staple runs from o along i, parallel to x, then back along −i. Keep all 12 links of these four three-link paths active, at every time. The central x-link is retained. The six relative loops use only the active links of the corresponding spatial layer; the sum frame norm h and consequently each nonlinear H_s(x) and L_ext are precisely layer functions. Retain all remaining spatial links and all temporal links in E. Do not freeze any of the twelve edges of the loop probes.

For each active x link at transverse neighbor i take its spatial reference plaquette extending outward a further step in i. For each active transverse connector at x=0 or x=1 use its plaquette extruded outward in x, to x=−1 or x=2, respectively. These are 12 distinct actual spatial reference faces containing exactly their one intended active link; the other three links of each face are fixed by E. They are distinct also across times. Choose a nonaliasing torus large enough for these reference stencils (or the corresponding embedding clear of spatial boundaries). The original Wilson weight of every face, including inside-layer faces using any number of active links, is kept.

## 2. Exact whole-layer two-copy exchange

For each fixed E, time layers X_i live in SU(2)^W (W=12) with arbitrary genuine within-layer weight. The bond between neighboring time layers consists exactly of the sum over active spatial sites e of inner products X_(i,e)·O_(i,e) X_(i+1,e) with the retained connector maps O orthogonal. No spatial face spans two layers. Take two conditionally independent copies, and let Δ_i be the same-versus-crossed energy difference across layer bond i without the common β. Algebra gives
```
 Δ_i = Σ_e (X_(i,e)−Y_(i,e))·O_(i,e)(X_(i+1,e)−Y_(i+1,e)).
```
Use the positive bond expansion of the product of the two Wilson factors, minimum term plus active term supported on the larger same-copy energy, with independent bond choices given the pair. This is exactly the ordinary swap expansion, now for whole layers. A simultaneous layer swap of both replicas on one active connected component leaves the product of the within-layer weights invariant even though the original spatial interactions between the twelve active links can be strong. The inactive bond minimum stays invariant. Hence for any fixed one-layer marks F,G, their true conditional covariance is
```
  Cov(F(X_t),G(X_s)|E)
    = (1/2) E[(F(X_t)−F(Y_t))(G(X_s)−G(Y_s)) 1_connect |E],
```
because the product changes sign under the t-component swap on the disconnected event. The conditional means and their normalizations are not changed.

## 3. Actual Wilson thermal cost, uniformly over the nonlinear probes

For each active link use its common fixed spatial reference target to bound the difference between the two copies. In detail, (β/2)|Δ_i| is bounded by a fixed constant times the sum of the β-scaled reference-face defects of both copies at the two layers, by the shared-reference triangle and Cauchy–Schwarz on each orthogonal temporal connector term. The original [marked-action estimate](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times) on a deterministic arc of m bonds and its W(m+1) distinct reference faces therefore gives
```
 E exp[u Σ_arc β |Δ_i|] ≤ exp[C W(m+1)]
```
for one small fixed u on its admitted pages. This uses Cauchy–Schwarz across the two original Wilson replica marginals, not independence after averaging E. At threshold M=C₁W with sufficiently large C₁ the probability of at least half the arc exceeding M is ≤exp(−m). Otherwise at least half the conditional vacancy probabilities are ≥exp(−M). Conditional independence of the auxiliary flags bounds all-active probability by exp(−m exp(−M)/2) on that part. On a periodic time cycle there are two arcs between t and s; their lengths are at least d=d_N(t,s), so
```
 Pr(connect) ≤ min(1, 4 exp[−c exp(−C₁W) d]).
```
For the actual probes H_u and H_v (u,v>0), each absolute copy difference is bounded by twice the sum of the two copy L_ext values, uniformly in both parameters. L_ext has every fixed thermal moment on these pages by its genuine face-defect bound. Apply conditional Jensen and Hölder to the same positive envelope *before taking the supremum*. For every fixed 1≤p<∞,
```
 || sup_(u,v>0) |Cov(H_u(X_t),H_v(X_s)|E)| ||_p
        ≤ C_p exp[−c_p exp(−C₁ W) d] .
```
Continuous dependence on u,v on (0,∞) allows a countable dense supremum for measurability. The same applies with one or both exact L_ext marks. No derivative in u or rare-region cutoff is needed and the bound covers the entire probe family jointly, rather than merely a fixed finite list. The W-dependence displayed allows any growing column with distinct fixed-reference geometry and uniformly qualified original moments up to W≤δ log(1/a) for sufficiently small δ, not the arbitrary transverse volume.

When W=12, at fixed nonzero physical time separation and away from both temporal coincidences, d is of order 1/a. This conditional part then vanishes faster than any power of the mesh, even after multiplying by a fixed power normalization. Precisely,
```
 Cov_Wilson(H_u(t),H_v(s))
    = E Cov(H_u(t),H_v(s)|E)
      + Cov(E[H_u(t)|E], E[H_v(s)|E]).
```
Only the first term is paid. No assumption on the second is made; the [massless matched loop control](2026-12-04-wilson-exterior-loop-energy-maxwell-covariance.md) shows why a surviving channel must be tested, not discarded. We do not attach these conditional exponents to the complete physical transfer spectrum or the native stress trace. The decisive remaining problem is bounding the shared exterior means for the complete loop column under the ambient interacting measure. Avoid another narrower innovation estimate.

Independent internal referee checked the exact layer bond, twelve distinct private-reference faces, actual-ensemble rare-arc estimate, and conditional-versus-ambient scope. [Finite geometry fixture](verify-actual-wilson-complete-loop-column-screening.mjs) checks 81 assertions for exact active links, references and loop closure at translated positions. It is not a Wilson simulation or deployment result. No manuscript change.
