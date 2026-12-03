# Source-weighted open-boundary error: replace the uniform operator coefficient

**December 1.** Actual finite-regulator Wilson transfer identities, with a pilot measuring the required thermal source observables. No certified residual boundary weight, vacuum covariance, physical decay, or mass gap is claimed. This follows the [operator-only precision screen](2026-12-01-purity-open-overlap-precision-screen.md).

## Open endpoints and their source-specific effect

Use ground-normalized positive physical transfer U, ground Ω, and Q=I−|Ω⟩⟨Ω|. Let F be the real bounded plaquette insertion, A=F−⟨F⟩_vac with ||A||≤M, c(d)=⟨Ω,A U^d AΩ⟩ and B=A U^d A. Reserve s≥1 time steps on each side of the d-step pair. From the remaining buffers b_i−s take unit boundary states v_i=α_iΩ+q_i with ||q_i||=ε_i and α_i≥0. Set

    D=⟨v_L,U^(d+2s)v_R⟩>0,    G=α_L ε_R+α_R ε_L,    J=ε_L ε_R,
    σ_s=||U^s Q B Ω||.

The double-insertion operator after dividing the transfer denominator is U^s B U^s. Subtract c(d)U^(d+2s); its vacuum-vacuum term vanishes, off-diagonal ground rows have norm σ_s, and the Q–Q compression has norm at most M²+c(d). Similarly each single-insertion numerator is zero in the vacuum-vacuum block, its ground row norms are at most √c(2s), and its doubly excited block has norm at most M. Subtracting the product of actual one-point means yields

    |C_open−c(d)| ≤ [G σ_s+J(M²+c(d))]/D
                      + [(G √c(2s)+J M)/D]².

The denominator obeys the previous open estimate D≥α_L α_R−J; it must be bounded away from zero before using a numerical upper bound. Only the source response σ_s appears at first order in ε_i. The residual uniformly bounded term is quadratic. This is an exact source-weighted alternative to treating every boundary excitation as entering with coefficient M². The reserved time costs buffer depth; no automatic gain in s is asserted.

## Upper-screen the two source norms with finite-period measurements

Choose deterministic reference μ_* and write A_*=F−μ_*=A+τ I. Use the actual thermal period P, Z=Tr U^P, p₀=1/Z, and a separately certified purity lower bound P_L≤p₀. Set B_*=A_* U^d A_*−ℓ U^d for any fixed real ℓ. The subtracted term has the same transfer corridor length as the pair. It corresponds to subtracting ℓ from the measured product at the two times, not adding a zero-time operator. Define

    H_2 = Tr(U^(P−2s) A_* U^(2s) A_*)/Z,
    H_4 = Tr(U^(P−2s−2d) B_* U^(2s) B_*)/Z,

using d,s>0 and P>2s+2d. The traces are nonnegative by Hilbert–Schmidt factorization. Their ground rows yield c(2s)≤H_2/P_L and ||U^s Q B_* Ω||²≤H_4/P_L. Constants in B_* killed by Q, so

    σ_s ≤ sqrt(H_4/P_L) + 2 |τ| sqrt(H_2/P_L).

No identification of the full thermal correlator with the vacuum or knowledge of the top transfer normalization is used for these upper bounds. The centering offset may be bounded by |μ_*−μ_P|+osc(F)(1−P_L), with μ_P=Tr(U^P F)/Z. A sharper alternative replaces the latter term by sqrt((1−P_L)/P_L · Var_P(F)), from the variance of the two subensemble means in the thermal mixture. Both use the actual source and normalized trace, not a spectral mass input.

For scale only: if one could certify symmetric ε²≤10⁻⁶, σ_s≤10⁻⁴, and c(2s)≤10⁻⁵, the formula with M=2 and c(d)≤4 gives an error below 10⁻⁵. None of these three hypothetical certifications is claimed. They show why source weights could relax the previous 10⁻¹² overlap precision gate. Separate internal review and 512 dense finite-transfer fixtures checked the formulas, powers and centering. All references to the vacuum denote the actual fixed-regulator ground first, not a thermodynamic or continuum limit.

## Executed thermal source-proxy pilot

At L=4, P=12, β=2.5, eight hot/identity chains, 140 warmup and 185 sampled sweeps, seed 20261210, fixed μ_*=.346 and ℓ=6×10⁻⁶. For each translated separated block, multiply projected 12-plaquette slice values using the common global checkerboard, which is exactly the conditional expectation of the full raw two- or four-time product because all mark slices are distinct. The two estimates below use identical configurations. Errors are between-chain diagnostics, not certified bounds.

| d,s | Raw H₄ ± SE, 10⁻⁹ | Projected H₄ ± SE, 10⁻⁹ | Projected H₂ ± SE, 10⁻⁶ |
|---|---:|---:|---:|
| 1,1 | −1.81 ± 21.69 | 2.54 ± 4.45 | 6.84 ± 4.51 |
| 1,2 | −5.08 ± 8.62 | 8.86 ± 3.57 | −5.63 ± 4.12 |
| 2,1 | −0.32 ± 14.97 | 0.76 ± 1.72 | 6.84 ± 4.51 |
| 2,2 | 20.75 ± 18.32 | 4.41 ± 5.32 | −5.63 ± 4.12 |

The projected H₄ estimator narrowed the rough chain errors at all tested pairs, particularly at d=2,s=1. This measurement does not certify an upper interval or purity, and negative H₂ sample values at s=2 are unresolved noise, not negative true traces. Haar projected block check zero exactly with μ_*=1, ℓ=0; full action stencil remained within 10⁻⁹. [Code](2026-12-01-wilson-source-proxy-pilot.mjs), [complete per-chain data](2026-12-01-wilson-source-proxy-data.json), [finite-transfer fixtures](2026-12-01-source-weighted-open-correction-fixtures.mjs). Reproduce with `node 2026-12-01-wilson-source-proxy-pilot.mjs`.

**Decision:** retain this as a genuinely measurable source-level correction. The first remaining gate is a usable independently certified lower purity and upper boundary-contamination number at the now reduced budget (roughly parts per million in the favorable illustration, not parts per trillion). An unresolved H₄ curve or ordinary jackknife cannot furnish the missing certificate. No claim about correlation at fixed physical distance.
