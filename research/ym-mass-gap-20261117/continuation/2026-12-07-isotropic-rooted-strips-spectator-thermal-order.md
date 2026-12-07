# Many strips sharing a Gauss constraint restore the first thermal order

December 7 UTC · Track A C/D1 · base `b99892f5201fc669cf273eaccbad320220919dae`.

The [one-strip thermal threshold](2026-12-07-isotropic-logarithmic-period-seam-threshold.md) used the cancellation of the leading thermal power by a common gauge projection. That cancellation is not uniform when enough unmeasured strips share the very same projection.

## Actual compact geometry and ordered limit

Join M identical adjacent-path Wilson strips of width h at just one vertex, with no shared edges or plaquettes and no new spatial faces. Use the same equal temporal and spatial coupling on all the copies. Integrating vertex gauges other than the shared root gives a product of the rooted single-strip transfer factors before that final gauge projection. This uses independent link kinetic densities and product spatial plaquette weights across the disjoint edge sets; the internal gauge reductions involve different variables. The remaining root conjugates all strips together, so one Haar projection, not M independent ones, must be applied. This is the same factorization mechanism as the [actual compact square bouquet](2026-12-06-isotropic-root-bouquet-original-period.md), here applied to rooted harmonic strips. Fix h,M,N,t first when taking the compact weak limit, then take the stated growing geometry. The combined vacuum is invariant and is the product of the unprojected vacua.

Write q=e^(−Nε₁), c=π√g, N/h=α log h+O(1/h), and choose Mq→λ∈(0,∞). Measure the original spatial action mark at i/h→a inside one strip only, at lags t,2t with t/h→f>0 fixed. For one rooted strip the twisted partition factor, divided by its angle-zero value, is W_θ=∏_j(1−b_j)²/(1−2b_j cosθ+b_j²), b_j=e^(−Nε_j). By the earlier uniform geometric mode bound, Σ_{j≥2} b_j=o(q). Thus log W_θ=2q(cosθ−1)+o(q) uniformly. The actual shared angle law consequently converges to density proportional to e^(2λ(cosθ−1)) against SO(3) class Haar. Denote its expectation of tr R=1+2cosθ by M_λ. Then M_λ>0: Haar mean is zero, and multiplying by a strictly increasing function of the same nonconstant scalar cosθ gives strictly positive covariance. This does not add any contribution by assuming that spectator excitations are source-petal excitations.

## First-order local covariance survives plateau subtraction

At either lag xh, x=f or 2f, h²G→A(x) and h²Δ/q→W[e^(−cx)R+e^(cx)R⁻¹] uniformly in θ, with W=c sin²(πa) and A as in the one-strip report. For this covariance the conditional twist mean of the mark is stationary, so its between-angle variance cancels exactly between the two lags. The half squared winding norm contributes only O(q² h⁻⁴). The cross term in Wick yields
```
h⁴/q · { [C_N(t)−C_N(2t)] − [C_vac(t)−C_vac(2t)] }
 → 2W M_λ [A(f)cosh(cf)−A(2f)cosh(2cf)].
```
This limit is positive at all sufficiently small fixed f, since A(x)∼1/(2cx²). The original single-strip O(h⁻⁴q²) cancellation has become order h⁻⁴q in this family, even though the source never touches the other strips. Along Mq→λ the fifth-inverse seam error therefore scales as h^(1−αc), not h^(1−2αc). In particular, for 1/(2c)<α<1/c the period would be sufficient on one strip but insufficient here.

At each fixed combined geometry the marked compact convergence follows by tensoring the fixed-strip Hilbert–Schmidt comparison and using the common bounded projection. A diagonal choice of β can approximate the asserted lag difference to o(h⁻⁴q). No coupling-uniform estimate accompanies it. Root degree grows and this is not a bounded-degree four-dimensional hypercubic embedding. Nor does the error bound in the square-bouquet report promise uniform cancellation of the leading thermal order, which is a stronger statement and is false here. This isolates a mechanism in the shared Gauss variable; it does not pay the native stress measure or prove a gap. Fixture: 18 angle and first-order diagnostics.
