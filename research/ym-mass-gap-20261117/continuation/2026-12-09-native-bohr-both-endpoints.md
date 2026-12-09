# Source-weighted hard-Bohr deletion at both endpoints using an actual blank half-step

December 9 UTC · Track A C/D1. The [hard-window result](2026-12-09-native-hard-bohr-lower-cut.md) bounded the lower endpoint using unmarked Gibbs probability and proved that analogous unmarked data cannot control a source-excited higher endpoint. **For the actual Wilson cuts with the separately proved geometric half-step bound, both endpoints are nevertheless controlled.** Keeping the source's real terminal blank guard supplies the stronger charge. This is for the original complete signed positive-frequency band and arbitrary common thermal energies, not an inference of a gap or a comparison of two different actions.

## 1. Exact inputs and heat allocation

Work on a finite physical compact Wilson lattice. Let `A=T/||T||=e^(−aH)`, period `N` even with `N>4h`, and `Z=Tr A^N`. The original tracer `P=P*` is the [complete native signed packet](2026-12-04-native-ordered-bohr-limit-fixed-frequency-certificate.md#1-native-source-and-original-clock) of `h` genuine steps, with at least `g≥1` genuine blank steps on each side. Write `P=A^g M A^g`, where `M` is the inner `h−2g`-step signed packet (including the actual source normalization and any remaining interior blanks). The `M` here is an operator, not an assumption of a pathwise source factorization.

Use a qualified physical projection `Q_L` or `Q_R` whose original Wilson geometric half-step charge meets
`||Q_\nu A^(1/2)||_{2N} ≤ Z^(1/(2N)) r_\nu`
with the indicated original `N` and cut scope. This is the stronger bound in the [proved one-step geometric midpoint estimate](manuscript-partial-color/BUFFERED-MIDPOINT-QUADRATIC-DELETION-2026-12-03.md), when applicable. It is **not** derived from `Tr(ρQ)`. If the available cut acts on the Wilson kinetic midpoint `RR*/Λ` rather than the site transfer `R*R/Λ`, transport by the polar unitary on their positive supports before using that bound. The spectrum and padded packet are transported together. The finite compact positive transfer is injective on its physical support, so no extra null eigenspaces are added to the source.

For a hard band `I=(u,v]⊂(0,∞)` (also allow `u=0` with strict lower end), let `\mathcal M_I` select `E_j−E_i∈I`, lower energy on the left. All formulas use the original unbalanced native spectral weight once, not an oriented measure written twice:
`S_I = Z^(−1/2) \mathcal M_I(A^(N/2−h)P),     W(I)=||S_I||₂².`
The mask commutes with multiplying on either side by heat powers of `A`. Do **not** commute it with the cut. Let `p=2N/(N−1)` and `θ=2/N`. For the higher endpoint, split off a half-step from the **existing terminal guard** by defining `R_P=A^g M A^(g−1/2)`, so `P=R_P A^(1/2)`. This uses only nonnegative powers. Then the exact factorizations used on the two sides are
`S_I = Z^(−1/2) A^(1/2) \mathcal M_I(A^(N/p−h)P),`
`S_I = Z^(−1/2) \mathcal M_I(A^(N/p−h+1/2)R_P) A^(1/2).`
Thus actual thermal weighting of the lower endpoint does not have to be transferred to the higher endpoint. The geometric smoothing next to the right cut pays the fixed half-step directly and never incurs `exp(Lv)`.

## 2. The remaining fractional allocation uses original Wilson two-/four-source traces

Let
`C_{2,L}=||A^(N/2−h)P||₂²/Z,          C_{4,L}=||A^(N/4−h)P||₄⁴/Z,`
`C_{2,R}=||A^(N/2−h+1/2)R_P||₂²/Z,    C_{4,R}=||A^(N/4−h+1/2)R_P||₄⁴/Z.`
The left quantities are the original adjacent two-packet test and its adjacent-pair four-mark counterpart. The right quantities also retain **exactly the original period**. Their two-mark clock in terms of the internal insertions `M` has blank arcs `2g−1` and `N−2h+1+2g`; the four-mark clock alternates `2g−1` and `N/2−2h+1+2g` twice. Indeed for `X=A^x M A^y`, `||X||₂²=Tr(A^(2x) M A^(2y) M)` and `||X||₄⁴=Tr((A^(2x) M A^(2y) M)^2)`. Counting all the inner marks of length `h−2g` gives `N` exactly for each clock. Both gaps on the right are whole, genuinely positive lattice steps even though the intermediate allocation uses a half step. No source windows overlap, no partition was replaced, and no negative power was realized.

For completeness use a single analytic Schatten interpolation in the strip, in the classical sense of [Simon, interpolation of trace ideals](https://doi.org/10.1090/S0002-9947-1976-0423128-X). Put `λ(z)=(1−z)/2+z/4` and take the masked analytic families
`Z^(−λ(z)) \mathcal M_I(A^(Nλ(z)−h)P)`, or
`Z^(−λ(z)) \mathcal M_I(A^(Nλ(z)−h+1/2)R_P)`.
The real-time unitary factors on the left pass through the mask and do not affect the norms. On the two strip sides use the exact `S₂` contraction of a band mask and the [uniform `S₄` mask bound `2√2`](2026-12-09-native-hard-bohr-lower-cut.md#2-dimension-free-band-selection-and-excluded-lower-endpoint). One can prove the interpolation on finite energy corners by scalar three-lines against the Schatten dual norm, then approximate in the finite ideal norms above; the cutoff/mask/weights in that step share the same energy basis. The original trace `Z` is held fixed in all corners. Evaluation at `z=θ` gives
`||family(θ)||_p ≤ (2√2)^θ C_{2,\nu}^((1−θ)/2) C_{4,\nu}^(θ/4).`
The normalizations in Hölder now exactly cancel because `1/p+1/(2N)=1/2`.

## 3. Both source-excluded components and exact remaining signal

The resulting genuine band bounds are
`||Q_L S_I||₂² ≤ 8^(2/N) r_L² C_{2,L}^(1−2/N) C_{4,L}^(1/N),`
`||S_I Q_R||₂² ≤ 8^(2/N) r_R² C_{2,R}^(1−2/N) C_{4,R}^(1/N).`
Left and right cut maps are commuting orthogonal projections on HS matrices even if the two physical projection operators do not commute on the Hilbert space. Therefore the original source weight less the **retained** `||(1−Q_L) S_I (1−Q_R)||₂²` is bounded by the sum of these two costs. This is an original source-window comparison, not a claim that every possible deleted-transfer evolution or sequence of cuts has this same error bound. No quantitative assertion is made for an unqualified half-step cost.

The fourth-source seminorm is very weakly charged, at power `1/N`. A demonstrated `log_+ C_{4,\nu}=o(N)` along admissible refinement would suffice to keep that factor at most `1+o(1)`, without a full uniform fourth moment; the needed two-source physical tests and qualifying `r_\nu` still have to be controlled on the actual refinement/volume/period sequence. For a genuine bounded path packet, Hölder also gives the elementary fourth absolute path-moment upper, but a polynomial bound for the actual selected native packet has not been assumed. The bound covers every common endpoint energy, and a fixed positive band at increasing physical period, **conditional only on these explicit Wilson source/cut inputs**. This inequality says nothing suppressive about the retained neutral low-energy channel and does not pay the inverse-5/2 moment.

The [higher-endpoint two-state countercontrol](2026-12-09-native-hard-bohr-lower-cut.md#3-why-the-other-endpoint-needs-new-source-information) is not contradicted: a commuting higher rank-one state of eigenvalue `\lambda` has unmarked occupancy `\lambda^N/Z`, but its half-step charge squared is `\lambda/Z^(1/N)`, the `N`th root of that occupancy. When `N` grows this can be order one although Gibbs occupancy is exponentially small. Conversely the *actual* properly qualified Wilson geometric cut may supply a genuinely small half-step charge. The Maxwell, soft gapless, signed cancellation, hidden low states, rare normalization and gapped-extensive controls therefore still apply to the retained signal. No phase purity, small global heat trace, or classical separator has been asserted. The next decisive test is the actual neutral retained signal (paired with a quantitative physical bound on the explicitly shifted right two-source test), not another inference from marginal rarity.

[Reproducible fixtures](verify-native-bohr-both-endpoints.mjs) executed: 27,332 exact original integer clock allocations, 112,590 per-entry endpoint factorizations, 9,720 two-/four-mark trace comparisons, 4,860 geometric charge bounds, 2,430 noncommuting two-cut conservation checks and ten sharpness controls. Finite numerical norm checks use explicit tolerance; this is not a separate mathematical referee or continuum verification. The frozen manuscript and its readiness flag stay unchanged.
