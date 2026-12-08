# Typical Wilson paths cannot have almost constant thermal plaquette prices

December 8, 2026 UTC · Track A C/D1 · actual finite compact isotropic SU(2). The [near-source guard](2026-12-08-native-overlapping-log-stencil-guard.md) pays long connected components of **large** action; removing those does not make the remainder smooth. We now give a uniform **lower-tail constraint on the roughness of the actual plaquette-price paths**. Even a path chosen after seeing the configuration cannot keep its local scaled prices nearly constant along most of a fixed physical distance. The estimate also applies to qualifying near-source guards in the complete signed physical window. Prices are not the native trace; this neither gives its retained covariance nor bounds the inverse moment.

## 1. A sliding price interval, uniform over every exterior

On the ordinary nondegenerate periodic Wilson lattice let X_p=β(1−Re U_p), β≥1 using the normalized fundamental trace. Expose every link except one edge of p. With orientation inversion and fixed left/right Haar translations as required, the conditional law of the literal plaquette quaternion is
```
  density(v) ∝ exp(κ c·v),  v∈S³,  κ≤6β,
```
for a center c that can depend arbitrarily on the frozen links. This is the standard actual [SU(2) Wilson single-link heat-bath law](https://doi.org/10.1016/0370-2693%2885%2991632-6); no frozen-author choice changes the underlying Gibbs ensemble. The center is irrelevant if κ=0. The Haar normalizer after factoring out exp(κ) is of order (1+κ)^(-3/2), by the radial cap integral. Outside a chord cap of radius R/√(1+κ) about c the conditional probability is ≤C exp(−c₁R²): for κ≥1 integrate the radial volume bounded by C s² ds against exp(−κs²/2); for κ<1 and R≥3 the cap contains S³.

In the slice z=Re v the imaginary coordinates lie on a sphere S² of radius ρ=(1−z²)^(1/2). Its intersection with the chord cap of radius r has area at most C min(ρ²,r²), uniformly in the original center. If the intersection is nonempty, center a chord ball of radius 2r at one point in the intersection and use the ordinary S² cap area formula. By the spherical coarea factor 1/ρ, the Haar slice measure per dz is bounded by C min(ρ,r²/ρ)≤Cr. The slices at the two poles have zero Haar mass. A price interval of length η corresponds to a z interval of length η/β. Choosing r=R/√(1+κ) and using the above density bound gives
```
sup_(I: |I|≤η) P(X_p∈I | exterior)
 ≤ C_R η (1+κ)/β + C exp(−c₁R²)
 ≤ C'_R η + C exp(−c₁R²).
```
In particular, for any fixed ρ₀>0 choose R then η>0 so this is ≤ρ₀. The interval may depend measurably on the entire frozen exterior. A scalar annulus at a typical nonzero price is allowed; this is stronger than a small ball around identity. The argument controls the actual one-link law on the whole compact sphere rather than replacing it with a Gaussian chart.

## 2. A uniformly packed path of comparisons

Use the graph of distinct elementary plaquettes adjacent by a shared edge. The degree is at most D=20 (each of four edges belongs to six plaquettes, including the original). Let p₀,…,p_ℓ be a self-avoiding path in this graph. Call step i quiet when |X_(p_(i+1))−X_(p_i)|≤η/2, so the destination condition uses an interval of length η.

For any marked subset of steps choose for each the candidate pivot edge in the destination face absent from the reference face. Such an edge exists for distinct elementary plaquettes on these pages. Greedily keep steps so (i) no two pivots lie in the same action plaquette and (ii) no selected pivot belongs to any other selected reference or destination face. The conflict degree is at most 204: a pivot lies in at most six faces used at most twice each along the path (12); the two faces of one step have at most eight edges, each a pivot for at most six distinct destination faces (48); then up to 24 edges in the six action faces incident to one pivot, giving at most 144 steps sharing an action face. Thus a subset of j steps contains at least j/205 mutually compatible ones. On all unmarked links the retained intervals are frozen; the pivot conditionals are independent because no action face contains two of them. Dropping the other requirements and averaging the conditional product gives a bound ρ₀^(j/205). There is no independence claim about the full path or the retained outside data.

Summing at most 2^ℓ possible chosen subsets shows a prescribed path has probability at most 2^ℓ ρ₀^(ℓ/410) of having at least half quiet steps. A union of all paths rooted at any of M designated plaquettes costs at most M D^ℓ. Take the fixed ρ₀=(4D)^(-410) and the corresponding fixed η. On any compatible volume and β, then
```
P(∃ self-avoiding rooted length-ℓ path with at least half quiet steps) ≤ M 2^(−ℓ).
```
The constants are qualitative, not optimized. In particular a path crossing a fixed positive physical distance cannot be declared a slowly varying thermal-price corridor just because every large-action component has been accounted for. This is a statement about the original law; no probability is inferred in a law conditioned to have no large-action clusters.

## 3. Preserve the whole signed source when excluding these atypically quiet paths

For each site of the true signed native smearing, take a bounded set of root plaquettes meeting its stencil. The existence of a length-ℓ witness is measurable on an O(ℓ)-cell neighborhood (source and guard may overlap). For ℓ=O(log(1/a)) and fixed physical clearance, the root witnesses for that site and for any reflected source site belong to opposite halves. Pack the selected comparisons in both halves together: their joint list is still face-distinct except for the at-most-two incidences within each path, so the same compatibility bound (or the disjoint-support bound for sufficiently fine mesh) applies. Taking the union of pairs of paths gives ≤r₀² 2^(−2ℓ), where r₀ bounds the roots per stencil. This is a product of counting factors, not a conditional independence assertion about the root events.

If a per-stencil edit d_x to the native scalar is supported on this quiet-path event and bounded by C_ε a^(−4−ε), keep the identity component untouched and set D=Σ_x w_a(x)d_x. The [original half insertion identity and signed pair sum](2026-12-08-native-overlapping-log-stencil-guard.md) now give
```
  ||H_D||_HS / √Z ≤ (Σ_x |w_a(x)|) C_ε r₀ a^(−4−ε) 2^(−ℓ).
```
Thus one can remove these atypically **quiet** connected price paths from resolved forward tests of the complete physically normalized source by choosing ℓ large enough on the logarithmic scale, while retaining the usual rough fluctuations. The earlier rare large-action guard can be handled separately by the triangle inequality; no joint conditioning of the action, or claiming absences of ordinary clusters, is needed. The fixed physical band and vacuum/thermal weighting remain those of the original Wilson transfer.

## Limits and next test

This is a nonflat, original interacting ensemble bound on price differences along arbitrary self-avoiding paths. It is complementary to [single-seam noncommuting anchor packing](2026-12-03-actual-wilson-typical-covariant-floor.md), which uses transverse angular tubes to bound a covariant graph operator, and does not repeat that conclusion or identify an auxiliary eigenvalue with a physical one. It leaves gauge-invariant collective **orientation**, retained exterior means and mixed signed native-stencil correlations unpaid. In particular even a massless Maxwell model can have robust microscopic roughness while retaining low modes. Surviving neutral Gauss-singlet transmission and coherent curvature cannot be excluded by either the quiet-path or the large-action test. A raw short price jump does not give a physical-scale spectral inequality. Next test an actual connected covariant propagation inequality for the complete retained trace; a stronger exponent on the price-path event is not the objective.

[Reproducible fixture](verify-wilson-typical-price-path-roughness.mjs): 132,000 face tests, 4,000 link-degree checks, 15,750 conflict checks, 412,536 packing checks, 10,000 exact cap-envelope inequalities, and 95 integer counting comparisons. The compact conditional annulus and glued original-source inequalities are analytic; fixtures are not a simulation or peer review. Separate referee pending; original inverse-5/2 target and all protection gates unchanged.
