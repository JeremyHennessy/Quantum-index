# Quadratic error budget for the guarded native four-frequency comparison

December 4, 2026 UTC · Track A / C–D1 · base `1f58d5ac8eb4c7a9d2555af4ca2b052f63a7c053`. The [guarded halo result](2026-12-04-native-guarded-positive-four-frequency-halo.md) permits an approximation in the **unchanged** interacting Wilson action and original period. Its direct absolute covariance estimate costs a cross term proportional to `β^(-1)δ_R`. That is not required to transfer an upper bound from the halo: the conditional innovation and the residual error between the two retained marks are orthogonal at every time lag. In the physical four-frequency norm the resulting bound costs **δ_R²** at the level of the squared error. This improves the source normalization and guard budgets; it does not bound the ambient interacting halo response.

## Assumptions and common physical seminorm

Use the same finite compact Wilson page, full all-time sparse column packing, signed source F, translation-in-time and block reflection, and exact halo replacement H as in the guarded result. Require the full original support conventions and a retained field E invariant under these time transformations; spatial translation of the packing is not needed. Use the fixed four frequencies, original block length and original period from the [physical certificate](2026-12-04-native-four-frequency-inverse-seven-certificate.md). Require at least one genuine blank endpoint slice for both actual guarded marks, e.g. an original guard of at least R+s+1 with the declared support convention. This is a check on the existing page, not extra padding or a longer period. It ensures the integrated signed block kernels P_X annihilate any zero transfer modes at either endpoint. Neither an exterior conditional transfer nor an unpadded inverse is assumed.

Apply the physical four-frequency statistic I(X) to each actual mark paired with its **own reflection**. On this one page all the associated nonnegative spectral weights are common apart from the linear mark entries: for E_i>E_j,
```
I(X) = sum c_ij (|P_X,ij|² + |P_X,ji|²),     c_ij >= 0.
```
Here c_ij is the actual original-period weight excluding the squared source entries, including the nonnegative four-frequency scalar kernel; degenerate transition pairs vanish. No sign is changed inside the original source. Both orientation slots are necessary for a source that is not reflection even. Since X↦P_X is linear, sqrt(I(X)) is a seminorm. In particular, for D=F−H the reverse triangle inequality gives
```
|sqrt(I(F))−sqrt(I(H))| <= sqrt(I(D)).
```
This uses positivity of the physical forms for F, H and D only. The conditional pieces below need not be path-local or spectrally positive. For them define I only as the original finite linear combination of true lag covariances; the zero contact coefficient and all time weights are unchanged.

## Orthogonal error decomposition on the original law

Write D=U+V with U=F−E[F|E] and V=E[F|E]−H. Every time translate or reflected translate of V is E-measurable; every corresponding U has conditional mean zero. Hence both mixed covariances vanish for every lag, including the opposite orientation:
```
I(D)=I(U)+I(V).
```
For U, the difference of F and its conditional mean has covariance exactly the averaged conditional mixed covariance of F. Thus the [actual column innovation estimate](2026-12-04-native-four-frequency-column-innovation-bound.md) applies **to the original signed F** and yields, for reflected identical profiles,
```
|I(U)| <= C |A|² β^(-2) a^7 ||u||₂² exp(−ch).
```
Here a is lattice spacing, A the actual physical normalization multiplier, and u the time-summed column weights of the original signed source as defined in that result. For V, conditional Jensen is not used to discard an ambient covariance. Use the established original-law halo difference estimate termwise:
```
||V||₂ <= |A| S δ_R,
δ_R = C min(1, exp((4β−c(R−s))/2)).
```
S is the original absolute coefficient mass. Centered Cauchy–Schwarz gives the same upper bound |A|² S² δ_R² for the absolute covariance at every lag, because each transformed V has the same L² bound. The absolute sum of four-frequency time coefficients is at most C L^7 on the original physical period L. Keeping that actual cost gives the final bound
```
|sqrt(I(F))−sqrt(I(H))| <= ε,
ε² = C |A|² β^(-2) a^7 ||u||₂² exp(−ch)
   + C L^7 |A|² S² δ_R² .
```
With distinct normalizations or reflection conventions, first form the true reflected self-pair statistic above; this result is not an automatic positivity assertion for mixed distinct marks.

## Quantitative use and remaining barrier

The two-sided enclosure is
```
(max(0,sqrt(I(H))−ε))² <= I(F) <= (sqrt(I(H))+ε)².
```
In particular I(F) ≤ 2 I(H)+2ε², a usable one-sided transfer without paying a linear halo-error cross term or an a priori norm of H. A bound on the *absolute difference of the two I values* still costs the cross term with sqrt(I(H)); the claim is not that this difference is quadratic. At fixed or polynomial L=O(a^(−ℓ)), with |A|S ≤ a^(−4−o(1)), the second contribution to ε² is O(a^q) if δ_R=O(a^(4+3.5ℓ+q/2+η)) for any fixed η>0. The direct absolute substitution using the thermal covariance scale instead charged a power near 8+7ℓ+q for a comparable absolute error, before logarithmic factors. No saving may be inferred for the conditional-innovation contribution, for pages without sufficient original guard, or for periods whose growth was not paid.

The new result applies equally in a gapless comparator. It does not remove slow collective means: their **complete interacting** physical response is now on the H side of the enclosure. The periodic Maxwell example with negative exterior statistic remains consistent, because neither I(U) nor I(V) was assumed positive and genuine blank support was required for the physical seminorm. Logarithmically soft spectra, hidden states and normalization/rare amplification are not excluded. This is not a uniform interacting upper bound on I(H), a finite inverse moment, a common gap, or a changed physical limit. Next test the signed scalar suppression inside the complete halo, rather than another localization or a tighter bound on the dropped components.

[Exact finite fixture](verify-native-guarded-halo-square-root-budget.mjs): 3,032 exact fraction checks of the positive transfer filter, same-period seminorm including nonsymmetric marks, and the zero conditional cross-term with unequal atom weights. The tests do not sample Wilson. A separate internal referee checked the two orientations of conditional orthogonality, the positivity scope and the distinction between the square-root enclosure and an absolute I-value error. No peer review, change to the frozen manuscript, production, or schedule.
