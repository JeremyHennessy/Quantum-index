# Open-time Wilson pilot: eliminate wrap, retain a testable boundary error

**December 1.** Actual isotropic finite 3+1D compact SU(2) experiment with spatial torus and open Euclidean time. The goal is to bypass the [finite-period identification obstacle](2026-12-01-complete-thermal-curves-vacuum-ambiguity.md), not to equate an open sample with the vacuum.

## Exact geometry and source centering

Use T time slices and retain the full spatial action on both end slices. Temporal links and plaquettes only run between successive slices; no seam from T−1 to zero. A spatial link lacks the forward-time staple on the final slice and the backward-time staple on the first. Temporal links at every eligible slice have their ordinary six spatial staples. In the physical Wilson transfer with one-step operator T_step=M K M (M is the square root of the spatial face weight), the boundary vector is v=M·1; T−1 step kernels together with those two vectors give full endpoint spatial action. This is a Wilson open cylinder, not necessarily the endpoint-weight convention in [Lüscher–Schaefer](https://arxiv.org/abs/1105.4749).

The [global checkerboard](2026-12-01-wilson-global-heatbath-variance-audit.md) still sums one marked link per 12 face and conditions all times together; open time does not require even T. In an open cylinder the one-point mean depends on time. For each pair (t,u), estimate the product of its own two means via different chain indices and subtract before averaging over pairs. Pooling all time means would introduce a deterministic boundary-profile bias.

Internal review checked geometry, transfer endpoints, conditional projection and normalization. The code's β=0 test gives projected covariance exactly zero; a separate odd-T interacting stencil test gave full-action residual 5.1×10⁻¹⁴. Actual run worst residual was 7.8×10⁻¹⁴.

## How large could boundary bias be?

Ground-normalize U=T_step/Λ, with simple ground vector Ω. Use independently normalized v_L,v_R from U^(b_L)v and U^(b_R)v, with b_L=t and b_R=T−1−u. Let ε_i=||Q v_i||, α_i=√(1−ε_i²)>0 and D=⟨v_L,U^d v_R⟩>0, d=u−t. Then D ≥ α_L α_R−ε_L ε_R. For any vacuum-centered scalar insertion A of norm at most M_A, set η=√2(ε_L+ε_R) and δ=1−α_L α_R+ε_L ε_R. Telescoping matrix elements against Ω and bounding the two centered one-point factors give the explicit per-pair bound

    |C_open−C_vac| ≤ M_A²[(η+δ)/D + η²/D²].

The unequal-buffer formula was separately reviewed. It becomes a usable estimate only with independent upper bounds on ε_i at the actual cutoff and regulator. Neither an open geometry nor an apparent central plateau supplies those bounds.

An [exact three-state control](2026-12-01-open-boundary-plateau-fixtures.mjs) makes this last point sharper. Take U=diag(1,1/2,1/4), v=(e₀+e₁)/sqrt(2) and let F exchange e₁ with e₂, vanishing on the vacuum. The means are exactly zero at every time. For any fixed length T−1 and lag d the connected open covariance is 2^(−d)/(2^(T−1)+1), independent of where the pair is placed, yet its vacuum value is zero. This is a synthetic finite transfer, not a Wilson diagnosis. It rules out qualifying an open boundary using only positional flatness.

## Executed pilot

L=4, T=20, β=2.5; seed 20261209, 8 hot/identity chains, 150 warmup sweeps and 240 consecutive samples per chain. The endpoint projected mean defects were 0.39281 and 0.39368. One slice into the bulk they were 0.35246 and 0.35183, while the center slice read 0.34631. This is a visible one-point boundary layer, not a quantitative two-point normalization proof. Contrast near-left pairs with origins 1,2,3 and bulk pairs with origins 8,9,10, each using position-specific centering.

| Lag | Near-left projected covariance ± chain SE (10⁻⁶) | Bulk projected covariance ± chain SE (10⁻⁶) |
|---:|---:|---:|
| 1 | 61.18 ± 9.84 | 43.31 ± 10.67 |
| 2 | 6.61 ± 13.30 | 13.58 ± 8.21 |
| 3 | −5.14 ± 9.31 | −14.05 ± 9.39 |

One-step response is visible. Two and later are not established, and the difference of near/bulk entries cannot quantify the boundary bias at these uncertainties. No rate fit. [Program](2026-12-01-wilson-open-time-pilot.mjs) and [per-chain data](2026-12-01-wilson-open-time-data.json) are preserved. Reproduce with `node 2026-12-01-wilson-open-time-pilot.mjs`. **Decision:** open time is a useful different geometry, but the next requirement is a controlled source-specific boundary projection or a genuinely independent bound on the residual boundary weight. Do not extrapolate from the flat mean profile.
