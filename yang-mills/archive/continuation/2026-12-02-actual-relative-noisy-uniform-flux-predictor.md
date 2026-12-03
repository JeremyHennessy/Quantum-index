# A weak uniform curvature survives the actual predictor, including a relative noisy mean test

2026-12-02 UTC. An exact nonflat background calculation through the deterministic native predictor, followed by a relative signed estimate with one full-strength inherited noise layer. This is a controlled curved benchmark, not a claim that actual earlier Wilson fields are typically uniform Abelian backgrounds.

## Exact native predictor on a commuting, nonflat field

Work in a lifted physical region with fine links U₁(y)=exp(i b y₂), U₂,U₃,U₄=1. A local chart suffices throughout; no unquantized global torus field is needed. For a block ratio L and coarse site X, use local offset z at fine anchor LX. The anchored Abelian gauge g_X(z)=exp(i b L X₂ z₁) makes the input in each patch the same normalized Landau chart U₁(z)=exp(i b z₂). By gauge covariance in the [actual centered minimizing branch](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Patch.lean#L99-L155), the selected frame is h^X=h⁰ g_X. The common h⁰ is in the chosen quaternion circle: conjugation by any element of that circle preserves the data and the center anchoring, so it preserves the unique minimizer. The factors h⁰ therefore cancel in each [native straight connector](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Block.lean#L36-L45). Its exact value is

    Y_i^X(z) = exp(i bL² X₂ 1_(i=1))
               exp(i bL (z₂ 1_(i=1) − z₁ 1_(i=2))).

The weighted offset characteristic is real by the actual [centered symmetric convolution weight](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Patch.lean#L50-L97), and is positive, close to one if |b|H² is sufficiently small for padded patch width H=O((J+3)L). The frame branch is admitted in that range because the Abelian loop of two routes and an anchor comparison sweeps at most C H² fine faces. The bond best cutoff is admitted because the candidate offsets have chord from their center at most C|b|H². The [actual best quaternion mean](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Patch.lean#L157-L185) removes the positive scalar dispersion factor, not the phase. Thus Q₁(X)=exp(i bL²X₂), Q₂,Q₃,Q₄=1 **exactly**, with predicted 12 plaquette trace cos(Φ), Φ=bL². No termwise expansion in b is needed for this identity.

The deterministic predictor can be iterated through arbitrary terminal depth at a fixed output for sufficiently small fixed physical flux `B`, taking b_j=B a_j². At stage j the branch condition is controlled by `|B| a_j²(J(j+1)+3)²`. The actual [attached clock bound](2026-12-02-actual-clock-flat-predictor-control.md) bounds J by C√log L, L≤log hatβ, with a_j decreasing at least geometrically and hatβ affine in log(1/a_j). Therefore branch demands are uniformly bounded, and the ancestral halo requires only finite physical width because Σ_j(J(j+1)+3)a_j converges. Choose the lifted starting region to contain that halo. This is deterministic propagation only. With one fresh final central noise the conditional expected trace is multiplied by r₁⁴, the known [single-layer fundamental factor](2026-12-02-physical-perimeter-clipping-relative-obstruction.md). Averaging that factor alone through earlier noisy layers would be invalid.

## Actual inherited noise: a signed relative estimate at arbitrarily small Φ

Let F(U) be the conditional mean **predicted** 12 plaquette trace, with the actual site and bond tags averaged. Globally |F|≤1; in the small route chart the branches are deterministic and F is the bounded uniformly analytic scalar quaternion coordinate from the [quiet predictor theorem](2026-12-02-quiet-analytic-predictor-growing-moment-match.md). Let `G_λ(Φ)=E F(W U_Φ)`, where independent W_e are the exact compact Wilson central noises of concentration λ from a specified earlier predictor, and U_Φ denotes the local field just used with b=Φ/L², centered around the target. Set D=H²/L² and M=max chord(W_e) over the O(H⁴) incoming links. The [actual noise cap](2026-12-02-stopped-wilson-noise-and-flag-density.md) gives

    Pr(M>c/H)≤C H⁴ exp(−c'λ/H²),      E M≤C sqrt(log(2+H)/λ).

Use a fixed smooth product cutoff χ(U)=∏_e χ₀(H² h(U_e)), equal to 1 on a smaller raw-link ball of radius c/H and supported strictly inside a larger such ball on which the real route chart is admitted. All thresholds use fixed small constants. Pick them and c₁,r in order so χ(W U_Φ)=1 on M≤c₁/H for all real |Φ|≤r/D. The whole footprint has coordinates |y₂|≤C H after centering, so the background link displacement is O(|Φ|H/L²)≤C r/H.

For the good part, write `E[(χF)(WU_Φ)]`. On M≤c₁/H, every route and connector of length O(H) along the complex disk |Φ|≤r/D remains within the fixed complex route radius. Product norms from the complex background are bounded by exp(C D|Φ|), and replacement of the W factors by identity changes a route by at most C H M, by product telescoping. The uniform analytic map in route variables is locally Lipschitz (Cauchy on a slightly larger fixed sup ball). The two analytic trace functions therefore differ by at most C H M on this disk. Here the holomorphic extension takes the scalar quaternion **coordinate**, not the real part of a complexified expression. Cauchy bounds the second Φ derivative of that difference by C D² H M on the half disk. The deterministic comparison there is cos Φ (by the exact real identity and analytic continuation).

On M>c₁/H use the globally smooth χF, extended by zero beyond the chart. Its first two derivatives along the real Φ shift are bounded by a fixed polynomial in H, by the finite product cutoff, route derivatives with length O(H), and the uniform analytic bound in route variables; there are only O(H⁴) links. Multiplying by the true cap probability bounds this contribution to the difference of second derivatives, including omission of the deterministic derivative on the same event.

The remaining bad part is differentiated in **fixed field coordinates**, not through any switching selector. It has integrand (1−χ(U))F(U) against the normalized density

    ρ_Φ(U) = ∏_e exp(−λ h(U_e (U_Φ,e)⁻¹))/Z(λ).

This normalized density is translated Haar, hence with fixed normalizer. Compact differentiation gives |∂²_Φ ρ_Φ|≤C(λ+λ²)H^K ρ_Φ for a fixed K, using the O(H⁴) factors and the O(H/L²) rotation speed per link. On the support of (1−χ), the shifted noise W has M>c₁/H uniformly over these Φ, so this derivative contribution is again bounded by the same exponential cap times a fixed polynomial. It needs no quiet probability for a true arbitrary earlier field and no derivative of the real branch selection.

Combining both parts, for |Φ|≤r/(2D),

    |G_λ''(Φ)−(cos Φ)''|
      ≤ C D² H sqrt(log(2+H)/λ)
          + C (1+λ²) H^K exp(−cλ/H²).                                  (1)

Global conjugation of the chosen Cartan generator to its negative shows G_λ is even: central noise is invariant and the whole tagged predictor law is equivariant, including the nondifferentiated fallback. The same holds for cos Φ. Integrating (1) twice gives

    G_λ(Φ) − G_λ(0) = cos Φ − 1 + O(ε_{λ,H,L} Φ²),

where ε is the right side of (1) up to an absolute constant. On the actual clock λ≫ every fixed power of H (indeed λ≥c exp L in the growing patch), ε tends to zero. This is a **relative** signal statement even for Φ as small as the physical mesh squared: the saturated error is multiplied by Φ², not merely small in absolute size. At Φ=0 the equality is exact. If the final central noise is included in the observable, it multiplies both sides by the same r₁⁴ conditional factor.

## Scope

The input before the inherited noise is a specified smooth nonflat field. Neither actual typical priors, multiple interacting noisy steps, nor the full physical stress-trace source have been controlled. This bulk field and its retention admit a commuting comparator, so they do not imply mass generation or exclude hidden/neutral channels. This estimate avoids a rare-event/relative error mistake only for this local signed difference, not for physical-perimeter loops or arbitrary source conditioning. It identifies a concrete method to try on larger source-conditioned curved families: control the chosen mean *derivative* through the fixed density instead of discarding all off-chart draws by an absolute bound. A bound uniform for arbitrary refinement of the true ensemble remains open, as does D1's missing inverse moment.

Internal independent checks verified the exact frame and connector transformations, analytic derivative, density shift and relative conclusion. The [fixture](2026-12-02-actual-relative-noisy-uniform-flux-fixture.mjs) checks 1,236 offset identities and density derivative cases, not actual ensemble typicality or a formal proof replay.
