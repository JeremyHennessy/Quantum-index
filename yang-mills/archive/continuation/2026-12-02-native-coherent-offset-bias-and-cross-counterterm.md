# A coherent native field makes the offset-pair term physically leading

2026-12-02 UTC. This tests the [selector-free physical section lift](2026-12-02-native-bond-selector-free-physical-section-lift.md) against the actual nonflat uniform-curvature predictor, not a synthetic array of unrelated connectors. An explicit mixed covariance correction repairs this coherent example, but not the actual typical source action.

## Actual cutoff-independent construction and its physical-size loss

Use the exact [native uniform Cartan curvature chart](2026-12-02-actual-relative-noisy-uniform-flux-predictor.md) in a lifted box, at output m with spacing a_m, ratio L, roll count J, and physical curvature ℬ fixed nonzero and sufficiently small. Write Φ=ℬ a_m². The elementary fine flux is b=Φ/L². The actual connector in either active direction in the 12-plane is its deterministic center phase times exp(±i Φ Z/L), where Z is one coordinate of the common native offset. The signs swap on reversed traversal. The common-offset phases around the plaquette cancel; its real Wilson lift is cos Φ at every offset. Under independent offsets the four means have the same real positive characteristic factor h=E cos(Φ Z/L), so the compensated selector-free plaquette has mean h⁴ cos Φ. The admitted actual best predictor instead divides by h at each bond and gives cos Φ exactly after the known final-noise scalar has been removed. Thus the nonlinear best normalization can carry a necessary **coherent compensation**, not just a nuisance discontinuity.

By [the native roll weights](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Patch.lean#L75-L97), Z is a sum of J independent centered uniform L-site digits. Therefore E(Z/L)²=J(1−L⁻²)/12 and E(Z/L)⁴≤C J². Taylor at bounded real angles yields

    h = 1−Φ² J(1−L⁻²)/24 + O(Φ⁴J²),
    a_m⁻⁴(h⁴−1) cos Φ
       = −ℬ² J(1−L⁻²)/6 + O(ℬ⁴ a_m⁴ J²).

On the selected clock a_m⁴J²→0 and the actual J grows unboundedly. The raw offset loss vanishes, while its normalization as a curvature-square response grows. On the same field the native best trace minus the flat trace, with that normalization, tends to −ℬ²/2. This proves a coherent counterexample to dropping the pair remainder after selector compensation, even though both prescribed native branches are strictly admitted on this weak field. It does not assert the centered stress trace is this one plaquette.

For each fixed output m the mechanism is inside the support of the actual earlier law, not an unreachable connector array. The chart and nonzero loss persist on an open fine-field neighborhood by the verified strict minimizing/best chart. If the fine stage m+1 has an earlier input (N≥m+2), its finite padded region is drawn with true independent central noise conditional on all earlier predictors and tags. The [actual positive single-link density floor](2026-12-02-stopped-wilson-noise-and-flag-density.md) gives positive conditional probability for this open neighborhood, independent of terminal N at fixed m (native stage λ is bounded over N,p). This remains true under any normalized positive tilt measurable **before** that fresh fine-stage noise. The probability can be arbitrarily small as m grows; there is no claim about typicality or about the sign of the total actual weighted average.

## Repair that mechanism by retaining the actual mixed second term

For a fixed finite-band polynomial f use the solid-harmonic extension of the previous note and the actual mean vector μ. Write δ_b=Y_b−μ_b and Γ_bc=E_common[δ_b⊗δ_c]. The constant, linear and diagonal quadratic moments of independent and common offsets are identical. The former has zero mixed covariance; the latter has Γ_bc. Consequently the correction to add to the compensated independent-offset mean is

    C_2 = Σ_(b<c) (D²_bc f)(μ)[Γ_bc].

The resulting error from the common-offset target is at most C_(K,m)||f||∞ Σ_b E_w |δ_b|³, where m in the constant is the finite slot count, not a scale. Indeed use the multivariate Taylor remainder on the product unit balls in each law and (Σ|δ_b|)³≤m²Σ|δ_b|³; all its single-slot moments agree. Each slot is a link even for a repeated word. This deterministic signed correction is computable with the actual fine-frame record; it is not a stochastic factor of the unmodified forward output alone.

On the uniform field the single-offset third moments are O(|Φ|³ J^(3/2)) by the fourth moment and the chord bound for the exponential, including centering. For the normalized scalar plaquette experiment the residual is O(a_m² J^(3/2))→0 at fixed ℬ. The correction therefore closes this **specific leading coherent defect**, without invoking a central-flat noise approximation or an accidental cancellation of frames. A real stochastic bound on these source-weighted remainder moments under typical nonflat curves, and their arbitrary-depth feedback, is still lacking. It leaves signed neutral covariance, rare relative errors, deattenuated perimeter, changed tags and suppressed/hidden physical soft states unqualified. The uniform commuting comparator itself shows this is not a mass-gap mechanism. Independent internal derivation and [256 finite roll/correction tests](verify-native-coherent-offset-cross-counterterm.mjs); no formal or external review.
