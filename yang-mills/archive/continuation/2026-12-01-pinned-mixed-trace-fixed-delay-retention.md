# The existing pinned mixed trace hierarchy does supply a fixed-physical-delay anchor

**December 1.** Reuse of the particular assessed pinned Wilson hierarchy and its ordered limit, not the ordinary stationary-vacuum pilot or a new construction theorem. This is a scope distinction: the two physical Gram inputs in the [dressed trial test](2026-12-01-positive-time-dressed-source-dirichlet-screen.md) remain missing for the ordinary plaquette pilot. A **different, fixed renormalized trace packet already supplies them in the assessed mixed continuum hierarchy**.

## Same trace token, earlier and later only by fixed shifts

Use the grade-four trace, fixed mollifier f and delay Δ from the [November 25 actual separated fixture](2026-11-25-first-separated-trace-gap-fixture.md). Put h=f−f_Δ within the positive half, as in the [November 30 off-grid calibration](2026-11-30-projective-trace-off-grid-calibration.md). For each fixed s let (M_s) be the mixed pairing of the reflected (h_{s/2}) with (h_{s/2}) (both sides shifted by half of the extra separation). Select one small δ>0 so the earlier packet (h_{-delta/2}) still has positive clearance from reflection and each crossed support lies in a compact separated set K_δ. Then

    0 < d₀²/C(0) ≤ M₀,      M_(-δ) ≤ 4 sup_(K_δ) |S_mix(Θ,Θ)| < ∞.

The first is the previous checked calibration and the second is smoothness on a genuinely separated compact set and ||h||₁≤2. The centered trace token and running normalization are the same at all these times. The subscript zero still has a positive physical reflection separation; it is not a coincident variance. This construction does not claim a numerical value for the kernel supremum.

## Interpolate componentwise, then within the mixture

The pinned [ChallengeSpec.lean](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/ChallengeSpec.lean) distinguishes the mixed `correlation none` and selected reconstructed theory. The [November 10 assessment, §§6–6.2](https://alexisdpc.github.io/yang-mills/references/assessment-1-2026-11-10.pdf) describes positive-energy reconstruction in the component theories. Use that assessed component statement and the tested separated mixture identities, not a claim that the mixed measure clusters or is represented by the selected Hilbert space. In each component the reflected packet shift is physical semigroup translation and gives again a nonnegative spectral Laplace form, including for the earlier shift so long as its support is positive. Log-convexity for (s>0), comparing (-delta,0,s), gives

    M₀^ξ ≤ (M_(-δ)^ξ)^(s/(s+δ)) (M_s^ξ)^(δ/(s+δ)).

If the middle vector is null, this inequality is trivial. Integrate over the phase measure and apply Hölder. Using the assessed mixture identity on these separated smears gives the same inequality directly in the mixed norms. In particular, for all fixed s≥0,

    M_s/M₀ ≥ (M₀/M_(-δ))^(s/δ)>0.

One can use the explicit positive compact-kernel ratio floor (d₀²/[4 C(0)sup_{K_δ}|S_mathrm{mix}|]) in place of M₀/M_(-δ). This does not require a full direct integral construction of the mixed Hilbert spaces. The time difference h cancels all constant one-point phase means; where using the assessed component construction it also annihilates each component's zero-energy part. It does not exclude arbitrarily small positive energies. The same selected-continuum reasoning can be applied separately using its own nonzero fixture, not by substituting the selected kernel for the mixture.

## What transfers to finite lattice samples, and what does not

For each shift, separately sample and normalize the two masses in h as before; reflection preserves exact zero total, also when a fixed shift is off the fine grid. Each pairing is a sum of four fixed separated test tensors with mass factors tending to one. The pinned [PublicWilson convergence definition](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/PublicWilson.lean) takes the full mesh limit for each suitable fixed period and then the specified increasing period subsequence. Therefore the positive earlier, anchor and later pairings converge in exactly that order. For any **finite list** of fixed delays s, there is an ordered tail of actual lattice measurements for which the ratio to the anchor is at least one quarter of the positive continuum floor above. No interchanging limits or requiring grid-exact shifts. An overall multiplicative normalization cancels for these ratios of the same zero-total trace token.

This is genuine fixed-physical-time retention in the **pinned mixed trace hierarchy**, not a bound on its decay. The raw ordinary plaquette vacuum, `correlation some selected`, and the mixed `none` Wilson ordered limit are different objects here. In particular this provides no finite-period one-step derivative relative to time spacing a, nor a vacuum identification obtained by taking physical time length to infinity before the mesh. It does not close common low-energy coverage or the mass gap.

The [fixture](2026-12-01-pinned-mixed-delay-fixtures.mjs) checks 1,024 delayed ratios of finite positive spectral mixtures, including the phase constant removed by the difference. Separate internal review checked the precise reconstruction/mixture assumptions, fixed test class and order. **Next:** use this exact padded mixed trace source for the distinct **upper** decay test in the pinned hierarchy rather than seeking another positive anchor; physical short-step Dirichlet on the ordinary vacuum still needs its own evidence.
