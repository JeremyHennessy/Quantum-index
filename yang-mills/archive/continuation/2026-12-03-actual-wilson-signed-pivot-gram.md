# Actual Wilson signed pivot mean: quadratic exterior reduction with a signed error bound

December 3, 2026. This estimates an actual exterior-dependent conditional mean after the [slow packed-plaquette comparison](2026-12-03-actual-wilson-conditioned-slow-plaquette-gaussian.md). The reduction retains coherent exterior data. It neither assumes the exterior means are independent nor identifies a bare plaquette contrast with the native normalized stress trace.

## Exact identity and quantitative error

At one conflict-free interior link of a genuine two-step blank block, condition on everything except that link. In the common oriented pivot chart the six unit-quaternion targets are z_l. Set S=Σz_l, s=|S|, R=6−s. For fixed real weights with Σw_l=0, set Z=Σw_l z_l and W=max|w_l|. With h_l(u)=1−u·z_l, the conditional mean μ of β Σw_l h_l is

    μ=−β r(βs) S·Z/s   (s>0),          μ=0 (s=0),
    r(b)=I₂(b)/I₁(b).

This follows by integrating the compact S³ density proportional to exp(β u·S). Define the gauge-invariant exterior variable

    J=−(β/6) S·Z = (β/12) Σ_{i,l} w_l |z_i−z_l|².

The targets transform together under the pivot endpoint gauges; each dot product is the real trace of a relative staple loop, not a gauge-fixed raw angle. On s≥3, the zero sum gives |S·Z|≤s W R by rewriting each term as (S/s)·z_l−1 and summing the nonnegative deficits. The S³ cap integral gives 1−r(b)≤C/b for b≥1 (or use [DLMF 10.40.1–2](https://dlmf.nist.gov/10.40)). Thus

    |μ−J|≤C W[β R²+R]                        (s≥3, β≥1).

For s<3 use the globally valid |μ−J|≤12βW, without dividing by s. The stronger optional expansion with J(1+R/6−1/(4β)) has error ≤C W(1+βR)^3/β² on s≥3, by fixed-order Bessel expansion, since 6 r(βs)/s = 1+R/6−1/(4β)+O(R²+R/β+β⁻²). At s<3 the corrected comparison remains bounded by CβW.

## Why the error is paid in the original signed trace

R=inf_u Σ_l h_l(u), so R>t/β forces total original six-face scaled action above t for **every** completion. Denote the physical two-step selector kernel on this event by A_t. Repeat it in its even Schatten norm at the original temporal period N, divisible by four, using the same genuine matching blanks as in the slow aggregate estimate. Alternating reflected blocks have distinct middle slices; all marked faces in the three-dimensional transverse and temporal face sets have bounded multiplicity (in the nonaliasing geometry the marked sets at a single pivot are disjoint between copies). The original normalized fractional marked-action estimate then gives

    ||A_t||_(N/2)/(Tr T^N)^(2/N)≤C exp(−c t).

In detail each of the N/2 copies costs exp(−δt) by a simultaneous fractional decrease on its six original faces, adjusting δ for bounded mark multiplicity; the marked-action exponential moment costs at most C^(N/2), with exactly the same original normalization. Take the Schatten root. No assumption of source-independent environments enters. For positive scalar selector kernels reuse pointwise domination under the trace of (A* A)^(N/4); it also majorizes an arbitrary signed error kernel. Layer-cake, the Schatten triangle inequality and this tail pay any fixed polynomial in βR; the exceptional region R>3 costs CβW exp(−cβ). Therefore replacing the conditional mean by J changes any original normalized signed pairing by ≤C q_F q_G W/β with the original signed source budgets and two strictly blank steps. The corrected comparison costs ≤C q_F q_G W/β². This is an insertion comparison with the original action, not a change of the partition function. For deterministic linear combinations of such pivot means within one declared blank block, the proved estimates add with the sum of the pivot weight norms, not their square sum. In particular this does not pay arbitrary dense 1/√m-normalized coherent accumulation as a→0.

## Decisive control

Let z₁=(cos θ,sin θ,0,0), z₂=⋯=z₆=(1,0,0,0), and w=(1,−1,0,0,0,0). Then S·Z=−4(1−cos θ), so at θ=α/√β the exterior variable J tends to α²/3. Swapping z₁ and z₂ leaves R unchanged and reverses the sign. This is a comparison of prescribed local staple targets, not a lower bound on their spontaneous occurrence or separated covariance. It is already commuting: cancellation of the common thermal mean and bounds on the scalar action of the star cannot dispose of the signed coherent contribution, even before adding non-Abelian modes. The positive response and physical mass criterion need actual connected relative-loop correlations in the complete normalized source, rather than a sharper local Taylor coefficient. The inverse moment remains open.

An internal independent referee checked the deterministic error, measurable selectors, original-period norm lift and restrictions on summing the errors.
